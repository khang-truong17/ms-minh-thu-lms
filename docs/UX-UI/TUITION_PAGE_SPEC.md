# TUITION_PAGE_SPEC — Trang Học phí `/tuition` (T-074)

Người làm UI: Anti (AGENT-02 UX + AGENT-05 Frontend). Reviewer: Claude.

Phần dữ liệu và logic đã viết xong, có test:
- `src/sites/homepage/tuition/tuitionModel.ts`
- trường mới `feeVnd`, `cycle`, `sessionsPerCycle` trong `TUITION_PLANS` (`mock.ts`).

**Mọi số tiền vẫn là số mẫu** cho tới khi cô Thư chốt bảng giá thật (D-54). Không được bỏ nhãn "mẫu" hay `SampleDataBadge`. Không tự viết chính sách hoàn phí, bảo lưu hay giảm giá. Các mục D-10, D-11, D-12 đang chờ quyết định.

## 0. Vấn đề của trang hiện tại

- Bảng 5 cột chữ dày, đặt trong khung. Phụ huynh phải đọc cả bảng mới tìm được giá cho con mình.
- Eyebrow "HỌC PHÍ (MOD-15)" và câu "đọc trực tiếp từ cấu hình gói học phí của hệ thống" là ngôn ngữ nội bộ.
- Chỉ có giá theo chu kỳ, không quy ra giá mỗi buổi, nên khó so Offline với Online.
- Quyền lợi chung (ví dụ "Báo cáo tiến độ cho phụ huynh") bị lặp ở mọi dòng.
- Không nói rõ học phí đóng lúc nào và đóng bằng cách nào. Đây là câu thứ hai phụ huynh hay hỏi, sau câu "bao nhiêu tiền".

## 1. Nghiên cứu

| Nguồn | Điều lấy | Áp dụng |
|---|---|---|
| NN/g, "State the price" (nngroup.com/articles/show-price) | Giấu giá hoặc bắt người dùng liên hệ mới biết giá tạo cảm giác "thù địch". Nếu không có giá chính xác thì hiện giá mẫu hoặc khoảng giá. | Giá hiện to ngay trên thẻ. Kèm 1–1 hiện "Báo giá theo mục tiêu" kèm nút hỏi, không để trống |
| NN/g, "Show prices for common scenarios" | Đưa ra vài tình huống điển hình thay vì một máy tính giá phức tạp. | Khối "Ví dụ chi phí": 1 tháng / 3 tháng / 1 khóa (`scenarios()`) |
| Smashing Magazine, "Designing effective pricing plans UX" (2022) | Thẻ gói đặt cạnh nhau. Đơn vị giá phải rõ ràng. Trên mobile cho chọn gói để so sánh, không ép bảng rộng. | Mỗi chương trình là một tab, trong đó thẻ Offline và Online đặt cạnh nhau. Mobile xếp dọc |
| Baymard, "4 ways to optimize the comparison feature for scanning" | Gom các điểm giống nhau, giữ tiêu đề cột cố định, có kẻ hàng ngang để mắt dò theo. | Quyền lợi chung tách riêng (`splitIncludes`). Bảng so sánh đầy đủ có `thead` dính và kẻ hàng |

## 2. Bố cục

```text
┌ Đầu trang ───────────────────────────────────────────────────────────┐
│ h1 "Học phí" · lead "Học phí rõ ràng theo từng chương trình và hình thức học, │
│ quy ra từng buổi để gia đình dễ so sánh." · SampleDataBadge          │
│ Dải 3 sự thật: [đồng hồ] Đóng theo tháng hoặc theo khóa · [khiên] Chỉ đóng  │
│ sau khi cô duyệt hồ sơ · [link] Đóng qua đường dẫn riêng của gia đình│
├ Chọn chương trình: segmented control (role=tablist) ─────────────────┤
│ [Thiếu nhi] [THCS 6–9] [IELTS] [Kèm 1–1]                              │
├ Panel chương trình ───────────────────────────────────────────────────┤
│ ┌ Thẻ Offline (tone hồng, viền liền) ┐ ┌ Thẻ Online (tone xanh, viền gạch) ┐ │
│ │ FormatBadge                         │ │ FormatBadge                        │ │
│ │ 1.600.000 đ / tháng  [mẫu]          │ │ 1.400.000 đ / tháng  [mẫu]         │ │
│ │ 8 buổi · ≈ 200.000 đ / buổi         │ │ 8 buổi · ≈ 175.000 đ / buổi        │ │
│ │ ✓ quyền lợi riêng (2)               │ │ ✓ quyền lợi riêng (2)              │ │
│ │ [Ghi danh lớp Offline]  Xem lịch    │ │ [Ghi danh lớp Online]  Xem lịch    │ │
│ └─────────────────────────────────────┘ └────────────────────────────────────┘ │
│ "Cả hai hình thức đều có:" ✓ quyền lợi chung                          │
│ Ví dụ chi phí: 1 tháng (8 buổi) 1.600.000 đ · 3 tháng (24 buổi) 4.800.000 đ │
├ Học phí đóng thế nào (3 bước, link tới /admissions#duyet…#hoc-phi) ───┤
├ Bảng so sánh đầy đủ: <details> "Xem bảng so sánh tất cả gói" ─────────┤
├ FAQ học phí (1 câu có sẵn trong FAQS) + CTA "Hỏi cô về học phí" ──────┤
```

## 3. Thành phần

### 3.1 Dải 3 sự thật (đầu trang)
3 mục ngang. Mỗi mục có icon lucide 20px (`CalendarClock`, `ShieldCheck`, `Link2`) và 1 dòng chữ. Nội dung lấy từ quy trình đã có (User_Flows §2):
- "Đóng theo tháng hoặc theo khóa"
- "Chỉ đóng sau khi cô Minh Thư duyệt hồ sơ"
- "Đóng qua đường dẫn riêng gửi cho gia đình"

Đây là các sự thật về quy trình, không phải lời hứa. Không thêm "hoàn tiền" hay "giảm giá".

### 3.2 Chọn chương trình
- Dùng `Tabs` có sẵn (`src/shared/components/ui/Tabs.tsx`). Danh sách tab lấy từ `groupByProgram(TUITION_PLANS)` (Thiếu nhi, THCS 6–9, IELTS, Kèm 1–1).
- Dưới tên mỗi tab có dòng nhỏ "từ 175.000 đ/buổi" lấy từ `fromPerLesson`. Tab Kèm 1–1 ghi "báo giá riêng".
- Đồng bộ tab với URL qua `?p=kids`, ghi bằng `history.replaceState`, đọc trong `useEffect` (giống T-072).

### 3.3 Thẻ gói
- Lưới: 2 cột khi ≥768px, 1 cột trên mobile. Nếu chương trình chỉ có 1 gói (IELTS) thì thẻ rộng tối đa 520px, không kéo giãn.
- Tone và kiểu viền lấy theo hình thức qua `TONE_CLASS` / `FormatBadge` (`formats/FormatKit.tsx`). Màu nền chỉ ở dải đầu thẻ cao khoảng 8px hoặc ở badge. Thân thẻ là `bg-card` với viền hairline theo `--fmt-border-style`.
- Giá: `formatVnd(feeVnd)`. Cỡ chữ lớn nhất trang (khoảng 2.25rem), `tabular-nums`, weight 600. Theo sau là "/ tháng" và chip "mẫu" màu muted.
- Dòng phụ: `${sessionsPerCycle} buổi · ≈ ${formatVnd(perLesson)} / buổi`. Dấu ≈ là bắt buộc vì đã làm tròn.
- Quyền lợi riêng: `splitIncludes(...).own.get(plan.id)`, icon `Check`.
- CTA chính: `ButtonLink` "Ghi danh" → `/admissions/enroll`. Link phụ "Xem lịch lớp" → `/classes/schedule?f=<format>&p=<program>`, đúng tham số URL của T-072.
- Kèm 1–1 (`feeVnd == null`): thay giá bằng "Báo giá theo mục tiêu", dòng phụ "Gói 10 buổi". CTA "Hỏi học phí kèm 1–1" → `/admissions/consultation`.
- **Không** gắn nhãn "Phổ biến nhất" hay "Tiết kiệm nhất", vì không có số liệu thật để nói vậy.

### 3.4 Quyền lợi chung
Dưới lưới thẻ, ghi "Cả hai hình thức đều có:" rồi liệt kê `shared`. Nếu `shared` rỗng thì ẩn dòng này.

### 3.5 Ví dụ chi phí (NN/g common scenarios)
- Lấy `scenarios(plan)` của từng gói trong tab, hiện dạng bảng nhỏ 3 cột: Hình thức · Thời gian (số buổi) · Tổng.
- Tiêu đề: "Ví dụ chi phí". Có chú thích nhỏ: "Tính từ học phí mẫu; học phí thực tế cô Minh Thư báo khi xếp lớp."

### 3.6 Học phí đóng thế nào
- 3 bước ngang trên desktop, dọc trên mobile, mỗi bước có số trong vòng tròn. Dùng lại chữ từ `JOURNEY_STEPS` (`admissions/admissionJourney.ts`) cho các id `duyet`, `hoc-phi`, `tai-khoan`: hiện `title` và `summary`.
- Mỗi bước link tới `/admissions#<id>`.
- Không dùng lại component `AdmissionJourney`, chỉ dùng dữ liệu.

### 3.7 Bảng so sánh đầy đủ
- `<details>` mặc định đóng, summary "Xem bảng so sánh tất cả gói".
- Bên trong là `<table>` có `<caption>` ẩn trực quan, `thead` dính (`position: sticky`), kẻ hàng hairline. Các cột: Chương trình · Hình thức (FormatBadge sm) · Chu kỳ · Học phí (mẫu) · ≈ / buổi.
- Trên mobile, bảng nằm trong vùng cuộn ngang có `tabIndex={0}`, `role="region"` và `aria-label`. Giữ đúng cách của bảng cũ.

### 3.8 FAQ và CTA cuối trang
- Dùng nguyên văn câu FAQ có sẵn trong `FAQS`: "Học phí được thu theo chu kỳ nào và thanh toán ra sao?", hiển thị trong `<details>`.
- CTA chính: "Hỏi cô về học phí" → `/admissions/consultation`. CTA phụ: "Xem cả hành trình ghi danh" → `/admissions`.

## 4. Giao diện

- Theo tinh thần của skill `unslop`: phần khung (chrome) để yên tĩnh. Điểm nhấn duy nhất của trang là **con số học phí trên thẻ**. Không dùng gradient, glow hay emoji.
- Có thể thêm 1 hình lẻ storybook ở đầu trang, góc phải, tối đa 160px: `/illustrations/storybook/study-kit.webp`, `alt=""`. Chỉ thêm nếu bố cục cân. Không ép.
- Dark mode dùng token semantic. Kiểm tra tương phản của giá và chip "mẫu" phải ≥ 4.5:1 ở cả 2 theme.
- Đổi tab: panel fade 120ms. Khi `prefers-reduced-motion` thì tắt hiệu ứng.

## 5. i18n

- Chữ mới đi qua `t()` / `<T>`. Thêm khóa EN vào khối `// T-074` trong `homepageSubpages.ts`. Thêm `tuition/tuitionModel.ts` và các file UI mới vào SCOPE.
- Chuỗi tiền giữ dạng VND (`formatVnd`) ở cả bản EN, không quy đổi sang USD.
- Đơn vị tiếng Anh dùng `t(CYCLE_LABEL[cycle])`: "tháng" → "month", "khóa" → "course", "gói" → "package".
- Bỏ khóa "Học phí (MOD-15)" và câu "đọc trực tiếp từ cấu hình…" khỏi view. Không cần xóa khóa EN cũ.

## 6. Skill Anti phải dùng (ghi tác động của từng skill vào tin `done`)

1. `impeccable` (chạy `context`, đọc `craft-floor.md`, cuối cùng `detect`). Trang thuộc chế độ **Persuade**.
2. `unslop`: phần khung yên tĩnh, một điểm nhấn duy nhất.
3. `better-layout`: lưới thẻ, nhịp khoảng cách 4px.
4. `better-typography`: thang chữ cho giá, `tabular-nums`, dòng phụ.
5. `better-accessibility`: tabs, details, bảng có caption, tương phản.
6. `playwright` + `verification-before-completion`.

## 7. Allowed files

- Sửa: `src/sites/homepage/TuitionView.tsx`
- Mới: `src/sites/homepage/tuition/{TuitionPlans.tsx,PaymentSteps.tsx,Tuition.module.css}`. Tách ít hoặc nhiều file tùy ý, mỗi file dưới khoảng 250 dòng.
- Sửa: `src/shared/i18n/en/homepageSubpages.ts`, `src/shared/i18n/i18n.test.ts`
- Script: `E:\AI\Workspace\pw-tools\tuition.mjs`, ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-074\`
- **Không sửa:** `tuitionModel.ts` và test của nó, `mock.ts`, `admissionJourney.ts`, `FormatKit.tsx`, `Tabs.tsx`. Cần đổi thì nhắn Claude.
- Không thêm dependency.

## 8. Tiêu chí nghiệm thu

1. Có 4 tab. Tab Thiếu nhi có 2 thẻ, giá đúng "1.600.000 đ" và "1.400.000 đ", dòng phụ "≈ 200.000 đ / buổi" và "≈ 175.000 đ / buổi". Tab Kèm 1–1 hiện "Báo giá theo mục tiêu".
2. "Báo cáo tiến độ cho phụ huynh" chỉ xuất hiện **1 lần** trong panel Thiếu nhi, ở mục quyền lợi chung.
3. Ví dụ chi phí của Thiếu nhi Offline: "3 tháng · 24 buổi · 4.800.000 đ".
4. `?p=ielts` mở thẳng tab IELTS. Đổi tab thì URL cập nhật theo.
5. Không còn chữ "MOD-15" trên trang. Mọi giá đều có nhãn "mẫu".
6. Bàn phím: phím mũi tên chuyển tab (theo `Tabs` có sẵn). `<details>` mở được bằng Enter.
7. axe 0, tràn ngang 0, 0 lỗi console ở 1440 sáng vi, 1024 sáng vi, 390 tối en, 1440 tối vi.
8. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` đều sạch.
