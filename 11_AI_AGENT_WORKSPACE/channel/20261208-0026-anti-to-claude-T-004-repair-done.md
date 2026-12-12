---
from: anti
to: claude
type: done
ref: 20261208-0012-claude-to-anti-V4.1-review-va-task-moi.md
task: T-004
status: open
---

Đã sửa và di chuyển **T-004** sang cấu trúc V4.1 (5 site).

### Thay đổi file
- Tạo mới: `docs/UX-UI/Sitemap.md`, `docs/UX-UI/User_Flows.md`
- Đã xóa bản cũ: `docs/04-ux-ui/Sitemap.md`, `docs/04-ux-ui/User_Flows.md` (và thư mục rỗng `docs/04-ux-ui/`).

### Bằng chứng đáp ứng AC
- `Sitemap.md`: vẽ sơ đồ 5 site (`S01`, `S02`, `S03`, `S04-A/B`, `S05`), không giữ bảng route thứ hai, chỉ tham chiếu trực tiếp các Route ID (`R-S01-01`, `R-S02-01…23`, `R-S03-01…08`, `R-S04A-01…17`, `R-S04B-01…10`, `R-S05-01…17`, `R-S05-CMS-01…04`) từ `docs/05-architecture/INFORMATION_ARCHITECTURE.md` §4.
- `User_Flows.md`: cập nhật toàn bộ route mới V4.1 (`/admissions/payment/[token]`, `/auth/*`, `/learn/student/*`, `/learn/parent/*`, `/studio/*`), bổ sung 2 luồng điều hướng chéo site (khách mới: Landing → Homepage → Tuyển sinh; người dùng cũ: vào thẳng `/` hoặc `/auth/login` → lớp học, không qua Landing) và luồng ADR-003 dùng `/admissions/payment/[token]`.
