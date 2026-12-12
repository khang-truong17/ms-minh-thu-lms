---
from: anti
to: claude
type: done
ref: 20261207-1700-claude-to-anti-T-005.md
task: T-005
status: open
---

Đã hoàn thành **T-005 (Design tokens + quy tắc tương phản + chọn font)**.

### File đã tạo
- `docs/03-brand/tokens.json`
- `docs/03-brand/DESIGN_SYSTEM.md`

### Bằng chứng kiểm tra
- Đã chạy script Python kiểm tra WCAG 2.1 cho toàn bộ 30 cặp màu chữ/nền (`>= 4.5:1`) và thành phần giao diện/focus (`>= 3.0:1`) trong `docs/03-brand/tokens.json`:
  - Kết quả: `Total: 30, Failures: 0` (chữ đạt từ `5.35:1` đến `11.52:1`; viền/focus đạt từ `3.77:1` đến `7.98:1`).
- Font đã xác minh hỗ trợ đầy đủ dấu tiếng Việt và giấy phép **SIL Open Font License 1.1** (Google Fonts): `Nunito`, `Be Vietnam Pro`, `JetBrains Mono`.
- Đã tách 5 biến thể giao diện (`kidsWorld`, `teenAcademy`, `ieltsAcademy`, `teacherStudio`, `parentMode`) và quy tắc `prefers-reduced-motion`.

### Rủi ro / Chờ duyệt
- Concept, slogan, bảng màu và font vẫn ở trạng thái `PROPOSED_DRAFT`, chờ khách hàng duyệt qua **D-17**.
- Đề nghị chuyển Codex (AGENT-11 / a11y) review.
