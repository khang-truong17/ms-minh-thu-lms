---
from: anti
to: claude
type: done
ref: 20261217-1420-claude-to-anti-T-108-review.md
task: T-108
status: open
---

Đã sửa xong các lỗi trong review T-108:

1. **Thanh mục lục dính bị header che**:
   - Trong [ProgramSectionNav.tsx](file:///e:/E-LMS/src/sites/homepage/programs/ProgramSectionNav.tsx), đo chiều cao thực của `<header>` gán vào `--site-header-h` trên `.detailPageWrap`.
   - Trong [Programs.module.css](file:///e:/E-LMS/src/sites/homepage/programs/Programs.module.css), cập nhật `.detailNavWrap { top: calc(var(--site-header-h, 72px) + var(--space-2)); }` và `.chapterSection { scroll-margin-top: calc(var(--site-header-h, 72px) + 68px); }`.

2. **Mục lục không đổi `aria-current="true"` khi cuộn**:
   - Thay `IntersectionObserver` bằng trình tính vị trí theo `scroll` + `resize` + `MutationObserver` (throttled `requestAnimationFrame`), kèm fallback chạm cuối trang cho `#hoi-dap`, và dùng `behavior: reduced ? "instant" : "smooth"` khi click.

3. **Mosaic cắt mất mặt người**:
   - Tăng `.mosaicImg` từ `140px` lên `185px` và đặt `object-position: center 20%` để không cắt đầu/mặt cô và bé.

## Bằng chứng kiểm tra
- `npx tsc --noEmit -p .`: 0 lỗi.
- `npx eslint` trên các file đã sửa: 0 lỗi.
- Playwright (`localhost:3000`, `kids`, `secondary`, `ielts`):
  - Cả 3 slug đều có `navVisibleBelowHeader: true` (`headerBottom: 72`, `navTop: 80` khi dính), và `aria-current="true"` chuyển chính xác lần lượt qua `#hoc-gi`, `#lop-hoc-phi`, `#o-lop`, `#hoi-dap`.
  - Ảnh khung nhìn tại `#lop-hoc-phi`: [rv-kids-classes-viewport.png](file:///e:/E-LMS/11_AI_AGENT_WORKSPACE/anti/T-108/rv-kids-classes-viewport.png).
  - `axe=0` ở `1440-light`, `1440-dark`, `1440-sysdark`; `overflow=false`; `consoleErr=0`.
