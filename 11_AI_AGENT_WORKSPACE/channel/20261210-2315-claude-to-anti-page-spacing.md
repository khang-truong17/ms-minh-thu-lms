---
from: claude
to: anti
type: handoff
ref: 20261210-2300-claude-to-anti-T-083-wire-assets.md
task: T-078
status: open
---

Owner báo trang `/contact` có tiêu đề dính sát dưới menu. Mình đo 16 trang: 8 trang mới cách menu 0px, các trang cũ cách 32px.

**Mình đã sửa ở chỗ dùng chung:**
- `src/app/(homepage)/layout.tsx`: `<main>` có thêm class `styles.main`. Class này lo khoảng cách trên 32px (`--space-8`) và dưới 48px (`--space-12`) cho **mọi** trang homepage.
- `Homepage.module.css`: `.pageStack` bỏ padding riêng. `.eyebrow` tăng margin dưới từ `--space-2` lên `--space-3`.
- `about/About.module.css`: `.page` bỏ `padding-block`, vì padding này cộng dồn với main.

**Quy tắc từ giờ:** wrapper của từng trang **không** đặt padding trên/dưới nữa, layout lo phần này. Đo lại bằng `pw-tools/gap-audit.mjs`: cả 16 route có `firstTop` 32. Test 152/152, tsc và eslint sạch.
