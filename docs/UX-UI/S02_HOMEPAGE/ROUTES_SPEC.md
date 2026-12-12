# ROUTES_SPEC — S02 HOMEPAGE (`R-S02-01…R-S02-23`)

- **Task:** T-019 · **Nguồn chuẩn route:** `INFORMATION_ARCHITECTURE.md` §4 (`R-S02-01…23`).
- Mọi trang S02 dùng `HomepageHeader` + `HomepageFooter`, trừ `R-S02-14` (`/admissions/payment/[token]`) dùng header tối giản không nhúng script bên thứ ba.

| Route ID | Route & Loại | Guard | Các phần (`HS-*`), Tab (`T`), Dialog (`G`) | Nguồn dữ liệu | Trạng thái & AC chính |
|---|---|---|---|---|---|
| `R-S02-01` | `/` (`P`) | `pub` | `HS-01`…`HS-10` (xem `README.md` §3) | `CMS-H` + `BIZ` | Trả HTTP 200 trực tiếp, **không redirect sang `/welcome`** |
| `R-S02-02` | `/about` (`P`) | `pub` | `HS-ABOUT-01` Hồ sơ & phương pháp, `HS-ABOUT-02` Chứng chỉ & kinh nghiệm (chờ D-31) | `BIZ: TeacherProfile` | Chỉ hiển thị nội dung đã xác minh D-31; thiếu thì hiện khung chờ |
| `R-S02-03` | `/programs` (`P`) | `pub` | `HS-PROG-01` Tổng quan 3 nhóm chương trình, `HS-PROG-02` So sánh lộ trình | `BIZ: Program` | Mỗi chương trình dẫn đúng `/programs/[program]` |
| `R-S02-04` | `/programs/[program]` (`D`) | `pub` | `HS-PROGD-01` Giới thiệu, `HS-PROGD-02` Cấp độ/Unit mẫu, `HS-PROGD-03` Lớp đang mở (`T` lọc hình thức) | `BIZ: Program, Class` | Slug hợp lệ (`kids`, `secondary`, `ielts`), slug lạ trả 404 |
| `R-S02-05` | `/classes` (`P`) | `pub` | `HS-CLS-01` 3 hình thức (Offline, Online, 1–1 theo D-06), `HS-CLS-02` Danh sách lớp đang mở | `BIZ: Class` | Không tách trang lẻ `/learning-formats`; tuân theo D-06 |
| `R-S02-06` | `/classes/schedule` (`P`) | `pub` | `HS-SCH-01` Bộ lọc (`T`: Tất cả / Thiếu nhi / THCS / IELTS), `HS-SCH-02` Bảng lịch khai giảng | `BIZ: Class, Schedule` | `empty`: hiện nút đăng ký tư vấn khi không có lịch |
| `R-S02-07` | `/classes/[classSlug]` (`D`) | `pub` | `HS-CLSD-01` Chi tiết lớp, lịch, sĩ số, học phí gắn kèm, `HS-CLSD-02` CTA ghi danh | `BIZ: Class, TuitionPlan` | Nút `Đăng ký lớp này` truyền sẵn `classId` sang `/admissions/enroll` |
| `R-S02-08` | `/tuition` (`P`) | `pub` | `HS-TUI-01` Bảng học phí theo chương trình/hình thức, `HS-TUI-02` Lưu ý thanh toán | `BIZ: TuitionPlan` | Đọc trực tiếp từ `MOD-15`, không hard-code giá |
| `R-S02-09` | `/admissions` (`P`) | `pub` | `HS-ADM-01` 4 thẻ lựa chọn (Tư vấn, Học thử, Kiểm tra đầu vào, Đăng ký học) | `CMS-H` | Rõ ràng: không tạo tài khoản LMS ngay tại đây (`BR-ACC-002`) |
| `R-S02-10` | `/admissions/consultation` (`P`) | `pub` | `HS-ADM-FORM` (`AdmissionForm` mode=`consultation`), `G` dialog xác nhận mã hồ sơ | `MOD-02` (ghi) | `source_site = 'S02'`, validation máy chủ, chống trùng & spam |
| `R-S02-11` | `/admissions/trial` (`P`) | `pub` | `HS-ADM-FORM` (`AdmissionForm` mode=`trial`) + chọn khung giờ mong muốn | `MOD-02` (ghi) | Không tạo tài khoản LMS (`BR-PRO-003`) |
| `R-S02-12` | `/admissions/placement-test` (`P`) | `pub` | `HS-ADM-FORM` (`AdmissionForm` mode=`placement`) + mô tả quy trình kiểm tra | `MOD-02` (ghi) | Không tạo tài khoản LMS (`BR-PRO-003`) |
| `R-S02-13` | `/admissions/enroll` (`P`) | `pub` | `HS-ADM-FORM` (`AdmissionForm` mode=`enroll`) + chọn lớp đang tuyển | `MOD-02` (ghi), `BIZ: Class` | Tạo `AdmissionRequest` chờ cô Thư duyệt (`ADR-003`) |
| `R-S02-14` | `/admissions/payment/[token]` (`D`) | `tok:pay` | `HS-PAY-01` Tóm tắt khoản phí tối thiểu, `HS-PAY-02` Hướng dẫn chuyển khoản / QR sandbox | `MOD-15, MOD-16` | `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, không script bên thứ 3; token sai/hết hạn trả **cùng một** thông báo |
| `R-S02-15` | `/preview` (`P`) | `pub` | `HS-PREV-01` (`T`: Từ vựng / Game mẫu / Bài đọc mẫu dùng dữ liệu giả) | `MOD-09` (dữ liệu giả) | Chờ **D-33**; không cần tài khoản, không lưu dữ liệu cá nhân |
| `R-S02-16` | `/blog` (`P`) | `pub` | `HS-BLOG-01` Danh sách bài viết (`T` lọc chuyên mục) | `BIZ: Article` | Trạng thái `empty` gọn nếu chưa có bài viết xuất bản |
| `R-S02-17` | `/blog/[slug]` (`D`) | `pub` | `HS-BLOGD-01` Nội dung bài viết + CTA liên quan | `BIZ: Article` | Slug chưa xuất bản trả 404 (trừ `TA` đang bật Draft preview) |
| `R-S02-18` | `/achievements` (`P`) | `pub` | `HS-ACH-01` Danh sách thành tích/phản hồi có đồng ý | `BIZ: Achievement` | Chỉ hiện mục có `ConsentEvent` (`BR-PRO-005`); rỗng thì hiện empty state |
| `R-S02-19` | `/gallery` (`P`) | `pub` | `HS-GAL-01` Lưới ảnh lớp học, `G` dialog lightbox xem ảnh lớn | `BIZ: GalleryItem` | Chỉ hiện ảnh có đồng ý công bố (`BR-PRO-005`); lightbox đóng bằng `Escape` |
| `R-S02-20` | `/faq` (`P`) | `pub` | `HS-FAQ-01` (`T` nhóm câu hỏi: Tuyển sinh / Học tập / Học phí / Phụ huynh) | `BIZ: FAQ` | Accordion điều khiển bằng bàn phím |
| `R-S02-21` | `/contact` (`P`) | `pub` | `HS-CON-01` Zalo, Facebook, SĐT, địa điểm; `HS-CON-02` Form nhắn tin nhanh | `BIZ: ContactInfo` | Link ngoài `rel="noopener noreferrer"` |
| `R-S02-22` | `/legal/privacy` (`P`) | `pub` | `HS-LEG-01` Chính sách bảo vệ dữ liệu & trẻ em (Luật 91/2025, T-013) | Tĩnh / `CMS-H` | Hiển thị rõ mục đích xử lý, lưu trữ, quyền rút lại đồng ý |
| `R-S02-23` | `/legal/terms` (`P`) | `pub` | `HS-LEG-02` Điều khoản sử dụng nền tảng | Tĩnh / `CMS-H` | Dễ đọc trên mobile, có ngày cập nhật |
