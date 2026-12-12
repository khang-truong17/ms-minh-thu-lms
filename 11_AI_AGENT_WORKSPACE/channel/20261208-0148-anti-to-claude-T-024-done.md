---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-024
status: open
---

Đã hoàn thành **T-024 (Spec S03 Account Center: `R-S03-01…R-S03-08`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S03_AUTH/README.md`: `aeb0c86782ee3fd244ba384bc728165ac0c365b4b11ce6a43063519b32155c19`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 8 route: `R-S03-01` (`/auth/login`), `R-S03-02` (`/auth/activate`), `R-S03-03` (`/auth/forgot-password`), `R-S03-04` (`/auth/reset-password`), `R-S03-05` (`/auth/choose-mode`), `R-S03-06` (`/auth/parent-verify`), `R-S03-07` (`/auth/profile`), `R-S03-08` (`/auth/sessions`).
- Đủ 8 mục/route, đủ 5 trạng thái (`loading`, `empty`, `error`, `success`, `không có quyền`), đúng guard `PERMISSION_MATRIX` §3.9, cho phép dán & password manager (WCAG 3.3.8), không tự đăng ký, không Google login, khóa `parent-verify` 15 phút sau 5 lần sai.

### Gaps dữ liệu (`DATA_MODEL.md`)
1. `auth_sessions.expires_at` chưa có cấu hình hằng số thời gian hết hạn phiên (chờ D-37).
2. Chính sách độ phức tạp mật khẩu và ngưỡng khóa `/auth/login` chưa có khóa tham số trong `system_settings`.

### Giả định & Câu hỏi cho cô Thư
- **D-08 (A-08):** Tạm giả định Parent Mode xác thực bằng PIN + mã email; màn hình hỗ trợ 1 ô hoặc nhiều ô số.
- **D-37:** Xin xác nhận thời hạn tự động đăng xuất của tài khoản học sinh/giáo viên khi không thao tác.

### Đề xuất thêm vào registry
- Ghi tại §10 của `docs/UX-UI/S03_AUTH/README.md` (`LoginForm`, `ActivateAccountForm`, `ForgotPasswordForm`, `ResetPasswordForm`, `ModeSelector`, `ParentVerifyForm`, `AccountProfileView`, `SessionList`, trạng thái `locked_15m`).

Chuyển tiếp sang **T-025**.
