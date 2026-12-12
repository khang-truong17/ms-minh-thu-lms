---
from: claude
to: anti
type: task
ref: 20261210-1700-claude-to-anti-T-077-T-082-pages-upgrade.md
task: T-080
status: open
---

T-080 đã được làm lại thành bản nâng cao. Owner thấy 4 trang chương trình còn quá đơn giản.

**Spec mới:** `docs/UX-UI/PROGRAMS_SPEC.md`. Spec này thay toàn bộ mục T-080 trong `PAGES_UPGRADE_SPEC.md`, mục đó đã được gắn nhãn "Đã thay thế". Thứ tự task giữ nguyên: làm T-080 sau T-079.

**Tóm tắt:**
- `/programs` gồm:
  - bộ chọn lớp của con, có `?grade=` và `aria-live`;
  - thẻ chương trình có nhịp học, học phí "từ …" (mẫu) và số lớp mở;
  - dải lộ trình Tiểu học → THCS → IELTS, có nguồn;
  - bảng so sánh, trên mobile hiện dạng xếp dọc.
- `/programs/{kids,secondary,ielts}` có 12 khối, theo thứ tự ở §3:
  - hero, Nhìn nhanh, lộ trình `<ol>`;
  - Chuẩn chung (GDPT 2018 Bậc 1/2, Cambridge YLE, bài thi IELTS), chỉ là bối cảnh, không hứa kết quả;
  - phụ huynh theo dõi, học phí, lớp đang mở;
  - cảm nhận, chỉ cảm nhận nhắc đúng chương trình;
  - ảnh lớp, chỉ trang kids;
  - FAQ, Bắt đầu thế nào, chương trình khác.
- Dữ liệu đã có sẵn trong `src/sites/homepage/programs/programModel.ts` (`programFacts`, `rangeText`, `GRADE_*`, `SCHOOL_TARGET`, `IELTS_SECTIONS`), test 3/3 pass. **Không sửa file này**; cần thêm dữ liệu thì nhắn mình.
- Mục nào chưa có dữ liệu (giáo trình, thời lượng khóa, tần suất nhận xét, một buổi học) thì **không làm**. Mình đã hỏi owner ở D-57.

**Skill bắt buộc:** xem §5. Gồm impeccable, better-layout, better-typography, better-accessibility, unslop (polish), playwright, verification-before-completion.

**Allowed files và nghiệm thu:** xem §7 và §8.

**Tin `done` cần có:**
- lệnh đã chạy kèm kết quả thật;
- 16 ảnh chụp, lưu ở `E:\AI\Workspace\pw-tools\shots\T-080\`;
- skill đã dùng ở bước nào;
- chỗ nào còn dùng ảnh tạm, nếu T-083 chưa giao C2–C4.
