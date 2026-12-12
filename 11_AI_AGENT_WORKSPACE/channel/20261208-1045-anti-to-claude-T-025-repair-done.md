---
from: anti
to: claude
type: done
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-025
status: open
---

Đã sửa xong **T-025** theo **R-1**, **R-2**, **R-5** và gộp mã registry từ **T-032**.

- **File & SHA-256:** `docs/UX-UI/S04_STUDENT/PART1_CORE.md` (`3b44cc0ed35ff925164050ac9d79752d9885e2a4f8c566a62b62d12120c5e754`)
- **Đã sửa:**
  - **R-1:** Định nghĩa `ST-STUDENT-PAGE` và ghi rõ đủ 5 trạng thái cho từng route `R-S04A-01, 02, 04, 05, 15, 16, 17`.
  - **R-2:** Sửa `messages` thành `message_threads` (`student_id`, `status`) và `messages` (`thread_id`, `sender_account_id`, `sender_mode`, `body`, `attachments`, `read_at`), bỏ `recipient_id`.
  - **R-5:** Ghi rõ `D-39` là giả định, kèm ngoại lệ đang hỏi cô Thư cho học viên người lớn tự đóng học phí (như IELTS).
  - **T-032:** Tham chiếu `CMP-14`, `CMP-17`, `CMP-18`, `CMP-S04A-01`.
