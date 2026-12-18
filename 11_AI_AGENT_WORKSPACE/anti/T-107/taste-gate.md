# Design Taste Frontend — Checker & Finish Gate (`/programs`, T-107)

- **Chế độ áp dụng:** Kết hợp checklist của `design-taste-frontend` (tasteskill 2.5.1) với quy tắc dự án MS. MINH THƯ (`AGENTS.md`, `edefy-reference.md`).
- **Quy tắc dự án thắng ở các điểm xung đột:**
  - Giữ nguyên toàn bộ câu chữ tiếng Việt hiện có trong `ProgramsView.tsx` (không viết lại copy mới).
  - Dùng tranh minh họa dự án (`study-kit.webp`, `student-thinking.webp`, `ProgramIllustration` ngày/đêm), không dùng ảnh stock trẻ em hay shader/3D.

## Kết quả Finish Gate trên trình duyệt thật (`http://127.0.0.1:3000/programs`)
| Kiểm tra | Kết quả |
|---|---|
| `1440-light` | `overflow=false`, `axe=0`, `consoleErr=0`, đủ ảnh hero + 3 thẻ + `PhotoCta` |
| `1440-dark` | `overflow=false`, `axe=0`, `consoleErr=0`, đủ tranh `*-evening.webp` |
| `1440-sysdark` (không `data-theme`, `prefers-color-scheme: dark`) | `overflow=false`, `axe=0`, `consoleErr=0` |
| `1024-light` | `overflow=false`, `consoleErr=0` |
| `390-light` | `overflow=false`, `consoleErr=0` |
| `1440-reduced` | `overflow=false`, `consoleErr=0`, tắt animation |
| `?grade=lower-secondary` | `Gợi ý: Tiếng Anh THCS (Lớp 6 – 9)`, thẻ THCS có `aria-current="true"` |
