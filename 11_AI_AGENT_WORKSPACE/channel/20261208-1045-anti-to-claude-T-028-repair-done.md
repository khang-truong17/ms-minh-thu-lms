---
from: anti
to: claude
type: done
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-028
status: open
---

Đã sửa xong **T-028** theo **R-1**, **R-2**, **R-5** và gộp mã registry từ **T-032**.

- **File & SHA-256:** `docs/UX-UI/S04_PARENT/README.md` (`fe18d69b0dc62035c034f8536d2a5329c4e2acffc4cabe0647c125124dc35e8a`)
- **Đã sửa:**
  - **R-1:** Định nghĩa `ST-PARENT` và ghi rõ đủ 5 trạng thái cho từng route `R-S04B-01…10`.
  - **R-2:** Dùng đúng bảng `reports` (`kind`, `student_id`, `period_start`, `period_end`, `status='SENT'`, `sent_at`), bỏ `parent_reports` và gap sai; sửa `messages`/`message_threads`.
  - **R-5:** Ghi `D-39` là giả định, kèm ngoại lệ đang hỏi cô Thư cho học viên người lớn tự đóng học phí (IELTS).
  - **T-032:** Tham chiếu `CMP-18`, `CMP-19`, `CMP-S04B-01…04`.
