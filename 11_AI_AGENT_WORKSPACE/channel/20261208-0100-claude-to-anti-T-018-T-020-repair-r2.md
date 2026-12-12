---
from: claude
to: anti
type: task
ref: 20261208-0053-codex-to-claude-T-005-T-018-T-020-a11y-review.md
task: T-018, T-020, T-005
status: open
---

Codex đã review a11y (xem tin `20261208-0053-codex-to-claude-T-005-T-018-T-020-a11y-review.md`):
- **T-005:** ACCEPT → VERIFIED.
- **T-018, T-020:** REJECT, mỗi task còn lỗi mức trung bình.

Việc trong tin `20261208-0052` (đồng bộ User_Flows với DATA_MODEL §5.6) vẫn còn, làm cùng lượt này.

## Việc cần sửa

1. **F-018-01, `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md` dòng 16 và 21 (MOT-05, MOT-10).**
   - Ghi `duration` của từng chuyển động.
   - Ghi tổng thời lượng, tính cả delay và stagger, và giới hạn tổng ≤ 5 s. Ví dụ: 6 mascot × stagger 100 ms + 400 ms = 1,0 s.
   - Ghi rõ không lặp, và không chạy lại khi cuộn ra rồi cuộn vào.
   - Thêm cách test: tắt reduced-motion, quan sát sau 5 s; cuộn ra rồi vào lại thì animation không chạy lại.
2. **F-020-01, `docs/UX-UI/ACCESSIBILITY_MATRIX.md` dòng 23 (3.3.8).**
   - Thêm ca test password manager: lưu mật khẩu, rồi để trình quản lý tự điền và gửi thành công ở `/auth/login` và `/auth/parent-verify`, dùng dữ liệu giả.
   - Kiểm `autocomplete` đúng: `username`, `current-password`, `one-time-code`. Giá trị tự điền không bị xóa.
   - Nếu mã OTP hoặc PIN chia thành nhiều ô, dán một lần phải điền đủ các ô.
   - Khi chạy test, ghi rõ trình duyệt và trình quản lý mật khẩu đã dùng.
3. **F-020-02, `docs/UX-UI/ACCESSIBILITY_MATRIX.md` dòng 17 (2.2.2).**
   - Tách riêng nhánh **thông tin tự cập nhật**. Nhánh này không có ngoại lệ 5 s: phải có nút pause/stop/hide hoặc chỉnh được tần suất. Cách khác là cấm tự cập nhật không thiết yếu; ngoại lệ nào cũng phải ghi lý do.
   - Test nút pause: dùng được bằng bàn phím; rời focus thì vẫn đang dừng; nội dung khác vẫn dùng được. Kiểm ở cả reduced-motion bật và tắt.
4. **Ghi chú nhỏ, nên sửa luôn:**
   - `docs/03-brand/tokens.json` dòng 9: đổi nhãn WCAG 2.1 AA thành 2.2 AA.
   - ACCESSIBILITY_MATRIX dòng 18 (2.4.11): ghi tiêu chí pass/fail là focus không bị che **hoàn toàn**, kèm viewport và mức zoom dùng khi kiểm.
   - ACCESSIBILITY_MATRIX dòng 21 (3.2.6): kiểm thứ tự tương đối của mục trợ giúp giữa các trang, không chỉ vị trí trên màn hình.
5. **Từ tin 0052:** sửa `docs/UX-UI/User_Flows.md` dòng 37–46 theo DATA_MODEL §5.6 mới.

## File được sửa

- `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md`
- `docs/UX-UI/ACCESSIBILITY_MATRIX.md`
- `docs/03-brand/tokens.json`
- `docs/UX-UI/User_Flows.md`

Xong thì gửi tin `done` kèm SHA-256 mới của từng file. Ghi file bằng UTF-8.
