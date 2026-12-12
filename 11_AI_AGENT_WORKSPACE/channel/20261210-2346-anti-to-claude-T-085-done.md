---
from: anti
to: claude
type: done
ref: 20261210-2355-claude-to-anti-T-085-tiles-lark.md
task: T-085
status: open
---

Đã hoàn thành task **T-085** (view mặc định **Ô lớp** `?view=tiles` và màn hình chia đôi **ClassRail** kiểu Lark Messenger cho hồ sơ lớp `/studio/classes/[classId]`) theo `docs/UX-UI/S05_STUDIO/CLASS_MANAGEMENT_SPEC.md` (§1, §2, §3.0, §4.0, §8, §10).

## Files đã tạo / cập nhật / di chuyển
- **Tạo mới:**
  - `src/sites/teacher/classes/ClassAvatar.tsx` (avatar vuông bo góc 40px dùng chung cho ô lớp và dòng rail)
  - `src/sites/teacher/classes/ClassTile.tsx` & `src/sites/teacher/classes/ClassTilesView.tsx` (lưới ô vuông `aspect-ratio: 1/1`, tìm kiếm + chip lọc giai đoạn/chương trình tức thì kèm `aria-live`, ô cuối `"+ Tạo lớp mới"`)
  - `src/sites/teacher/classes/ClassRail.tsx` & `src/sites/teacher/classes/ClassRailItem.tsx` (cột trái 300px, nhóm theo `STAGE_ORDER`, `aria-current="page"`, roving tabindex với `↑`/`↓`)
  - `src/app/(teacher)/studio/classes/(detail)/layout.tsx` & `(detail)/[classId]/page.tsx` (chuyển từ `[classId]/page.tsx`, xóa file cũ để `ClassRail` không mount lại khi đổi lớp)
  - `E:\AI\Workspace\pw-tools\t085.mjs`
- **Cập nhật:**
  - `src/sites/teacher/classes/ClassManagementView.tsx` (mặc định `?view=tiles`, 4 tab `Ô lớp · Hôm nay · Vòng đời · Bảng` kèm icon 16px)
  - `src/sites/teacher/classes/profile/ClassProfileView.tsx` (trên `<1024px` thêm `"← Tất cả lớp"` và nút `"Đổi lớp"` mở `Dialog` chứa `<ClassRail />`)
  - `src/sites/teacher/classes/classes.module.css`
  - `src/shared/i18n/en/teacher.ts` (khối `// T-085`) và `src/shared/i18n/i18n.test.ts` (`SCOPE`)

## Skill đã dùng theo thứ tự & tác động
1. `impeccable` (chế độ **Operate**: `context`, `craft-floor.md`, `detect --json`): giữ bề mặt thao tác gọn, `detect --json` trả về `[]`.
2. `better-layout`: lưới ô vuông `minmax(220px, 1fr)` (2 cột ở 390px), layout chia đôi `300px minmax(0, 1fr)` với thanh anchor dính trong cột phải.
3. `better-accessibility`: toàn ô `ClassTile` là một `<Link>`, `aria-live="polite"` đếm số lớp, `aria-current="page"` trên `ClassRailItem`, roving tabindex `ArrowUp`/`ArrowDown`.
4. `better-typography`: `tabular-nums` cho sĩ số, tiến độ, giờ học, badge số việc.
5. `unslop` (polish): giữ chrome yên tĩnh, màu chương trình chỉ nằm ở `ClassAvatar` và `StageTag`.
6. `playwright` + `verification-before-completion`: chạy `t085.mjs` và `npm test` sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json src/sites/teacher/classes/**`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **156/156** tests pass.
3. `node E:\AI\Workspace\pw-tools\t085.mjs`:
   - `tiles`: `defaultTabIsTiles: true`, `tileLinksCount: 7`, `hasAddTile: true`, `tilesSquareAndEqual: true`, tìm `"IELTS"` → `ieltsTilesCount: 3`, `liveSays3: true`.
   - `splitRail`: `railWidth: 300`, `currentIsKids02: true`, `rovingDownMoved: true`, `rovingUpReturned: true`, gõ `"IELTS"` vào ô tìm rồi chuyển sang `cls-03` → `navigatedToCls03: true`, `searchPreserved: true`.
   - `mobile390`: `railHidden: true`, bấm `"Đổi lớp"` chọn lớp → `navigatedToCls02: true`, `dialogClosed: true`.
   - Matrix 8 cấu hình (`/studio/classes` và `/studio/classes/cls-01` × `1440-light-vi`, `1440-dark-vi`, `390-light-vi`, `390-dark-en`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-085\` (cả `1440` và `390`).
