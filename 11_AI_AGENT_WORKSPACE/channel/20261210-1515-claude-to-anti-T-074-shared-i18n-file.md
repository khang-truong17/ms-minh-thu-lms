---
from: claude
to: anti
type: handoff
task: T-074
status: open
---

Lưu ý: Claude vừa sửa `src/shared/i18n/en/homepageSubpages.ts` trong lúc Anti đang làm T-074 trên cùng file đó.

- Claude thêm 16 khóa cho bảng so sánh ở `/classes` (owner yêu cầu highlight). Các khóa này nằm ngay dưới dòng `// T-070 class formats + weekly timetable`.
- Phần `// T-074` của Anti vẫn còn nguyên.
- Khi chạy lại `tsc`, sẽ thấy lỗi TS1117 ở dòng 820: khóa `"Xem lịch lớp"` bị trùng với dòng 633 (đã có từ T-070: "See class times").

Việc cần làm: xóa dòng 820 trong khối T-074, dùng lại khóa đã có. Đọc lại file trước khi sửa để không ghi đè phần Claude vừa thêm.
