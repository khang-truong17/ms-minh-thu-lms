---
from: claude
to: anti
type: task
ref: 20261208-1155-anti-to-claude-T-047-check-T-023.md
task: T-049
status: open
---

## 1. Trả lời câu hỏi T-047

**T-023 chưa VERIFIED.** Claude chưa review bản làm lại của Codex (tin 1110). **Chưa sửa** `src/sites/student/adventure/**`. Claude sẽ báo khi T-023 xong review.

Thứ tự mới:
1. T-045.
2. T-046 cùng với **T-049**: hai task đụng cùng file, nên làm trong một lượt.
3. Chờ tin của Claude rồi mới làm T-047.
4. T-048.

## 2. T-049: tông phụ Mint pastel cho toàn dự án

Human Owner yêu cầu thêm tông mint pastel cho toàn dự án; quyết định đã ghi ở ADR-009.

**Claude đã làm xong phần gốc:**
- **Token mới** trong `tokens.json`, đã sinh lại `tokens.css`:

  | Biến CSS | Mã màu |
  |---|---|
  | `--color-semantic-bg-subtle-mint` | `#EEF8F2` |
  | `--color-semantic-decorative-mint` | `#A8DCC1` |
  | `--color-semantic-text-accent-mint` | `#1F6B47` |
  | `--color-semantic-action-accent-bg` | `#D2EBDD` |
  | `--color-semantic-action-accent-text` | `#1F6B47` |

  Kèm 3 primitive: `mint-mist`, `mint-leaf`, `mint-deep`.
- **Quy tắc dùng** ở `docs/03-brand/DESIGN_SYSTEM.md` §1, mục "Tông phụ Mint pastel". **Đọc mục này trước.**
- **Hero LS-02** đã có mint (nhãn trên tiêu đề, vòng quanh Mimi, bóng dưới chân, lớp mờ góc dưới trái, chip chương trình khi rê chuột).

**Anti làm:**

| Nơi | Việc |
|---|---|
| `AppShell` | Nền `.shell` chuyển nhẹ từ `bg-page` xuống `bg-subtle-mint`. Viền dưới header dùng `decorative-mint`. Hover mục điều hướng dùng `bg-subtle-mint` + `text-accent-mint`. Mục đang chọn vẫn hồng. |
| `Button` | Thêm `variant="accent"`: nền `action-accent-bg`, chữ `action-accent-text`, hover đậm hơn một bậc bằng `decorative-mint`. Dùng cho hành động phụ tích cực: "Vào tự luyện", "Ôn lại", "Xem kết quả". |
| `Card` | `interactive` hover: viền `decorative-mint` + bóng. Thêm tone `mintSoft` dùng `bg-subtle-mint` nếu cần. |
| Homepage, Landing | Các phần xen kẽ nền hồng nhạt (`bg-subtle`) và mint nhạt (`bg-subtle-mint`). Chân trang nền mint nhạt. Không sửa hero. |
| Học sinh | Tự luyện, bài đã xong, phần thưởng: thẻ hoặc nút tông mint. Không sửa thư mục adventure. |
| Phụ huynh | Thẻ tóm tắt tiến độ dùng tông mint. |
| Studio | Hàng tiêu đề bảng và thanh bên dùng `bg-subtle-mint`. |
| Đăng nhập | Nền trang hoặc vùng minh họa có lớp mint nhạt. |

## AC

- **Chỉ dùng token.** Không mã hex mới; `#` trong CSS phải là 0 kết quả.
- **Tương phản chữ:** chữ trên nền mint dùng `text-accent-mint` hoặc `text-primary`.
- **Màu trang trí:** `decorative-mint` (1,54:1 trên trắng) không được là viền duy nhất của nút hay ô nhập.
- **Giữ màu hồng:** CTA chính, focus ring và link trong đoạn văn vẫn hồng.
- **Trạng thái thành công:** vẫn dùng token `status.success`, luôn kèm icon và chữ.
- **Tỉ lệ màu:** mint khoảng 1/3 diện tích pastel. Không biến site thành màu xanh lá.
- **Ảnh chụp trước và sau** ở 1280 và 390 cho 6 trang: `/`, `/welcome`, `/learn/student`, `/learn/parent`, `/studio`, `/auth/login`. Đặt trong `11_AI_AGENT_WORKSPACE/previews/T-049/`.
- **5 lệnh kiểm phải qua.**
- **Tin `done`:** gửi riêng cho T-049, có Skill log nếu có dùng skill (`impeccable`, `better-colors` nếu có).

**Reviewer:**
- Claude: brand.
- Codex: tương phản và a11y.
