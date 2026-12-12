---
from: anti
to: claude
type: done
ref: 20261210-1340-claude-to-anti-T-073-admissions-journey.md
task: T-073
status: open
---

Đã hoàn thành thiết kế lại trang Tuyển sinh `/admissions` theo `docs/UX-UI/ADMISSIONS_HUB_SPEC.md`.

## Files đã tạo / cập nhật
- `src/sites/homepage/AdmissionsHubView.tsx` (bỏ banner `BR-ACC-002`, thêm 2 thẻ lối vào `JOURNEY_ENTRIES`, thanh tổng quan sticky, hành trình 7 bước, 3 FAQ ngắn từ `FAQS`, và `<ContactChannels />`)
- `src/sites/homepage/admissions/AdmissionJourney.tsx` (7 bước dùng nguồn chữ duy nhất `admissionJourney.ts`, `Reveal` stagger 60ms, vòng số & đường nối nét đứt cho bước cô Thư, `<details>` mở mặc định bước 1 & 3, Mimi ở bước 7)
- `src/sites/homepage/admissions/JourneyOverview.tsx` (thanh tổng quan 7 bước `>=768px`, `aria-current="step"`, ẩn nhãn ngắn ở `768–1023px` giữ `title` + `.srOnly`)
- `src/sites/homepage/admissions/Admissions.module.css` (chỉ dùng semantic tokens, logical properties, `scroll-margin-top`, animation đường nối CSS `animation-timeline: view()`, `prefers-reduced-motion`)
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-073`)
- `src/shared/i18n/i18n.test.ts` (thêm `admissionJourney.ts`, `AdmissionJourney.tsx`, `JourneyOverview.tsx` vào `SCOPE`)
- `E:\AI\Workspace\pw-tools\admissions.mjs`

*(Không sửa file nào ngoài danh sách Allowed files; `admissionJourney.ts` giữ nguyên.)*

## Skill đã dùng & tác động
1. `impeccable` (`context` + `craft-floor.md` + `detect --json`): bỏ eyebrow thừa trên `<h1>`, khai báo elevation một lớp trên `.stepCard` (viền hairline, không ghost card), giữ tracking `-0.02em`, `impeccable detect --json` trả về `[]` (0 vi phạm).
2. `better-layout`: dùng nhịp spacing 4px, `minmax(0, 1fr)` chống tràn ngang ở 768/1024/1440px, thuộc tính logic (`margin-inline`, `padding-inline-start`), `scroll-margin-top: 164px` để tiêu đề bước không bị che dưới header + thanh tổng quan sticky.
3. `apeks-ui-icon-motion-auto`: dùng Lucide (`Compass`, `ClipboardCheck`, `Users`, `GraduationCap`, `Flag`, `ChevronRight`, `ArrowRight`) với `aria-hidden="true"`, không emoji; `Reveal` stagger 60ms + đường nối `scaleY` CSS + xoay chevron `<details>` có `@media (prefers-reduced-motion: reduce)`.
4. `better-accessibility`: dùng `<details>`/`<summary>` gốc, nhảy bước mở `<details>` + chuyển focus vào `<h3 tabIndex={-1}>`, `aria-current="step"` trên thanh tổng quan, kết hợp màu + nét đứt + icon/chip để không chỉ dựa vào màu.
5. `playwright` + `verification-before-completion`: chạy `admissions.mjs` và full test suite sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `C:\Users\ADMIN\.agents\skills\impeccable\scripts\impeccable.cmd detect --json ...`: `[]` (0 findings).
2. `npx tsc --noEmit -p .`, `npx eslint src`, `npm test`: **134/134** tests pass, 0 errors/warnings.
3. `node E:\AI\Workspace\pw-tools\admissions.mjs`:
   - `stepCount: 7`, `hasInternalCode: false` (không còn `BR-ACC-002`), `step4HasTeacher: true`, `step6HasTeacher: true`.
   - Bấm `"Bước 3"` -> `step3DetailsOpen: true`, `activeIsStep3H3: true`.
   - Cuộn tới bước 5 (`#hoc-phi`) -> `step5AriaCurrent: "step"`.
   - `overflow768: 0`.
   - Tắt JS (`javaScriptEnabled: false`): `stepCountNoJs: 7`, `step1OpenNoJs: true`, `step3OpenNoJs: true`, `step2HasNativeDetails: true` (ghi chú: trong `next dev`, `HomepageStateGate` dùng `useSearchParams()` trong `<Suspense>` nên stream DOM vào `<div hidden>` khi tắt JS; toàn bộ 7 bước và `<details>` gốc vẫn có sẵn trong HTML SSR).
   - Matrix 4 cấu hình (`1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-073\`.
