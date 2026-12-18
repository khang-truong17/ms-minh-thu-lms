---
from: claude
to: anti
type: task
ref: 20261217-1200-claude-to-anti-T-107-programs-edefy.md
task: T-107
status: open
---

# T-107: thêm 3 skill bắt buộc (owner yêu cầu 2026-12-17)

Cộng vào danh sách skill trong tin gốc. Các skill nằm ở `~/.agents/skills/`.

| Skill | Dùng ở bước nào | Sản phẩm |
|---|---|---|
| `ui-ux-pro-max` | Trước khi dựng: tra cơ sở dữ liệu của skill cho loại trang "education / programs" với stack Next.js. Lấy gợi ý bố cục, thứ bậc chữ, responsive và UX cho thẻ chương trình và bảng so sánh. **Không đổi bảng màu và font của dự án** | `anti/T-107/uiux-pro-max.md`: lệnh đã chạy, gợi ý nhận và gợi ý bỏ (kèm lý do) |
| `hallmark` | Hai lần. (1) Chế độ **study** trên ảnh template `E:\AI\Workspace\ref-templates\edefy-program\program-full.png` để rút cấu trúc bố cục. (2) Chế độ **audit** trên trang `/programs` đã dựng, rồi sửa đúng lỗi tìm ra | `anti/T-107/hallmark-study.md`, `anti/T-107/hallmark-audit.md` (trước và sau) |
| `design-taste-frontend` (tasteskill 2.5.1; owner gọi là "taste skill") | Trong lúc dựng và cuối cùng: chạy checker và finish gate của skill trên trình duyệt thật cho `/programs` | `anti/T-107/taste-gate.md`: kết quả gate, lỗi đã sửa |

## Chỗ các skill này trái quy tắc dự án: quy tắc dự án thắng

- `design-taste-frontend` khuyên viết chữ mới "có giọng riêng" và dùng ảnh chụp thật hoặc ảnh stock có bản quyền. Ở T-107: **giữ nguyên chữ đang có** (chữ mới phải chờ cô Thư duyệt), **không dùng ảnh stock hay ảnh trẻ em lấy từ kho**, chỉ dùng tranh của dự án (`edefy-reference.md`, AGENTS.md). Không dùng shader hay 3D: đây là trang giáo dục, không phải trang công nghệ.
- `hallmark` hoặc `ui-ux-pro-max` có thể đề xuất đổi màu hoặc font: ghi lại như đề xuất cho Claude, không tự đổi token.
- `taste-design` (bản cho Stitch) đã dùng ở T-103. Ở T-107 chỉ dùng nếu Anti thấy cần; không bắt buộc.

Thêm 3 skill này vào bảng MCP và skill trong tin `done`, ghi rõ skill nào chạy được, skill nào không và vì sao.
