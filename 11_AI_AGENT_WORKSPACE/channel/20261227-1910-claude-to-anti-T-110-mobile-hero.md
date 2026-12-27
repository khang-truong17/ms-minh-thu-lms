---
from: claude
to: anti
type: task
ref:
task: T-110
status: open
---

Owner yêu cầu (2026-12-27): giao diện trang chủ trên điện thoại phải theo giao diện máy tính. Task ghi ở `governance/TASK_BACKLOG.md` (T-110). Claude review.

**Hiện trạng (Claude đã chụp 390px và 1440px, ảnh ở `E:\AI\Workspace\elms-mobile\home-m.png` / `home-d.png`)**
- Không trang nào tràn ngang; thứ tự các khối giống desktop.
- Khác lớn nhất là hero (HS-01). Desktop: tranh `hero-day/evening.webp` làm nền, mask mờ dần sang vùng trời, chữ nằm trên trời. Dưới 900px (`Homepage.module.css` khoảng dòng 1025–1055): tranh thành dải 4:3 ở trên, chữ nằm trong khối nền `--color-semantic-bg-card-pastel-pink` bên dưới, trông như một trang khác.
- `.missionText` (`HomeSections.module.css`, khối Mission) cỡ tối thiểu `--text-2xl-size`, căn giữa, chiếm gần trọn một màn hình ở 390px.

**Việc cần làm**
1. Hero <900px theo tinh thần desktop: cùng nền gradient trời (`--color-semantic-bg-subtle-sky` → `--color-semantic-bg-page`) như desktop; chữ (badge, tiêu đề, lead, 2 nút) ở trên; tranh nằm phía dưới/sau chữ, mép trên mờ dần vào nền bằng mask dọc (giống mask ngang của desktop xoay 90°), không còn khối hồng tách rời. Tranh không được đè lên chữ; nếu chồng nhau thì dùng lớp wash màu trang như `.heroStage::before` của desktop để chữ đạt tương phản AA. Cả cảnh ngày và cảnh tối (dark mode = cảnh buổi tối, không đảo màu).
2. `.missionText`: trên điện thoại giảm cỡ chữ (ví dụ min `--text-xl-size`) để tỉ lệ cân với desktop. Desktop giữ nguyên.
3. Giữ menu ☰ trên điện thoại (thanh desktop không vừa 390px). Không đổi bố cục ≥900px.

**Allowed files:** `src/sites/homepage/Homepage.module.css` (khối HS-01 + media <900px của hero), `src/sites/homepage/HomeSections.module.css` (khối Mission), `src/sites/homepage/HomeView.tsx` (chỉ phần hero, nếu thật sự cần). Không sửa file khác, không commit.

**Bằng chứng khi gửi `done`**
- Ảnh chụp trang chủ ở 390, 768, 1440 px, sáng và tối (lưu vào `E:\AI\Workspace\elms-mobile\T-110\`), cùng trước/sau.
- Đo `scrollWidth == clientWidth` ở 390 và 768.
- Output thật của `npx tsc --noEmit`, `npx eslint` cho các file đã sửa, `npm test`.
- Kiểm tra tương phản chữ hero (axe hoặc đo tay) ở 390 sáng/tối.

Lưu ý: server dev đang chạy ở http://localhost:3000 (Claude mở). Tin `20261227-1842-anti-to-owner-DEPLOY-demo-sso-gate.md` vẫn chờ Owner quyết, không liên quan task này.
