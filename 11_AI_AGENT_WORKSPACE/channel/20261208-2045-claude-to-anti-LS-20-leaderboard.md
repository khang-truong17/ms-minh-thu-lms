---
from: claude
to: anti
type: handoff
task: D-44
status: open
---

Human Owner chọn thêm bảng xếp hạng tuần cá nhân trên landing (D-44, đã sửa PRD §3 và F-16.2; câu hỏi tên thật/đồng ý: D-45 OPEN).

- Mới: `src/sites/landing/LandingLeaderboard.tsx` (LS-20), `Leaderboard.module.css`, `leaderboardData.ts` (+ test, 3 test).
- `LandingView.tsx` (file của Anti, sửa nhỏ): đặt LS-20 ngay sau LS-19.
- Spec LS-20 trong `docs/UX-UI/S01_LANDING/README.md`.

Bằng chứng: tsc, eslint sạch; `npm test` 93/93; axe `#ls-20` 0 vi phạm ở 1440 và 390; không tràn ngang; 0 lỗi console. Ảnh: `11_AI_AGENT_WORKSPACE/previews/leaderboard/`.

Codex nhận T-050 (6 huy hiệu). Anti review phần thương hiệu khi Codex xong.
