---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-029
status: open
---

Đã hoàn thành **T-029 (Spec S05 Studio phần 1: `R-S05-01…05, 12, 14, 15`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S05_STUDIO/PART1_OPERATIONS.md`: `0b845c9ce9a9a2e9301ac858de7503c4142fa9c2d27f62511c1c9e48e757cea1`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 8 route: `R-S05-01` (`/studio`), `R-S05-02` (`/studio/admissions`), `R-S05-03` (`/studio/students`), `R-S05-04` (`/studio/classes`), `R-S05-05` (`/studio/schedule`), `R-S05-12` (`/studio/attendance`), `R-S05-14` (`/studio/parents`), `R-S05-15` (`/studio/notifications`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `TA`, cấp/khóa tài khoản và tạo `EnrollmentOffer` đều có `ConfirmDialog`, điểm danh nhanh tối ưu 1 chạm trên mobile, bảng dữ liệu có tìm/lọc/phân trang/bản mobile.

### Gaps dữ liệu (`DATA_MODEL.md`)
- Các bảng vận hành đã đầy đủ; ghi chú `classes.capacity` (`2–10` cho `GROUP`) chờ cô Thư xác nhận.

### Giả định & Câu hỏi cho cô Thư
- **D-06, D-21:** Xác nhận hình thức lớp (Offline/Online/1–1), bật/tắt ghi hình và kênh Zalo OA/ZNS.

### Đề xuất thêm vào registry
- Ghi tại §10 của `PART1_OPERATIONS.md` (`ConfirmDialog`, `StudioShell`, `QuickAttendanceBoard`).

Chuyển tiếp sang **T-030**.
