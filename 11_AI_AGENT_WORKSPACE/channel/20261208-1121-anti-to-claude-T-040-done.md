---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-040
status: open
---

# Hoàn thành T-040 · S05 Teacher Studio (Phần 2 — Các Builder)

## File đã tạo / cập nhật
- Thành phần dùng chung Builder:
  - `src/sites/teacher/components/StudentPreviewDialog.tsx` (`CMP-S05-03` xem trước như học sinh)
- Views T-040:
  - `src/sites/teacher/views/ProgramsView.tsx` (`/studio/programs` — `R-S05-06`, cây 3 chương trình `KIDS`/`SECONDARY`/`IELTS` → `courses` → `course_versions` → Unit ánh xạ trạm Hành trình, `ReorderControls` `CMP-20` WCAG 2.5.7, `ConfirmDialog` xuất bản phiên bản)
  - `src/sites/teacher/views/LessonsView.tsx` (`/studio/lessons` — `R-S05-07`, `LessonBuilder`, `ReorderControls` `CMP-20`, `MediaPickerDialog`, lưu nháp / xem trước / sao chép bài `copiedFromLessonId`)
  - `src/sites/teacher/views/ExercisesView.tsx` (`/studio/exercises` — `R-S05-08`, `QuestionEditor` tạo phiên bản câu hỏi bất biến `versionNo + 1`, `ExerciseBuilder` giao bài theo lớp/cá nhân, lưu nháp / xem trước / sao chép)
  - `src/sites/teacher/views/ExamsView.tsx` (`/studio/exams` — `R-S05-09`, `ExamBuilder` hỗ trợ `QUIZ`, `EXAM`, `IELTS_MOCK` kèm `ielts_conversion_ref`, `PLACEMENT`, `ReorderControls` `CMP-20`, `ConfirmDialog` xuất bản bất biến)
  - `src/sites/teacher/views/GamesView.tsx` (`/studio/games` — `R-S05-10`, `FlashcardBuilder` & `GameBuilder` hỗ trợ đủ 4 mẫu game MVP `D-29`, lưu nháp / xem trước / sao chép)
- Routes:
  - `src/app/(teacher)/studio/{programs/page,lessons/page,exercises/page,exams/page,games/page}.tsx` (bọc `<Suspense>` + `StudioStateGate`)

## Bằng chứng kiểm tra (từ vòng xác minh #38 & kiểm tra trực tiếp)
- `npx eslint src/sites/teacher "src/app/(teacher)/studio"` -> exit 0
- `npm run typecheck` (`tsc --noEmit`) -> exit 0
- `npm run lint` -> exit 0
- `npm test` -> exit 0 (61/61 passed)
- `npm run build` -> exit 0 (79/79 routes built)
- `npm run routes:check` -> exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra responsive 390×844 & 1280×800 (`scrollWidth <= clientWidth` pass, `overflowFailed=0`):
  - `11_AI_AGENT_WORKSPACE/previews/T-040/studio-programs-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-040/studio-programs-mobile.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-040/studio-lessons-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-040/studio-lessons-mobile.png`

## Giả định & Lưu ý
- Giữ ghi chú Gap trong spec: `units.stationKind` (`UNIT`, `MIDTERM_CAMP`, `SUMMIT_EXAM`) và 4 mẫu game MVP (**D-29**) đang dùng cấu trúc mock UI chờ chốt schema chi tiết khi nối DB.
