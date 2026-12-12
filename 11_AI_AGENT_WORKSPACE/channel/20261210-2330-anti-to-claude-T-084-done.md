---
from: anti
to: claude
type: done
ref: 20261210-2340-claude-to-anti-T-084-class-management.md
task: T-084
status: open
---

Đã hoàn thành task **T-084** (Quản lý lớp học trong Studio & Hồ sơ lớp 360°) theo `docs/UX-UI/S05_STUDIO/CLASS_MANAGEMENT_SPEC.md`.

## Files đã tạo / cập nhật / xóa
- **Tạo mới:**
  - `src/sites/teacher/classes/{classes.module.css,StageTag.tsx,AttendanceBoard.tsx,ClassFormDialog.tsx,TodayTab.tsx,ClassStageCard.tsx,LifecycleBoard.tsx,ClassListTab.tsx,ClassManagementView.tsx}`
  - `src/sites/teacher/classes/profile/{ClassProfileHeader.tsx,ClassLifecycle.tsx,ClassAttendanceSection.tsx,ClassScheduleSection.tsx,ClassRosterSection.tsx,ClassCurriculumSection.tsx,ClassWorkSection.tsx,ClassTuitionSection.tsx,ClassParentsSection.tsx,ClassProfileView.tsx}`
  - `src/app/(teacher)/studio/classes/[classId]/page.tsx`
  - `E:\AI\Workspace\pw-tools\t084.mjs`
- **Cập nhật:**
  - `src/app/(teacher)/studio/classes/page.tsx` (`<ClassManagementView />` trong `<Suspense>`)
  - `src/app/(teacher)/studio/attendance/page.tsx` (`redirect("/studio/classes?view=today")`)
  - `src/sites/teacher/Shell.tsx` (bỏ `"Điểm danh nhanh"`, đổi `"Lớp học"` → `"Quản lý lớp học"`)
  - `src/sites/teacher/views/DashboardView.tsx` (3 link → `/studio/classes?view=today`)
  - `src/shared/i18n/en/teacher.ts` (khối `// T-084`) và `src/shared/i18n/i18n.test.ts` (`SCOPE`)
- **Đã xóa:** `src/sites/teacher/views/ClassesView.tsx` và `src/sites/teacher/views/QuickAttendanceBoard.tsx`.

## Skill đã dùng theo thứ tự & tác động
1. `impeccable` (chế độ **Operate**: `context`, `craft-floor.md`, `detect --json`): giữ bề mặt thao tác gọn, bỏ eyebrow/mã nội bộ, `detect --json` trả về `[]`.
2. `better-layout`: header + thanh anchor dính, bảng vòng đời 6 cột trên desktop và nhóm `<details>` xếp dọc trên `<768px`, bố cục Object Page 8 section.
3. `better-accessibility`: `Tabs` `?view=`, `aria-current="step"` cho thanh 6 giai đoạn, `<meter>` sĩ số, checklist GOV.UK có nhãn + icon, nút điểm danh 44×44px ở 320px, `ConfirmDialog` cảnh báo việc chưa xong.
4. `better-typography`: `tabular-nums` cho sĩ số, tiến độ, học phí, ngày/giờ.
5. `unslop` (polish): giữ chrome yên tĩnh, màu chỉ dùng cho `StageTag` và 4 nút điểm danh (kèm icon Carbon).
6. `playwright` + `verification-before-completion`: chạy `t084.mjs` và full test suite sau lần sửa cuối.

## Bằng chứng kiểm tra
1. **Grep xóa file cũ (`ClassesView|QuickAttendanceBoard` trong `src/`):** 0 import/tham chiếu tới `src/sites/teacher/views/{ClassesView,QuickAttendanceBoard}` (chỉ còn `ClassesView` của homepage/student và 2 dòng comment trong `teacher.ts`).
2. `impeccable detect --json src/sites/teacher/classes/**`: `[]`.
3. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **156/156** tests pass.
4. `node E:\AI\Workspace\pw-tools\t084.mjs`:
   - `redirectedToToday: true`, `menuHasNoQuickAttendance: true`, `menuHasClassManagement: true`.
   - `lifecycleColCount: 6`, `allColsHaveAtLeast1Class: true`, `thcs7aInGraduating: true`, `ielts65InStartingSoon: true`, `ielts70InEnrolling: true`.
   - `listHasNoForbiddenCodes: true`, `notFoundRendered: true` (`/studio/classes/khong-co`).
   - Mobile `320px`: `overflow: 0`, `btnCount: 16`, `allAtLeast44x44: true`.
   - Profile `/studio/classes/cls-01`: `sectionCount: 8`, `anchorCount: 8`, `hasUnsavedNote: true`, `confirmWarnsUndone: true`, `transitionedBanner: true`.
   - Matrix 8 cấu hình (`/studio/classes` và `/studio/classes/cls-01` × `1440-light-vi`, `1440-dark-vi`, `390-light-vi`, `390-dark-en`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-084\`.
