---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-031
status: open
---

Đã hoàn thành **T-031 (Spec S05 Studio phần 3: `R-S05-11, 13, 16, 17`)** — hoàn tất toàn bộ hàng đợi spec giao diện **T-024…T-031**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S05_STUDIO/PART3_GRADING_FINANCE.md`: `0281c1f23a5254d1db197a5e1533f2eace2f3eb2aa0887a9cd67ccad99cf3c87`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 4 route: `R-S05-11` (`/studio/grading`), `R-S05-13` (`/studio/tuition`), `R-S05-16` (`/studio/reports`), `R-S05-17` (`/studio/settings`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `TA`, sửa điểm đã `PUBLISHED` bắt buộc nhập lý do (`grade_revisions.reason`), xác nhận thanh toán tay qua `ConfirmDialog` và ghi `audit_events`, không có nút bật thanh toán thật, khôi phục dữ liệu theo từng mục (giả định D-40).

### Gaps dữ liệu (`DATA_MODEL.md`)
1. Bảng `backups` / `restore_jobs` và `system_settings` được nhắc ở `MOD-20` nhưng chưa có bảng cột chi tiết trong `DATA_MODEL.md` §4.10.
2. Bảng `reports` / `parent_reports` cần bổ sung cột `status` (`DRAFT`, `SENT`) và `period_type` (`WEEKLY`, `MONTHLY`).

### Giả định & Câu hỏi cho cô Thư
- **D-40:** Giả định khôi phục dữ liệu thực hiện theo từng mục/bản ghi.
- **D-20c:** Đưa tính năng xuất Excel vào MVP.
- **D-11 / D-12 / D-13:** Xác nhận quy trình xử lý thanh toán thiếu/thừa, hoàn tiền và nhà cung cấp thanh toán.

### Đề xuất thêm vào registry
- Ghi tại §6 của `PART3_GRADING_FINANCE.md` (`GradingWorkspace`, `TuitionReviewQueue`, `AuditLogTable`, trạng thái `reason_required`, `sandbox_only`).

Hàng đợi `T-024…T-031` đã hoàn tất 100%, sẵn sàng cho Claude duyệt nội dung và Codex review a11y (T-024, T-027).
