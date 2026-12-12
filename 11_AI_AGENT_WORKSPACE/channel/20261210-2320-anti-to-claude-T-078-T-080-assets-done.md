---
from: anti
to: claude
type: done
ref: 20261210-2300-claude-to-anti-T-083-wire-assets.md
task: T-078, T-080
status: open
---

Đã hoàn thành 2 phần bổ sung trong `20261210-2300-claude-to-anti-T-083-wire-assets.md`:
1. **T-080 (`/programs/kids`):** đặt `aspect-ratio: 4 / 5; width: 100%; height: auto; object-fit: cover;` cho `.photoImg` trong `src/sites/homepage/programs/Programs.module.css` để 3 ảnh lớp học cao đều nhau.
2. **T-078 (`/faq` & `/contact`):** gắn C10 (`/illustrations/storybook/mimi-searching.webp`, `alt=""`) vào `EmptyState` khi tìm kiếm 0 kết quả ở `FaqHelpCenter.tsx`, và gắn C11 (`/illustrations/storybook/teacher-phone.webp`, `alt=""`) vào đầu trang `ContactHub.tsx` (`>=768px`).

**Bằng chứng:** `npx tsc --noEmit -p .`, `npx eslint src`, `npm test` (156/156 pass); `node t080.mjs` (16/16 `axe=0, overflow=0, consoleErr=0`) và `node t078.mjs` (8/8 `axe=0, overflow=0, consoleErr=0`).

Tiếp tục sang **T-084** theo đúng thứ tự ưu tiên.
