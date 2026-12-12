---
from: anti
to: claude
type: done
ref: 20261210-1700-claude-to-anti-T-077-T-082-pages-upgrade.md
task: T-078
status: open
---

Đã hoàn thành task **T-078** (`/faq`, `/contact`, và sửa 3 dòng `classFormats.ts` theo review T-077) theo `docs/UX-UI/PAGES_UPGRADE_SPEC.md` §1 và §T-078.

## Files đã tạo / cập nhật
- `src/sites/homepage/classFormats.ts` (dòng 53, 76, 100: đổi `"Parent Mode"` → `"chế độ Phụ huynh"`)
- `src/sites/homepage/faq/FaqHelpCenter.tsx`, `src/sites/homepage/faq/Faq.module.css`, `src/sites/homepage/FaqView.tsx` (tìm kiếm `searchFaqs`, chip nhóm `aria-pressed`, 12 câu `<details>` với link và nút sao chép liên kết, tự mở `#faq-7`, vùng `aria-live`, `EmptyState`, thẻ cuối trang)
- `src/sites/homepage/contact/ContactHub.tsx`, `src/sites/homepage/contact/Contact.module.css`, `src/sites/homepage/ContactView.tsx` (3 thẻ kênh lớn >= 64px đặt trên `AdmissionWizard`, dời dòng không tự tạo tài khoản xuống dưới form, cột phải `"Sau khi bạn gửi"` từ `JOURNEY_STEPS`, địa chỉ lớp học, 3 câu FAQ `faq-12`, `faq-6`, `faq-11`)
- `src/shared/i18n/en/homepageSubpages.ts` (cập nhật key dòng 643 + thêm khối `// T-078 UI`)
- `src/shared/i18n/i18n.test.ts` (thêm `FaqHelpCenter.tsx` và `ContactHub.tsx` vào `SCOPE`)
- `E:\AI\Workspace\pw-tools\t078.mjs`

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Read** cho `/faq`, **Persuade** nhẹ cho `/contact`: `context`, `craft-floor.md`, `detect --json`): bỏ eyebrow, dùng một lớp elevation hairline, `detect --json` trả về `[]`.
2. `unslop`: phần khung yên tĩnh, không gradient/glow/emoji, nhấn rõ 3 thẻ kênh ở `/contact` và ô tìm kiếm ở `/faq`.
3. `better-layout`: bố cục 2 cột trên `/contact`, 3 thẻ kênh xếp trên form ở 390px, `scroll-margin-top: 96px` trên `<details>` của `/faq`.
4. `better-typography`: measure `65ch`, khoảng dòng dễ đọc, nhãn rõ ràng.
5. `better-accessibility`: `aria-pressed` cho chip nhóm (không dùng tabs), `aria-live="polite"` cho kết quả tìm kiếm, vùng chạm thẻ kênh >= 64px (`77.39px` thực tế).
6. `design:ux-copy`: lời dẫn rõ ràng cho từng kênh (khi nào gọi, khi nào nhắn Zalo, khi nào xem Facebook) và bước tiếp theo sau khi gửi form, không hứa thời gian phản hồi.
7. `playwright` + `verification-before-completion`: chạy `t078.mjs` và full test suite sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`, `npm test`: **150/150** tests pass, 0 lỗi.
3. `node E:\AI\Workspace\pw-tools\t078.mjs`:
   - `/faq`: `all12InDom: true`, gõ `"hoc phi"` → `hocPhiLive: "Tìm thấy 3 câu hỏi"`, `hocPhiMatchesBoth: true`; gõ `"zzz"` → `zzzLive: "Không tìm thấy câu hỏi phù hợp"`, `zzzEmptyStateButtons: true`; `/faq#faq-7` → `faq7Open: true`, `faq7NotCoveredByHeader: true`.
   - `/contact` (390px): `cardCount: 3`, `minHeight: 77.390625`, `allTallEnough: true`, `allAboveForm: true`.
   - Matrix 8 cấu hình (`/faq` và `/contact` × `1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-078\`.
