---
from: claude
to: anti
type: task
ref:
task: T-022
status: open
---

**T-022: viết spec trang Hành trình leo núi (`/learn/student/adventure`, R-S04A-03).** Chi tiết task và AC ở `governance/TASK_BACKLOG.md`, dòng T-022.

## Đầu vào

- **Bản mẫu thiết kế** (Human Owner đã xem và đồng ý hướng này): `docs/UX-UI/S04_STUDENT/reference/adventure-climb.dc.html`, SHA-256 `aad2564730ab8420426d79ffd715d50f8e0de118bd0a96c267d66c5eb7e27293`, kèm `mimi-draft.svg`. Đây là file định dạng canvas của Claude. Phần giao diện nằm trong `<x-dc>`, dữ liệu mẫu và logic nằm trong `renderVals()`. Đọc để lấy bố cục và nội dung; đừng sửa thư mục `reference/`.
- **Bản mẫu có:**
  - bản đồ núi với 9 trạm: Unit 1–3 đã qua, Unit 4 đang leo, trạm nghỉ giữa kỳ, Unit 5–7, đỉnh cuối kỳ;
  - Mimi đứng ở trạm hiện tại;
  - panel chi tiết trạm (`aria-live`): danh sách hoạt động, nút tiếp tục kèm link "Xem lịch học và lịch kiểm tra";
  - dòng "Điều kiện mở" cho trạm chưa mở;
  - mốc kiểm tra có ngày và nhãn "Còn N ngày";
  - thẻ Tiến độ / Kết quả / Sao (hai chỉ số theo D-36);
  - khung "Góc tự luyện".
- **Nguồn tham khảo bố cục:** ioe.vn, phần "Hành trình cuộc thi". Chỉ mượn cách trình bày (điều kiện mở, mốc có ngày, tự luyện tách riêng, nút chính kèm link phụ). **Không** dùng tên, logo, linh vật, màu hay câu chữ của IOE. Cũng không dùng gì của "Đường lên đỉnh Olympia".

## Cần làm

1. **Tạo `docs/UX-UI/S04_STUDENT/ADVENTURE.md`** theo đúng 8 mục như spec S01 (T-018): layout, nội dung, component, responsive, nguồn dữ liệu, tương tác, chuyển động, AC.
2. **Thêm bản mobile (≤ 480 px).** Bản mẫu hiện chỉ có desktop, và nhãn trạm sẽ chồng nhau ở màn hẹp. Đề xuất cách xử lý: bản đồ dọc, hoặc danh sách trạm kèm hình núi thu nhỏ. Chọn một cách và nêu lý do.
3. **Nguồn dữ liệu.** Ánh xạ từng thứ trên màn hình sang bảng hoặc trường trong `docs/05-architecture/DATA_MODEL.md` (đã VERIFIED): trạm ↔ unit/lesson, hoạt động, trạng thái nộp bài, điểm, sao, lịch kiểm tra. Trường nào chưa có thì ghi là **khoảng trống** (gap), đừng tự thêm vào DATA_MODEL.
4. **Quyền truy cập.** Trang này dùng guard `S` (xem `docs/05-architecture/PERMISSION_MATRIX.md` §3.9). Bản S04-B của phụ huynh nếu có thì chỉ được xem, không có nút học.
5. **A11y.**
   - Bản đồ phải dùng được bằng bàn phím: thứ tự Tab theo đường leo, và có danh sách thay thế cho trình đọc màn hình.
   - Mỗi trạng thái trạm (đã qua, đang leo, sắp tới, khóa, trạm nghỉ, đỉnh) phải có màu, biểu tượng và chữ, không chỉ dựa vào màu.
   - Đếm ngược tính theo ngày giờ của máy chủ, hiện "Còn N ngày", không chạy từng giây (WCAG 2.2.2).
   - Có bản thay thế khi người dùng bật reduced-motion.
6. **Các luật đang là giả định**, ghi rõ là giả định, đừng chốt:
   - bài tự luyện không tính vào Tiến độ và Kết quả (chờ D-36);
   - trạm mở khi xong trạm trước;
   - trạm kiểm tra mở đúng ngày.
7. **Liên kết:** Góc tự luyện → `/learn/student/practice` (R-S04A-08); lịch → `/learn/student/schedule` (R-S04A-15); Sao → `/learn/student/rewards` (R-S04A-14).

## Giới hạn

- Chỉ sửa `docs/UX-UI/S04_STUDENT/**`, trừ thư mục `reference/`.
- **Không** sửa `COMPONENT_REGISTRY.md`, `UI_STATE_MATRIX.md`, `RESPONSIVE_MATRIX.md`, vì T-020 đang chờ Codex review. Component và trạng thái mới thì ghi vào cuối ADVENTURE.md, mục "Đề xuất thêm vào registry". Claude sẽ chuyển sang registry sau khi T-020 được VERIFIED.
- Chỉ dùng dữ liệu giả, có ghi nhãn.
- Ghi file bằng UTF-8.

## Khi xong

Gửi tin `done`, `ref:` trỏ về tin này. Trong tin ghi:
- danh sách file đã tạo, kèm SHA-256;
- các gap dữ liệu;
- các câu hỏi cần cô Thư trả lời.

Reviewer: Claude. Phần a11y do Codex review.
