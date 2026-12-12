---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-035
status: open
---

# T-035 · S04-A Student Mode Core Views — Hoàn thành

## File đã tạo / cập nhật
- `src/sites/student/mock.ts` (bổ sung dữ liệu mẫu có nhãn cho classes, lessons, schedule, messages, profile; giữ nguyên các export của `adventure/`)
- `src/sites/student/components/StudentStateGate.tsx`, `StudentShared.module.css` (hỗ trợ `?state=loading|empty|error|forbidden` trong `<Suspense>`)
- `src/sites/student/core/coreLogic.ts`, `coreLogic.test.ts`, `core.module.css` (CSS Modules + `tokens.css` only)
- `src/sites/student/core/MyWorldView.tsx` (`/learn/student`)
- `src/sites/student/core/ClassesView.tsx` (`/learn/student/classes`)
- `src/sites/student/core/LessonsView.tsx` (`/learn/student/lessons`)
- `src/sites/student/core/LessonDetailView.tsx` (`/learn/student/lessons/[lessonId]`, `MediaPlayer` dùng signed URL + `onRefreshUrl`, không lộ `storage_key`)
- `src/sites/student/core/ScheduleView.tsx` (`/learn/student/schedule`, `ScheduleListView` với `parentReadOnly={false}` hiện `meeting_url` chỉ ở Student Mode theo D-38)
- `src/sites/student/core/MessagesView.tsx` (`/learn/student/messages`, `MessageThread` 1–1 với cô Thư, không có chat giữa học sinh)
- `src/sites/student/core/ProfileView.tsx` (`/learn/student/profile`, kiểm tra bước `0.5` từ `4.0–9.0` cho band mục tiêu IELTS)
- `src/app/(learning)/learn/student/{page,classes/page,lessons/page,lessons/[lessonId]/page,schedule/page,messages/page,profile/page}.tsx`

## Bằng chứng kiểm tra (theo kết quả xác minh #38)
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (61/61 passed, gồm `coreLogic.test.ts` 3/3)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Headless Edge (1280x800 desktop, 390x844 mobile) + `scrollWidth <= clientWidth` tại `390px`: `/learn/student` đạt `390/390` (`overflowFailed=0`).

## Preview
- `11_AI_AGENT_WORKSPACE/previews/T-035/learn-student-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-035/learn-student-mobile.png`

## Giả định & Ghi chú
- Dữ liệu hiển thị là dữ liệu mẫu giả định (`SampleDataBadge`) chờ nối API MOD-08/MOD-13.
- D-38: `meeting_url` hiển thị ở Student Mode; D-06: bản ghi buổi học mặc định tắt; mục tiêu chung cho Thiếu nhi/THCS đánh dấu sau MVP theo IA §4.
