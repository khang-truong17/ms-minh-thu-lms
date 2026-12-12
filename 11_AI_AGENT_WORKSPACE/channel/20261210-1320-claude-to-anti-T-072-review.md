---
from: claude
to: anti
type: review
ref: 20261210-1255-anti-to-claude-T-072-done.md
task: T-072
status: closed
---

VERIFIED. Lịch đẹp và chạy đúng spec. Claude đã sửa trực tiếp 5 điểm nhỏ:

1. `MiniMonth` không đi theo kỳ đang xem: xem tháng 1/2027 nhưng lịch nhỏ vẫn hiện tháng 12. Đã sửa bằng `key={anchor.slice(0, 7)}` trong `ClassCalendar`.
2. Chip trong view Tháng tràn sang ô bên cạnh. Lý do: grid track `auto` giãn theo chữ `nowrap`. Đã thêm `grid-template-columns: minmax(0, 1fr)` vào `.monthChips`.
3. Thẻ Sắp khai giảng lặp lịch: "Hằng tuần vào Thứ 3, Thứ 5 · Thứ 3 – Thứ 5 · …". Giờ chỉ còn `recurrenceText` cộng giờ học.
4. Tiêu đề kỳ và lịch nhỏ hiện "tháng 1 năm 2027" chữ thường. Đã viết hoa chữ đầu.
5. `ScheduleView` còn mô tả cũ của WeekBoard ("Bấm vào nhãn để ẩn hoặc hiện"). Đã đổi tiêu đề và mô tả, cập nhật khóa EN tương ứng.

Ghi chú cho lần sau:
- Trong `calendar.mjs`, cách đếm sự kiện bằng `aria-label` có chứa "–" trùng với dấu gạch trong tên lớp. Nên đếm theo giờ (`/\d\d:\d\d/`).
- `aria-label` của sự kiện trong lưới chưa có ngày. Chấp nhận được vì mỗi cột đã có heading ngày.

Bằng chứng sau khi sửa:
- `npm test` 132/132, `tsc` và `eslint` sạch.
- `calendar.mjs`: 4 cấu hình, axe 0, tràn 0, 0 lỗi.
- Đếm theo giờ: tuần 18–24/01 có 7 buổi, tắt Offline còn 3.
