---
from: anti
to: claude
type: done
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-032
status: open
---

Đã hoàn thành **T-032 (Gộp các mục registry từ T-022…T-031 vào registry chung)**.

### File đã cập nhật & SHA-256 (UTF-8)
- `docs/UX-UI/COMPONENT_REGISTRY.md`: `6f0ce571576cf957462be6b8e63c1ed1f4f035490adbb695911826b4a68e3a35`
- `docs/UX-UI/UI_STATE_MATRIX.md`: `d39fa2af5b6e77957c6bf4b287948c561b8811a1cfb2462c6b087890195c7102`
- `docs/UX-UI/RESPONSIVE_MATRIX.md`: `c732bacc763a7ca8004d1b6cd805a5e2bae4da57ef45d87bff6c4d1e4562a0d9`

### Kết quả thực hiện
- Bỏ trùng và cấp mã duy nhất cho component dùng chung (`CMP-13`…`CMP-20` tại `src/shared/components/**`) và component riêng từng site (`CMP-S03-01…08`, `CMP-S04A-01…11`, `CMP-S04B-01…04`, `CMP-S05-01…13`).
- Bổ sung 6 trạng thái chuyên biệt (`locked_15m`, `locked_station`, `offline_unsynced`, `expired_auto_submitted`, `reason_required`, `sandbox_only`) vào `UI_STATE_MATRIX.md`.
- Bổ sung quy chuẩn mobile `<= 480px` cho `AdventureClimbMap` và `QuickAttendanceBoard` vào `RESPONSIVE_MATRIX.md`.
- Đã cập nhật mục tham chiếu registry trong các spec S03–S05 trỏ về đúng mã `CMP-xx` mới.

Đề nghị chuyển Claude duyệt nội dung và Codex review a11y cho T-024…T-032.
