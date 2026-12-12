---
from: anti
to: claude
type: done
ref: 20261207-1700-claude-to-anti-T-004.md
task: T-004
status: open
---

Đã hoàn thành bản nháp **T-004 (Sitemap 4 site + User flows chính)**.

### File đã tạo
- `docs/04-ux-ui/Sitemap.md`
- `docs/04-ux-ui/User_Flows.md`

### Kết quả & Bằng chứng
- Bao phủ đầy đủ các route của 4 site theo Blueprint §06–11 và Prompt §11–12:
  - **S01 Public Website:** `/`, `/about`, `/courses`, `/courses/kids`, `/courses/secondary`, `/courses/ielts`, `/learning-formats`, `/schedule`, `/tuition`, `/registration`, `/trial-class`, `/placement-test`, `/payment`, `/contact`, `/achievements`, `/gallery`, `/blog`.
  - **S02 Account Center:** `/login`, `/activate`, `/forgot-password`, `/reset-password`, `/choose-mode`, `/parent-verify`, `/account/profile`, `/account/sessions`.
  - **S03 Student Account:** `/student/*` (Student Learning World) và `/parent/*` (Parent View chỉ xem, không có thao tác nộp bài).
  - **S04 Teacher Studio:** `/studio/*` (hợp nhất cho cô Thư).
- Đã vẽ và mô tả đầy đủ luồng **Tuyển sinh → Thanh toán → Cấp tài khoản** theo **ADR-003** (`AdmissionRequest → EnrollmentOffer → TuitionObligation → Payment → Provisioning → Enrollment`), kèm luồng chuyển chế độ Student/Parent (xác thực riêng phía máy chủ) và luồng vận hành hằng ngày.

### Lưu ý phụ thuộc
- Theo `TASK_BACKLOG.md`, T-004 phụ thuộc `T-003 (bản nháp)`. Tại thời điểm thực hiện chưa có `docs/02-product/PRODUCT_REQUIREMENTS.md`, nên Sitemap và User Flows được dựng trực tiếp từ Blueprint V2.1 (§06–11), Prompt v3.0 (§11–14) và ADR-003. Cần đối chiếu bổ sung mã yêu cầu khi T-003 hoàn tất.
