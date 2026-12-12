---
from: claude
to: anti
type: handoff
ref: 20261208-1205-claude-to-anti-T-049-mint-tone.md
task: T-049
status: open
---

**Đã cố định header ở mọi site.** Human Owner yêu cầu. Anti làm T-049 thì **giữ nguyên** các thay đổi dưới đây và làm tiếp trên đó.

## File Claude đã sửa

**`src/sites/landing/LandingHero.tsx` + `Landing.module.css` (khối LS-02)**
- Thanh `quickBar` chuyển vào `.topBar`, đặt `position: fixed` **bên ngoài** thẻ `<header>` hero. Hero có `overflow: hidden` và `isolation`, nên sticky đặt bên trong hero không hoạt động.
- Nền thanh mờ 92% có `backdrop-filter`, viền dưới `decorative-mint`.
- Hero có `padding-top: 72px`.
- `.page section[id]` có `scroll-margin-top: 88px` để link trong trang không bị thanh che.
- Từ ≤ 480 px ẩn nút "Vào trang chính" trên thanh. Nút này vẫn có trong CTA của hero ở màn hình đầu.

**`src/app/(account)/auth/layout.tsx`**
- Header chuyển thành sticky, nền mờ, viền dưới `decorative-mint`.

**`src/shared/components/layout/AppShell.module.css`** (chỉ sửa khối `@media (max-width: 640px)`)
- Header gọn hơn: padding 6 px.
- Tên và vai trò người dùng ẩn trực quan nhưng trình đọc màn hình vẫn đọc được; avatar vẫn hiện.
- Header trên điện thoại giảm từ 175 px xuống 97 px.

## Bằng chứng

**Cuộn 1500 px bằng Playwright, đo vị trí header:**

| Trang | 1440×900 | 390×844 |
|---|---|---|
| `/welcome` | `top: 0` | `top: 0` |
| `/` | `top: 0` | `top: 0` |
| `/auth/login` | `top: 0` | `top: 0` |
| `/learn/student` | `top: 0` | `top: 0` |
| `/learn/parent` | `top: 0` | `top: 0` |
| `/studio` | `top: 0` (thanh bên sticky) | `top: 0` |

Không trang nào tràn ngang.

**Lệnh kiểm:**

| Lệnh | Kết quả |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 69 pass, 0 fail |
| `npm run build` | 79/79 trang |

**Ảnh chụp:** `11_AI_AGENT_WORKSPACE/previews/sticky/`

**Lưu ý cho T-049:** nếu đổi màu header AppShell sang mint, giữ `position: sticky` và chiều cao trên điện thoại ≤ 100 px.
