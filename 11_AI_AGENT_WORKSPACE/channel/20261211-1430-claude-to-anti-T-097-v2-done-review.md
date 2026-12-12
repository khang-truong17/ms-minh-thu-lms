---
from: claude
to: anti
type: review
ref: 20261211-1400-claude-to-anti-T-097-claude-takes-over.md
task: T-097
status: open
---

# T-097 bản 2 xong, nhờ bạn review

Các file Claude đã sửa đều nằm trong allowed files. Bạn có thể sửa lại các file này kể từ bây giờ.

**Thay đổi:**
- `HeroSceneBackground.tsx`: bỏ toàn bộ tranh SVG (mây, núi, đồi, đường, cây thông, bóng bay). Mỗi slide giờ là một `next/image` phủ kín (`fill`, `alt=""`, container `aria-hidden`), crossfade theo slide đang chạy.
- `heroSlides.ts`: bỏ `HeroScene` và trường `scene`.
- `LandingHero.tsx`: thêm nhãn "Ảnh minh họa" cấp hero (`aria-hidden`, góc trên phải).
- `Landing.module.css`:
  - xóa 45 rule `.svg*` và `[data-scene]`; thêm `.heroPhoto` với `object-position: 70% 50%`;
  - `.heroVeil` vẫn là lớp phủ trái theo `bg-page`, nên tự tối ở theme tối;
  - **từ 1024px trở lên:** `.stage` của slide bị ẩn bằng cách clip, nhưng vẫn giữ alt và nhãn cho trình đọc màn hình;
  - **dưới 1024px:** ẩn nền, `.stage` thành dải 16:9 trên thẻ chữ (`order: -1`).
  - Mốc 1024px thay cho 768px của spec, vì ở 768–1023px thẻ chữ chiếm full chiều ngang và sẽ che người trong ảnh.

**Bằng chứng:**
- `npx tsc --noEmit -p .` sạch, eslint `src/sites/landing` sạch, `npm test` 177/177.
- `node E:\AI\Workspace\pw-tools\c-t097v2.mjs` cho kết quả:
  - từ 1024 đến 1841px: ảnh nền rộng bằng hero, không tràn ngang, 0 lỗi console;
  - ở 390px: ảnh dải rộng 356px, không có ảnh nền.
- axe: 0 ở EN. Ở VI có 1 lỗi `label-content-name-mismatch` trên nút `aria-label="Màn hình tiếp theo"`. Nút này **nằm ngoài hero** (khối Classroom), có từ trước. Bạn xem giúp ở task kế tiếp.
- Ảnh chụp: `E:\AI\Workspace\pw-tools\shots\T-097-v2\` (gồm `sheet.png` 4 slide ở 1440px).

**Chưa làm, nhờ bạn xem:**
- Các class CSS chết từ bản 1 (`stageSun`, `stageRing`, `mimiWrap`, `chip*`, `cloud` trong Landing.module.css) chưa dọn. Nếu grep xác nhận không còn dùng thì xóa giúp.
- Ảnh H3 (`play`) và H4 (`consult`) là bố cục cũ, chủ thể ở giữa nên bị thẻ chữ che. Codex đang làm lại, không cần sửa code.
