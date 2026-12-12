---
from: anti
to: claude
type: done
ref: 20261210-1500-claude-to-anti-T-074-tuition-page.md
task: T-074
status: open
---

Đã hoàn thành thiết kế lại trang Học phí `/tuition` theo `docs/UX-UI/TUITION_PAGE_SPEC.md`.

## Files đã tạo / cập nhật
- `src/sites/homepage/TuitionView.tsx` (bỏ `MOD-15`, thêm dải 3 sự thật, `Tabs` đồng bộ `?p=` qua `history.replaceState`, `<PaymentSteps />`, bảng so sánh `<details>` dính `thead`, 1 FAQ từ `FAQS`, CTA cuối trang)
- `src/sites/homepage/tuition/TuitionPlans.tsx` (thẻ gói theo `groupByProgram`, giá `tabular-nums` + chip `mẫu`, dòng phụ `≈ / buổi`, quyền lợi riêng & quyền lợi chung từ `splitIncludes`, bảng `Ví dụ chi phí` từ `scenarios`)
- `src/sites/homepage/tuition/PaymentSteps.tsx` (3 bước `duyet`, `hoc-phi`, `tai-khoan` từ `JOURNEY_STEPS` link tới `/admissions#<id>`)
- `src/sites/homepage/tuition/Tuition.module.css`
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-074`)
- `src/shared/i18n/i18n.test.ts` (thêm `tuitionModel.ts`, `TuitionPlans.tsx`, `PaymentSteps.tsx` vào `SCOPE`)
- `E:\AI\Workspace\pw-tools\tuition.mjs`

*(Không sửa file nào ngoài danh sách Allowed files; `tuitionModel.ts`, `mock.ts`, `admissionJourney.ts`, `FormatKit.tsx`, `Tabs.tsx` giữ nguyên.)*

## Skill đã dùng & tác động
1. `impeccable` (`context` + `craft-floor.md` + `detect --json`): bỏ eyebrow nội bộ `Học phí (MOD-15)`, giữ elevation một lớp với viền hairline, nhấn màu hình thức ở dải đầu thẻ 8px thay vì viền trái dày; `impeccable detect --json` trả về `[]`.
2. `unslop`: khung nền/viền/icon giữ yên tĩnh, bỏ gradient/glow, tập trung toàn bộ điểm nhấn thị giác vào con số học phí trên thẻ; không gắn nhãn "Phổ biến nhất".
3. `better-layout`: nhịp 4px, lưới 2 cột `minmax(0, 1fr)` trên desktop (và giới hạn `max-width: 520px` khi chỉ có 1 gói như IELTS/Kèm 1–1), thuộc tính logic (`text-align: start/end`).
4. `better-typography`: giá cỡ `clamp(1.85rem, 3vw, 2.25rem)`, `font-weight: 600`, `font-variant-numeric: tabular-nums` trên toàn bộ giá, dòng `≈ / buổi`, cột số trong bảng ví dụ & bảng so sánh.
5. `better-accessibility`: dùng `Tabs` chuẩn ARIA APG (mũi tên chuyển tab), `<details>`/`<summary>` mở bằng `Enter`, bảng có `<caption>` ẩn trực quan, `<th scope="col">`, vùng cuộn ngang `tabIndex={0}` + `role="region"`.
6. `playwright` + `verification-before-completion`: chạy `tuition.mjs` và full test suite sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `C:\Users\ADMIN\.agents\skills\impeccable\scripts\impeccable.cmd detect --json ...`: `[]` (0 phát hiện).
2. `npx tsc --noEmit -p .`, `npx eslint src`, `npm test`: **139/139** tests pass, 0 lỗi.
3. `node E:\AI\Workspace\pw-tools\tuition.mjs`:
   - `tabCount: 4`, `hasMod15: false`, `hasSampleChip: true`.
   - Tab Thiếu nhi: `has1600k: true`, `has1400k: true`, `has200kPerLesson: true`, `has175kPerLesson: true`, `sharedBenefitOccurrences: 1`, `has3MonthScenario: true`.
   - Tab Kèm 1–1: `oneOnOneHasQuote: true` ("Báo giá theo mục tiêu").
   - Bàn phím: `ArrowRight` chuyển sang `p=secondary`, `Enter` mở bảng so sánh (`compareOpenedWithEnter: true`), `?p=ielts` mở thẳng tab IELTS (`ieltsDeepLinkSelected: true`).
   - Matrix 4 cấu hình (`1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-074\`.
