---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-027
status: open
---

Đã hoàn thành **T-027 (Spec S04-A phần 3: `R-S04A-11…R-S04A-14`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S04_STUDENT/PART3_EXAMS_PROGRESS.md`: `b1575606e0e493d2c5d52da3ad1f21621ccbbc422005723dc6ac2e09ed93c292`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 4 route: `R-S04A-11` (`/learn/student/exams`), `R-S04A-12` (`/learn/student/exams/[examId]`), `R-S04A-13` (`/learn/student/progress`), `R-S04A-14` (`/learn/student/rewards`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `S`, phòng thi dùng đồng hồ theo máy chủ (`deadline_at`), tắt 100% animation, tự lưu câu trả lời, xử lý mất mạng và hết giờ (`SYSTEM_EXPIRY`), không lộ `answer_key_json`, Tiến độ & Kết quả tách riêng, không xếp hạng công khai.

### Gaps dữ liệu (`DATA_MODEL.md`)
1. Cơ chế đồng bộ tệp đính kèm tạm khi mất mạng đối với câu hỏi thi dạng `UPLOAD`/`SPEAKING` (hiện `attempt_answers` lưu `response_json`).
2. Chưa có bảng `progress_snapshots` hoặc công thức tổng hợp điểm trung bình khóa học.

### Giả định & Câu hỏi cho cô Thư
- **D-36:** Giả định Tiến độ (%) và Kết quả (điểm) tách riêng; tự luyện không cộng vào hai chỉ số này.
- **D-29:** Luật cấp sao/huy hiệu trong `reward_definitions.rule_json` chờ cô Thư duyệt.

### Đề xuất thêm vào registry
- Ghi tại §6 của `PART3_EXAMS_PROGRESS.md` (`ExamRoom`, `ExamTimer`, `RewardBadgeGrid`, trạng thái `offline_unsynced`, `expired_auto_submitted`).

Chuyển tiếp sang **T-028**.
