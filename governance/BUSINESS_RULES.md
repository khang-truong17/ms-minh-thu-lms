# BUSINESS RULES

Nguồn: Blueprint V2.1 mục 16–19. Quy tắc có mã `BR-ACC` là **đã được khách xác nhận** (V2.1). Quy tắc có mã `BR-PRO` là **đề xuất**, chờ duyệt.

## Đã xác nhận (V2.1)

| ID | Quy tắc | Kiểm tra bằng | AC |
|---|---|---|---|
| BR-ACC-001 | Cô Thư là giáo viên kiêm quản trị viên | Một vai trò `teacher_admin` | — |
| BR-ACC-002 | Không tự đăng ký tài khoản LMS | Không có endpoint đăng ký công khai | AC-02 |
| BR-ACC-003 | Mỗi học sinh có một hồ sơ chính | `UNIQUE` trên định danh học sinh | AC-03 |
| BR-ACC-004 | Tài khoản học sinh có hai chế độ: Student và Parent | Chế độ lưu trong phiên phía máy chủ | AC-12 |
| BR-ACC-005 | Chỉ tạo tài khoản sau khi đã xác nhận đăng ký **và** xác nhận thanh toán | Kiểm tra 4 điều kiện trong transaction cấp tài khoản | AC-02 |
| BR-ACC-006 | Học sinh chỉ truy cập lớp mình đã ghi danh | Kiểm tra quyền theo ghi danh ở mọi API và RLS | AC-06 |
| BR-ACC-007 | Parent Mode xác thực riêng | `parent_sessions` phía máy chủ | AC-12 |
| BR-ACC-008 | Phụ huynh không làm bài thay | Mọi API nộp bài đều từ chối phiên phụ huynh | AC-13 |
| BR-ACC-009 | Đăng ký thêm lớp thì dùng lại tài khoản cũ | Bước cấp tài khoản tìm học sinh đã có trước khi tạo mới | AC-03 |
| BR-ACC-010 | Chống trùng giao dịch | `UNIQUE(provider, provider_txn_id)` | AC-03 |
| BR-ACC-011 | Giữ lịch sử học tập | Không xóa cứng bài nộp và điểm | — |
| BR-ACC-012 | Cô Thư khóa và khôi phục tài khoản | Hành động quản trị có nhật ký | — |
| BR-ACC-013 | Quyền vào lớp độc lập với trạng thái tài khoản | Ghi danh và tài khoản là hai máy trạng thái riêng | — |
| BR-ACC-014 | Lưu nhật ký thao tác quản trị và thanh toán | Bảng `audit_events` chỉ cho phép thêm | AC-14 |

## Đề xuất (chờ duyệt)

| ID | Quy tắc | Nguồn |
|---|---|---|
| BR-PRO-001 | Thanh toán chỉ được tính là "đã xác minh" khi có bằng chứng từ máy chủ (cô Thư xác nhận tay, hoặc webhook đã kiểm tra chữ ký). Ảnh chụp chuyển khoản không được tính | Prompt §13, §23 |
| BR-PRO-002 | Số tiền phải khớp chính xác với khoản phải thu; thiếu hoặc thừa đưa vào hàng chờ | G-08, D-11 |
| BR-PRO-003 | Kiểm tra đầu vào và học thử không tạo tài khoản LMS | G-02, D-07 |
| BR-PRO-004 | Thao tác tài chính, đổi liên hệ và khôi phục quyền cần xác thực bổ sung (blueprint §08). Phương thức theo D-08 | G-03, D-08 |
| BR-PRO-005 | Mặc định không công bố ảnh, giọng nói, điểm của trẻ; muốn công bố phải có đồng ý của người giám hộ và của trẻ từ đủ 7 tuổi | G-14, Luật 91/2025 Điều 24 |
| BR-PRO-006 | Điểm chính thức do máy chủ tính; không tin điểm gửi từ trình duyệt; đáp án không được gửi xuống client trước khi chính sách cho phép | Prompt §20 |
| BR-PRO-007 | Bài nộp lưu theo phiên bản đề tại thời điểm làm bài | Prompt §15, blueprint §19 |
| BR-PRO-008 | Kết quả band IELTS luôn có nhãn "không phải chứng chỉ chính thức" | Blueprint §14 |
| BR-PRO-009 | Sửa điểm sau khi đã công bố phải ghi nhật ký lý do | Blueprint §19 |
| BR-PRO-010 | Không có cơ chế phạt chuỗi ngày học; không xếp hạng công khai trẻ em | Blueprint §05, prompt §21 |
