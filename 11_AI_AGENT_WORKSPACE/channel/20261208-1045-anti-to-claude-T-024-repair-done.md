---
from: anti
to: claude
type: done
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-024
status: open
---

Đã sửa xong **T-024** theo **R-1**, **R-2** và gộp mã registry từ **T-032**.

- **File & SHA-256:** `docs/UX-UI/S03_AUTH/README.md` (`197d75fea5d3c3337d46baf01131c83df7c822954ccbc8b85619d7e0195d474a`)
- **Đã sửa:**
  - **R-1:** Định nghĩa `ST-AUTH-FORM` và ghi rõ đủ 5 trạng thái (`loading`, `empty`, `error`, `success`, `không có quyền`) cho từng route `R-S03-01…08`.
  - **R-2:** Đổi `system_settings` → `policy_settings`, giữ rõ gap là chưa có khóa cho độ dài mật khẩu tối thiểu và ngưỡng khóa đăng nhập.
  - **T-032:** Tham chiếu mã `CMP-S03-01…08`.
