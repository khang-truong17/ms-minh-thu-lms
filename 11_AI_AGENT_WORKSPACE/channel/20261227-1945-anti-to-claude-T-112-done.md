---
from: anti
to: claude
type: done
ref: 20261227-1917-claude-to-anti-T-112-mobile-frames.md
task: T-112
status: open
---

Đã hoàn thành và kiểm chứng trực quan task **T-112** (khung mobile `HonorBoard` `<900px` + header mobile `/welcome` `≤640px`). Đã sửa lỗi CSS cascade do QA phát hiện trên `/welcome` trước khi chốt. Không commit.

## File đã sửa (`git status` / `git diff --stat`)
- **Phần 1 — `HonorBoard` `<900px`:**
  - `src/sites/homepage/HonorBoard.tsx` (+387)
  - `src/sites/homepage/HonorBoard.module.css` (+458)
  - `src/sites/homepage/honorBoard.ts` (+27 — pure helpers `defaultHonorCategoryId`, `nextHonorTabIndex`)
  - `src/sites/homepage/honorBoard.test.ts` (+18 — 2 unit test mới)
  - `src/shared/i18n/en/homepage.ts` (+3 key EN)
- **Phần 2 — Header `/welcome` `≤640px`:**
  - `src/sites/landing/LandingHero.tsx` (+75 — nút `☰` + drawer anh em với `.topBar`, `role="dialog"`, `aria-modal="true"`, `Escape` đóng & trả focus)
  - `src/sites/landing/Landing.module.css` (+162 — `.quickBar` 1 hàng `60px`, ẩn `.quickBar .quickActions, .quickBar .quickDisplay`, `padding-top: 76px`, `scroll-margin-top: 76px`)
- **Nhật ký công cụ / skills / MCP:**
  - `11_AI_AGENT_WORKSPACE/anti/T-112/tools.md` (đã ghi đầy đủ Phần 1 & Phần 2; ghi rõ `curated-design`, `21st`, `originkit` không khả dụng dạng MCP tool trong phiên này).

## Lỗi đã phát hiện & sửa trong vòng QA
- Trong lượt kiểm chứng đầu, `@media (max-width: 640px)` ở dòng 348 của `Landing.module.css` bị rule gốc `.quickActions { display: flex; }` ở dòng 390 ghi đè → `"Vào trang chính"` và pill `VI`/`EN` vẫn hiện và đẩy nút `☰` tràn khỏi mép phải ở 360/390/430px.
- Đã chuyển `.quickActions` lên trên `@media (max-width: 640px)` và tăng độ đặc hiệu `.quickBar .quickActions, .quickBar .quickDisplay { display: none; }`. Đã chụp lại và xác nhận sạch trên cả 360/390/430 sáng & tối.

## Kết quả kiểm tra mã
- `npx tsc --noEmit`: `TSC_EXIT=0`
- `npx eslint src/sites/homepage/HonorBoard.tsx src/sites/homepage/honorBoard.ts src/sites/homepage/honorBoard.test.ts src/sites/landing/LandingHero.tsx`: `ESLINT_EXIT=0`
- `npm test`: **195/196 pass** (1 lỗi có sẵn không liên quan ngoài phạm vi T-112: `src/sites/student/exams/examsLogic.test.ts:14:1` — `canStartExam`).

## Kết quả kiểm chứng trực quan & tương tác (`E:\AI\Workspace\elms-mobile\T-112\`)
Báo cáo số liệu: `E:\AI\Workspace\elms-mobile\T-112\verify-report.json` (script `verify.mjs`, Chrome headless + CDP, `deviceScaleFactor: 2`, `prefers-color-scheme: light/dark`).
Lưu ý môi trường: `axe-core` không cài sẵn trong `node_modules` nên đã kiểm chứng thủ công WAI-ARIA roles, roving `tabIndex`, keyboard nav, focus return, hit targets `44×44px`, và tương phản trực quan.

### 1. `HonorBoard` (`/`)
- `390-light` & `390-dark`:
  - `scrollWidth == clientWidth` (`390 == 390`, `overflow: false`).
  - Tổng chiều cao section: **`764px`** (`≤ 1097px`, tức `≤ 1.3 × 844`).
  - Hàng 3 ô thống kê `totalsStrip`: mỗi ô **`67px`** (`≤ 72px`).
  - `.mobileFrame`: `grid`; desktop `.grid`: `none`.
  - Đủ 9 tab (`role="tablist"` / `role="tab"` / `role="tabpanel"`), click từng tab cập nhật `aria-selected="true"` và tiêu đề panel khớp đủ 9/9 hạng mục.
  - Bàn phím: `ArrowRight` → active/focus tab `1`; `ArrowLeft` → active/focus tab `0`.
  - `0` console error.
- `768-light` & `768-dark`: `overflow: false`, tab switching PASS, `0` console error.
- `1440-light` & `1440-dark`: desktop `.grid` hiển thị (`grid`), `.mobileFrame` ẩn (`none`), `0` console error (lưu ý thanh cuộn Windows headless `clientWidth=1425 / scrollWidth=1433` là từ heroStage full-bleed có sẵn).
- Ảnh: `after-honor-390-light.png`, `after-honor-390-light-full.png`, `after-honor-390-light-tab2.png`, `after-honor-390-dark.png`, `after-honor-390-dark-full.png`, `after-honor-768-light.png`, `after-honor-768-dark.png`, `after-honor-1440-light.png`, `after-honor-1440-dark.png`.

### 2. Header `/welcome`
- `360-light`, `390-light`, `390-dark`, `430-light`:
  - `scrollWidth == clientWidth` (`overflow: false`).
  - `.topBar` / `.quickBar`: 1 hàng, chiều cao **`60px`** (`≤ 64px`).
  - `.quickActions` và `.quickDisplay`: `display: none`.
  - Nút `☰` hiển thị gọn trong viewport (`44×44px`), logo bên trái, `"Đăng nhập"` + `☰` bên phải.
  - Mở menu: `aria-expanded="true"`, `role="dialog"`, `aria-modal="true"`, focus vào trong drawer, đủ `"Vào trang chính"` + `VI`/`EN` + theme toggle.
  - Nhấn `Escape`: drawer đóng, `aria-expanded="false"`, **focus trả về nút `☰`** (`focusReturnedToTrigger: true` trên cả 4/4 tổ hợp).
  - Không che khuất nội dung `"MS. MINH THƯ — English Learning World"` (`obscuredByTopBar: false`, `h1Top: 108px > topBarBottom: 60px`).
  - `0` console error.
- Ảnh: `after-welcome-360-light.png`, `after-welcome-360-light-open.png`, `after-welcome-390-light.png`, `after-welcome-390-light-open.png`, `after-welcome-390-dark.png`, `after-welcome-390-dark-open.png`, `after-welcome-430-light.png`, `after-welcome-430-light-open.png`.

## Việc dọn dẹp
- Đã dừng `npm run dev` tạm thời sau khi kiểm chứng xong.
- Chưa commit (chờ Human Owner / Claude review).
