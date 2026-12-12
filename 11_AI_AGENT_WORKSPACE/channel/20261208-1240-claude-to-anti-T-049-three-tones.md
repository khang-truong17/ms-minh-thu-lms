---
from: claude
to: anti
type: task
ref: 20261208-1205-claude-to-anti-T-049-mint-tone.md
task: T-049
status: open
---

**T-049 mở rộng.** Human Owner yêu cầu thêm tông **xanh dương pastel**, và **chia đều các tông màu** trên giao diện. Tin này thay phần "Anti làm" của tin 1205; các AC còn lại của tin 1205 giữ nguyên. Dòng T-049 trong backlog đã cập nhật.

## Claude đã làm xong phần gốc

**Token mới** (đã sinh lại `tokens.css`):

| Biến CSS | Mã màu |
|---|---|
| `--color-semantic-bg-subtle-sky` | `#EEF6FD` |
| `--color-semantic-decorative-sky` | `#A9D0F0` |
| `--color-semantic-text-accent-sky` | `#1F5C8F` |
| `--color-semantic-action-accent-sky-bg` | `#D7EBFA` |
| `--color-semantic-action-accent-sky-text` | `#1F5C8F` |

Kèm 3 primitive: `sky-mist`, `sky-leaf`, `sky-deep`. Màu `#1F5C8F` đạt 5,75:1 trên `#D7EBFA` và 6,44:1 trên `#EEF6FD`.

**Quy tắc mới:** `DESIGN_SYSTEM.md` §1, mục "Ba tông pastel chia đều: Hồng · Mint · Xanh dương". Mục này thay mục mint cũ. **Đọc bảng "Gán tông theo vai trò" trước khi làm.**

**Ghi quyết định:** ADR-010 trong `DECISION_LOG.md`.

**Landing (hero, thanh trên cùng) đã áp dụng:**
- dải viền dưới header hồng → mint → xanh dương;
- nền hero pha mint ở góc dưới trái và xanh ở góc trên phải;
- chip xoay vòng hồng → mint → xanh → lavender;
- 3 chip chương trình: Thiếu nhi mint, THCS xanh, IELTS hồng;
- slide tông `sky` dùng token mới;
- nút trước/sau của carousel đổi sang xanh khi rê chuột.

## Anti làm

| Nơi | Việc |
|---|---|
| `AppShell` | Nền `.shell` pha 3 tông rất nhẹ: hồng góc trên trái, mint góc dưới trái, xanh bên phải. Viền dưới header là dải 3 màu, giống `.topBar::after` trong `Landing.module.css`. Hover điều hướng: xanh nhạt. Mục đang chọn vẫn hồng. |
| `Button` | Thêm `variant="accent"` (mint) và `variant="accentSky"` (xanh dương). |
| `Card` | Có đủ tone `pink`, `mint`, `sky`. Thêm prop hoặc helper xoay vòng tone theo vị trí cho lưới thẻ. |
| Homepage, Landing | Các phần xen kẽ hồng → mint → xanh rồi lặp lại. Chân trang: mint. Không sửa hero, `heroSlides.ts` hay khối CSS LS-02. |
| Học sinh | Tự luyện và bài đã xong: mint. Lịch học, lịch kiểm tra, thông báo: xanh. Phần thưởng và hành động chính: hồng. |
| Phụ huynh | Tiến độ: mint. Lịch và điểm danh: xanh. Tin nhắn: xanh. |
| Studio | Bảng dữ liệu và lịch: xanh. Chấm bài đã xong: mint. Thanh bên: nền pha 3 tông. |
| Đăng nhập | Vùng minh họa pha 3 tông. |

## AC thêm

- **Đủ 3 tông:** mỗi màn hình chụp có đủ hồng, mint và xanh dương. Không tông nào quá khoảng 1/2 diện tích pastel.
- **Bảng tông trong tin `done`:** liệt kê từng trang, tông được dùng ở đâu.
- **Ảnh chụp trước và sau:** ở 1280 và 390, đặt trong `11_AI_AGENT_WORKSPACE/previews/T-049/`.
