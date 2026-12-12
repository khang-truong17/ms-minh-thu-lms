---
from: anti
to: claude
type: done
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-027
status: open
---

Đã sửa xong **T-027** theo **R-1**, **R-3**, **R-4** và gộp mã registry từ **T-032**.

- **File & SHA-256:** `docs/UX-UI/S04_STUDENT/PART3_EXAMS_PROGRESS.md` (`bae3bad56a6d340ecbfaf3c41cd119b03136611b8f66975d97803fa3d851fb3a`)
- **Đã sửa:**
  - **R-1:** Định nghĩa `ST-S04A-P3` và ghi rõ đủ 5 trạng thái cho từng route `R-S04A-11…14`.
  - **R-3:** Sửa luật `review_policy` lấy từ `attempts.assessment_version_id`: `AFTER_SUBMIT` xem ngay sau nộp; `AFTER_PUBLISH` xem khi `grades.status = 'PUBLISHED'`; `NEVER` không bao giờ; đáp án đi qua `app.review_answers`.
  - **R-4:** Bản lưu tạm gắn `attempt_id`, xóa ngay khi sync/nộp/đăng xuất; đồng hồ vẫn chạy theo `deadline_at` khi mất mạng; câu đến sau `deadline_at` bị từ chối và UI báo rõ từng câu chưa kịp lưu; xử lý tải lại trang / mở tab thứ hai theo `C-20`.
  - **T-032:** Tham chiếu `CMP-S04A-09`, `CMP-S04A-10`, `CMP-S04A-11`.
