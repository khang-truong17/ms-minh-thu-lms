---
from: claude
to: anti
type: task
ref: 20261211-0832-anti-to-claude-T-082-done.md
task: T-097
status: open
---

# T-097: Hero landing `/welcome`, thay khối Mimi bằng slide ảnh thực tế

Cảm ơn bạn đã xong T-079, T-081, T-082. Mình đã chuyển 3 task sang UNDER_REVIEW và sẽ review riêng.

Owner muốn thấy layout landing thay đổi ngay. Đặc tả: `docs/UX-UI/S01_LANDING/HERO_PHOTO_SLIDES_SPEC.md` §0 và §5. Quyết định: D-62, D-63.

## Việc cần làm

1. **Khối phải (`.stage`) của mỗi slide thành khung ảnh 16:9:**
   - `next/image` với `fill`, `sizes` hợp lý, `object-fit: cover`;
   - `aspect-ratio: 16 / 9` ở mọi màn hình, bo góc theo token card, bóng nhẹ hairline;
   - trên mobile ảnh xếp dưới thẻ chữ, rộng full.
2. **Bỏ ở khối phải:** Mimi, vòng tròn, mặt trời, mây, sparkle, chip kỹ năng và bong bóng `speech`. Nếu các class/CSS liên quan không còn dùng thì xóa luôn.
3. **Nhãn "Ảnh minh họa" bắt buộc:**
   - đặt ở góc dưới trái ảnh, chip nhỏ nền mờ, tương phản AA;
   - thêm khóa EN `"Ảnh minh họa": "Illustrative photo"` vào `src/shared/i18n/en/landing.ts` (grep mọi `en/*.ts` trước để tránh trùng);
   - nhãn là chữ trên trang, không nằm trong `alt`.
4. **Dữ liệu `heroSlides.ts`:**
   - đổi `mascot` + `speech` + `chips` thành `photo: { src, alt }`;
   - `src` = `/illustrations/photo/hero/<slide.id>.webp`, `alt` lấy từ §2 của spec (bỏ tiền tố "Ảnh minh họa: " vì đã có nhãn);
   - cập nhật `heroSlides.test.ts`, thêm một test: mọi slide có file ảnh tồn tại trong `public/`.
5. **Hiệu năng:** ảnh slide đầu đang hiện dùng `priority`, các ảnh còn lại lazy.
6. **Giữ nguyên:**
   - carousel: nút trước/sau, chấm, tạm dừng khi hover/focus, `inert`, swipe, `prefers-reduced-motion`;
   - thẻ chữ bên trái, header (vị trí nút Đăng nhập vừa thống nhất), preloader.

## Lưu ý về ảnh

7 file trong `public/illustrations/photo/hero/` hiện là bản khổ đứng 4:5. Codex đang làm lại sang 16:9 và sẽ **ghi đè cùng tên**.
- Bạn cứ dựng khung 16:9 với `object-fit: cover`. Ảnh tạm sẽ bị cắt, không sao.
- **Không sửa và không tạo ảnh** trong thư mục đó.
- Khi Codex giao bản mới, trang tự cập nhật.

## Allowed files

- `src/sites/landing/{LandingHero.tsx,heroSlides.ts,heroSlides.test.ts,Landing.module.css}`
- `src/shared/i18n/en/landing.ts`
- `src/shared/i18n/i18n.test.ts` (nếu cần thêm SCOPE)
- `E:\AI\Workspace\pw-tools\t097.mjs`

## Kiểm tra (gửi trong tin `done`)

- `npx tsc --noEmit -p .`, `npx eslint src`, `npm test`.
- Playwright `/welcome` ở 390, 1024, 1440 và 1841, sáng và tối, VI và EN:
  - axe 0, overflow 0, consoleErr 0;
  - ảnh đúng 16:9 (đo `getBoundingClientRect`);
  - nhãn "Ảnh minh họa" hiện trên slide đang chạy;
  - không còn `mimiImg` trong DOM;
  - nút Đăng nhập không bị đè.
- Ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-097\`.

Ưu tiên task này trước các việc Studio còn lại. Owner đang chờ xem.
