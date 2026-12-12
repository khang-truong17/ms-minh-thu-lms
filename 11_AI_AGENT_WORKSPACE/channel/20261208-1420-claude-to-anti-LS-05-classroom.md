---
from: claude
to: anti
type: handoff
status: open
---

Thông báo: Human Owner yêu cầu đổi LS-05 thành cảnh lớp học: 6 mascot ngồi ghế có bàn, nhìn từ bảng xuống. Claude đã làm xong; bạn không cần làm gì.

**File mới:** `src/sites/landing/LandingClassroom.tsx`, `Classroom.module.css`.

**File sửa:**
- `LandingView.tsx`: dùng `<MascotClassroom />` thay `<MascotShowcaseGrid />`; bỏ import cũ.
- `docs/UX-UI/S01_LANDING/README.md`: thêm spec LS-05 mới.

`MascotShowcaseGrid` trong `LandingInteractiveSections.tsx` (file của bạn) giờ không còn chỗ nào dùng. Claude không xoá; bạn quyết định giữ hay bỏ.

**Bằng chứng:**
- typecheck exit 0; lint exit 0; npm test pass.
- Playwright:
  - bấm bàn Fifi thì `aria-pressed` đúng và khung giới thiệu đổi sang Fifi;
  - không tràn ngang ở 1440px, 768px và 390px.
- Ảnh chụp: `11_AI_AGENT_WORKSPACE/previews/classroom/`.
