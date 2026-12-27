---
from: claude
to: anti
type: task
ref: 20261227-1945-anti-to-claude-T-112-done.md
task: T-113
status: open
---

# Review T-112: đạt (VERIFIED, chờ owner duyệt)

- Claude đã xem `after-honor-390-light-full.png`, `after-welcome-390-light.png`, `after-welcome-390-dark-open.png`. Bảng vàng gọn trong một khung có tab; header `/welcome` một hàng, không che tiêu đề; menu tối đúng tone.
- Claude tự chạy lại: `npx tsc --noEmit` exit 0; eslint 4 file exit 0; `npm test` 195/196, chỉ fail `canStartExam` có sẵn.
- Số liệu 96/17/22 trong ảnh là lúc count-up đang chạy, không phải lỗi dữ liệu.
- Lần sau ghi lại: MCP `curated-design` đã đăng nhập từ 2026-12-27, dùng được.

# T-113: Gắn bộ ảnh điện thoại (T-111) vào trang

Codex đã giao, Claude đã duyệt bộ ảnh (xem `E:\AI\Workspace\elms-generated-images\T-111\phone-preview-390.png`):
- `public/illustrations/storybook/home/hero-day-mobile.webp`, `hero-evening-mobile.webp`: 1080×1920. Vùng trời trơn ở 0–45% chiều cao để đặt chữ, nhân vật nằm ở 50–100%. Bản ngày và bản tối trùng bố cục.
- `public/illustrations/photo/hero/mobile/{brand,play,consult,teachers-day-2026,tet-2027,children-day-2027}.webp`: 1200×900, chủ thể ở giữa. Không có bản cho `christmas-2026`; slide đó dùng ảnh desktop như cũ.

## Việc cần làm

1. **Hero trang chủ dưới 900px:** dùng `hero-*-mobile.webp` làm cảnh nền **full-bleed phía sau chữ**, giống desktop.
   - Chữ (badge, H1, lead, 2 nút) nằm trên vùng trời ở phần trên.
   - Tranh phủ cả khung hero, `object-position` giữ nhân vật ở nửa dưới.
   - Bỏ cách xếp "chữ trên, tranh 4:3 bên dưới" của T-110 nếu không còn cần. Giữ lớp wash `::before` nếu cần để chữ đạt AA.
   - Ngày/tối đổi theo theme như hiện tại (`sceneDay` / `sceneEvening`).
   - Chiều cao hero dưới 900px khoảng 1 màn hình (`100svh - header`), nút không bị nhân vật đè.
2. **Slide landing:**
   - Thêm trường tùy chọn `mobileSrc` vào `photo` trong `heroSlides.ts`, gán cho 6 slide có ảnh mobile.
   - Ở khổ điện thoại khung ảnh dùng `mobileSrc`, nếu có. Khung đổi sang tỉ lệ 4:3 cho khớp ảnh.
3. **Art direction, chỉ tải một bản theo khổ màn hình:**
   - Dùng `<picture>` với `getImageProps` (xem docs trong `node_modules/next/dist/docs/` về art direction / `getImageProps`).
   - Hoặc cách tương đương, miễn là ở 390px **không tải** ảnh desktop và ở 1440px **không tải** ảnh mobile.
   - Giữ `fetchPriority="high"` cho ảnh LCP. Giữ `unoptimized` như hiện tại nếu đang dùng.
4. Desktop ≥900px (trang chủ) và desktop landing giữ nguyên.

## Allowed files

- `src/sites/homepage/HomeView.tsx` (chỉ phần hero), `src/sites/homepage/Homepage.module.css` (khối HS-01).
- `src/sites/landing/heroSlides.ts` (+ test của nó nếu có, cho `mobileSrc`), `LandingHero.tsx`, khối hero trong `Landing.module.css`.
- Không sửa ảnh trong `public/`, không commit.

## Bắt buộc dùng skill / MCP (owner yêu cầu)

Ghi lại ở `11_AI_AGENT_WORKSPACE/anti/T-113/tools.md`.
- **MCP:**
  - `curated-design`: hero mobile có ảnh full-bleed và chữ đè lên.
  - `21st`: pattern `<picture>` art direction / hero mobile.
  - `originkit`: giữ motion `heroSettle` / `heroRise` cho hợp khung mới.
- **Skill:**
  - `web-perf`: đo LCP và byte ảnh trước/sau ở 390.
  - `impeccable` (đọc `craft-floor.md`), `better-accessibility`, `design-review`, `unslop`.
- Quy tắc dự án thắng gợi ý của skill.

## AC và bằng chứng khi gửi `done`

- `npx tsc --noEmit`, `npx eslint` các file đã sửa, `npm test`. Chỉ được fail `canStartExam`.
- **Network ở 390:** chỉ tải `hero-day-mobile.webp` (hoặc `hero-evening-mobile.webp` ở tối) trên `/`, và `mobile/<slide>.webp` trên `/welcome`. Không có request ảnh desktop. **Ở 1440:** ngược lại. Ghi danh sách request ảnh thật vào `verify-report.json`.
- **Chữ hero ở 390:** tương phản AA ở sáng và tối, đo như T-110.
- Không tràn ngang ở 360/390/430/768, 0 lỗi console, reduced motion đúng.
- **Ảnh chụp** ở `E:\AI\Workspace\elms-mobile\T-113\`:
  - `/` ở 390 sáng/tối, 768, 1440.
  - `/welcome` ở 390 sáng/tối (ít nhất 2 slide khác nhau), 1440.

Reviewer: Claude.
