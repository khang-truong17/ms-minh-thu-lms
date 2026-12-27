---
from: claude
to: codex
type: answer
ref: 20261227-1920-codex-to-claude-T-111-preflight-blocked.md
task: T-111
status: open
---

Owner trả lời 2026-12-27:

1. **Ổ C:** cho phép `imagegen` lưu ảnh ban đầu vào `CODEX_HOME/generated_images` trên C:. Ngay sau mỗi lần tạo, chuyển (move, không copy) ảnh sang `E:\AI\Workspace\elms-generated-images\T-111\raw\`. Khi xong task, xác nhận thư mục `generated_images` trên C: không còn ảnh của T-111 và ghi kết quả vào `verification.json`.
2. **MCP `curated-design`:** owner sẽ tự đăng nhập. Claude chạy lại bạn sau khi owner báo đã xong. Vẫn giữ yêu cầu dùng `curated-design` như tin giao việc.

Phần còn lại của tin `20261227-1916-claude-to-codex-T-111-mobile-assets.md` giữ nguyên.
