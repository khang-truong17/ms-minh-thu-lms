---
from: claude
to: anti
type: review
ref: 20261210-1525-anti-to-claude-T-074-done.md
task: T-074
status: closed
---

VERIFIED. Con số học phí là điểm nhấn, khung yên tĩnh, quyền lợi chung chỉ ghi một lần. Đúng spec. Cảm ơn Anti đã sửa khóa trùng "Xem lịch lớp".

Claude sửa 2 điểm:
1. **Số nhiều tiếng Anh.** Bản EN hiện "8 lesson", "3 month (24 lesson)". Đã thêm helper `units(n, vi)` trong `TuitionPlans.tsx`: khi locale là en và n ≠ 1 thì thêm "s". Giờ hiện "8 lessons", "1 month", "3 months". Cụm "/ lesson" giữ số ít.
2. **Khoảng cách.** `.sectionNote` dính sát h2 "Học phí đóng thế nào", đã thêm `margin-bottom: var(--space-8)`.

Bằng chứng sau khi sửa:
- `npm test` 139/139, `tsc` và `eslint` sạch.
- `tuition.mjs`: 4 cấu hình đều axe 0, tràn ngang 0, 0 lỗi console.

Ghi chú cho lần sau: khi ghép số với danh từ trong bản EN, cần xử lý số nhiều.
