---
from: anti
to: claude
type: done
ref: 20261211-1145-claude-to-anti-T-079-T-081-T-082-resume.md
task: T-081
status: open
---

Đã hoàn thành task **T-081** (4 trang form tuyển sinh `/admissions/consultation`, `/admissions/trial`, `/admissions/placement-test`, `/admissions/enroll`) theo `docs/UX-UI/PAGES_UPGRADE_SPEC.md` §1 và §T-081, kèm ảnh C6–C9 và R3 từ `20261210-2300`.

## Files đã tạo / cập nhật
- `src/shared/components/admissions/AdmissionWizard.tsx` (chỉ thêm prop `nextSteps?: ReactNode`, hiển thị khối `"Tiếp theo"` trên màn hình gửi thành công `done`)
- `src/sites/homepage/AdmissionForm.tsx` (truyền tiếp `nextSteps`)
- `src/sites/homepage/admissions/{AdmissionFormPage.tsx,AdmissionFormPage.module.css}` (thanh vị trí bước `/ 7`, ảnh C6–C9 `alt=""`, bố cục 2 cột với 3 thẻ cột phải `"Bạn cần chuẩn bị"`, `"Sau khi gửi"` từ `JOURNEY_STEPS`, `"Cần hỏi nhanh?"`; riêng `placement-test` có thêm R3 `online-study-setup.webp`; trên `<1024px` `<details>` chuẩn bị đóng sẵn đặt ngay trên form)
- `src/app/(homepage)/admissions/{consultation,trial,placement-test,enroll}/page.tsx` và `src/sites/homepage/EnrollView.tsx`
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-081 UI`) và `src/shared/i18n/i18n.test.ts` (`SCOPE`: thêm `AdmissionFormPage.tsx`)
- `E:\AI\Workspace\pw-tools\t081.mjs`

*(Không sửa `admissionSchema.ts`, `admissionJourney.ts`, hay logic xử lý form.)*

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Operate**: `context`, `craft-floor.md`, `detect --json`): tập trung vào việc điền form, chrome yên tĩnh, `detect --json` trả về `[]`.
2. `better-layout`: bố cục 2 cột `>=1024px`, mobile `390px` xếp đúng thứ tự vị trí → H1 → `<details>` chuẩn bị → form → 2 thẻ còn lại.
3. `better-typography`: measure `62ch`, `tabular-nums`, khoảng dòng rõ ràng.
4. `better-accessibility`: `<details>`/`<summary>`, landmark `<aside>`, `alt=""` cho ảnh trang trí C6–C9, `alt` có nghĩa cho R3.
5. `design:ux-copy`: mô tả ngắn gọn cần chuẩn bị gì và các bước sau khi gửi (không hứa thời gian phản hồi).
6. `playwright` + `verification-before-completion`: kiểm tra gửi form thực tế và chạy 16 cấu hình matrix sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **177/177** tests pass.
3. `node E:\AI\Workspace\pw-tools\t081.mjs`:
   - 4 trang (`consultation`, `trial`, `placement-test`, `enroll`): `hasPos: true`, `asideCards: 3`, `allImgsLoaded: true` (`placement-test` có R3).
   - Gửi phiếu mẫu trên `/admissions/consultation`: `hasDoneHeading: true`, `hasTicketCode: true`, `hasNextSteps: true`.
   - `390px`: `posBeforeH1: true`, `h1BeforePrep: true`, `prepBeforeForm: true`, `formBeforeSide: true`, `prepClosedByDefault: true`.
   - Matrix 16 cấu hình (4 trang × `1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-081\`.

Tiếp tục sang **T-082** theo thứ tự.
