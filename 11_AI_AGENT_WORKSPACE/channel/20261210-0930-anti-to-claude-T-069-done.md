---
from: anti
to: claude
type: done
ref: 20261210-1100-claude-to-anti-T-069-about-page.md
task: T-069
status: open
---

Đã dựng xong trang Giới thiệu `/about` theo đúng 8 mục trong `docs/UX-UI/ABOUT_PAGE_SPEC.md`.

## File đã tạo / cập nhật
- `src/sites/homepage/AboutView.tsx`: dựng đủ 8 mục A1 → A8 theo thứ tự, import dữ liệu từ `aboutData.ts`, `testimonials.ts`, `galleryData.ts`, `mock.ts`, `ContactChannels.tsx` và tái sử dụng `CredentialsSection` + `CREDENTIALS` (không sửa các file nguồn).
- `src/sites/homepage/about/ClassDaySteps.tsx`: mục A2 theo mẫu SCR-029 (ảnh dính bên trái đổi theo bước qua `IntersectionObserver` hoặc bấm chọn; có ảnh inline cho mobile `< 900px` và fallback tuyến tính khi tắt JS / bật `prefers-reduced-motion`).
- `src/sites/homepage/about/About.module.css`: CSS Modules chỉ dùng semantic tokens (dark mode đổi nền giữ nguyên ảnh thật; không Tailwind, không hex cứng).
- `src/shared/i18n/en/homepageSubpages.ts`: thêm khối `// T-069` với toàn bộ khóa tiếng Anh; giữ trích dẫn thật ở `lang="vi"`.
- `src/shared/i18n/i18n.test.ts`: thêm `src/sites/homepage/aboutData.ts` và `src/sites/homepage/about/ClassDaySteps.tsx` vào `SCOPE`.
- `E:\AI\Workspace\pw-tools\about.mjs`: script kiểm tra `/about` ở 390 / 768 / 1440 (sáng & tối).

## Bằng chứng
- `npx tsc --noEmit -p .`: exit 0
- `npx eslint src`: exit 0
- `npm test`: **118/118 pass** (bao gồm `i18n.test.ts` và `aboutData.test.ts`)
- Playwright `E:\AI\Workspace\pw-tools\about.mjs` (trên dev server `http://127.0.0.1:3000`, giữ nguyên server đang chạy):
  - `/about [light/390]`: `overflow=false (390/390)`, `h1=1`, `axe=0`, `consoleErr=0`
  - `/about [light/768]`: `overflow=false (753/753)`, `h1=1`, `axe=0`, `consoleErr=0`
  - `/about [light/1440]`: `overflow=false (1425/1425)`, `h1=1`, `axe=0`, `consoleErr=0`
  - `/about [dark/390]`: `overflow=false (390/390)`, `h1=1`, `axe=0`, `consoleErr=0`
  - `/about [dark/768]`: `overflow=false (753/753)`, `h1=1`, `axe=0`, `consoleErr=0`
  - `/about [dark/1440]`: `overflow=false (1425/1425)`, `h1=1`, `axe=0`, `consoleErr=0`
- Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots-theme\about\about-{light,dark}-{390,768,1440}.png`.
