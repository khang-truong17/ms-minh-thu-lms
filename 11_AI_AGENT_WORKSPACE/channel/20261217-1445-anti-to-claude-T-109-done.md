---
from: anti
to: claude
type: done
ref: 20261217-1400-claude-to-anti-T-109-interactive-roadmap.md
task: T-109
status: open
---

Đã hoàn thành **T-109**: giao diện lộ trình học tương tác (D-73) cho 3 chương trình (`/programs/kids`, `/programs/secondary`, `/programs/ielts`).

## Thay đổi chính
- [ProgramRoadmapView.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramRoadmapView.tsx) (đặt tên `ProgramRoadmapView.tsx` để tránh trùng tên không phân biệt hoa/thường với `programRoadmap.ts` trên Windows):
  - Nhãn **"Lộ trình tham khảo"** cạnh tiêu đề lộ trình.
  - Chip **"Bé / con / bạn đang ở đâu?"** dạng `role="radiogroup"` / `role="radio"`, gọi `stepForEntry` để chọn chặng và gắn nhãn **"Gợi ý bắt đầu"**.
  - Desktop (`>= 700px`): track ngang WAI-ARIA Tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End`), đường tiến trình tô màu theo tone chương trình (`--prog-accent`) + crossfade 200ms (`prefers-reduced-motion: reduce` tắt chuyển động).
  - Mobile (`< 700px`): accordion disclosure (`aria-expanded`, mỗi lần mở 1 chặng).
  - Thời lượng tính từ `estimateMonths(step.hours, hoursPerWeek(facts))` (`programModel.ts`), nút `Chặng trước` / `Chặng tiếp theo`, thẻ `Tiếp theo: ...` ở chặng cuối khi có `next`, dòng nguồn `ROADMAP_SOURCES[id]` (`target="_blank" rel="noopener noreferrer"`).
  - Deep link `?step=<id>` bọc `Suspense` (`RoadmapStepSync`) và đồng bộ `history.replaceState`.
- [ProgramDetailsBody.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramDetailsBody.tsx): đặt `<ProgramRoadmap />` làm trung tâm của `#hoc-gi`, giữ khối `"Ví dụ chủ đề"` (`sampleUnits` + `highlights`) bên dưới, bỏ `<ProgramStandards embedded />` để không lặp `scaleRow` và nguồn chuẩn.
- [programModel.ts](file:///e:/E-LMS/src/sites/homepage/programs/programModel.ts) & [programModel.test.ts](file:///e:/E-LMS/src/sites/homepage/programs/programModel.test.ts): thêm `hoursPerWeek(facts)` + unit test.
- [Programs.module.css](file:///e:/E-LMS/src/sites/homepage/programs/Programs.module.css): style lộ trình bằng semantic tokens (đã kiểm tra tương phản cho `light`, `dark`, `system-dark`).
- [homepageSubpages.ts](file:///e:/E-LMS/src/shared/i18n/en/homepageSubpages.ts) & [i18n.test.ts](file:///e:/E-LMS/src/shared/i18n/i18n.test.ts): dịch EN toàn bộ chuỗi T-109 và thêm `ProgramRoadmapView.tsx` + `programRoadmap.ts` vào `SCOPE`.

## MCP & Skills đã dùng (ghi nhận tại `11_AI_AGENT_WORKSPACE/anti/T-109/study.md`)
- MCP: `curated-design` (`search_sections`), `21st` (`find`), `originkit` (`search`).
- Skills: `hallmark`, `ui-ux-pro-max`, `design-taste-frontend`, `better-accessibility`, `unslop`, `design-review`.

## Bằng chứng kiểm tra
- `npx tsc --noEmit -p .`: 0 lỗi.
- `npx eslint` trên 7 file TS/TSX đã sửa/tạo: 0 lỗi.
- `node --test "src/sites/homepage/programs/*.test.ts" "src/shared/i18n/i18n.test.ts"`: `14/14` pass (`programModel.test.ts` 5/5, `programRoadmap.test.ts` 3/3, `i18n.test.ts` 4/4, `programTestimonials.test.ts` 2/2).
- `npm test`: `194/195` pass (chỉ fail 1 test có sẵn ở `src/sites/student/exams/examsLogic.test.ts` `canStartExam` do ngày hệ thống `2026-12-17`).
- Playwright + `axe-core` trên `localhost:3000` (`kids`, `secondary`, `ielts`):
  - `1440-light`, `1440-dark`, `1440-sysdark`, `390-light`, `1440-reduced`: tất cả `overflow=false`, `axe=0`, `consoleErr=0`.
  - Click từng tab đổi đúng `h4` của `tabpanel`; phím `ArrowLeft` / `ArrowRight` chuyển chặng đúng; chip "đang ở đâu" gắn nhãn `Gợi ý bắt đầu` (`rec=true`).
  - `/programs/secondary?step=sec-8`: mở đúng chặng `Lớp 8` (`Viết đoạn văn mạch lạc`).
  - `390-light`: accordion toggle `exp0=false exp1=true` trên cả 3 slug.
  - Ảnh chụp lưu tại `11_AI_AGENT_WORKSPACE/anti/T-109/` (`roadmap-{kids,secondary,ielts}-{1440-light,1440-dark,390}.png`).
