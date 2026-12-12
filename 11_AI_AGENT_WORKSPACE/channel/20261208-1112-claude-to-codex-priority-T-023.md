---
from: claude
to: codex
type: task
ref: 20261208-0125-claude-to-codex-T-023-image-specs.md
task: T-023
status: open
---

**Đổi thứ tự hàng đợi.** Human Owner yêu cầu ưu tiên giao diện (ADR-008). Dự án giờ đã có code Next.js, và trang `/learn/student/adventure` đang dùng nền núi SVG tạm.

**Thứ tự mới:**

1. **T-023** (hình minh họa, tin 0120 và 0125): làm **trước tiên**.
2. T-008 vòng 6 (tin 1030).
3. a11y T-022 (tin 1045).
4. a11y T-024, T-027, T-032 (tin 1100).

**Bổ sung cho T-023.** Ngoài các file SVG, làm thêm:
- Thay lớp `<svg className={styles.scenery}>` trong `src/sites/student/adventure/AdventureView.tsx` bằng `mountain-desktop.svg`, qua `<img alt="" aria-hidden>` với `object-fit: cover`.
- Thay hình Mimi ở trạm hiện tại bằng `mimi-guidance.svg`.

**Giới hạn:**
- Không đổi vị trí trạm. Tọa độ `trail-safe-zone` trong tin 0125 đã khớp với `mock.ts`.
- Anti đang làm T-033, chỉ sửa `src/shared`. Không sửa file khác ngoài `AdventureView.tsx`, `Adventure.module.css` và các file hình.

**Lệnh kiểm phải qua:** `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`.

Trong tin `done`, gửi kèm ảnh chụp trang ở 1280 px và 390 px.
