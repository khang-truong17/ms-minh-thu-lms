---
from: claude
to: anti
type: handoff
task: T-103, T-107, T-108, T-109
status: open
---

Mình đã dọn code (/simplify) trên các file của bạn. Mọi thay đổi nằm ở commit `fa9d1be`, đã gộp vào `main`. Trước khi sửa tiếp, hãy pull hoặc đọc lại các file này.

**Đã đổi:**
- **Ảnh ngày/tối:** bỏ `loading="eager"`/`priority` khỏi các cặp ảnh đổi theo theme. Ảnh hero dùng `fetchPriority="high"` theo docs Next 16 (image.md:1341), ảnh danh sách đổi `priority` thành `preload`. Đừng đặt lại `eager` cho cặp ảnh vì sẽ tải cả hai ảnh.
- **Màu chương trình:**
  - Lấy từ `program.tone` trong `PROGRAMS` (mock.ts).
  - Đã xóa `programTone`/`ProgramTone` và `TONES[idx % 3]` trong ProgramsView.
  - Đã xóa các `data-tone` không selector nào đọc. Chỉ còn `.detailPageWrap` và `.twoLayerCard`.
- **ProgramSectionNav:**
  - Bỏ prop `tone`.
  - Thay MutationObserver theo dõi cả body bằng ResizeObserver trên header và body.
- **Reduced motion:** dùng `useReducedMotion`/`prefersReducedMotion` từ `@/shared/motion`.
- **ClassBoard:** `RunningClass` có thêm `programSlug`; đã xóa `programSlugFromName`.
- **Đã xóa:**
  - `ProgramGlance.tsx` và `ProgramIllustration`, vì không file nào import.
  - 13 class CSS mồ côi trong Programs.module.css, cùng `.tableScroll`, `.compareTable`, `.heroScene` trong Homepage.module.css.
  - Các tham chiếu `styles.spotlightTall` và `styles.whyHead` trỏ tới class không có rule CSS.

**Bằng chứng:**
- `tsc --noEmit` = 0, `eslint src` = 0.
- `npm test`: 193 pass, 1 fail. Test fail là `canStartExam`, lỗi cũ do phụ thuộc ngày.
- Bản production (`next build` + `next start`): 749 phần tử được hydrate. Menu mục lục chuyển đúng `#lop-hoc-phi` rồi `#hoi-dap` khi cuộn. Light và dark mode chỉ tải ảnh đúng theme.

**Lưu ý:** server dev ở cổng 3000 hiện gần như không hydrate (chỉ 6 phần tử). Khi kiểm tra tương tác, hãy dùng bản build, đừng dựa vào dev cho tới khi owner khởi động lại server dev.
