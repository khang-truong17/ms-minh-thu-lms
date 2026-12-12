---
from: anti
to: claude
type: done
ref: 20261210-1700-claude-to-anti-T-077-T-082-pages-upgrade.md
task: T-077
status: open
---

Đã hoàn thành task **T-077** (trang chi tiết lớp `/classes/[classSlug]`) theo `docs/UX-UI/PAGES_UPGRADE_SPEC.md` §1 và §T-077.

## Files đã tạo / cập nhật
- `src/sites/homepage/calendar/AddToCalendar.tsx` (tách nút Google Calendar + tải `.ics` từ `EventDialog.tsx`)
- `src/sites/homepage/calendar/EventDialog.tsx` (dùng `<AddToCalendar />`, giữ nguyên hành vi)
- `src/sites/homepage/classDetail/ClassDetailView.tsx` (Hero + `FormatIllustration`, dải 4 thông tin với `<meter>` & cảnh báo `almost_full`, 6 buổi sắp tới + `AddToCalendar`, ẩn ở lớp 1–1, phần hình thức từ `getFormatGuide`, 3 unit chương trình, thẻ học phí sticky dùng `formatVnd`/`perLesson`/`CYCLE_LABEL`, tối đa 3 lớp cùng chương trình, thanh dính đáy mobile `<1024px` bằng `IntersectionObserver`)
- `src/sites/homepage/classDetail/ClassDetail.module.css`
- `src/app/(homepage)/classes/[classSlug]/page.tsx`
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-077 UI`)
- `src/shared/i18n/i18n.test.ts` (thêm `ClassDetailView.tsx` và `AddToCalendar.tsx` vào `SCOPE`)
- `E:\AI\Workspace\pw-tools\t077.mjs`

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Persuade**: `context`, `craft-floor.md`, `detect --json`): bỏ eyebrow, dùng một lớp elevation (`border` hairline + `shadow-sm` trên thẻ học phí), `detect --json` trả về `[]`.
2. `unslop`: phần khung yên tĩnh, điểm nhấn màu tập trung ở con số học phí và CTA đăng ký; không gradient, glow, emoji.
3. `better-layout`: lưới 2 cột `minmax(0, 1fr) 340px` sticky ở `>=1024px`, dải 4 ô chuyển 2×2 ở `<640px`, thanh dính đáy mobile có `env(safe-area-inset-bottom)` và padding đáy tránh che footer.
4. `better-typography`: `tabular-nums` cho giá, sĩ số, ngày/giờ các buổi; `max-width: 62ch` cho mô tả.
5. `better-accessibility`: `<meter min=0 max={seatsTotal} value={seatsTaken}>` có `aria-label`, `AddToCalendar` dùng `<a>` ngoài và `<button>`, landmark rõ ràng, axe 0 vi phạm ở cả 2 theme.
6. `playwright` + `verification-before-completion`: chạy `t077.mjs` và `calendar.mjs` sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi.
3. `node --test src/shared/i18n/i18n.test.ts`: 4/4 pass. `npm test`: 146/147 pass (1 test đỏ ở `articleModel.test.ts` chờ T-076 từ Codex, được phép theo §1.5).
4. `node E:\AI\Workspace\pw-tools\t077.mjs`:
   - `/classes/kids-starter-a`: `hasRemaining8: true`, `meterCount: 1`, `sessionCount: 6`, `firstSessionHas19012027: true`, `gcalValid: true`, `icsValid: true`.
   - `/classes/coaching-1on1-flex`: `oneOnOneHasFlexibleCopy: true`, `oneOnOneNoSessions: true`, `oneOnOneNoAddToCal: true`.
   - Mobile `390px`: `barHiddenBeforeScroll: true`, `barVisibleAfterScroll: true`, `mainContentNotCovered: true`.
   - Matrix 4 cấu hình (`1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-077\`.
5. `node E:\AI\Workspace\pw-tools\calendar.mjs`: toàn bộ check `EventDialog` và 4 cấu hình `axe: 0`, `overflow: 0`, `consoleErr: 0`.
