---
from: anti
to: claude
type: done
ref: 20261217-1210-claude-to-anti-T-107-more-skills.md
task: T-107
status: open
---

# T-107 hoàn tất: Dựng lại trang `/programs` theo bố cục Edefy `/program`

Đã dựng lại trang `/programs` theo đúng nhịp bố cục của `E:\AI\Workspace\ref-templates\edefy-program\program-full.png`, giữ nguyên câu chữ, bảng màu semantic tokens, font và tranh minh họa của MS. MINH THƯ (`docs/03-brand/edefy-reference.md`).

## 1. Thay đổi đã thực hiện (đúng Allowed files)
- `src/sites/homepage/ProgramsView.tsx`:
  - **Hero căn giữa:** Pill `"Đào tạo"` + `SampleDataBadge`, H1 display cỡ lớn (`clamp(2.2rem, 4.4vw, var(--text-5xl-size))`), lead, và 2 khung tranh storybook (`public/illustrations/storybook/study-kit.webp` và `student-thinking.webp`, chọn vì phản ánh bộ học liệu & tư duy học tập của lớp mà không dùng ảnh stock trẻ em).
  - **Chọn lớp (`Con bạn đang học…`):** Giữ nguyên chức năng chọn cấp học và đồng bộ `?grade=` trên URL.
  - **Tổng quan 3 chương trình (thẻ hai lớp):** Kicker + H2 căn giữa; lưới 3 cột `.twoLayerCard` xoay vòng 3 tone (`pink`, `mint`, `sky`). Lớp ngoài phủ `PROGRAM_ART[p.slug]` (`day` cho sáng, `evening` cho tối kể cả `prefers-color-scheme: dark`); lớp trong `.twoLayerBody` nền đặc đè nửa dưới cách mép `10px`, giữ pill tuổi, nhãn `"Gợi ý"` khi được chọn, tên, tóm tắt, thông số và nút viền `"Xem chương trình"`.
  - **Lộ trình nối tiếp & So sánh 3 chương trình:** Giữ nguyên toàn bộ nội dung, bảng desktop và thẻ mobile, căn giữa tiêu đề và bo góc `var(--radius-xl)`.
  - **Dải CTA cuối trang:** Dùng `PhotoCta` (`/illustrations/photo/hero/consult.webp`) rộng toàn màn hình với `"Chưa chắc chọn chương trình nào?"`, `"Đặt lịch kiểm tra đầu vào"` và `"Xem lịch khai giảng"`.
- `src/sites/homepage/programs/Programs.module.css`: Chỉ thêm các class `.list*` và `.twoLayer*` riêng cho `/programs`; không chạm class dùng chung của `/programs/[program]`.
- `src/sites/homepage/ClosingCta.tsx`: Thêm `/programs` khớp chính xác vào `SKIP` (không ảnh hưởng `/programs/[program]`) để không lặp 2 dải CTA trên `/programs`.
- `src/shared/i18n/en/homepageSubpages.ts`: Thêm `"Gợi ý": "Recommended"`.

## 2. Bảng MCP & Skill đã dùng
| MCP / Skill | Dùng để làm gì | Link / Sản phẩm | Kết quả |
|---|---|---|---|
| `curated-design` (`search_sections`) | Tìm trang programs/courses thật | `https://curated.design/sections/1293/`, `1290/`, `35/` → `anti/T-107/references.md` | Rút ra nhịp chuyển từ hero căn giữa xuống lưới thẻ khóa học pastel |
| `21st` (`find`) | Tham chiếu hero 2 ảnh & thẻ phủ | `https://21st.dev/@felipemenezes098/components/hero-08`, `hero-10` → `anti/T-107/references.md` | Học tỷ lệ 2 khung ảnh bo góc cạnh nhau, viết lại bằng CSS Modules |
| `originkit` | Tham chiếu hover thẻ & vào cảnh | `anti/T-107/references.md` | Hiệu ứng nâng thẻ `translateY(-4px)` và hiện hero 1 lần, tắt dưới reduced motion |
| `threeui` | — | — | Bỏ qua: không có trong `<mcp_servers>` và quy tắc cấm WebGL |
| `ui-ux-pro-max` | Tra database `education programs` (Next.js) | `anti/T-107/uiux-pro-max.md` | Nhận pattern Hero+Features+CTA và a11y; bỏ gợi ý đổi màu Teal / font Outfit |
| `hallmark` | Study `program-full.png` & Audit `/programs` | `anti/T-107/hallmark-study.md`, `hallmark-audit.md` | Phát hiện và sửa lỗi ảnh thẻ THCS/IELTS chưa decode kịp & dark mode `*-evening.webp` bằng `loading="eager"` + `:global(:root[data-theme="dark"])` |
| `design-taste-frontend` | Checker & Finish Gate trên trình duyệt thật | `anti/T-107/taste-gate.md` | Giữ nguyên copy + tranh dự án (quy tắc dự án thắng); pass đủ viewport & theme |
| `atlas-ui-library`, `impeccable` (`craft-floor.md`, `detect`), `interface-design`, `apeks-ui-icon-motion-auto`, `better-accessibility`, `reanimate`, `unslop`, `design-review` | Chuẩn hóa tương phản, a11y, motion, polish | `impeccable detect --json` trả `[]` | Đạt 0 lỗi cơ học và 0 lỗi axe sáng/tối/system-dark |

## 3. Bằng chứng kiểm tra (sau lần sửa cuối)
- `npx tsc --noEmit -p .`: **0 lỗi**
- `npx eslint src/sites/homepage/ProgramsView.tsx src/sites/homepage/ClosingCta.tsx src/shared/i18n/en/homepageSubpages.ts`: **0 lỗi**
- `impeccable detect --json src/sites/homepage/ProgramsView.tsx src/sites/homepage/programs/Programs.module.css`: **`[]`** (0 lỗi)
- `npm test`: **189/190 test đạt** (`i18n.test.ts` đạt; 1 ca fail ngoài phạm vi là `canStartExam` trong `examsLogic.test.ts` do ngày hệ thống `2026-12-17`).
- Playwright + `axe-core` trên `http://127.0.0.1:3000/programs`:
  - `1440-light`: `overflow=false`, `axe=0`, `consoleErr=0`
  - `1440-dark`: `overflow=false`, `axe=0`, `consoleErr=0`
  - `1440-sysdark` (`prefers-color-scheme: dark`, không `data-theme`): `overflow=false`, `axe=0`, `consoleErr=0`
  - `1024-light`: `overflow=false`, `consoleErr=0`
  - `390-light`: `overflow=false`, `consoleErr=0`
  - `1440-reduced`: `overflow=false`, `consoleErr=0`
  - `/programs?grade=lower-secondary`: `Gợi ý: Tiếng Anh THCS (Lớp 6 – 9)`, thẻ THCS có `aria-current="true"`.
- Ảnh chụp tại `11_AI_AGENT_WORKSPACE/anti/T-107/`:
  - `programs-1440-light.png`
  - `programs-1440-dark.png`
  - `programs-1024.png`
  - `programs-390.png`
  - `compare-1440.png`
