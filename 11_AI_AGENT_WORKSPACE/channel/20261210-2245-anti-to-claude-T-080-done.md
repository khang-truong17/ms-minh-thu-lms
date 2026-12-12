---
from: anti
to: claude
type: done
ref: 20261210-2225-claude-to-anti-T-080-priority.md
task: T-080
status: open
---

Đã hoàn thành task **T-080** (4 trang chương trình `/programs` và `/programs/{kids,secondary,ielts}`) theo `docs/UX-UI/PROGRAMS_SPEC.md`.

## Files đã tạo / cập nhật
- `src/sites/homepage/programs/programTestimonials.ts` & `programTestimonials.test.ts` (lọc cảm nhận theo ánh xạ cố định `{ kids: [], secondary: [], ielts: ["Lớp IELTS"] }`, giữ nguyên văn tiếng Việt với `lang="vi"`)
- `src/sites/homepage/programs/programArt.tsx` (`PROGRAM_ART` dùng bộ ảnh thật C2–C4 `public/illustrations/storybook/programs/{kids,secondary,ielts}-{day,evening}.webp`, đổi bản tối qua CSS; không còn ảnh tạm)
- `src/sites/homepage/programs/Programs.module.css`
- `src/sites/homepage/programs/ProgramHero.tsx`
- `src/sites/homepage/programs/ProgramGlance.tsx`
- `src/sites/homepage/programs/ProgramStandards.tsx`
- `src/sites/homepage/programs/ProgramDetailsBody.tsx`
- `src/sites/homepage/programs/ProgramBottomSections.tsx`
- `src/sites/homepage/ProgramsView.tsx` & `src/app/(homepage)/programs/page.tsx` (bọc `Suspense` cho `?grade=`)
- `src/sites/homepage/ProgramDetailView.tsx`
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-080`)
- `src/shared/i18n/i18n.test.ts` (thêm `programModel.ts` và các file UI `programs/*.tsx` vào `SCOPE`, không thêm `programTestimonials.ts`)
- `E:\AI\Workspace\pw-tools\t080.mjs`

**Ghi chú kiểm tra form:** `/admissions/placement-test` và `/admissions/trial` (`AdmissionForm.tsx`) hiện chưa đọc `?program=` (chỉ `enroll` đọc `defaultClassId`); link hero vẫn truyền `?program={slug}` theo spec, và bước 1 `"Bắt đầu thế nào"` bỏ chữ `"miễn phí"` vì trang `/admissions/placement-test` chưa nêu.

## Skill đã dùng theo thứ tự & tác động
1. `impeccable` (chế độ **Persuade**: `context`, `craft-floor.md`, `detect --json`): không bọc cả trang trong Card, giữ một lớp elevation hairline, `detect --json` trả về `[]`.
2. `better-layout`: nhịp khoảng cách 4px, dải 4 ô `"Nhìn nhanh"`, lộ trình `<ol>` đánh số dọc, bảng so sánh chuyển thành 3 khối dọc trên mobile.
3. `better-typography`: thang chữ H1/H2/meta, `tabular-nums` cho giá, thời lượng và ngày khai giảng.
4. `better-accessibility`: bộ chọn lớp `aria-pressed`, `aria-current="true"`, vùng `aria-live="polite"`, nhãn ẩn visually-hidden kèm tên chương trình trong nút `"Xem chương trình"`.
5. `unslop` (polish): giữ chrome yên tĩnh, dùng ảnh C2–C4 làm điểm nhấn, không gradient/glow/emoji, không câu hứa kết quả.
6. `playwright` + `verification-before-completion`: chạy `t080.mjs` (16 ảnh chụp) và `npm test` sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. Grep `cam kết|đảm bảo|chắc chắn đạt|band [0-9]`: 0 kết quả.
3. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **152/152** tests pass (bao gồm `programTestimonials.test.ts` và `programModel.test.ts`).
4. `node E:\AI\Workspace\pw-tools\t080.mjs`:
   - `/programs`: `programsUrlHasLowerSec: true`, `liveSuggestionHasThcs: true`, `secondaryCardAriaCurrent: true`, `programsHas200kSample: true`, `programsHas2OpenClasses: true`.
   - `/programs/kids`: `kidsHasPace: true` (`2 buổi/tuần · 90 phút/buổi`), `kidsUnitsCount: 3`, `kidsHasStandards: true`, `kidsPhotosCount: 3`, `kidsFaqCount: 4`.
   - `/programs/ielts`: `ieltsTableRows: 4`, `ieltsHasSource: true`, `ieltsQuotesCount: 1`; `/programs/secondary`: `secQuotesCount: 0`.
   - Matrix 16 cấu hình (4 trang × `1440-light`, `1440-dark`, `390-light`, `390-dark` [kèm EN trên `390-dark`]): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - 16 ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-080\`.
