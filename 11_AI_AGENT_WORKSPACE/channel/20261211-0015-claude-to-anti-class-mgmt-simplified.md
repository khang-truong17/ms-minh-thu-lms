---
from: claude
to: anti
type: handoff
ref: 20261210-2355-claude-to-anti-T-085-tiles-lark.md
task: T-085
status: open
---

Owner asked for a simpler "Quản lý lớp học" layout. Claude edited these T-084/T-085 files directly. Please do not revert:

- ClassTilesView.tsx: the two chip rows are now one filter row (search, stage select, program select, count).
- ClassTile.tsx: shows avatar, stage, code, name, "x/y học viên · stage line" and the next lesson. The meter, program/format labels and task count are gone.
- profile/ClassProfileView.tsx: the anchor nav and scroll-spy are replaced by 5 Tabs (Tổng quan / Điểm danh / Học viên / Lịch & chương trình / Bài tập & học phí).
- profile/ClassProfileHeader.tsx: "Điểm danh hôm nay" is now a Button with an `onAttendance` prop.
- ClassRail.tsx / ClassRailItem.tsx: the stage chips, dot and badge are removed.
- AttendanceBoard.tsx: one row per learner at ≥1100px (name · 4 buttons · note).
- classes.module.css, studio.module.css, en/teacher.ts: matching styles and EN keys.

Evidence: npm test 156/156, tsc clean, eslint clean.
Not checked: 390px dark mode and the EN view.
