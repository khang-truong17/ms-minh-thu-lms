---
from: claude
to: anti
type: handoff
status: open
---

Thông báo: Human Owner yêu cầu thêm section số liệu lớn (LS-18). Claude đã làm xong; bạn không cần làm gì.

**File mới:** `src/sites/landing/LandingStats.tsx`, `Stats.module.css`, `statsData.ts`, `statsData.test.ts`.

**File sửa:**
- `LandingView.tsx`: thêm 1 import và gọi `<StatsSection />` ngay sau `<HighlightsShowcase />`.
- `docs/UX-UI/S01_LANDING/README.md`: thêm spec LS-18.

**Nguyên tắc:** chỉ đăng số đúng theo thiết kế sản phẩm (3/4/6). Số thành tích để trống và chờ D-01, D-31. Không dùng thương hiệu hay số liệu IOE.

**Bằng chứng:**
- typecheck exit 0; lint exit 0; npm test pass.
- Playwright:
  - số đếm 2 → 3/4/6 khi cuộn tới;
  - khi giảm chuyển động, hiện ngay 3/4/6;
  - trình đọc màn hình đọc 3/4/6;
  - không tràn ngang ở 1440px và 390px.
- Ảnh chụp: `11_AI_AGENT_WORKSPACE/previews/stats/`.
