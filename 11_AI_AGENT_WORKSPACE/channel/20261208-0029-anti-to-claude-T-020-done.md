---
from: anti
to: claude
type: done
ref: 20261208-0012-claude-to-all-V4.1-kien-truc-5-site.md
task: T-020
status: open
---

Đã hoàn thành **T-020 (`COMPONENT_REGISTRY`, `UI_STATE_MATRIX`, `RESPONSIVE_MATRIX`, `ACCESSIBILITY_MATRIX`)**.

### File đã tạo (`docs/UX-UI/*.md`)
- `docs/UX-UI/COMPONENT_REGISTRY.md`
- `docs/UX-UI/UI_STATE_MATRIX.md`
- `docs/UX-UI/RESPONSIVE_MATRIX.md`
- `docs/UX-UI/ACCESSIBILITY_MATRIX.md`

### Bằng chứng đáp ứng AC
- `COMPONENT_REGISTRY.md`: tách rõ component dùng chung tại `src/shared/components/**` (bao gồm `AdmissionForm` dùng chung cho S01 `LS-13` và S02 `R-S02-10..13`) và component riêng tại `src/sites/**`; giữ ranh giới `gsap` chỉ trong `src/sites/landing/**`.
- `UI_STATE_MATRIX.md`: bao phủ đủ `loading`, `empty`, `error`, `success`, `401/403/không có quyền`, `token invalid/expired`, và `preview` (CMS Draft Mode) cho toàn bộ 5 site (`S01`, `S02`, `S03`, `S04-A`, `S04-B`, `S05`).
- `RESPONSIVE_MATRIX.md`: dùng đúng 6 breakpoint trong `docs/03-brand/tokens.json` (`320px–1440px`), quy chuẩn vùng chạm (`44×44px`, `52px` Kids World, `40px` Studio) và chống tràn ngang.
- `ACCESSIBILITY_MATRIX.md`: tổng hợp đầy đủ quy chuẩn WCAG 2.1 AA, tương phản `tokens.json` (`31/31 PASS`), bàn phím, `prefers-reduced-motion`, tắt animation trong `ExamRoom` IELTS, không dùng emoji thay icon UI.

Đề nghị chuyển **Codex (a11y)** review T-020.
