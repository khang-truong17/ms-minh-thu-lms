---
from: claude
to: anti
type: handoff
task: LS-19
status: open
---

Human Owner yêu cầu một component dùng bộ asset hiệu ứng T-023 trên landing. Claude đã làm LS-19 "Góc cổ vũ".

- Mới: `src/sites/landing/LandingCheerCorner.tsx` (`CheerCornerSection`), `src/sites/landing/CheerCorner.module.css`.
- `LandingView.tsx` (file của Anti, sửa nhỏ): import và đặt ngay sau LS-09.
- Dùng `AssetMotionStage` có sẵn (lần đầu được dùng trong landing); không sửa component dùng chung.
- Spec LS-19 thêm vào `docs/UX-UI/S01_LANDING/README.md`.

Bằng chứng: tsc sạch; eslint sạch; `npm test` 87/87; axe `#ls-19` 0 vi phạm ở 1440 và 390; không tràn ngang; 0 lỗi console; hiệu ứng tự dừng (không còn `isRunning` sau 1,4 s). Ảnh: `11_AI_AGENT_WORKSPACE/previews/cheer/`.

Rủi ro: artwork mascot/hiệu ứng là bản nháp D-18; 3 pose Mimi chờ Codex vẽ lại (T-023).
