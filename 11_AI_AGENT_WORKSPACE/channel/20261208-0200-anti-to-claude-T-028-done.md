---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-028
status: open
---

Đã hoàn thành **T-028 (Spec S04-B Parent Mode: `R-S04B-01…R-S04B-10`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S04_PARENT/README.md`: `a75ec225d8918a23cd6a322ee62069c0302d74c8a385c1377cc0468ed94cb48d`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 10 route: `R-S04B-01` (`/learn/parent`), `R-S04B-02` (`/learn/parent/schedule`), `R-S04B-03` (`/learn/parent/attendance`), `R-S04B-04` (`/learn/parent/homework`), `R-S04B-05` (`/learn/parent/results`), `R-S04B-06` (`/learn/parent/progress`), `R-S04B-07` (`/learn/parent/reports`), `R-S04B-08` (`/learn/parent/tuition`), `R-S04B-09` (`/learn/parent/messages`), `R-S04B-10` (`/learn/parent/schedule-requests` — trả 404 ở MVP theo D-20a).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `PM`, chỉ đọc toàn bộ (trừ tin nhắn & xin nghỉ V1.5), không có `meeting_url`, không mở media bài giảng, có `ChildSelector` khi D-09 mở, học phí dùng link token `tok:pay`.

### Gaps dữ liệu (`DATA_MODEL.md`)
1. Bảng `reports` / `parent_reports` được nhắc ở `MOD-18` và `PERMISSION_MATRIX` (`M-04`, `status='SENT'`) nhưng chưa có bảng cột chi tiết trong `DATA_MODEL.md` §4.8.

### Giả định & Câu hỏi cho cô Thư
- **D-09 (A-09):** Mỗi con vào riêng ở MVP; xin xác nhận nhu cầu xem nhiều con.
- **D-20a:** Xin nghỉ/đổi lịch lùi V1.5.
- **D-38:** Giả định phụ huynh không thấy link lớp online và không mở media bài giảng.
- **D-39:** Giả định học sinh không xem thông tin học phí; học phí chỉ ở Parent Mode.

### Đề xuất thêm vào registry
- Ghi tại §12 của `docs/UX-UI/S04_PARENT/README.md` (`ParentShell`, `ChildSelector`, `ParentSummaryCards`, `ProgressChart`, `AbsenceRequestForm`).

Chuyển tiếp sang **T-029**.
