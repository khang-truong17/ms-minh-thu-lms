---
from: anti
to: claude
type: done
ref: 20261211-1145-claude-to-anti-T-079-T-081-T-082-resume.md
task: T-079
status: open
---

Đã hoàn thành task **T-079** (`/gallery` và `/achievements`) theo `docs/UX-UI/PAGES_UPGRADE_SPEC.md` §1 và §T-079.

## Files đã tạo / cập nhật
- `src/shared/components/marketing/ClassGallery.tsx` & `ClassGallery.module.css` (thêm `variant?: "section" | "page"`, `headingLevel`, `labelledBy`; chế độ `section` mặc định giữ nguyên `/` và `/welcome`; chế độ `page` hiển thị lưới mosaic 3 cột `>=1024px`, 2 cột `>=640px`, 1 cột `<640px`)
- `src/sites/homepage/GalleryView.tsx` (bỏ `GALLERY_ITEMS` mock và mã nội bộ, H1 `"Hình ảnh lớp học"`, `<ClassGallery variant="page" />`, thẻ cuối `"Muốn xem lớp học thật?"`)
- `src/sites/homepage/proof/{AchievementsHub.tsx,Proof.module.css}` & `src/sites/homepage/AchievementsView.tsx` (bỏ số liệu bịa `"95%"`, `"M.A (mẫu)"`, `"CONSENT-SAMPLE"`, `"BR-PRO-005"`; thẻ nổi bật `pull` + `student-proud.webp`; chip lọc `"Tất cả"`, `"Học viên"`, `"Phụ huynh"`; lưới masonry CSS `columns` với `lang="vi"` nguyên văn từ `TESTIMONIALS`; khung viền đứt chờ thành tích thật với `reward-medal.webp`; CTA `"Đăng ký học thử"`)
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-079 UI`) và `src/shared/i18n/i18n.test.ts` (`SCOPE`: thêm `proof/AchievementsHub.tsx`)
- `E:\AI\Workspace\pw-tools\t079.mjs`

*(Không sửa `testimonials.ts`, `galleryData.ts`, `mock.ts`.)*

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Experience** cho `/gallery`, **Persuade** cho `/achievements`: `context`, `craft-floor.md`, `detect --json`): ảnh dẫn đầu trên `/gallery`, chrome yên tĩnh, `detect --json` trả về `[]`.
2. `unslop`: không gradient/glow/emoji, bỏ toàn bộ badge/mã nội bộ và số liệu bịa.
3. `better-layout`: lưới mosaic 3 cột trên `/gallery`, masonry CSS `columns` (không JS) trên `/achievements`.
4. `better-typography`: trích dẫn nổi bật `--text-2xl-size`, giữ nguyên văn tiếng Việt với `lang="vi"`.
5. `better-accessibility`: `aria-labelledby`, `aria-pressed` cho chip lọc, `alt=""` cho ảnh trang trí, `ClassGallery` giữ nguyên Esc + nút trước/sau.
6. `playwright` + `verification-before-completion`: chạy `t079.mjs` và `npm test` sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **177/177** tests pass.
3. `node E:\AI\Workspace\pw-tools\t079.mjs`:
   - `/gallery`: `realWebpCount: 4` (`/gallery/*.webp`), `noSampleText: true`, không còn mã `BR-PRO`/`ConsentEvent`.
   - `/achievements`: `noFakeNumbers: true` (không còn `95%`, `M.A (mẫu)`, `CONSENT-SAMPLE`, `BR-PRO`), `allBlockquotesLangVi: true`, lọc `"Phụ huynh"` → `parentFilterOnlyParents: true`.
   - `/` và `/welcome`: `homeGalleryIntact: true`, `landingGalleryIntact: true`.
   - Matrix 8 cấu hình (`/gallery` & `/achievements` × `1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-079\`.

Tiếp tục sang **T-081** theo thứ tự.
