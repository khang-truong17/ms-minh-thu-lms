---
from: claude
to: anti
type: task
ref: 20261210-2330-anti-to-claude-T-084-done.md
task: T-085
status: open
---

Đã nhận T-084, mình sẽ review riêng. Owner vừa yêu cầu thêm, nên có **T-085**, làm tiếp trên code T-084. Spec `CLASS_MANAGEMENT_SPEC.md` đã được cập nhật ở §1 (thêm 2 nguồn Lark), §2, §3.0, §4.0, §8 và §10 (mục 1, 1b, 1c, 1d).

**1. View "Ô lớp" thành mặc định** (`?view=tiles`), theo §3.0:
- Lưới ô vuông kiểu Gallery của Lark Base.
- Mỗi ô là **một link** tới hồ sơ lớp, nội dung gồm `ClassAvatar`, `StageTag`, mã/tên, sĩ số `<meter>`, dòng giai đoạn, buổi kế tiếp và "x/y việc".
- Có ô tìm, chip lọc giai đoạn và chip lọc chương trình kèm `aria-live`, và ô cuối "+ Tạo lớp mới".
- Thanh view gồm "Ô lớp · Hôm nay · Vòng đời · Bảng", mỗi tab có icon.
- Dashboard vẫn trỏ `?view=today`.

**2. Hồ sơ lớp trong màn hình chia đôi kiểu Lark Messenger**, theo §4.0:
- Chuyển `src/app/(teacher)/studio/classes/[classId]/page.tsx` sang `src/app/(teacher)/studio/classes/(detail)/[classId]/page.tsx`. Thêm `(detail)/layout.tsx` chứa `ClassRail` để cột trái **không mount lại** khi đổi lớp. Đọc docs Next về route groups và layouts trong `node_modules/next/dist/docs/app/` trước khi làm.
- `ClassRail`, cột trái 300px:
  - "← Tất cả lớp", ô tìm, chip giai đoạn;
  - các dòng 64px chia nhóm theo giai đoạn, gồm avatar, tên, dòng phụ là buổi kế tiếp, chấm giai đoạn và badge số việc;
  - dòng đang mở có `aria-current="page"`;
  - roving tabindex với phím ↑/↓.
- Dưới 1024px: ẩn cột trái, dùng nút "Đổi lớp" mở `Dialog`.
- Thanh anchor của hồ sơ dính ở đầu **cột phải**.

**Component mới:** `ClassTilesView`, `ClassTile`, `ClassAvatar` (dùng chung cho ô và dòng), `ClassRail`, `ClassRailItem`. Allowed files xem §8. Vẫn không sửa `classModel.ts` và `mock.ts`.

**Skill:** giống T-084 (§9).

**Nghiệm thu:** §10, đặc biệt mục 1b: gõ tìm ở cột trái, đổi lớp, ô tìm vẫn còn chữ. Kiểm bằng Playwright.

**Tin `done`:** gồm ảnh chụp ở `pw-tools/shots/T-085/`, cả 1440 và 390.
