# REQUIREMENTS REGISTER

Sinh tự động bởi `scripts/build_requirements.py` từ file blueprint. Không sửa tay; sửa script rồi chạy lại.
Mọi disposition đều là **ĐỀ XUẤT**, chờ khách hàng duyệt.

## Tổng hợp

| Disposition | Số lượng |
|---|---|
| Approved for MVP | 156 |
| Covered by a shared module | 39 |
| Approved for a later release | 15 |
| Pending clarification | 10 |
| Superseded by a newer requirement | 2 |
| Explicitly out of scope | 1 |
| **Tổng** | **223** |

## 223 yêu cầu gốc

| ID | Yêu cầu gốc | Disposition (đề xuất) | Ghi chú / cách hiểu hiện tại |
|---|---|---|---|
| S01-01 | Trang chủ | Approved for MVP | As written |
| S01-02 | Giới thiệu giáo viên, kinh nghiệm và chứng chỉ | Approved for MVP | As written |
| S01-03 | Giới thiệu chương trình tiếng Anh THCS | Approved for MVP | As written |
| S01-04 | Giới thiệu chương trình tiếng Anh thiếu nhi | Approved for MVP | As written |
| S01-05 | Giới thiệu chương trình IELTS | Approved for MVP | As written |
| S01-06 | Thông tin lớp học Online, Offline và 1–1 | Approved for MVP | As written |
| S01-07 | Lịch khai giảng | Approved for MVP | As written |
| S01-08 | Thông tin học phí | Approved for MVP | As written |
| S01-09 | Hình ảnh lớp học | Approved for a later release | Blueprint §23: gallery is Should/Could |
| S01-10 | Thành tích và phản hồi của học viên | Approved for a later release | Needs parent+child consent to publish (Law 91/2025 Art. 24); blueprint §23 |
| S01-11 | Bài viết chia sẻ kiến thức tiếng Anh | Approved for a later release | Blueprint §23: blog is Should/Could |
| S01-12 | Đăng ký tư vấn | Approved for MVP | As written |
| S01-13 | Đăng ký học thử | Approved for MVP | As written |
| S01-14 | Đăng ký kiểm tra đầu vào | Approved for MVP | Registration form is MVP; online test without account is D-07 |
| S01-15 | Liên hệ qua Zalo, Facebook và điện thoại | Approved for MVP | As written |
| S02-01 | Đăng nhập bằng tài khoản và mật khẩu | Approved for MVP | As written |
| S02-02 | Quên mật khẩu | Approved for MVP | As written |
| S02-03 | Giáo viên tạo tài khoản cho học viên | Approved for MVP | As written |
| S02-04 | Quản lý thông tin cá nhân | Approved for MVP | As written |
| S02-05 | Liên kết tài khoản học viên với phụ huynh | Covered by a shared module | Independent parent account superseded (see S06-04); student–guardian link + verification remains via ParentAccessRelationship, BR-ACC-007, AC-12; multi-child D-09 |
| S03-01 | Trang tổng quan học tập | Approved for MVP | As written |
| S03-02 | Danh sách lớp đang học | Approved for MVP | As written |
| S03-03 | Xem lịch học và lịch kiểm tra | Approved for MVP | As written |
| S03-04 | Xem bài giảng theo từng buổi học | Approved for MVP | As written |
| S03-05 | Xem video bài giảng | Approved for MVP | As written |
| S03-06 | Nghe audio tiếng Anh | Approved for MVP | As written |
| S03-07 | Xem và tải tài liệu học tập | Approved for MVP | As written |
| S03-08 | Làm bài tập trực tuyến | Approved for MVP | As written |
| S03-09 | Nộp bài tập bằng hình ảnh hoặc tệp | Approved for MVP | As written |
| S03-10 | Ghi âm bài tập nói | Approved for MVP | As written |
| S03-11 | Làm bài kiểm tra trực tuyến | Approved for MVP | As written |
| S03-12 | Xem điểm và nhận xét của giáo viên | Approved for MVP | As written |
| S03-13 | Xem đáp án và giải thích bài tập | Approved for MVP | As written |
| S03-14 | Theo dõi tiến độ học tập | Approved for MVP | As written |
| S03-15 | Xem những bài tập chưa hoàn thành | Approved for MVP | As written |
| S03-16 | Xem lại buổi học đã ghi hình | Pending clarification | Recording depends on teaching format + storage (D-06, D-16) |
| S03-17 | Nhắn tin với giáo viên | Approved for MVP | Asynchronous messages in MVP; realtime later (blueprint §09) |
| S03-18 | Sổ tay từ vựng cá nhân | Approved for a later release | Blueprint §09: advanced vocabulary notebook can extend |
| S03-19 | Đặt mục tiêu học tập | Approved for a later release | Blueprint §09: goals can extend |
| S03-20 | Nhận chứng nhận hoàn thành khóa học | Approved for a later release | Blueprint §09: certificates can extend |
| S04-01 | Trang tổng quan giảng dạy | Approved for MVP | As written |
| S04-02 | Tạo và quản lý lớp học | Approved for MVP | As written |
| S04-03 | Quản lý lớp nhóm và lớp 1–1 | Approved for MVP | As written |
| S04-04 | Quản lý danh sách học viên | Approved for MVP | As written |
| S04-05 | Tạo chương trình và lộ trình học | Approved for MVP | As written |
| S04-06 | Soạn bài giảng theo từng buổi | Approved for MVP | As written |
| S04-07 | Đăng tải tài liệu, video và audio | Approved for MVP | As written |
| S04-08 | Sao chép bài giảng giữa các lớp | Approved for MVP | As written |
| S04-09 | Quản lý lịch dạy | Approved for MVP | As written |
| S04-10 | Điểm danh học viên | Approved for MVP | As written |
| S04-11 | Giao bài tập cho cả lớp | Approved for MVP | As written |
| S04-12 | Giao bài tập riêng cho từng học viên | Approved for MVP | As written |
| S04-13 | Tạo đề kiểm tra | Approved for MVP | As written |
| S04-14 | Quản lý ngân hàng câu hỏi | Approved for MVP | As written |
| S04-15 | Chấm bài và sửa lỗi | Approved for MVP | As written |
| S04-16 | Nhận xét bài nói và bài viết | Approved for MVP | As written |
| S04-17 | Quản lý điểm số | Approved for MVP | As written |
| S04-18 | Theo dõi tiến bộ từng học viên | Approved for MVP | As written |
| S04-19 | Gửi thông báo cho lớp | Approved for MVP | As written |
| S04-20 | Gửi nhận xét học tập cho phụ huynh | Approved for MVP | As written |
| S04-21 | Xuất báo cáo học tập | Approved for a later release | Blueprint §23 puts Excel/PDF export in Should/Could; agent suggests pulling Excel into MVP (prompt §32 E2E step 15) — needs D-20 |
| S05-01 | Trang tổng quan của con | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-02 | Theo dõi nhiều con cùng lúc | Pending clarification | V2.1: moved into Parent Mode (V4.1 S04-B); Multiple-child access needs approved verification policy (D-09) |
| S05-03 | Xem lịch học | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-04 | Xem tình hình điểm danh | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-05 | Xem bài tập đã giao | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-06 | Xem bài tập chưa hoàn thành | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-07 | Xem điểm kiểm tra | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-08 | Xem nhận xét của giáo viên | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-09 | Xem biểu đồ tiến bộ của con | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-10 | Nhận báo cáo học tập định kỳ | Approved for MVP | V2.1: moved into Parent Mode (V4.1 S04-B); Teacher-triggered weekly/monthly report; automatic later |
| S05-11 | Xem thông tin học phí | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-12 | Nhận thông báo từ giáo viên | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S05-13 | Trao đổi với giáo viên | Covered by a shared module | V2.1: moved into Parent Mode (V4.1 S04-B) |
| S06-01 | Trang tổng quan quản lý | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-02 | Quản lý tài khoản học viên | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-03 | Quản lý tài khoản giáo viên | Pending clarification | V2.0: merged into Teacher Studio (V4.1 S05); Only one teacher confirmed; ask about future assistants (D-23) |
| S06-04 | Quản lý tài khoản phụ huynh | Superseded by a newer requirement | V2.0: merged into Teacher Studio (V4.1 S05); V2.1: no independent parent accounts |
| S06-05 | Quản lý chương trình đào tạo | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-06 | Quản lý tất cả lớp học | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-07 | Quản lý phòng học | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-08 | Quản lý lịch học và lịch dạy | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-09 | Quản lý học viên đăng ký mới | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-10 | Quản lý thông tin khách hàng cần tư vấn | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-11 | Quản lý học phí và doanh thu | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-12 | Quản lý nội dung website | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05) |
| S06-13 | Phân quyền người sử dụng | Covered by a shared module | V2.0: merged into Teacher Studio (V4.1 S05); CORE-01; single operator, logical separation teacher/student/parent |
| S06-14 | Nhập danh sách học viên từ Excel | Approved for MVP | V2.0: merged into Teacher Studio (V4.1 S05); Reduces data-entry risk R6 |
| S06-15 | Xuất báo cáo Excel hoặc PDF | Approved for a later release | V2.0: merged into Teacher Studio (V4.1 S05); Blueprint §23 puts Excel/PDF export in Should/Could; Excel-in-MVP is an agent proposal — needs D-20 |
| S06-16 | Sao lưu dữ liệu | Approved for MVP | V2.0: merged into Teacher Studio (V4.1 S05); AC-18 requires verified backup/restore |
| E01-01 | Học bảng chữ cái | Approved for MVP | As written |
| E01-02 | Học phát âm và ghép âm (Phonics) | Approved for MVP | As written |
| E01-03 | Học từ vựng qua hình ảnh | Approved for MVP | As written |
| E01-04 | Thẻ từ vựng Flashcard | Approved for MVP | As written |
| E01-05 | Học qua bài hát và câu chuyện | Covered by a shared module | Lesson Builder audio/video blocks |
| E01-06 | Trò chơi ghép từ với hình ảnh | Approved for MVP | As written |
| E01-07 | Trò chơi kéo thả | Approved for MVP | As written |
| E01-08 | Trò chơi nghe và chọn đáp án | Approved for MVP | As written |
| E01-09 | Luyện nói theo hình ảnh | Covered by a shared module | Audio recording submission |
| E01-10 | Bài tập tô màu hoặc nối từ | Approved for a later release | Matching covered by Picture Match; colouring later |
| E01-11 | Điểm thưởng và huy hiệu | Approved for MVP | As written |
| E01-12 | Nhân vật đồng hành học tập | Approved for MVP | As written |
| E01-13 | Báo cáo tiến bộ cho phụ huynh | Approved for MVP | As written |
| E02-01 | Phân chia chương trình theo khối lớp 6–9 | Covered by a shared module | As written |
| E02-02 | Bài học theo sách giáo khoa | Pending clarification | Textbook series not confirmed (D-03); no copyrighted content |
| E02-03 | Học theo từng Unit | Covered by a shared module | As written |
| E02-04 | Học từ vựng theo chủ đề | Covered by a shared module | As written |
| E02-05 | Bài giảng ngữ pháp | Covered by a shared module | As written |
| E02-06 | Bài tập chia động từ | Covered by a shared module | As written |
| E02-07 | Bài tập điền từ | Covered by a shared module | As written |
| E02-08 | Bài tập viết lại câu | Covered by a shared module | As written |
| E02-09 | Bài tập đọc hiểu | Covered by a shared module | As written |
| E02-10 | Bài tập nghe hiểu | Covered by a shared module | As written |
| E02-11 | Luyện phát âm | Covered by a shared module | As written |
| E02-12 | Đề kiểm tra giữa kỳ | Approved for MVP | Exam engine; content supplied by teacher |
| E02-13 | Đề kiểm tra cuối kỳ | Approved for MVP | Exam engine; content supplied by teacher |
| E02-14 | Luyện thi tuyển sinh lớp 10 | Approved for MVP | Exam engine; content supplied by teacher |
| E02-15 | Tổng hợp kiến thức trọng tâm | Covered by a shared module | As written |
| E02-16 | Ôn tập những câu đã làm sai | Approved for MVP | Incorrect-answer review list |
| E03-01 | Kiểm tra trình độ đầu vào | Approved for MVP | As written |
| E03-02 | Thiết lập band điểm mục tiêu | Approved for MVP | As written |
| E03-03 | Lộ trình học IELTS cá nhân | Approved for MVP | Basic plan = IELTS course path + target band via Course Engine; personalised adjustment later is an agent proposal — needs D-20 |
| E03-04 | IELTS Listening | Approved for MVP | As written |
| E03-05 | IELTS Reading | Approved for MVP | As written |
| E03-06 | IELTS Writing Task 1 | Approved for MVP | As written |
| E03-07 | IELTS Writing Task 2 | Approved for MVP | As written |
| E03-08 | IELTS Speaking Part 1 | Approved for MVP | As written |
| E03-09 | IELTS Speaking Part 2 | Approved for MVP | As written |
| E03-10 | IELTS Speaking Part 3 | Approved for MVP | As written |
| E03-11 | Kho từ vựng IELTS theo chủ đề | Covered by a shared module | Vocabulary sets |
| E03-12 | Kho đề luyện thi | Covered by a shared module | Question bank; volume pending (D-15) |
| E03-13 | Thi thử IELTS theo từng kỹ năng | Approved for MVP | As written |
| E03-14 | Thi thử IELTS đầy đủ | Approved for MVP | As written |
| E03-15 | Bấm giờ làm bài | Approved for MVP | As written |
| E03-16 | Chấm điểm Listening và Reading tự động | Approved for MVP | As written |
| E03-17 | Giáo viên nhận xét Writing theo tiêu chí IELTS | Approved for MVP | As written |
| E03-18 | Giáo viên nhận xét Speaking theo tiêu chí IELTS | Approved for MVP | As written |
| E03-19 | Theo dõi tiến bộ theo 4 kỹ năng | Approved for MVP | As written |
| E03-20 | Biểu đồ band điểm qua các lần kiểm tra | Approved for MVP | As written |
| E04-01 | Nghe audio và trả lời câu hỏi | Approved for MVP | As written |
| E04-02 | Điều chỉnh tốc độ audio luyện nghe | Approved for MVP | As written |
| E04-03 | Hiển thị lời thoại sau khi làm bài | Approved for MVP | As written |
| E04-04 | Ghi âm và nghe lại giọng nói | Approved for MVP | As written |
| E04-05 | Luyện nói theo mẫu | Covered by a shared module | Recording + model audio block |
| E04-06 | Gửi bài ghi âm cho giáo viên | Approved for MVP | As written |
| E04-07 | Bài tập đọc hiểu | Approved for MVP | As written |
| E04-08 | Tra nghĩa từ vựng trong bài đọc | Pending clarification | Needs licensed dictionary data (D-24) |
| E04-09 | Đếm số từ khi viết bài | Approved for MVP | As written |
| E04-10 | Viết bài trực tuyến | Approved for MVP | As written |
| E04-11 | Giáo viên đánh dấu và sửa lỗi bài viết | Approved for MVP | As written |
| E04-12 | Lưu lịch sử bài viết và chỉnh sửa | Approved for a later release | Blueprint §23: revision history Should |
| E04-13 | Từ điển tiếng Anh – tiếng Việt | Pending clarification | Needs licensed dictionary data (D-24) |
| E04-14 | Luyện từ vựng bằng phương pháp ôn tập ngắt quãng | Approved for a later release | Blueprint §23: spaced repetition Should |
| E05-01 | Trắc nghiệm một đáp án | Approved for MVP | As written |
| E05-02 | Trắc nghiệm nhiều đáp án | Approved for MVP | As written |
| E05-03 | Đúng hoặc sai | Approved for MVP | As written |
| E05-04 | Điền từ vào chỗ trống | Approved for MVP | As written |
| E05-05 | Ghép nối đáp án | Approved for a later release | Blueprint §23: matching Should (kids Picture Match is MVP) |
| E05-06 | Sắp xếp từ thành câu | Approved for MVP | As written |
| E05-07 | Kéo thả từ vựng | Approved for a later release | Blueprint §23: drag-drop Should; needs accessible alternative |
| E05-08 | Nghe và điền từ | Approved for MVP | As written |
| E05-09 | Trả lời câu hỏi tự luận | Approved for MVP | As written |
| E05-10 | Nộp bài viết | Approved for MVP | As written |
| E05-11 | Nộp bài ghi âm | Approved for MVP | As written |
| E05-12 | Nộp bài bằng hình ảnh | Approved for MVP | As written |
| E05-13 | Chấm điểm tự động với câu hỏi có đáp án | Approved for MVP | As written |
| E05-14 | Chấm điểm thủ công | Approved for MVP | As written |
| E05-15 | Giới hạn thời gian làm bài | Approved for MVP | As written |
| E05-16 | Trộn thứ tự câu hỏi | Approved for MVP | As written |
| E05-17 | Hiển thị lời giải | Approved for MVP | As written |
| E05-18 | Cho phép làm lại bài tập | Approved for MVP | As written |
| E05-19 | Lưu lịch sử kết quả | Approved for MVP | As written |
| E06-01 | Quản lý lớp Offline | Approved for MVP | As written |
| E06-02 | Quản lý lớp Online | Approved for MVP | As written |
| E06-03 | Quản lý lớp dạy kèm 1–1 | Approved for MVP | As written |
| E06-04 | Quản lý lớp kết hợp Online và Offline | Pending clarification | Teaching formats not selected in supplementary survey (D-06) |
| E06-05 | Lịch học cố định hằng tuần | Approved for MVP | As written |
| E06-06 | Đặt lịch học 1–1 | Approved for MVP | As written |
| E06-07 | Đăng ký đổi lịch học | Approved for MVP | As written |
| E06-08 | Quản lý lịch học bù | Approved for MVP | As written |
| E06-09 | Thông báo nghỉ học | Approved for MVP | As written |
| E06-10 | Điểm danh từng buổi | Approved for MVP | As written |
| E06-11 | Quản lý số buổi đã học và còn lại | Approved for MVP | As written |
| E06-12 | Tham gia lớp qua Google Meet | Approved for MVP | Configurable meeting link only; no API integration (D-06) |
| E06-13 | Tham gia lớp qua Zoom | Approved for MVP | Configurable meeting link only; no API integration (D-06) |
| E06-14 | Lưu và xem lại video buổi học | Pending clarification | Recording storage cost + consent (D-06, D-16) |
| E06-15 | Nhắc lịch học tự động | Approved for MVP | In-app + email; Zalo pending D-21 |
| E07-01 | Học phí theo tháng | Approved for MVP | As written |
| E07-02 | Học phí theo khóa học | Approved for MVP | As written |
| E07-03 | Học phí theo số buổi | Approved for MVP | As written |
| E07-04 | Học phí riêng cho lớp 1–1 | Pending clarification | Conflicts with supplementary 08 'per-class fee' not selected (D-25) |
| E07-05 | Quản lý các gói học | Approved for MVP | As written |
| E07-06 | Ghi nhận thanh toán tiền mặt | Approved for MVP | As written |
| E07-07 | Thanh toán chuyển khoản | Approved for MVP | As written |
| E07-08 | Thanh toán qua mã QR | Approved for MVP | VietQR display; automatic confirmation depends on D-13 |
| E07-09 | Theo dõi học phí chưa đóng | Approved for MVP | As written |
| E07-10 | Nhắc đóng học phí | Approved for MVP | As written |
| E07-11 | Lịch sử thanh toán | Approved for MVP | As written |
| E07-12 | Phiếu xác nhận đóng học phí | Approved for MVP | As written |
| E07-13 | Mã giảm giá và ưu đãi | Approved for a later release | Blueprint §23: discounts Should |
| E07-14 | Báo cáo doanh thu | Approved for MVP | As written |
| E09-01 | Thông báo trên website | Approved for MVP | As written |
| E09-02 | Thông báo qua email | Approved for MVP | As written |
| E09-03 | Thông báo qua Zalo | Pending clarification | Zalo OA verification + ZNS cost (D-21) |
| E09-04 | Nhắc lịch học | Approved for MVP | As written |
| E09-05 | Nhắc hạn nộp bài tập | Approved for MVP | As written |
| E09-06 | Nhắc lịch kiểm tra | Approved for MVP | As written |
| E09-07 | Thông báo điểm số | Approved for MVP | As written |
| E09-08 | Thông báo học phí | Approved for MVP | As written |
| E09-09 | Thông báo thay đổi lịch học | Approved for MVP | As written |
| E09-10 | Nhắn tin riêng với giáo viên | Approved for MVP | As written |
| E09-11 | Thảo luận theo nhóm lớp | Approved for a later release | Group discussion beyond MVP |
| E10-01 | Giao diện chuyên nghiệp và hiện đại | Approved for MVP | As written |
| E10-02 | Giao diện sinh động dành cho thiếu nhi | Approved for MVP | As written |
| E10-03 | Giao diện tối giản dành cho IELTS | Approved for MVP | As written |
| E10-04 | Màu sắc theo bộ nhận diện hiện có | Superseded by a newer requirement | V2.0: new pastel pink identity; poster colours not selected |
| E10-05 | Sử dụng trên máy tính | Approved for MVP | As written |
| E10-06 | Sử dụng trên điện thoại | Approved for MVP | As written |
| E10-07 | Sử dụng trên máy tính bảng | Approved for MVP | As written |
| E10-08 | Ứng dụng điện thoại riêng | Explicitly out of scope | Supplementary 12: Android/iOS apps not selected; V2.1 won't have |
| E10-09 | Giao diện tiếng Việt | Approved for MVP | As written |
| E10-10 | Giao diện tiếng Anh | Approved for MVP | As written |
| E10-11 | Chuyển đổi giữa tiếng Việt và tiếng Anh | Approved for MVP | As written |

E08 Trợ giảng AI: 0 mục được chọn, ngoài phạm vi.

## 17 mục phiếu bổ sung (ánh xạ riêng)

| ID | Mục | Đã chọn | Không chọn / trống | Disposition | Quyết định liên quan |
|---|---|---|---|---|---|
| SUP-01 | Thông tin | MS. MINH THƯ; 1–1, 5–10 học sinh/lớp | Tổng học viên: trống | Pending clarification | D-01 |
| SUP-02 | Chương trình | Thiếu nhi; lớp 6–9; IELTS; triển khai cùng lúc | Bộ sách: trống | Approved for MVP | D-03 |
| SUP-03 | Mục đích | Tuyển sinh; hỗ trợ lớp; tự học; quản lý toàn bộ | Bán khóa học online | Approved for MVP |  |
| SUP-04 | Hình thức | (không tích mục nào) | Trực tiếp; Meet; Zoom; 1–1; video; kết hợp | Pending clarification | D-06 |
| SUP-05 | Học liệu | Giáo án; Word/PDF; PPT; video; audio; flashcard; câu hỏi; đề; đề IELTS | Chưa có học liệu số | Approved for MVP | D-15 |
| SUP-06 | Soạn bài | Tự soạn trên web; tải tài liệu | Mẫu dựng sẵn; số hóa ban đầu | Approved for MVP |  |
| SUP-07 | Đăng ký | Tư vấn; học thử; đầu vào; tự chọn lớp; cô Thư xếp lớp; cô Thư tạo TK |  | Approved for MVP | D-07 |
| SUP-08 | Học phí | Tháng; khóa; buổi; tiền mặt; CK; QR; tự động xác nhận | Mỗi lớp mức riêng | Approved for MVP | D-13, D-25 |
| SUP-09 | Phụ huynh | Điểm/bài; điểm danh; học phí; báo cáo tuần/tháng; web; Zalo | Tài khoản riêng | Approved for MVP | D-08 |
| SUP-10 | IELTS | Academic; GT; Foundation; từng kỹ năng; thi thử 4 kỹ năng; cô chấm S/W | Band: trống | Approved for MVP | D-05 |
| SUP-11 | Giao diện | Nhận diện mới; chung + riêng Kids/THCS/IELTS; Việt; Anh; song ngữ | Màu poster | Approved for MVP | D-17 |
| SUP-12 | Thiết bị | Web máy tính; điện thoại; tablet | Android; iPhone | Approved for MVP |  |
| SUP-13 | Cần ngay | 11 nhóm (website..báo cáo) |  | Approved for MVP | D-20 |
| SUP-14 | Ngân sách | Chưa xác định, cần tư vấn | Các mức ngân sách | Pending clarification | D-20 |
| SUP-15 | Thời gian | (không tích mục nào) | Các mốc thời gian | Pending clarification | D-22 |
| SUP-16 | Hỗ trợ | Hướng dẫn; nhập học liệu ban đầu; bảo trì; hỗ trợ KT; phát triển thêm |  | Approved for MVP | D-26 |
| SUP-17 | Bổ sung | 4 web tham khảo; hồng pastel; hoạt hình; cô Thư kiêm quản trị |  | Approved for MVP |  |
