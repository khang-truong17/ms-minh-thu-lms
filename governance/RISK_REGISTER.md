# RISK REGISTER

Thang điểm: Khả năng (K) × Ảnh hưởng (A), mỗi yếu tố từ 1 đến 5.

| ID | Rủi ro | K | A | Điểm | Ứng phó | Chủ sở hữu | Trạng thái |
|---|---|---|---|---|---|---|---|
| R-01 | Phạm vi 11 nhóm "cần ngay" vượt nguồn lực, khi chưa có ngân sách và thời hạn | 5 | 5 | 25 | "MVP mỏng" (G-13); duyệt phạm vi trước báo giá (D-20, D-22) | AGENT-00 | OPEN |
| R-02 | Vi phạm Luật 91/2025 về dữ liệu trẻ em hoặc chuyển dữ liệu ra nước ngoài | 3 | 5 | 15 | Luồng đồng ý, thu thập tối thiểu, ADR-005; luật sư xác nhận (D-27); quyết định hosting (D-19) | AGENT-08 | OPEN |
| R-03 | Cấp tài khoản sai hoặc trùng do lỗi thanh toán | 3 | 5 | 15 | Ràng buộc UNIQUE, transaction, job chạy lại an toàn, test âm tính | AGENT-06 | OPEN |
| R-04 | Trẻ chiếm quyền Parent Mode (thiết bị dùng chung) | 4 | 4 | 16 | PIN + OTP cho thao tác nhạy cảm, phiên ngắn, giới hạn lần sai (G-03) | AGENT-08 | OPEN |
| R-05 | Lộ đáp án hoặc dữ liệu của học sinh khác (BOLA) | 3 | 5 | 15 | RLS + kiểm tra quyền ở máy chủ; test bảo mật tự động | AGENT-08 | OPEN |
| R-06 | Tích hợp thanh toán hoặc Zalo không khả thi, hoặc chi phí cao | 3 | 3 | 9 | Adapter + phương án thủ công luôn có (ADR-004) | AGENT-06 | OPEN |
| R-07 | Bản quyền đề IELTS, sách giáo khoa, font, mascot | 3 | 4 | 12 | IP register; xác nhận quyền khi tải lên; không nhập sẵn nội dung | AGENT-11 | OPEN |
| R-08 | Cô Thư quá tải nhập liệu và vận hành | 4 | 4 | 16 | Nguyên tắc G-16; nhập Excel; hỗ trợ nhập liệu ban đầu | AGENT-02 | OPEN |
| R-09 | Chi phí lưu trữ media vượt dự kiến | 3 | 3 | 9 | Hạn mức, nén, kiểm kê học liệu (D-15, D-16) | AGENT-10 | OPEN |
| R-10 | Bảng màu pastel không đạt tương phản | 4 | 3 | 12 | Quy tắc G-15; kiểm tra tự động bằng axe/Playwright | AGENT-09 | OPEN |
| R-11 | Bài thi mất dữ liệu khi rớt mạng | 3 | 4 | 12 | Autosave, giờ do máy chủ tính, khôi phục phiên làm bài | AGENT-07 | OPEN |
| R-12 | Agent sửa chồng file của nhau | 3 | 3 | 9 | Khai báo Allowed files; kênh giao tiếp; chỉ chạy Anti headless khi không có phiên IDE | AGENT-00 | OPEN |
| R-13 | Mất toàn bộ công việc (đã xảy ra 2026-12-07, thư mục không có git) | 3 | 5 | 15 | Human Owner `git init` và commit theo mốc; sao lưu thư mục E:\E-LMS | Human Owner | OPEN |
