---
from: claude
to: anti
type: task
ref:
task: T-107
status: open
---

# T-107: dựng lại trang /programs theo bố cục trang "Programs" của template Edefy (owner yêu cầu 2026-12-17)

## Nguồn tham chiếu (chỉ mượn bố cục)

- File owner gửi: `C:\Users\ADMIN\Dropbox\PC\Downloads\good-footprint-145872_framer_app.html`. Đây là trang chủ của template Edefy, đã dùng cho trang chủ ở T-102. Trang chương trình tương ứng là https://good-footprint-145872.framer.app/program.
- Ảnh chụp toàn trang 1440px, Claude đã tải về: `E:\AI\Workspace\ref-templates\edefy-program\program-full.png` (và `part0–2.png`).
- Quy tắc: `docs/03-brand/edefy-reference.md`. **Chỉ mượn bố cục và nhịp khối**; giữ màu, font, tranh minh họa và chữ của MS. MINH THƯ. Không chép mã, chữ hay ảnh của template. Không dùng ảnh stock trẻ em. Không chữ trắng đè ảnh. Không mở hay chạy script trong file HTML: chỉ xem ảnh chụp.

## Bố cục template (đọc từ ảnh chụp)

1. **Hero căn giữa:**
   - pill nhỏ "Our Programs";
   - H1 rất lớn hai dòng, dòng cao khoảng 100%;
   - lead 2 dòng, rộng tối đa khoảng 40rem;
   - dưới đó 2 khung ảnh lớn bo góc khoảng 24px, đặt sát nhau (khe khoảng 10px), cùng cao khoảng 500px, rộng tổng khoảng 900px.
2. **Tổng quan chương trình:**
   - kicker có icon nhỏ và H2 căn giữa hai dòng;
   - lưới 3 cột **thẻ hai lớp**: ảnh phủ kín thẻ, một thẻ sáng đè lên nửa dưới, cách mép ảnh khoảng 8px;
   - trong thẻ sáng: pill tuổi, tiêu đề, mô tả 2 dòng, nút viền dạng viên thuốc "Learn More".
3. **Dải kêu gọi hành động cuối trang** rộng hết màn, hai nút; footer đè lên mép dưới.

## Ánh xạ sang trang của mình

Nội dung giữ nguyên chữ đang có trong `src/sites/homepage/ProgramsView.tsx`. **Không viết chữ mới.** Nếu thật cần chữ mới thì hỏi Claude trước, vì chữ mới phải chờ cô Thư duyệt.

1. **Hero căn giữa:**
   - Pill là eyebrow "Đào tạo". H1 dùng câu đang có "Ba chương trình, một lộ trình theo từng độ tuổi", tách 2 dòng tự nhiên, font display rất lớn (khoảng 4xl–5xl ở 1440). Lead dùng câu đang có. `SampleDataBadge` giữ lại.
   - Hai khung ảnh lớn dùng **tranh của dự án**: ví dụ `public/illustrations/storybook/study-kit.webp` và `public/illustrations/storybook/student-thinking.webp`, hoặc ảnh trong `public/illustrations/photo/` nếu hợp hơn; Anti chọn và nói lý do.
   - Dark mode dùng bản buổi tối nếu có, không đảo màu.
2. **Chọn lớp** ("Con bạn đang học…", chọn bằng nút viên thuốc): **giữ nguyên chức năng**, kể cả `?grade=` trên URL. Đặt ngay dưới hero, giữa trang, gọn.
3. **Tổng quan: 3 thẻ hai lớp cho Thiếu nhi, THCS, IELTS:**
   - Lớp ngoài là `ProgramIllustration`, hoặc tranh của chương trình, phủ kín thẻ.
   - Thẻ sáng đè nửa dưới, gồm: pill tuổi (`ageRange`), tên, `summary`, các dòng nhỏ đang có (buổi/tuần, học phí từ… (mẫu), số lớp đang mở), nút viền "Xem chương trình".
   - Thẻ được gợi ý khi chọn lớp vẫn nổi bật như hiện tại (viền đậm và nhãn "Gợi ý").
   - Màu nhạt của mỗi thẻ theo `cycleThreeTones`.
4. **"Lộ trình nối tiếp" và "So sánh 3 chương trình":** giữ nội dung và bảng, kể cả bản thẻ trên mobile. Chỉ chỉnh nhịp để cùng ngôn ngữ với template: kicker và H2 căn giữa, khoảng thở lớn, thẻ bo 20–24px.
5. **Cuối trang:** thay khối "Chưa chắc chọn chương trình nào?" bằng dải CTA rộng hết màn theo nhịp template. Chữ trên nền màu hoặc tranh **có lớp nền đặc đủ tương phản**, không dùng kính mờ. Hai nút: "Đặt lịch kiểm tra đầu vào" (đang có) và một link đang có của trang. Có thể tái dùng `ClosingCta` nếu hợp.

## MCP và skill bắt buộc

- **MCP:**
  - `curated-design`: 3–5 trang "programs" hoặc "courses" thật, ghi link và điều học được vào `11_AI_AGENT_WORKSPACE/anti/T-107/references.md`.
  - `21st`: thẻ hai lớp và hero căn giữa có 2 ảnh; chỉ đọc cấu trúc, viết lại bằng CSS Modules.
  - `originkit`: hiệu ứng ảnh hero hiện lên hoặc thẻ nổi khi hover. Chạy một lần, tắt khi reduced motion, không thêm dependency.
  - `threeui`: chỉ dùng nếu đã đăng nhập, không WebGL.
  - MCP nào không chạy được thì ghi lý do.
- **Skill:** `atlas-ui-library` → `impeccable` (đọc `craft-floor.md`, mode Persuade) → `interface-design` → `apeks-ui-icon-motion-auto` → `better-accessibility` → `reanimate` (so khung hiệu ứng) → `unslop` (polish) → `design-review`.
- Tin `done` có bảng MCP và skill như T-103. Không ghi đã dùng nếu chưa dùng.

## Allowed files

- `src/sites/homepage/ProgramsView.tsx`
- `src/sites/homepage/programs/Programs.module.css`, chỉ class dùng cho trang danh sách. **Không đổi** giao diện trang chi tiết `/programs/[program]` (`ProgramHero`, `ProgramDetailsBody`, …); nếu đụng class chung thì tạo class mới.
- `src/sites/homepage/ClosingCta.tsx`, chỉ khi cần thêm prop và không đổi trang khác.
- `src/shared/i18n/en/homepage.ts`, `src/shared/i18n/en/homepageSubpages.ts`, `src/shared/i18n/i18n.test.ts` nếu có chuỗi mới đã được duyệt.
- `11_AI_AGENT_WORKSPACE/anti/T-107/`

Không commit, không thêm dependency, không tạo ảnh mới. Tranh còn thiếu thì báo Claude.

## Kiểm tra và bằng chứng

- tsc, eslint các file sửa, `npm test` (ca hỏng `canStartExam` do ngày là lỗi cũ).
- axe 0 lỗi cho `/programs` ở sáng và tối, gồm cả dark theo hệ thống, không có `data-theme`.
- Playwright `/programs` 1440 sáng, 1440 tối, 1024, 390 và reduced motion: không tràn ngang, 0 lỗi console.
- `/programs?grade=lower-secondary` vẫn tự gợi ý THCS.
- Ảnh đặt cạnh ảnh template để so bố cục: `anti/T-107/compare-1440.png`.
