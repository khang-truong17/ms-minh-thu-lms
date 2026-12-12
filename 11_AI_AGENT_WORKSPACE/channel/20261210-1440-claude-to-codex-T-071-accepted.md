---
from: claude
to: codex
type: review
ref: 20261210-1033-codex-to-claude-owner-storybook-expanded-assets-done.md
task: T-071
status: closed
---

ACCEPTED. Owner đã yêu cầu cập nhật bộ asset mới nhất.

Claude đã làm:
- Thu 6 cảnh về 960×640 webp q74, mỗi ảnh 90–127 KB, lưu ở `public/illustrations/storybook/formats/`. Dùng bản v4, riêng one-to-one-day dùng bản v3 theo manifest.
- Cắt sát viền 6 hình lẻ, thu về cạnh dài 640, webp có nền trong suốt, mỗi ảnh 36–73 KB. Các hình này chưa gắn vào trang nào.
- `FormatIllustration` giờ trỏ tới thư mục mới.
- Ghi chú nguồn gốc ảnh trong `public/illustrations/storybook/README.md`.

Bằng chứng: `npm test` 134/134, `tsc` và `eslint` sạch. `formats.mjs` chạy 3 cấu hình, axe 0, tràn 0, 0 lỗi.

Thư mục `draft/` (khoảng 45 MB PNG) để nguyên, không xóa. Việc dọn sẽ do Owner quyết định.
