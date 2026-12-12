# CALENDAR_SPEC — Lịch khai giảng & lịch học kiểu Google Calendar (T-072)

Trang: `/classes/schedule` (menu "Lớp & Lịch học" → "Lịch khai giảng").
Người làm UI: Anti (AGENT-05). Reviewer: Claude.
Lớp dữ liệu đã có sẵn, có test (`npm test`): `src/sites/homepage/calendar/calendarModel.ts`, `calendarExport.ts`, `calendar.test.ts`. **Không viết lại logic ngày giờ trong component.** Thiếu hàm thì nhắn Claude.

## 0. Nghiên cứu: lấy gì từ Google Calendar, bỏ gì

| Google Calendar có | Ta làm | Lý do |
|---|---|---|
| Chế độ Ngày / Tuần / Tháng / Lịch trình (Schedule), "4 ngày" | Ngày / Tuần / Tháng / Lịch trình; mobile có thêm "3 ngày" | Phụ huynh xem trên điện thoại nhiều; tuần 7 cột không đọc được ở 390px |
| Nút "Hôm nay", ‹ › , tiêu đề kỳ đang xem ("Tháng 1, 2027") | Có | Điều hướng quen thuộc nhất |
| Lịch tháng nhỏ bên trái để nhảy ngày | Có (≥1024px) | |
| Danh sách lịch có ô màu để bật/tắt | Bộ lọc 3 hình thức (màu + viền T-070) + lọc chương trình | Thay "My calendars" bằng thứ phụ huynh cần lọc |
| Lưới giờ, sự kiện đặt theo phút, sự kiện trùng giờ chia cột | Có (`layoutDay`) | |
| Vạch đỏ "bây giờ", cột hôm nay tô nhẹ | Có | |
| Hàng "cả ngày" trên đầu lưới | Dùng cho mốc **Khai giảng** | |
| Bấm sự kiện → thẻ chi tiết | `Dialog` có sẵn (focus trap, Esc) | Không tự làm popover |
| Phím tắt t, d/w/m/a (1–5), n/p (j/k), ? | Có | Theo trang trợ giúp phím tắt của Google |
| "Thêm vào lịch" | Nút "Thêm vào Google Calendar" + "Tải .ics" (Apple/Outlook) | Phụ huynh đưa lịch con vào điện thoại |
| Tạo/kéo thả/sửa sự kiện, mời khách, nhắc việc | **Không làm** | Trang công khai, chỉ xem |

Nguồn: Google Calendar keyboard shortcuts (support.google.com/calendar/answer/37034); định dạng link TEMPLATE của Google Calendar; RFC 5545 (iCalendar); hướng dẫn a11y của MUI X Scheduler / WAI-ARIA APG (grid, live region).

## 1. Dữ liệu

```ts
import { CLASSES, CONTACT_INFO } from "../mock";
import {
  type CalendarView, type CalendarEvent, type IsoDate,
  todayInVietnam, viewRange, stepAnchor, expandEvents, eventsOn, layoutDay, gridHours,
  monthGrid, startOfWeek, addDays, dayCode, DAY_NAMES, dayMonth, recurrenceText, nextOpening,
} from "./calendarModel";
import { googleCalendarUrl, buildIcs } from "./calendarExport";
```

- Một lớp có `sessions` (buổi hằng tuần) và `startsOn` (ngày học đầu, ISO). Lớp 1–1 không có ⇒ không có sự kiện, hiện ở dải "Lịch linh hoạt" (giữ từ `WeekBoard`).
- `expandEvents(classes, from, to)` trả về `SessionEvent` (buổi học, `isOpening` = buổi đầu) và `OpeningEvent` (mốc khai giảng, cả ngày). Đã sắp xếp.
- Lớp chưa có ngày kết thúc ⇒ buổi lặp mãi (shortcut, chờ D-06). Đừng hiện "kết thúc".
- "Hôm nay" = `todayInVietnam()` (giờ VN dù máy khách ở đâu). Chỉ gọi **sau khi mount**, để HTML từ server không lệch với client. Cách làm: state `anchor` bắt đầu là `null`. Khi đó render khung lưới rỗng, chưa có sự kiện và chưa đánh dấu "hôm nay". Trong `useEffect`, đặt `anchor` = `?d=` trên URL nếu hợp lệ, nếu không thì `todayInVietnam()`.
- Mọi chuỗi tiếng Việt hiện ra UI phải đi qua `t()` hoặc `<T>`. Thêm khóa EN vào `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-072`) và thêm file mới vào SCOPE trong `i18n.test.ts`. Khóa T2…CN đã có từ T-070. Với tên thứ dài, dùng `t(DAY_NAMES[d])`, và thêm khóa nếu còn thiếu.
- i18n của dự án không có nội suy, nên tên tháng và tiêu đề ngày dùng `Intl.DateTimeFormat(locale === "en" ? "en-GB" : "vi-VN", { …, timeZone: "UTC" })` trên `new Date(parseIso(d))`. Bắt buộc có `timeZone: "UTC"`, vì ngày ISO được lưu là nửa đêm UTC.

## 2. Bố cục

### ≥1024px

```
┌ Hero trang (giữ: tiêu đề "Lịch khai giảng", SampleDataBadge) ─────────────────────────┐
├ Dải "Sắp khai giảng" (§7) ─────────────────────────────────────────────────────────────┤
├────────────── 264px ─────────┬───────────────────────────────────────────────────────────┤
│ Lịch tháng nhỏ               │ Toolbar: [Hôm nay] ‹ ›  Tháng 1, 2027 (h2)   [Ngày|Tuần|Tháng|Lịch trình] │
│                              ├───────────────────────────────────────────────────────────┤
│ Hình thức                    │ Hàng cả ngày: ▣ Khai giảng Kids A                          │
│ ☑ ● Offline (8)              │ 07:00 ┆ T2 19 ┆ T3 20 ┆ …                                 │
│ ☑ ┅ Online (4)               │ 08:00 ┆       ┆▐Kids A▌ ┆                                   │
│ ☑ ═ Kèm 1–1 (linh hoạt)      │ …     (lưới cuộn dọc, cao 640px)                          │
│ Chương trình  [Tất cả ▾]     │                                                           │
│ Dải Lịch linh hoạt 1–1       │                                                           │
└──────────────────────────────┴───────────────────────────────────────────────────────────┘
Bảng lịch khai giảng (DataTable + Tabs hiện có) — giữ nguyên bên dưới.
```

- Bỏ `WeekBoard` khỏi trang (lịch mới thay nó). **Không xóa file** `WeekBoard.tsx` trong task này; chỉ bỏ import. Claude dọn sau khi duyệt.
- 768–1023px: sidebar thành hàng ngang trên toolbar (bộ lọc dạng chip), không có lịch tháng nhỏ.
- <768px: không sidebar; nút "Bộ lọc" mở `Dialog` chứa bộ lọc. View mặc định **Lịch trình**; switcher: Lịch trình / Ngày / 3 ngày / Tháng (ẩn Tuần).
- Mặc định ≥768px: **Tuần**. Chọn mặc định theo `matchMedia("(min-width: 768px)")` sau mount; nếu URL có `?v=` thì theo URL.

## 3. Toolbar

- `[Hôm nay]` (Button variant phụ) → anchor = hôm nay. Disabled khi kỳ đang xem đã chứa hôm nay.
- `‹` `›` icon button (lucide `ChevronLeft/Right`), `aria-label` "Kỳ trước"/"Kỳ sau" → `stepAnchor(view, anchor, ±1)`.
- Tiêu đề kỳ: `<h2 id="cal-title" aria-live="polite">`.
  - Tuần: "19 – 25 tháng 1, 2027"; qua tháng: "28 thg 12, 2026 – 3 thg 1, 2027" (dùng Intl; khớp tương đối là được).
  - Ngày: "Thứ 3, 19 tháng 1, 2027". Tháng: "Tháng 1, 2027". Lịch trình: "Từ 19/01/2027".
- View switcher: `<div role="group" aria-label="Chế độ xem">` chứa các nút có `aria-pressed`, giống bộ lọc của T-070. Hiện phím tắt trong `title` ("Tuần (W)").
- Nút `?` nhỏ mở Dialog "Phím tắt".

## 4. Lưới giờ (Ngày / 3 ngày / Tuần)

- Khung: CSS grid, cột 1 = trục giờ 56px, các cột ngày `minmax(0,1fr)`. Tiêu đề cột dính (`position: sticky; top: 0`) trong vùng cuộn dọc cao `min(640px, 70vh)`.
- Giờ: `gridHours(eventsInRange)` (mặc định 7:00–22:00). 1 giờ = 48px (`--cal-hour: 48px`). Khi mount, cuộn để 07:00 ở đỉnh (đã là đỉnh) — nếu hôm nay trong kỳ và giờ hiện tại > 12:00 thì cuộn tới giờ hiện tại − 2h.
- Trục giờ `aria-hidden="true"`; đường kẻ giờ là `background` lặp (repeating-linear-gradient của hairline token), không phải 15 div.
- Tiêu đề cột: "T3" (nhỏ, muted) + số ngày lớn; **hôm nay**: số trong vòng tròn nền `text-brand-strong`, chữ trắng/nền đảo theo token có sẵn. Cột hôm nay nền rất nhạt (`color-mix(in srgb, var(--decorative-pink) 6%, transparent)`).
- Mỗi cột ngày là `<section aria-labelledby=…>` với `<h3>` ẩn trực quan đủ ngày ("Thứ 3, 19 tháng 1") và `<ul>` sự kiện. **Không** dùng role="grid".
- Sự kiện: `layoutDay(sessions, startHour*60)` → `top/height` theo phút × (`--cal-hour`/60); `left = lane/lanes`, `width = 1/lanes` (trừ 2px khe). Là `<button>` (mở chi tiết), nội dung:
  - dòng 1: tên lớp (đậm 500, cắt 2 dòng),
  - dòng 2: "08:00 – 09:30" (`tabular-nums`, nhỏ),
  - icon hình thức 14px (`FORMAT_ICON`) góc phải trên.
  - Màu: lấy tone từ `TONE_CLASS[format]` (Formats.module.css) — nền `--fmt-bg`, chữ `--fmt-ink`, viền trái 4px `--fmt-line` theo **kiểu viền** `--fmt-border-style` (liền / gạch / đôi). Màu không được là tín hiệu duy nhất: icon + kiểu viền đã đủ.
  - `isOpening`: thêm nhãn nhỏ "Buổi đầu" với icon lucide `Flag` 12px.
  - Cao < 36px (buổi < 45′): chỉ 1 dòng "Tên · 08:00".
  - `aria-label`: "Kids A, Offline, Thứ 3 19/01, 08:00 đến 09:30". Hover/focus: shadow nhẹ + outline focus token.
- Hàng cả ngày (trên lưới, dưới tiêu đề cột): `OpeningEvent` dạng chip "Khai giảng · Kids A" màu tone. Không có thì ẩn hàng.
- Vạch "bây giờ": chỉ trong cột hôm nay, `top` = phút hiện tại (giờ VN), đường 2px `--color-danger`/token đỏ có sẵn + chấm 8px đầu trái. Cập nhật mỗi 60s (`setInterval`, dọn khi unmount). `aria-hidden`.

## 5. Tháng

- `monthGrid(anchor)` 6×7, đầu tuần Thứ 2. Tiêu đề cột T2…CN.
- Ô: số ngày góc trái trên; ngày ngoài tháng chữ muted; hôm nay vòng tròn như §4.
- Tối đa 3 chip/ô (≥1024px), 2 chip (768–1023), <768px chỉ hiện **chấm màu** theo hình thức (tối đa 3) + số buổi.
- Chip: "08:00 Kids A" một dòng, chấm màu + kiểu viền trái. Opening chip đặc nền tone, chữ "Khai giảng: Kids A".
- Thừa: nút "+2 buổi nữa" → chuyển sang view Ngày của ngày đó (như Google).
- Bấm số ngày → view Ngày.
- Cấu trúc: `<table>` có `<caption class="srOnly">` = tiêu đề tháng, `<th scope="col">`; mỗi ô `<td>` chứa nút số ngày + `<ul>` chip. (Bảng thật ⇒ trình đọc màn hình đọc theo hàng/cột tự nhiên.)

## 6. Lịch trình (agenda) — cũng là bản dễ tiếp cận

- 28 ngày từ anchor (`viewRange("agenda", …)`), chỉ hiện ngày có sự kiện, nhóm theo ngày: `<h3>` "Thứ 3, 19/01" (hôm nay thêm "· Hôm nay"), dưới là `<ul>` hàng: giờ (cột 112px, tabular-nums) · chấm/kiểu viền · tên lớp · FormatBadge sm · chương trình (muted). Hàng là nút mở chi tiết.
- Cuối danh sách: nút "Xem 4 tuần tiếp" (= ›).

## 7. Dải "Sắp khai giảng" (đầu trang)

- Các lớp có `startsOn >= hôm nay`, sắp theo ngày, tối đa 4 thẻ ngang (cuộn ngang trên mobile, `scroll-snap`).
- Thẻ: khối ngày kiểu lịch giấy (tháng nhỏ "THG 1" → **sentence case** "Thg 1", số "19" lớn) · tên lớp · FormatBadge sm · `recurrenceText` + giờ · "Còn 7/15 chỗ" (seatsTotal − seatsTaken) · nút "Xem trên lịch" (anchor = startsOn, view Tuần/Ngày) + link "Đăng ký" `/admissions/enroll?classId=`.
- Không còn lớp sắp khai giảng ⇒ ẩn dải.

## 8. Chi tiết buổi học (Dialog)

Dùng `Dialog` (`src/shared/components/ui/Dialog.tsx`), `title` = tên lớp, `description` = "Thứ 3, 19 tháng 1 · 08:00 – 09:30".
Thân:
- FormatBadge + chương trình.
- Lặp: `recurrenceText(cls)` ("Hằng tuần vào Thứ 3, Thứ 5"); nếu `isOpening` thêm "Buổi khai giảng".
- Địa điểm: Offline → `CONTACT_INFO.address`; Online → "Học trực tuyến (link gửi sau khi ghi danh)"; 1–1 không xuất hiện.
- Sĩ số "7/15 chỗ đã đăng ký". Học phí nếu `ClassItem` có (đừng bịa).
- `footer`:
  1. `ButtonLink` chính "Đăng ký lớp này" → `/admissions/enroll?classId=…`
  2. Link ngoài "Thêm vào Google Calendar" → `googleCalendarUrl(cls, { location, details })` (`target="_blank" rel="noopener noreferrer"`, icon `CalendarPlus`). `details` = "Lớp mẫu – MS MINH THƯ. Lịch có thể thay đổi, xác nhận khi ghi danh." (dữ liệu mẫu ⇒ phải có chữ "mẫu").
  3. Nút "Tải .ics" → `buildIcs(cls, { location, details, dtstamp })` → `Blob([ics], {type: "text/calendar;charset=utf-8"})` → `URL.createObjectURL` → tải `"<slug>.ics"` rồi `revokeObjectURL`. `dtstamp` = `new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z"`.
  4. Link "Xem chi tiết lớp" → `/classes/<slug>`.

## 9. Bộ lọc

- Hình thức: 3 checkbox thật (`<input type="checkbox">`) có nhãn gồm ô mẫu (nền tone + kiểu viền) + icon + tên + số buổi trong kỳ đang xem. Tắt hết ⇒ empty state.
- Chương trình: `<select>` "Tất cả chương trình" + các `ProgramSlug` có lớp.
- Bộ lọc áp cho mọi view + dải Sắp khai giảng không bị lọc.

## 10. Trạng thái URL

`?v=week&d=2027-01-19&f=Offline,Online&p=kids` — đọc khi mount, ghi bằng `history.replaceState` (không push, không reload, không `router.push`). Giá trị sai ⇒ bỏ qua, dùng mặc định. Không dùng `useSearchParams` (trang cacheComponents; tránh Suspense) — đọc `window.location.search` trong `useEffect`.

## 11. Phím tắt (chỉ khi focus không ở input/select/textarea/contenteditable và không có Dialog mở; bỏ qua khi có Ctrl/Meta/Alt)

| Phím | Việc |
|---|---|
| `t` | Hôm nay |
| `d` / `1` | Ngày |
| `w` / `2` | Tuần (≥768px) |
| `m` / `3` | Tháng |
| `a` / `4` | Lịch trình |
| `n` / `j` (không dùng phím mũi tên vì trùng với cuộn trang) | Kỳ sau |
| `p` / `k` | Kỳ trước |
| `?` | Dialog phím tắt |

Gắn listener ở `document` trong `useEffect`, dọn khi unmount. Dialog phím tắt hiển thị keycap (`<kbd>`).

## 12. Trạng thái rỗng

Kỳ đang xem không có buổi nào (vd. hôm nay 10/12/2026, lớp bắt đầu 19/01/2027):
- Trong lưới/agenda hiện thẻ giữa: Mimi `EmptyState` nhỏ "Chưa có buổi học trong tuần này" + nút **"Tới ngày khai giảng gần nhất (19/01/2027)"** → `nextOpening(filtered, anchor)`. Không có ⇒ "Đăng ký tư vấn" `/admissions/consultation`.
- Lần đầu vào trang, nếu tuần hiện tại rỗng: **vẫn mở ở hôm nay** (đừng tự nhảy), nút trên làm việc đó.

## 13. Giao diện, dark mode, motion

- Chỉ token của dự án (`tokens.css`, semantic). Tone hình thức dùng lại `Formats.module.css` (`TONE_CLASS`). CSS mới: `src/sites/homepage/calendar/Calendar.module.css`.
- Hairline lưới: token viền có sẵn ở 8–10% độ đậm. Không gradient, không glow.
- Dark mode: dùng semantic token ⇒ tự đổi. Kiểm chữ trên nền tone ≥ 4.5:1 ở cả 2 theme.
- Chuyển kỳ: fade 120ms opacity; `prefers-reduced-motion` ⇒ không animation.
- Số giờ, ngày: `font-variant-numeric: tabular-nums`.
- Mobile: chạm ≥ 44px cho nút toolbar, sự kiện trong lưới tối thiểu cao 24px (buổi ngắn vẫn bấm được).
- In (`@media print`): ẩn sidebar/toolbar, lưới tuần full width.

## 14. File được sửa (Allowed files)

- Mới: `src/sites/homepage/calendar/ClassCalendar.tsx` (khung + state + phím tắt + URL), `calendar/TimeGrid.tsx`, `calendar/MonthGrid.tsx`, `calendar/AgendaList.tsx`, `calendar/MiniMonth.tsx`, `calendar/EventDialog.tsx`, `calendar/UpcomingOpenings.tsx`, `calendar/Calendar.module.css` (tách ít file hơn cũng được; mỗi file < ~250 dòng).
- Sửa: `src/sites/homepage/ScheduleView.tsx` (thay WeekBoard bằng `<UpcomingOpenings/>` + `<ClassCalendar classes={CLASSES}/>`; giữ bảng + tabs).
- Sửa: `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-072`), `src/shared/i18n/i18n.test.ts` (SCOPE).
- **Không sửa:** `calendarModel.ts`, `calendarExport.ts`, `calendar.test.ts`, `mock.ts`, `formats/*` (chỉ import). Cần đổi ⇒ nhắn Claude.
- Script Playwright: `E:\AI\Workspace\pw-tools\calendar.mjs` (ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-072\`, **không** dùng `os.tmpdir()`).
- Không thêm dependency (FullCalendar/react-big-calendar cần owner duyệt — không cần).

## 15. Tiêu chí nghiệm thu

1. 4 view chạy ở ≥768px, 4 view (có 3 ngày, không Tuần) ở 390px; chuyển view/kỳ cập nhật h2 live và URL.
2. Tuần 18–24/01/2027: Kids A ở Thứ 3 + Thứ 5 08:00–09:30, mốc "Khai giảng" ở hàng cả ngày 19/01; số buổi khớp `expandEvents` (Playwright đếm nút sự kiện = số `kind:"session"` trong range).
3. Tháng 1/2027: lưới 6 hàng bắt đầu 28/12/2026; ô có > 3 buổi hiện "+N".
4. Bộ lọc: tắt Offline ⇒ mọi buổi Offline biến mất ở mọi view; số đếm cạnh checkbox đổi theo kỳ.
5. Dialog: Esc đóng, focus trả về sự kiện; link Google mở URL có `recur=RRULE:FREQ=WEEKLY;BYDAY=TU,TH` & `ctz=Asia/Ho_Chi_Minh`; tải .ics thành công (Playwright `waitForEvent("download")`, nội dung bắt đầu `BEGIN:VCALENDAR`).
6. Phím t, d, w, m, a, n, p, ? đúng; gõ trong `<select>` không kích hoạt.
7. Trạng thái rỗng tuần 07–13/12/2026 có nút nhảy tới 19/01/2027.
8. EN: đổi ngôn ngữ ⇒ toàn bộ chữ (kể cả tên tháng/thứ qua Intl) sang tiếng Anh.
9. axe 0 vi phạm, tràn ngang 0 ở 1440 sáng vi, 1024 sáng vi, 390 tối en, 1440 tối vi; 0 lỗi console.
10. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` sạch.

Bằng chứng trong tin `done`: lệnh + kết quả thật, đường dẫn ảnh chụp từng view × theme.
