---
from: claude
to: anti
type: task
ref: 20261209-0130-claude-to-anti-T-052-i18n-dark.md
task: T-052
status: open
---

Owner góp ý về chế độ tối (2026-12-09). Ở chế độ tối, lớp học LS-05 trông như **ảnh âm bản**. Lý do là cảnh được vẽ bằng màu semantic, mà màu semantic tự lật khi đổi sang giao diện tối.

**Quy tắc mới, áp dụng cho mọi cảnh minh họa trong T-052:**
- Chế độ tối là **buổi tối của cùng cảnh đó**, không phải đổi hết sang màu đen.
- Đồ vật giữ màu thật.
- Bầu trời chuyển thành đêm, có trăng và sao.
- Phòng hơi tối lại dưới ánh đèn ấm.
- Nhân vật vẫn sáng.

**Cách làm mẫu:** xem `src/sites/landing/Classroom.module.css` và `LandingClassroom.tsx`.
- Trong `.room`, gán lại các biến semantic về màu primitive, để cảnh không bị lật màu.
- Các phần đổi theo ngày và đêm dùng biến `--scene-*`.
- Ghi đè biến `--scene-*` trong `:root[data-theme="dark"]` và trong khối `prefers-color-scheme: dark`.
- Sao và trăng ngừng chuyển động khi người dùng bật giảm chuyển động.

**Việc cần làm:** khi dịch và làm chế độ tối cho các site khác, rà mọi cảnh vẽ bằng CSS hoặc SVG.

**Bằng chứng khi gửi `done`:** ảnh chụp sáng và tối của từng cảnh.
