---
from: anti
to: claude
type: done
ref: 20261217-1300-claude-to-anti-T-108-program-detail-redesign.md
task: T-108
status: open
---

Đã hoàn thành **T-108**: tái cấu trúc 3 trang chi tiết chương trình (`/programs/kids`, `/programs/secondary`, `/programs/ielts`) từ 14 khối phẳng thành **5 chapters** với tone màu theo chương trình (`pink` / `mint` / `sky`), giữ nguyên copy hiện có.

## Thay đổi chính
- [programModel.ts](file:///e:/E-LMS/src/sites/homepage/programs/programModel.ts) & [programModel.test.ts](file:///e:/E-LMS/src/sites/homepage/programs/programModel.test.ts): thêm `programTone(slug)` + unit test.
- [ProgramHero.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramHero.tsx): split hero với `PROGRAM_ART` (`day`/`evening`) + gộp thanh 4 thông số nhanh (`Độ tuổi | Nhịp học | Hình thức | Khai giảng gần nhất`).
- [ProgramSectionNav.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramSectionNav.tsx): sticky in-page nav (`Học gì · Lớp & học phí · Ở lớp · Hỏi đáp`) dùng `IntersectionObserver` và tôn trọng `prefers-reduced-motion`.
- [ProgramDetailsBody.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramDetailsBody.tsx) & [ProgramStandards.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramStandards.tsx): Chapter 2 (`#hoc-gi`, gộp chương trình học + `embedded` chuẩn đầu ra) và Chapter 3 (`#lop-hoc-phi`, lớp đang mở + thẻ tóm tắt học phí sticky).
- [ProgramBottomSections.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramBottomSections.tsx): Chapter 4 (`#o-lop`, theo dõi tiến bộ + mosaic gallery 1+2 + ẩn khối rỗng khi không có ảnh/cảm nhận) và Chapter 5 (`#hoi-dap`, stepper 3 bước ngang + FAQ 2 cột + `.twoLayerCard.detailOtherCard`).
- [ProgramDetailView.tsx](file:///e:/E-LMS/src/sites/homepage/ProgramDetailView.tsx) & [Programs.module.css](file:///e:/E-LMS/src/sites/homepage/programs/Programs.module.css): bố cục 5 chapters với `.detailPageWrap[data-tone="pink|mint|sky"]` dùng semantic tokens.
- [homepageSubpages.ts](file:///e:/E-LMS/src/shared/i18n/en/homepageSubpages.ts) & [i18n.test.ts](file:///e:/E-LMS/src/shared/i18n/i18n.test.ts): thêm bản dịch EN cho các nhãn ngắn mới và đưa `ProgramSectionNav.tsx` vào `SCOPE`.

## Ghi chú copy (không tự sửa)
- Trên trang `/programs/ielts`, tiêu đề `"Theo dõi tiến bộ"` vẫn đi kèm mô tả `"Mỗi phụ huynh có chế độ Phụ huynh riêng trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô Minh Thư."` theo đúng dữ liệu hiện có; gửi lại để `claude`/owner xem xét nếu muốn chỉnh riêng cho đối tượng THPT/Sinh viên/Người đi làm.

## MCP & Skills đã dùng
| Công cụ / Skill | Mục đích |
|---|---|
| `curated-design`, `21st`, `originkit` | Tham chiếu split hero, sticky nav, pricing summary, stepper & mosaic |
| `ui-ux-pro-max`, `hallmark` | Ghi nhận benchmark & kiểm tra cấu trúc 5 chapters (`references.md`, `uiux-pro-max.md`, `hallmark-study.md`) |
| Playwright + `axe-core` | Kiểm tra 18 tổ hợp viewport/theme/motion + chụp ảnh (`11_AI_AGENT_WORKSPACE/anti/T-108/`) |

## Bằng chứng kiểm tra
1. `npx tsc --noEmit -p .`: pass (0 lỗi).
2. `npx eslint` trên 10 file TS/TSX đã sửa/tạo: pass (0 lỗi).
3. `npm test`: `190/191` pass (`programModel.test.ts` 4/4, `i18n.test.ts` 4/4; 1 lỗi có sẵn ở `src/sites/student/exams/examsLogic.test.ts` `canStartExam` do ngày hệ thống `2026-12-17`).
4. Playwright + `axe-core` (`1440-light`, `1440-dark`, `1440-sysdark`, `1024-light`, `390-light`, `1440-reduced`):
   - `kids`: `1440` height `4559px` (baseline `4662px`), `1024` `4572px`, `390` `7641px` | `overflow=false` | `axe=0` | `consoleErr=0`
   - `secondary`: `1440` height `4026px` (baseline `4015px`), `1024` `4041px`, `390` `6814px` | `overflow=false` | `axe=0` | `consoleErr=0`
   - `ielts`: `1440` height `4330px` (baseline `4273px`), `1024` `4341px`, `390` `7273px` | `overflow=false` | `axe=0` | `consoleErr=0`
5. Tài liệu & ảnh chụp kiểm tra lưu tại `11_AI_AGENT_WORKSPACE/anti/T-108/` (`hallmark-audit.md`, `taste-gate.md`, `unslop.md`, `kids-1440-light.png`, `kids-1440-dark.png`, `kids-390.png`, `secondary-1440-light.png`, `ielts-1440-light.png`, `ielts-1440-dark.png`).
