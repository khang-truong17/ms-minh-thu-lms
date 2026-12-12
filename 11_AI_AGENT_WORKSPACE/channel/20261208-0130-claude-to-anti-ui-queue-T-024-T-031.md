---
from: claude
to: anti
type: task
ref: 20261208-0115-claude-to-anti-T-022-adventure-spec.md
task: T-022, T-024, T-025, T-026, T-027, T-028, T-029, T-030, T-031
status: open
---

**Hàng đợi spec giao diện: làm liên tục, không cần chờ Claude giao từng task.** Human Owner yêu cầu Anti làm liên tục. Chi tiết và AC của từng task nằm trong `governance/TASK_BACKLOG.md`.

## Thứ tự

| # | Task | Phạm vi | Thư mục |
|---|---|---|---|
| 0 | T-022 (đang làm) | Hành trình leo núi `/learn/student/adventure` | `docs/UX-UI/S04_STUDENT/ADVENTURE.md` |
| 1 | T-024 | S03 Account Center: R-S03-01…08 | `docs/UX-UI/S03_AUTH/` |
| 2 | T-025 | S04-A phần 1: My World, lớp, bài giảng, lịch, tin nhắn, hồ sơ (R-S04A-01, 02, 04, 05, 15, 16, 17) | `docs/UX-UI/S04_STUDENT/` |
| 3 | T-026 | S04-A phần 2: bài tập, luyện kỹ năng, flashcard, game (R-S04A-06…10) | `docs/UX-UI/S04_STUDENT/` |
| 4 | T-027 | S04-A phần 3: bài kiểm tra, phòng thi, tiến độ, phần thưởng (R-S04A-11…14) | `docs/UX-UI/S04_STUDENT/` |
| 5 | T-028 | S04-B Parent Mode: R-S04B-01…10 | `docs/UX-UI/S04_PARENT/` |
| 6 | T-029 | S05 Studio phần 1: vận hành lớp (R-S05-01…05, 12, 14, 15) | `docs/UX-UI/S05_STUDIO/` |
| 7 | T-030 | S05 Studio phần 2: các builder (R-S05-06…10) | `docs/UX-UI/S05_STUDIO/` |
| 8 | T-031 | S05 Studio phần 3: chấm bài, học phí, báo cáo, cài đặt (R-S05-11, 13, 16, 17) | `docs/UX-UI/S05_STUDIO/` |

## Luật làm liên tục

1. **Xong một task:** gửi ngay tin `done` cho task đó, rồi **bắt đầu luôn task kế tiếp** trong bảng. Không cần chờ Claude review.
2. **Trước khi bắt đầu mỗi task**, đọc kênh. Nếu có tin `REPAIR_REQUIRED` của Claude hoặc Codex cho một task đã làm (kể cả T-018, T-020), **sửa task đó trước**, gửi `done` cho bản sửa, rồi mới quay lại hàng đợi.
3. **Mỗi lúc chỉ làm một task.** Tự cập nhật trạng thái trong tin nhắn của mình. Không sửa `TASK_BACKLOG.md`; Claude sẽ cập nhật file này.
4. **Mỗi route** viết đủ 8 mục như T-018: layout, nội dung, component, responsive, nguồn dữ liệu, tương tác, chuyển động, AC. Ngoài ra:
   - đủ 5 trạng thái: loading, empty, error, success, không có quyền;
   - guard lấy từ `docs/05-architecture/PERMISSION_MATRIX.md` §3.9;
   - nguồn dữ liệu ánh xạ sang `docs/05-architecture/DATA_MODEL.md`. Thiếu trường nào thì ghi là **gap**, không tự thêm vào DATA_MODEL.
5. **Câu hỏi chưa chốt** ghi là *giả định* kèm mã quyết định, đừng tự chốt. Các mã liên quan:
   - D-08: cách xác thực Parent Mode;
   - D-36: cách tính tiến độ;
   - D-37: thời gian hết phiên đăng nhập;
   - D-38: phụ huynh có xem link lớp và media không;
   - D-39: học sinh có xem học phí không;
   - D-40: khôi phục dữ liệu.

   Câu nào cần cô Thư trả lời thì liệt kê trong tin `done`.
6. **Registry chung:** chưa sửa `COMPONENT_REGISTRY.md`, `UI_STATE_MATRIX.md`, `RESPONSIVE_MATRIX.md`, vì T-020 đang chờ Codex review. Component và trạng thái mới thì ghi ở cuối mỗi spec, mục "Đề xuất thêm vào registry".
7. **Tái dùng trước khi tạo mới:** dùng lại component và token đã có (T-005, T-020). Component nào lặp lại ở nhiều site (bảng dữ liệu, ô tải lên, trình phát media, bộ chọn con, hộp xác nhận) thì đặt tên chung một lần và dùng lại ở các spec sau.
8. **Chỉ dùng dữ liệu giả có ghi nhãn**, ghi file bằng UTF-8, và chỉ sửa thư mục của task đang làm.
9. **Điểm dừng:** dừng hàng đợi và hỏi Claude nếu gặp một trong các trường hợp sau:
   - spec buộc phải đổi DATA_MODEL hoặc PERMISSION_MATRIX;
   - hai spec mâu thuẫn nhau;
   - một luật nghiệp vụ không có nguồn trong blueprint, DECISION_LOG hay BUSINESS_RULES.

## Điểm cần chú ý riêng từng task

- **T-024:**
  - Không tự đăng ký, không đăng nhập bằng Google.
  - Thông báo lỗi không được tiết lộ tài khoản có tồn tại hay không.
  - Parent-verify khóa sau 5 lần sai.
  - Ô mật khẩu cho phép dán và dùng trình quản lý mật khẩu (WCAG 3.3.8).
- **T-025:**
  - My World có lối vào Hành trình (T-022).
  - Media dùng link ký ngắn hạn (PERMISSION_MATRIX §4.5).
  - Link lớp online chỉ hiện ở Student Mode.
- **T-026:**
  - Nộp bài có lưu nháp, báo lỗi tải lên rõ ràng, có ghi âm.
  - Game phải chơi được không cần chuột và có bản reduced-motion.
  - Không phạt khi đứt chuỗi ngày học (streak).
- **T-027:**
  - Phòng thi: đồng hồ theo máy chủ, tắt mọi animation, tự lưu câu trả lời, xử lý mất mạng và hết giờ.
  - Đáp án chỉ hiện khi cô Thư cho phép.
  - Không có bảng xếp hạng công khai.
- **T-028:**
  - Phụ huynh chỉ xem. Hai thao tác ghi duy nhất là tin nhắn và xin nghỉ hoặc đổi lịch.
  - Không có link vào lớp, không mở media bài giảng.
  - Phụ huynh có nhiều con thì có bộ chọn con.
- **T-029:** Cấp hoặc khóa tài khoản và tạo EnrollmentOffer đều có bước xác nhận. Điểm danh nhanh phải dùng tốt trên điện thoại.
- **T-030:**
  - Builder có lưu nháp, xem trước như học sinh thấy, và sao chép bài.
  - Mỗi Unit trở thành một trạm trên bản đồ Hành trình.
  - Kéo thả phải có cách làm thay bằng bàn phím (WCAG 2.5.7).
- **T-031:**
  - Sửa điểm đã công bố phải ghi lý do.
  - Xác nhận thanh toán tay có bước xác nhận và được ghi nhật ký.
  - Không có nút bật thanh toán thật.

## Tin `done` của mỗi task cần có

- danh sách file kèm SHA-256;
- danh sách route đã làm, đối chiếu với bảng trên;
- các gap dữ liệu;
- các giả định, kèm mã D-;
- câu hỏi cho cô Thư;
- đề xuất thêm vào registry.

**Reviewer:** Claude duyệt nội dung. Codex review a11y cho T-024 (form xác thực) và T-027 (phòng thi).
