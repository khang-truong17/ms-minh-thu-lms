# ACCESSIBILITY_MATRIX (TOÀN HỆ THỐNG V4.1) — MS. MINH THƯ

- **Task:** T-020 · **Mã yêu cầu:** V4.1 §08, E10, G-15, Prompt §28 · **Reviewer:** Codex (a11y)
- **Mục tiêu:** Đạt chuẩn **WCAG 2.2 Level AA** trên cả 5 site trước khi phát hành.

---

## 1. Ma trận kiểm tra bắt buộc toàn hệ thống

| Hạng mục A11y | Quy chuẩn bắt buộc | Phạm vi áp dụng | Cách kiểm chứng (T-011 / T-014) |
|---|---|---|---|
| **Tương phản chữ & UI** | Chữ thường ≥ `4,5:1`; Chữ lớn & viền/icon/focus ≥ `3,0:1`. Cấm `Berry Rose` trên `Lavender`/`Blush Pink` (dùng `#8A2E52`); cấm chữ trắng trên `Rose Pink` | Tất cả 5 site (`tokens.json`) | Script audit `tokens.json` (`31/31 PASS`, `5/5 FORBIDDEN_CONFIRMED`) + axe-core |
| **Không dùng màu làm tín hiệu duy nhất** | Mọi trạng thái đúng/sai/cảnh báo/tiến độ kèm icon Lucide + nhãn chữ | Form, Game, Exam, Attendance, Tuition | Review component + kiểm tra bằng chế độ grayscale |
| **Iconography** | Dùng Lucide thống nhất; **cấm dùng emoji** thay icon UI | Tất cả 5 site | Lint / code review |
| **Điều hướng bàn phím & Focus** | `Tab`/`Shift+Tab`/`Enter`/`Space`/`Escape` hoạt động 100%; `focus-visible: 3px solid #8A2E52` (`7,98:1`); `SkipLink` ở đầu mọi trang | Tất cả 5 site (gồm `LS-08` Playground, `Tabs`, `Dialog`, `Flashcard`) | Kiểm tra thủ công không dùng chuột + Playwright keyboard test |
| **Landmarks & Heading** | Đúng 1 `<main>`, `<header>`, `<nav>`, `<footer>`; đúng 1 `<h1>` mỗi trang, không nhảy cóc cấp heading | Tất cả 5 site | axe-core `landmark-one-main`, `heading-order` |
| **Reduced Motion & Pause/Stop/Hide (2.2.2)** | (a) **Chuyển động/nhấp nháy:** tôn trọng `prefers-reduced-motion: reduce` (S01 không tải GSAP, S02–S05 `0.01ms`); chuyển động tự chạy `> 5s` khi không bật reduced-motion phải tự dừng `<= 5s` hoặc có nút tạm dừng. (b) **Thông tin tự cập nhật (auto-updating):** không có ngoại lệ 5s khi đặt cạnh nội dung khác — bắt buộc có nút Pause/Stop/Hide hoặc chỉnh tần suất, hoặc cấm tự cập nhật không thiết yếu (ngoại lệ thiết yếu như đồng hồ thi phải ghi rõ lý do) | Tất cả 5 site | Test Playwright (`reducedMotion: 'reduce'` và `'no-preference'`), quan sát sau 5s. Test nút Pause: dùng được bằng bàn phím, rời focus vẫn đang dừng, nội dung khác vẫn dùng được |
| **Focus Not Obscured (2.4.11)** | Header dính (`HomepageHeader`) và banner thông báo/cookie **không được che khuất hoàn toàn** phần tử đang nhận focus bàn phím (`scroll-margin-top` hợp lý) | Tất cả 5 site | Kiểm tra Tab qua toàn trang ở viewport `390×844` và `1440×900` tại mức zoom `100%` và `200%`; Pass khi mọi phần tử focus đều nhìn thấy được một phần trở lên |
| **Dragging Movements (2.5.7)** | Mọi thao tác kéo thả (mini game ghép từ/hình ở S04-A, sắp xếp thứ tự phần trong Studio CMS) đều có nút bấm/chọn thay thế | S01 `LS-08`, S04-A `Games`, S05 `CMS` | Test hoàn thành thao tác chỉ bằng click/Tab/Enter |
| **Target Size Minimum (2.5.8)** | Chuẩn WCAG 2.2 tối thiểu `24×24px`; chuẩn nội bộ dự án đặt cao hơn (`44×44px` chuẩn, `52×52px` Kids World, `40×40px` Studio) | Tất cả 5 site | Kiểm tra CSS bounding box trên mobile & desktop |
| **Consistent Help (3.2.6)** | Vị trí và **thứ tự tương đối** của liên kết trợ giúp / liên hệ cô Thư (`/contact`, Zalo) trong cây DOM và bố cục phải nhất quán giữa các trang | Tất cả 5 site | So sánh thứ tự tương đối trong DOM và vị trí hiển thị giữa các trang cùng site |
| **Redundant Entry (3.3.7)** | Form tuyển sinh nhiều bước không bắt nhập lại thông tin đã điền trong cùng phiên | S01 `LS-13`, S02 `/admissions/*` | Test luồng chuyển bước / chọn lại lớp trên form |
| **Accessible Authentication (3.3.8)** | Đăng nhập (`/auth/login`), PIN Parent Mode (`/auth/parent-verify`), OTP cho phép dán (paste) và dùng trình quản lý mật khẩu (`autocomplete`: `username`, `current-password`, `one-time-code`); **không dùng CAPTCHA nhận dạng**. Nếu mã OTP/PIN chia nhiều ô, dán một lần phải điền đủ tất cả các ô | S03 `/auth/*` | Test `paste` (kể cả OTP nhiều ô) + ca test password manager: lưu mật khẩu giả, autofill và gửi thành công ở `/auth/login` và `/auth/parent-verify`, giá trị tự điền không bị xóa; khi chạy ghi rõ trình duyệt và password manager đã dùng |
| **Phòng thi IELTS (`ExamRoom`)** | Tắt toàn bộ hoạt hình và mascot động; đồng hồ không nhấp nháy gây phân tâm; hỗ trợ đọc màn hình | S04-A (`/learn/student/exams/[examId]`) | Kiểm tra biến thể `ieltsAcademy` |
| **Biểu mẫu & Lỗi** | Mọi `<input>` có `<label>` liên kết `for/id`; thông báo lỗi dùng `aria-describedby` + `role="alert"` | S01 `LS-13`, S02 `/admissions/*`, S03 `/auth/*`, S04, S05 | axe-core `label` + test submit rỗng |
| **Hình ảnh & Mascot** | Ảnh nội dung & mascot thông tin có `alt` tiếng Việt rõ ràng; hình trang trí dùng `alt=""` / `aria-hidden="true"` | Tất cả 5 site | axe-core `image-alt` |
| **Ngôn ngữ & Font** | `<html lang="vi">` (hoặc `en` khi chuyển ngữ); font `Be Vietnam Pro` / `Nunito` / `JetBrains Mono` (OFL 1.1) hỗ trợ đầy đủ dấu tiếng Việt | Tất cả 5 site | Kiểm tra render dấu tiếng Việt trên Chrome, Edge, Safari |
