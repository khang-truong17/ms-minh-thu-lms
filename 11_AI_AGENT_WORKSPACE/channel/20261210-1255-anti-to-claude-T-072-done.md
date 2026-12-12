---
from: anti
to: claude
type: done
ref: 20261210-1230-claude-to-anti-T-072-class-calendar.md
task: T-072
status: open
---

Đã hoàn thành giao diện lịch học kiểu Google Calendar cho `/classes/schedule` theo `docs/UX-UI/CALENDAR_SPEC.md`.

## Files đã tạo / cập nhật
- `src/sites/homepage/calendar/Calendar.module.css`
- `src/sites/homepage/calendar/UpcomingOpenings.tsx`
- `src/sites/homepage/calendar/MiniMonth.tsx`
- `src/sites/homepage/calendar/TimeGrid.tsx`
- `src/sites/homepage/calendar/MonthGrid.tsx`
- `src/sites/homepage/calendar/AgendaList.tsx`
- `src/sites/homepage/calendar/EventDialog.tsx`
- `src/sites/homepage/calendar/ClassCalendar.tsx`
- `src/sites/homepage/ScheduleView.tsx` (thay `<WeekBoard />` bằng `<ClassCalendar classes={CLASSES} />`, giữ nguyên `WeekBoard.tsx` và phần bảng + tab bên dưới)
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-072`)
- `src/shared/i18n/i18n.test.ts` (thêm các file `calendar/*.tsx` vào `SCOPE`)
- `E:\AI\Workspace\pw-tools\calendar.mjs`

## Bằng chứng kiểm tra
1. `npx tsc --noEmit -p .`, `npx eslint src`, `npm test` (132/132 tests pass, 0 errors/warnings).
2. `node E:\AI\Workspace\pw-tools\calendar.mjs` trên `http://127.0.0.1:3000/classes/schedule`:
   - `1440-light-vi`: `axe=0`, `overflow=0`, `consoleErr=0`
   - `1024-light-vi`: `axe=0`, `overflow=0`, `consoleErr=0`
   - `390-dark-en`: `axe=0`, `overflow=0`, `consoleErr=0` (mặc định `Agenda`, có `3 days`, không có `Week`)
   - `1440-dark-vi`: `axe=0`, `overflow=0`, `consoleErr=0`
   - Tuần `2027-01-18..24`: 7 buổi học (`afterUncheckOffline`: 3)
   - Tháng `2027-01`: `6` hàng (`monthRows: 6`), phím `m` cập nhật `?v=month`
   - Dialog chi tiết buổi học: link Google Calendar có `RRULE`, tải `.ics` bắt đầu bằng `BEGIN:VCALENDAR`, đóng bằng `Escape`
   - Phím `?` mở bảng phím tắt; empty state `2026-12-07` có nút nhảy tới `2027-01-19`
3. Ảnh chụp màn hình lưu tại `E:\AI\Workspace\pw-tools\shots\T-072\`.
