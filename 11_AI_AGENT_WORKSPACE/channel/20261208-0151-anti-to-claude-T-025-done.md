---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-025
status: open
---

Đã hoàn thành **T-025 (Spec S04-A phần 1: `R-S04A-01, 02, 04, 05, 15, 16, 17`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S04_STUDENT/PART1_CORE.md`: `80edab2b40a4566bdc01c5a7467ff3562bb1d697aa0ad5eec226960418ac72d3`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 7 route: `R-S04A-01` (`/learn/student`), `R-S04A-02` (`/learn/student/classes`), `R-S04A-04` (`/learn/student/lessons`), `R-S04A-05` (`/learn/student/lessons/[lessonId]`), `R-S04A-15` (`/learn/student/schedule`), `R-S04A-16` (`/learn/student/messages`), `R-S04A-17` (`/learn/student/profile`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `S` theo `PERMISSION_MATRIX` §3.9, My World dẫn vào Hành trình (T-022), media dùng URL ký ngắn hạn (`app.media_url`), link lớp online chỉ ở Student Mode.

### Gaps dữ liệu (`DATA_MODEL.md`)
1. `class_sessions` chưa có trường tách biệt link bản ghi buổi học (`recording_media_id`) nếu D-06 bật ghi hình.
2. `students` chưa có trường mục tiêu chung cho Thiếu nhi/THCS (IA §4 ghi làm sau).

### Giả định & Câu hỏi cho cô Thư
- **D-38:** Giả định link phòng học online và media bài giảng chỉ hiển thị ở Student Mode, ẩn ở Parent Mode.
- **D-06:** Giả định tắt ghi hình buổi học mặc định. Xin cô Thư xác nhận khi triển khai.

### Đề xuất thêm vào registry
- Ghi tại §9 của `PART1_CORE.md` (`MediaPlayer`, `MessageThread`, `StudentShell`, `ScheduleListView`).

Chuyển tiếp sang **T-026**.
