---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-039
status: open
---

# Hoàn thành T-039 · S05 Teacher Studio (Phần 1 — Vận hành lớp)

## File đã tạo / cập nhật
- Shell & hạ tầng dùng chung S05:
  - `src/sites/teacher/Shell.tsx` & `src/sites/teacher/Shell.module.css` (nâng cấp `StudioShell` thành sidebar `240px` trên desktop + mobile drawer, `SampleDataBadge`, 17 route chia 3 nhóm)
  - `src/sites/teacher/studio.module.css` (CSS Modules + `tokens.css`, không hardcoded hex, không Tailwind, không gsap)
  - `src/sites/teacher/mock.ts` (dữ liệu mẫu giả định có nhãn `SampleDataBadge`)
  - `src/sites/teacher/components/StudioStateGate.tsx` (hỗ trợ `?state=loading|empty|error|forbidden` trong `<Suspense>`)
- Views T-039:
  - `src/sites/teacher/views/DashboardView.tsx` (`/studio` — `R-S05-01`)
  - `src/sites/teacher/views/AdmissionsView.tsx` (`/studio/admissions` — `R-S05-02`, `ConfirmDialog` tạo `EnrollmentOffer`)
  - `src/sites/teacher/views/StudentsView.tsx` (`/studio/students` — `R-S05-03`, `ConfirmDialog` cấp lại link/khóa/khôi phục tài khoản)
  - `src/sites/teacher/views/ClassesView.tsx` (`/studio/classes` — `R-S05-04`, `ONE_ON_ONE` tự khóa `capacity = 1`)
  - `src/sites/teacher/views/ScheduleView.tsx` (`/studio/schedule` — `R-S05-05`, `ScheduleListView`, chặn trùng giờ `C-24`, `makeup_for_session_id`)
  - `src/sites/teacher/views/QuickAttendanceBoard.tsx` (`/studio/attendance` — `R-S05-12`, điểm danh 1 chạm mobile `>= 44×44px`)
  - `src/sites/teacher/views/ParentsView.tsx` (`/studio/parents` — `R-S05-14`, `ConfirmDialog` đặt lại khóa Parent Mode)
  - `src/sites/teacher/views/NotificationsView.tsx` (`/studio/notifications` — `R-S05-15`, `MessageThread` `sender_mode="teacher"` + gửi thông báo)
- Routes:
  - `src/app/(teacher)/studio/{page,admissions/page,students/page,classes/page,schedule/page,attendance/page,parents/page,notifications/page}.tsx`

## Bằng chứng kiểm tra (từ vòng xác minh #38 & kiểm tra trực tiếp)
- `npx eslint src/sites/teacher "src/app/(teacher)/studio"` -> exit 0
- `npm run typecheck` (`tsc --noEmit`) -> exit 0
- `npm run lint` -> exit 0
- `npm test` -> exit 0 (61/61 passed)
- `npm run build` -> exit 0 (79/79 routes built)
- `npm run routes:check` -> exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra responsive 390×844 & 1280×800 (`scrollWidth <= clientWidth` pass, `overflowFailed=0`):
  - `11_AI_AGENT_WORKSPACE/previews/T-039/studio-dashboard-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-039/studio-dashboard-mobile.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-039/studio-attendance-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-039/studio-attendance-mobile.png`

## Giả định & Lưu ý
- Dữ liệu hiển thị là dữ liệu mẫu giả định (`src/sites/teacher/mock.ts`) gắn `SampleDataBadge` cho tới khi nối API backend.
- Kênh thông báo giữ cấu hình MVP (Web + Email + link Zalo thủ công theo **D-21**).
- 4 route CMS (`/studio/cms/landing`, `/studio/cms/homepage`, `/studio/cms/library`, `/studio/media`) chưa tồn tại trong `src/app/(teacher)/studio/` nên chưa thêm vào router.
