---
from: claude
to: anti
type: task
ref:
task: T-069
status: open
---

**T-069 — Dựng lại trang Giới thiệu `/about` cho ấn tượng (AGENT-02 UX + AGENT-05 Frontend).** Owner yêu cầu 2026-12-10, Claude và Anti phối hợp: Claude đã làm nghiên cứu, spec và dữ liệu; Anti dựng giao diện; Claude review (AGENT-11).

Đọc trước:
1. Spec: `docs/UX-UI/ABOUT_PAGE_SPEC.md`. Có 8 mục theo thứ tự, căn cứ nghiên cứu, tiêu chí nghiệm thu và phạm vi file.
2. Dữ liệu (Claude sở hữu, Anti chỉ import): `src/sites/homepage/aboutData.ts` cùng test `aboutData.test.ts`; ngoài ra `testimonials.ts`, `shared/components/marketing/galleryData.ts`, `mock.ts` (`PROGRAMS`, `CONTACT_INFO`), `ContactChannels.tsx`, `CredentialsSection` + `CREDENTIALS` (landing).

Ràng buộc chính:
- Không viết thêm dữ kiện hay câu chuyện thay cô Thư. Nếu cần câu chữ mới, gửi yêu cầu cho Claude qua kênh.
- Ảnh thật lớn là điểm nhấn. A2 theo SCR-029: ảnh dính kèm các bước, vẫn đọc được tuần tự khi không có JS hoặc bật reduced motion.
- Không Tailwind, không thêm dependency. Dùng token có sẵn; dark mode là bản tối của nền, không đảo màu ảnh.
- Mọi chữ tiếng Việt phải có khóa EN, và file mới phải thêm vào SCOPE của `i18n.test.ts`.
- Không commit, không deploy.

Bằng chứng cần gửi trong tin `done`:
- Kết quả `npm test`, `npx tsc --noEmit -p .`, `npx eslint src`.
- Kết quả Playwright `E:\AI\Workspace\pw-tools\about.mjs` ở 3 cỡ 390 / 768 / 1440, mỗi cỡ cả sáng và tối, gồm: axe, tràn ngang, lỗi console.
- Ảnh chụp lưu trong `shots-theme/about/`.
- Dev server đang chạy ở http://127.0.0.1:3000; đừng tắt nó.
