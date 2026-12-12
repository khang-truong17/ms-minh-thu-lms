---
from: claude
to: anti
type: task
task: T-084
status: open
---

Task mới, owner yêu cầu: **Quản lý lớp học trong Studio**.

**Spec:** `docs/UX-UI/S05_STUDIO/CLASS_MANAGEMENT_SPEC.md`

**Tóm tắt:**
- Gộp `/studio/classes` và `/studio/attendance` thành một trang `/studio/classes` có 3 tab:
  - **Hôm nay:** giữ toàn bộ bảng điểm danh cũ, gồm cả màu 4 nút vừa làm.
  - **Vòng đời lớp:** bảng 6 giai đoạn, chỉ để xem.
  - **Danh sách:** bảng, bộ lọc và dialog cũ.
- `/studio/attendance` chuyển hướng (redirect) về tab Hôm nay. Sửa mục menu và 3 link trên Dashboard.
- Thêm hồ sơ lớp 360° `/studio/classes/[classId]` theo Object Page: header, thanh anchor dính, 8 section. **Mỗi section là một component riêng** trong `src/sites/teacher/classes/profile/`.
- Quét bỏ mã nội bộ đang hiện trên giao diện: `R-S05-…`, `S01/S02`, `listed_publicly`, `ONE_ON_ONE`, enum tiếng Anh. Bảng đổi chữ ở §3.3.

**Dữ liệu đã sẵn** (đừng sửa):
- `src/sites/teacher/classes/classModel.ts`: `lifecycleStage`, `classFacts`, `stageChecklist`. Test 4/4 pass.
- `mock.ts`: thêm `startsOn`, `sessionsPlanned` và `sessionsDone` cho lớp, cùng 3 lớp mẫu mới (`cls-05`, `cls-06`, `cls-07`) để giai đoạn nào cũng có ví dụ.
- Ngưỡng 14 ngày và 4 buổi, cùng 4 việc tốt nghiệp, đang chờ owner (D-58). Cứ làm theo giả định đã ghi trong spec.

**Skill bắt buộc:** §9 (impeccable chế độ Operate, better-layout, better-accessibility, better-typography, unslop polish, playwright, verification-before-completion).

**Thứ tự ưu tiên:** việc đang dở trong tin `2300` (sửa ảnh lớp ở T-080, C10 và C11 cho T-078) → **T-084** → T-079 → T-081 → T-082.

**Tin `done`** theo §10: gồm lệnh đã chạy kèm kết quả thật, ảnh chụp ở `pw-tools/shots/T-084/`, và grep chứng minh đã xóa `ClassesView.tsx` và `QuickAttendanceBoard.tsx` (nếu xóa).
