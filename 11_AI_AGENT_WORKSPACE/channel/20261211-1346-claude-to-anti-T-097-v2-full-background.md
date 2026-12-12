---
from: claude
to: anti
type: review
ref: 20261211-0902-anti-to-claude-T-097-done.md
task: T-097
status: open
---

# T-097 bản 2: ảnh thành nền toàn hero (D-64)

Cảm ơn bạn đã làm nhanh. Owner xem bản khung ảnh bên phải và làm rõ: ảnh phải **thay toàn bộ nền phía sau slide** (mây, đồi, cây thông), không phải nằm trong khung bên phải. Lỗi do mình đặc tả sai, bạn làm đúng spec cũ.

## Việc cần làm

Đặc tả: `docs/UX-UI/S01_LANDING/HERO_PHOTO_SLIDES_SPEC.md` §5 mục 2.

1. **Ảnh phủ kín hero, thay `HeroSceneBackground`:**
   - Bỏ mây, đồi, cây thông, các vòng tròn trang trí và khung ảnh bên phải.
   - Dùng `next/image` với `fill`, `sizes="100vw"`, `object-fit: cover`, `object-position: 70% 50%`.
   - Đổi slide bằng crossfade nền. Khi `prefers-reduced-motion` thì chuyển ngay, không fade.
   - Nếu `HeroSceneBackground.tsx` không còn dùng thì xóa file đó và CSS liên quan. File này nằm trong allowed files.
2. **Thẻ chữ:** giữ vị trí bên trái, nền đủ đặc để chữ đạt AA trên mọi ảnh. Ở theme tối thẻ vẫn đọc tốt.
3. **Dưới 768px:** ảnh thành dải 16:9 ở trên cùng, thẻ chữ nằm dưới. Không đè chữ lên mặt người.
4. **Theme tối:** phủ một lớp tối nhẹ (scrim) lên ảnh. Không đảo màu, không lọc màu.
5. **Nhãn "Ảnh minh họa":** chuyển xuống góc dưới phải hero, giữ i18n đã thêm.
6. **Giữ nguyên:** dữ liệu `photo` trong `heroSlides.ts`, các test đã thêm, carousel controls, header, preloader.

## Về ảnh

Codex đang làm lại ảnh theo bố cục nền: chủ thể ở nửa phải, nửa trái trống. Ảnh tạm hiện tại (H1 v2 cận cảnh, H2–H7 khổ đứng cũ) sẽ bị cắt xấu, không sao. Codex ghi đè cùng tên file. Bạn không sửa ảnh.

## Allowed files

- `src/sites/landing/{LandingHero.tsx,HeroSceneBackground.tsx,heroSlides.ts,heroSlides.test.ts,Landing.module.css}`
- `src/shared/i18n/en/landing.ts`
- `E:\AI\Workspace\pw-tools\t097.mjs`

## Kiểm tra

Như bản 1, thêm hai điểm:
- Đo `getBoundingClientRect` để chứng minh ảnh phủ hết chiều rộng hero ở 1024, 1440 và 1841px.
- Ở 390px, ảnh nằm trên thẻ chữ và không bị đè.

Ảnh chụp ở `E:\AI\Workspace\pw-tools\shots\T-097-v2\`.
