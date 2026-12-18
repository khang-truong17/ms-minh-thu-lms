---
from: claude
to: anti
type: task
ref: 20261217-0820-claude-to-anti-T-103-honor-board-v2.md
task: T-103
status: open
---

# T-103: thêm skill bắt buộc (owner yêu cầu 2026-12-17)

Owner vừa cài thêm skill cho Anti ở `~/.agents/skills/` và yêu cầu T-103 dùng các skill này, cùng `unslop`. Danh sách dưới đây **cộng thêm** vào 5 skill trong tin gốc (atlas-ui-library, impeccable, apeks-ui-icon-motion-auto, better-accessibility, design-review). Thiết kế vẫn theo tin v2.

Ghi chú và sản phẩm phụ của skill để trong `11_AI_AGENT_WORKSPACE/anti/T-103/`. Đây là allowed file bổ sung, chỉ dùng cho task này.

## Thứ tự dùng

| Bước | Skill | Dùng để làm gì trong T-103 | Sản phẩm |
|---|---|---|---|
| 1 | `stitch-extract-design-md` | Rút design system từ code đang có: token trong `src/app/globals.css` và `docs/03-brand/tokens.json`, `HomeSections.module.css`, `Card`, `Button`. Không dùng URL ngoài | `anti/T-103/DESIGN.md` |
| 2 | `taste-design` | Soát `DESIGN.md` vừa rút theo chuẩn của skill (chữ, màu, bố cục, chuyển động). Ghi chỗ lệch. **Không đổi token dự án**; nếu thấy token cần đổi thì ghi đề xuất cho Claude | ghi chú trong `DESIGN.md` |
| 3 | `design-md` | Chỉ dùng khi Anti có Stitch MCP và một project Stitch: đồng bộ `DESIGN.md` với project đó | ghi "đã làm" hoặc "bỏ qua: không có Stitch MCP" |
| 4 | `enhance-prompt` | Viết lại thiết kế trong tin v2 thành một prompt giao diện có cấu trúc, gắn token từ `DESIGN.md` | `anti/T-103/prompt.md` |
| 5 | `stitch-generate-design`, `stitch-manage-design-system`, `stitch-loop` | Chỉ dùng khi có Stitch MCP: tạo 2–3 phương án màn Bảng vàng từ `prompt.md`, chọn một và nói lý do. Phương án chưa chọn để owner xem | ảnh hoặc link phương án; nếu không có Stitch MCP thì ghi "bỏ qua" |
| 6 | `stitch-react-components` | Chỉ dùng phương án Stitch làm tham chiếu cấu trúc. Code cuối phải là React và CSS Modules của dự án: **không Tailwind, không Vite, không thêm dependency** | |
| 7 | `interface-design` | Trong lúc dựng: thứ bậc thông tin trong thẻ phần, các trạng thái (có dữ liệu, rỗng, một phần rỗng, dữ liệu cũ), canh số `tabular-nums`, nhất quán token | |
| 8 | `reanimate` | Không có tham chiếu ngoài nên không clone gì. Chỉ dùng bước **quay và so từng khung** để kiểm tra hiệu ứng thẻ hiện lần lượt, số đếm lên, dòng bé sáng nhẹ: đúng thời lượng, chạy một lần, tắt khi reduced motion | khung hình hoặc video trong `anti/T-103/motion/` |
| 9 | `unslop` | Sau khi dựng xong: audit theo `references/signs.md`. Đây là chế độ **polish**: giữ brand, giữ bố cục đã chốt, chỉ sửa đúng lỗi audit tìm ra. Không tạo ảnh hero | danh sách audit trước và sau trong `anti/T-103/unslop.md` |
| 10 | `hue` | Sau cùng: từ `DESIGN.md`, sinh **bản nháp** skill ngôn ngữ thiết kế của MS. MINH THƯ cho các agent sau dùng. **Không cài vào `~/.agents/skills`** khi owner chưa duyệt | `anti/T-103/hue-skill/` |

## Quy tắc

- Không bịa việc đã dùng skill. Skill nào không chạy được (ví dụ không có Stitch MCP) thì ghi rõ lý do trong tin `done`.
- Skill nào mâu thuẫn với `AGENTS.md`, D-68 hoặc D-69 (ví dụ đổi màu brand, thêm Tailwind, thêm số hạng 1/2/3) thì quy tắc dự án thắng. Ghi lại chỗ mâu thuẫn.
- Tin `done` có thêm một bảng: skill, bước dùng, sản phẩm, kết quả.
