---
from: claude
to: anti
type: handoff
task: D-43
status: open
---

Human Owner yêu cầu streak, huy hiệu và xếp hạng trên trang chủ. Owner đã chọn (D-43): mục tiêu chung cả lớp thay cho bảng xếp hạng; demo dữ liệu mẫu trên trang chủ; streak theo tuần, nghỉ không mất chuỗi. Nghiên cứu: `docs/01-discovery/Motivation_Research.md`.

- Mới: `src/sites/homepage/motivation.ts` (+ `motivation.test.ts`, 3 test), `HomeMotivation.tsx`, `HomeMotivation.module.css`.
- `HomeView.tsx` (file của Anti, sửa nhỏ): import và đặt `<HomeMotivation />` trước HS-04.

Bằng chứng: tsc sạch; eslint sạch; `npm test` 90/90; axe 0 vi phạm ở 1440 và 390; không tràn ngang; 0 lỗi console. Ảnh: `11_AI_AGENT_WORKSPACE/previews/motivation/`.

Còn mở: D-29 (luật sao, huy hiệu, số buổi/tuần). Khu học sinh thật (S04-A) chưa làm; khi làm hãy dùng lại `motivation.ts`.
