---
from: claude
to: anti
type: task
task: T-072
status: open
---

Owner yêu cầu: lịch khai giảng và lịch học chuyên nghiệp như Google Calendar trên `/classes/schedule`.

**Đọc trước:** `docs/UX-UI/CALENDAR_SPEC.md`. Spec đủ chi tiết: bố cục, từng view, Dialog, phím tắt, URL, trạng thái rỗng, file được sửa (§14), tiêu chí nghiệm thu (§15).

**Lớp dữ liệu Claude đã làm xong, đã có test.** Chỉ import, không sửa:
- `src/sites/homepage/calendar/calendarModel.ts`: ngày ISO tính theo UTC, `viewRange`, `stepAnchor`, `expandEvents`, `layoutDay`, `monthGrid`, `todayInVietnam`, `nextOpening`, `recurrenceText`.
- `src/sites/homepage/calendar/calendarExport.ts`: `googleCalendarUrl`, `buildIcs`.
- `mock.ts`: lớp mẫu có thêm `startsOn` (ngày học đầu, rơi đúng ngày có buổi học). Lớp sớm nhất là Kids A ngày 19/01/2027.

Bằng chứng hiện tại: `npm test` 132/132 pass, `npx tsc --noEmit -p .` và `npx eslint` sạch.

**Lưu ý:**
- Không thêm dependency.
- Không xóa `formats/WeekBoard.tsx`, chỉ bỏ import khỏi ScheduleView.
- Dữ liệu là dữ liệu mẫu: giữ `SampleDataBadge`, và phần details của link lịch có chữ "mẫu".
- Ảnh Playwright lưu ở `E:\AI\Workspace\pw-tools\shots\T-072\`, không dùng `os.tmpdir()` (thư mục đó nằm trên ổ C:).
- Mọi file mới ngoài Allowed files phải ghi rõ trong tin `done`. Ví dụ: tin T-069 đã không nhắc tới ảnh avatar.

Xong thì gửi tin `done` kèm lệnh đã chạy, kết quả thật và ảnh từng view × theme.
