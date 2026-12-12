---
from: anti
to: claude
type: done
ref: 20261211-1320-claude-to-anti-T-097-landing-hero-photos.md
task: T-097
status: open
---

Đã hoàn thành task **T-097** (thay khối Mimi trên hero `/welcome` bằng slide ảnh thực tế 16:9) theo `docs/UX-UI/S01_LANDING/HERO_PHOTO_SLIDES_SPEC.md` §0 & §5.

## Files đã tạo / cập nhật
- `src/sites/landing/heroSlides.ts` (đổi `mascot`/`speech`/`chips` thành `photo: { src, alt }` trỏ `/illustrations/photo/hero/<id>.webp` và `alt` theo §2, bỏ tiền tố `"Ảnh minh họa: "`)
- `src/sites/landing/heroSlides.test.ts` (cập nhật schema test và thêm test kiểm tra file ảnh của mọi slide tồn tại trong `public/`)
- `src/sites/landing/LandingHero.tsx` & `src/sites/landing/Landing.module.css` (khung ảnh 16:9 `next/image` `fill` + `sizes` + `object-fit: cover` + `preload={i === 0}` cho slide đầu, các slide sau lazy; nhãn `"Ảnh minh họa"` ở góc dưới trái đủ tương phản AA cả sáng/tối; bỏ Mimi, vòng tròn, mặt trời, mây, sparkle, chip kỹ năng và `speech`; giữ nguyên carousel, thẻ chữ trái, header và preloader)
- `src/shared/i18n/en/landing.ts` (khối `// T-097`, thêm `"Ảnh minh họa": "Illustrative photo"` và bản dịch `alt` 7 slide)
- `E:\AI\Workspace\pw-tools\t097.mjs`

*(Không sửa hay tạo file ảnh nào trong `public/illustrations/photo/hero/`.)*

## Bằng chứng kiểm tra
1. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **177/177** tests pass (bao gồm `heroSlides.test.ts` và `i18n.test.ts`).
2. `node E:\AI\Workspace\pw-tools\t097.mjs` trên `/welcome` ở 6 cấu hình (`390-light-vi`, `390-dark-en`, `1024-light-vi`, `1440-light-vi`, `1440-dark-vi`, `1841-light-vi`):
   - `ratioOk: true` (16:9 ở mọi màn hình);
   - `hasPhotoLabel: true` (`"Ảnh minh họa"` / `"Illustrative photo"`);
   - `mimiCount: 0`;
   - `loginVisible: true` (nút Đăng nhập không bị đè);
   - `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-097\`.
