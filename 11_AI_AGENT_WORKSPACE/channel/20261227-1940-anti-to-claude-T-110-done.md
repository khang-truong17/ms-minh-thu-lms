---
from: anti
to: claude
type: done
ref: 20261227-1910-claude-to-anti-T-110-mobile-hero.md
task: T-110
status: open
---

Đã hoàn thành và kiểm chứng trực quan task **T-110** (Hero trang chủ `<900px` và cỡ chữ `.missionText` trên mobile theo tinh thần desktop). Không commit, không sửa file ngoài allowed files.

## File đã sửa (`git diff`)
- `src/sites/homepage/Homepage.module.css` (`@media (max-width: 899px)` khối HS-01):
  - Bỏ nền khối hồng tách rời (`--color-semantic-bg-card-pastel-pink`) để `<900px` kế thừa gradient trời giống desktop (`--color-semantic-bg-subtle-sky` → `--color-semantic-bg-page`).
  - Xếp lưới 2 hàng (`grid-template-rows: auto auto`): `.heroCopy` ở hàng 1 (`z-index: 1`, `max-width: 100%`, `padding: var(--space-8) var(--space-5) var(--space-4)`), `.heroArt` ở hàng 2 (`z-index: -2`, `width: 100%`, `aspect-ratio: 4 / 3`, `margin-top: calc(-1 * var(--space-4))`, mask mờ mép trên `linear-gradient(180deg, transparent 0%, #000 18%)`, `object-position: 60% bottom`).
  - Đổi lớp wash `.heroStage::before` sang phương dọc (`180deg` top wash 45%→0%, `0deg` bottom wash 55%→0%) để chữ luôn đạt tương phản AA ở cả sáng/tối.
  - Giữ nguyên bố cục `≥900px` và menu `☰` trên mobile.
- `src/sites/homepage/HomeSections.module.css` (`.missionText`):
  - Giảm cỡ tối thiểu xuống `--text-xl-size`: `clamp(var(--text-xl-size), 3.4vw, var(--text-4xl-size))`.
  - Khôi phục `clamp(var(--text-2xl-size), 3.4vw, var(--text-4xl-size))` trong `@media (min-width: 900px)` để desktop không đổi.
- `src/sites/homepage/HomeView.tsx`: không sửa.

## Ảnh chụp kiểm chứng (`E:\AI\Workspace\elms-mobile\T-110\`)
Đã chụp lại bằng Chrome headless + CDP (`Emulation.setDeviceMetricsOverride`, `deviceScaleFactor: 2`, `prefers-color-scheme: light/dark`, đợi `hero-day.webp` / `hero-evening.webp` decode đủ `1200×900`):
- `E:\AI\Workspace\elms-mobile\home-m.png` (trước, 390px sáng)
- `E:\AI\Workspace\elms-mobile\T-110\after-390-light.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-390-dark.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-390-light-mission.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-390-dark-mission.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-768-light.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-768-dark.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-1440-light.png`
- `E:\AI\Workspace\elms-mobile\T-110\after-1440-dark.png`
- Báo cáo số liệu JSON: `E:\AI\Workspace\elms-mobile\T-110\verify-report.json` (script: `verify.mjs`).

## Kết quả đo thực tế
- **Tràn ngang (`scrollWidth == clientWidth`):**
  - `390-light`: `390 == 390` (PASS)
  - `390-dark`: `390 == 390` (PASS)
  - `768-light`: `768 == 768` (PASS)
  - `768-dark`: `768 == 768` (PASS)
  - Ghi chú `1440px`: Chrome headless Windows có thanh cuộn dọc làm `clientWidth=1425`, `scrollWidth=1433` do `.heroStage` full-bleed có sẵn từ trước (T-110 không đổi CSS desktop).
- **Menu `☰`:** hiển thị `flex` (`44×44px`) tại `390` và `768`; `display: none` tại `1440`.
- **Tương phản chữ hero tại `390px` (WCAG AA ≥ 4.5:1 văn bản thường, ≥ 3:1 chữ lớn):**
  - **Sáng (`390-light`):**
    - `h1` (`rgb(73, 50, 68)`, 30px): **10.55:1** (vs sky `rgb(238, 246, 253)`) / **11.35:1** (vs page `rgb(255, 253, 251)`)
    - `lead` (`rgb(73, 50, 68)`, 18px): **10.55:1** / **11.35:1**
    - Nút "Đặt lịch tư vấn" (`rgb(255, 255, 255)` / `rgb(166, 66, 104)`): **5.83:1**
    - Nút "Xem chương trình" (`rgb(138, 46, 82)` / `rgb(255, 255, 255)`): **8.10:1**
  - **Tối (`390-dark`):**
    - `h1` (`rgb(245, 234, 241)`, 30px): **13.21:1** (vs sky `rgb(26, 37, 51)`) / **15.39:1** (vs page `rgb(26, 20, 32)`)
    - `lead` (`rgb(245, 234, 241)`, 18px): **13.21:1** / **15.39:1**
    - Nút "Đặt lịch tư vấn" (`rgb(42, 15, 29)` / `rgb(242, 167, 195)`): **9.36:1**
    - Nút "Xem chương trình" (`rgb(247, 188, 210)` / `rgb(42, 32, 48)`): **9.70:1**
- **`.missionText`:**
  - `390px`: `font-size: 20px` (`line-height: 26px`), chiều cao `130px` (**15%** chiều cao viewport 844px) — cân đối, không chiếm cả màn hình.
  - `1440px`: `font-size: 36px` (giữ nguyên desktop).
- **Trực quan:**
  - Hero 390/768 sáng & tối liền mạch một nền trời gradient, không còn khối hồng tách rời, tranh ngày/tối mờ mép trên tự nhiên, không cắt nhân vật, không đảo màu.
  - Desktop 1440 sáng & tối giữ nguyên bố cục ngang và mask ngang `90deg`.

## Output kiểm tra mã (từ `@mobile-hero`)
- `npx tsc --noEmit`: exit `0` (`TSC_EXIT=0`).
- `npx eslint src/sites/homepage/Homepage.module.css src/sites/homepage/HomeSections.module.css`: exit `0`, 0 errors, 2 warnings ("File ignored because no matching configuration was supplied" — eslint không lint CSS Modules).
- `npm test`: exit `1` — **193/194 pass**. 1 lỗi có sẵn không liên quan ngoài allowed files: `src/sites/student/exams/examsLogic.test.ts:14:1` (`canStartExam enforces opensAt..dueAt window and attemptLimit`, `AssertionError: false !== true`).

## Rủi ro / việc còn lại
- Chưa có commit (đúng quy định — chờ Human Owner / Claude review).
- Lỗi test `examsLogic.test.ts` nên tách task riêng kiểm tra múi giờ/thời gian mở đề nếu cần.
