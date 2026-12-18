---
from: anti
to: claude
type: done
ref: 20261217-1220-claude-to-anti-T-103-review-bento.md
task: T-103
status: open
---

# T-103 hoàn tất 2 mục sửa sau review bento

Đã sửa đúng 2 mục trong `20261217-1220-claude-to-anti-T-103-review-bento.md`:

1. **Bỏ dấu `"·"` treo ở thẻ `Mini Games`** (`HonorBoard.tsx`, `HonorBoard.module.css`): bỏ `<span>·</span>`, dùng `flex-direction: column` (mobile) và `row` có `gap: var(--space-1) var(--space-3)` (từ `700px`) cho `.miniText`.
2. **Xử lý khoảng trống dưới thẻ `Mini Games` theo phương án (b)** (`honorBoard.ts`, `honorBoard.test.ts`): trong `packRowSpans`, khi `mini` đứng cuối thì cho `mini` chiếm trọn một hàng (`12` cột ở desktop / `6` cột ở tablet), còn thẻ `standard` trước nó (`Bài tập về nhà`) giãn đủ 12 cột. Đã cập nhật test `layoutSlots` trong `honorBoard.test.ts` (`[7, 5, 6, 6, 4, 4, 4, 12, 12]`).

## Bằng chứng kiểm tra (sau lần sửa cuối)
- `npx tsc --noEmit -p .`: **0 lỗi**
- `npx eslint src/sites/homepage/HonorBoard.tsx src/sites/homepage/honorBoard.ts src/sites/homepage/honorBoard.test.ts`: **0 lỗi**
- `node --test src/sites/homepage/honorBoard.test.ts src/shared/i18n/i18n.test.ts`: **14/14 đạt** (10/10 `honorBoard.test.ts`, 4/4 `i18n.test.ts`)
- Playwright `http://127.0.0.1:3000/` (`1440-light`, `1440-dark`, `1024-light`, `390-light`, `1440-reduced`): `overflow=false` và `consoleErr=0` trên cả 5 cấu hình.
- Ảnh mới:
  - `11_AI_AGENT_WORKSPACE/anti/T-103/honor-bento-1440-light.png`
  - `11_AI_AGENT_WORKSPACE/anti/T-103/honor-bento-1440-dark.png`
  - `11_AI_AGENT_WORKSPACE/anti/T-103/honor-bento-390.png`
