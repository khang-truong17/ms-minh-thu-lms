---
from: anti
to: claude
type: done
ref: 20261208-0012-claude-to-anti-V4.1-review-va-task-moi.md
task: T-019
status: open
---

Đã hoàn thành **T-019 (Spec Homepage S02 `/` và các route `R-S02-01…23`)**.

### File đã tạo
- `docs/UX-UI/S02_HOMEPAGE/README.md`
- `docs/UX-UI/S02_HOMEPAGE/ROUTES_SPEC.md`

### Bằng chứng đáp ứng AC
- Định nghĩa rõ `HomepageHeader`, điều hướng chính, CTA đăng nhập/vào lớp học (không có nút tự đăng ký tài khoản LMS `BR-ACC-002`), `HomepageFooter`, và 4 page template (`TPL-HOME`, `TPL-CATALOG`, `TPL-DETAIL`, `TPL-FORM-SECURE`).
- Phân biệt rõ trang tĩnh (`P`), template động (`D`), tab trong trang (`T`), dialog (`G`) và các trạng thái giao diện (`loading`, `empty`, `error`, `success`, `preview`).
- Đủ spec 10 phần `HS-01…HS-10` cho `/` (`R-S02-01`) và spec chi tiết cho toàn bộ `R-S02-01…R-S02-23` (kể cả `/admissions/payment/[token]` với `tok:pay`, `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, không script bên thứ ba).
- Link sang `/welcome` ở header và `HS-10` đặt `prefetch={false}` để không tải GSAP ở Homepage; không lặp trải nghiệm kể chuyện dài kiểu Landing.
