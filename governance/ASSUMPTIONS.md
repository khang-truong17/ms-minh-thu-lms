# ASSUMPTIONS

Các giả định tạm thời, có thể đảo ngược. Mục đích là để các việc không bị chặn vẫn tiến hành được. Mỗi giả định gắn với một quyết định trong [DECISION_LOG.md](DECISION_LOG.md). Khi khách trả lời, cập nhật giả định thành `REPLACED` và sửa các task liên quan.

**Không được dùng giả định nào** để: cấp tài khoản thật, thu tiền thật, công bố dữ liệu trẻ em, hoặc đưa lên production.

| ID | Giả định | Quyết định | Ảnh hưởng nếu sai | Trạng thái |
|---|---|---|---|---|
| A-01 | Quy mô ≤ 60 học viên, ≤ 30 người truy cập đồng thời | D-01, D-02 | Phải nâng gói hạ tầng; kiến trúc không đổi | ACTIVE |
| A-03 | Cấu trúc THCS: Khối → Unit → Lesson, không gắn cứng vào bộ sách nào | D-03 | Chỉ thêm metadata sách | ACTIVE |
| A-04 | Thiếu nhi 5–10 tuổi, chia theo Level | D-04 | Đổi nhãn cấp độ và cỡ chữ | ACTIVE |
| A-05 | IELTS band 4.0–7.5; bảng quy đổi do cô Thư cấu hình | D-05 | Chỉ đổi dữ liệu | ACTIVE |
| A-06 | Lớp có `delivery_mode`; link họp nhập tay; không ghi hình | D-06 | Thêm tích hợp nếu cần | ACTIVE |
| A-07 | Kết quả đầu vào do cô Thư nhập vào hồ sơ tuyển sinh | D-07 | Thêm link làm bài một lần | ACTIVE |
| A-08 | Parent Mode theo P2: PIN 6 số (Argon2id, khóa sau 5 lần sai) + mã email cho thao tác nhạy cảm. **Không đạt NIST**; chỉ dùng ở dev/staging cho tới khi khách chọn | D-08 | Đổi cơ chế xác thực; schema `parent_sessions` giữ nguyên | ACTIVE |
| A-09 | Một phụ huynh xem từng con qua tài khoản của từng con; schema vẫn có Guardian | D-09 | Thêm tính năng chuyển con | ACTIVE |
| A-10 | Khoản đầu tiên phải trả đủ thì mới cấp tài khoản | D-10 | Đổi cấu hình gói phí | ACTIVE |
| A-11 | Thanh toán thiếu hoặc thừa không tự xử lý, đưa vào hàng chờ cô Thư | D-11 | Thêm quy tắc tự động | ACTIVE |
| A-13 | Chỉ có `ManualProvider` + Test mode (SePay) hoặc mock (payOS) | D-13 | Bật provider live khi được duyệt | ACTIVE |
| A-14 | Hết hạn học phí: khóa bài mới, giữ lịch sử ở chế độ chỉ đọc | D-14 | Đổi chính sách quyền | ACTIVE |
| A-16 | Media lưu private, URL có chữ ký 10 phút; ghi âm ≤ 5 phút | D-16 | Đổi hạn mức | ACTIVE |
| A-17 | Dùng token màu tạm theo quy tắc tương phản G-15 | D-17 | Đổi giá trị token | ACTIVE |
| A-19 | Chỉ dựng dev/staging, dữ liệu giả; chưa có production | D-19 | — | ACTIVE |
| A-21 | Thông báo: trong web + email; Zalo chỉ là link chat | D-21 | Thêm adapter ZNS | ACTIVE |
| A-23 | Một vai trò `teacher_admin` | D-23 | Thêm vai trò | ACTIVE |
| A-24 | Tra từ chỉ trong bộ từ vựng của bài | D-24 | Thêm nguồn từ điển | ACTIVE |
| A-25 | `TuitionPlan` gắn chương trình, cho phép ghi đè theo lớp | D-25 | Không đổi schema | ACTIVE |
| A-29 | 4 mẫu game: Flashcard, Picture Match, Quick Quiz, Sentence Builder | D-29 | Thêm hoặc bớt mẫu | ACTIVE |
