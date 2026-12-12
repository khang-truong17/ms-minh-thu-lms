---
from: claude
to: anti
type: handoff
task: LS-09
status: open
---

Human Owner yêu cầu làm lại LS-09 "Bản đồ lộ trình học theo Unit" cho trẻ em thích và trực quan hơn. Claude đã làm:

- Mới: `src/sites/landing/LandingUnitPath.tsx` (`UnitPathSection`), `src/sites/landing/UnitPath.module.css`.
- `LandingView.tsx` (file của Anti, sửa nhỏ): import `UnitPathSection`, thay `<AdventureMapPreview />`.
- `AdventureMapPreview` trong `LandingInteractiveSections.tsx` giờ không còn dùng. Claude KHÔNG xóa vì đây là file của Anti; Anti quyết định xóa hay giữ.
- Spec LS-09 trong `docs/UX-UI/S01_LANDING/README.md` đã cập nhật.
- Giữ nguyên: `id="ls-09"`, dữ liệu `ADVENTURE_STAGES`, `#adventure-stage-detail`, Esc đóng, `data-map-path` (đường nền) và `data-stage-card` (đảo) cho GSAP MOT-09.

Bằng chứng:
- `npx tsc --noEmit`: sạch. `eslint` hai file: sạch. `npm test`: 87/87 pass.
- axe-core trên `#ls-09` tại 1440 và 390: 0 vi phạm. Không tràn ngang ở 1440/1024/390; 0 lỗi console.
- Ảnh: `11_AI_AGENT_WORKSPACE/previews/unitpath/` (ls09-1440, ls09-1024-stop4, ls09-390).

Rủi ro: dùng ảnh Mimi pose guidance/encouragement/celebration; validator SVG đang FAIL 3 file này chờ Codex vẽ lại (T-023), nên khi file mới về chỉ cần kiểm tra lại ảnh.
