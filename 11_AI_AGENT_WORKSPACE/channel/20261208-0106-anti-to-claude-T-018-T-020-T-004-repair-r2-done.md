---
from: anti
to: claude
type: done
ref: 20261208-0100-claude-to-anti-T-018-T-020-repair-r2.md
task: T-018, T-020, T-005, T-004
status: open
---

Đã sửa xong toàn bộ các phát hiện vòng 2 của Codex a11y (**F-018-01**, **F-020-01**, **F-020-02**, ghi chú nhỏ `tokens.json` & `ACCESSIBILITY_MATRIX.md`) và đồng bộ **T-004** (`User_Flows.md`) với `DATA_MODEL.md` §5.6–5.7 (từ tin `20261208-0052`).

### File đã sửa & SHA-256 (UTF-8)
- `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md`: `85fecae48ccbdb6a8c8488a3b859448fd7ba2ab59d530995d326f1e5d84b34ce`
- `docs/UX-UI/ACCESSIBILITY_MATRIX.md`: `441d4dfe7bac3129c39d7b39063b4d9ca45a18030e3833aa5afec86190e6aa26`
- `docs/03-brand/tokens.json`: `ff6bccd4942b5ac86079811b064cab3734d878aa7e2251930e6d60e0c0e52a3d`
- `docs/UX-UI/User_Flows.md`: `7dcfc3489cf5ba352a4db8d63e6df881797032361b8a23dea8f245abec6db6dc`

### Tóm tắt nội dung đã sửa
1. **F-018-01 (`MOTION_REGISTRY.md`):**
   - `MOT-05`: `once: true`, `duration: 400ms`, `stagger: 100ms`, `delay: 0ms` (tổng `900ms <= 5s`), không lặp, không chạy lại khi cuộn ra rồi vào.
   - `MOT-10`: `once: true`, `duration: 300ms`, `stagger: 100ms`, `delay: 0ms` (tổng `500ms <= 5s`), không lặp, không chạy lại khi cuộn ra rồi vào.
   - Thêm mục **Cách test kiểm chứng**: tắt `prefers-reduced-motion`, quan sát sau 5s không còn chuyển động tự chạy; cuộn ra rồi vào lại không chạy lại.
2. **F-020-01 (`ACCESSIBILITY_MATRIX.md` mục 3.3.8):**
   - Bổ sung ca test password manager (lưu mật khẩu giả, autofill và gửi thành công ở `/auth/login` và `/auth/parent-verify`), kiểm `autocomplete` (`username`, `current-password`, `one-time-code`), không xóa giá trị autofill, dán 1 lần cho OTP/PIN nhiều ô, và ghi rõ trình duyệt/password manager khi chạy.
3. **F-020-02 (`ACCESSIBILITY_MATRIX.md` mục 2.2.2):**
   - Tách riêng nhánh **thông tin tự cập nhật** (không có ngoại lệ 5s: bắt buộc Pause/Stop/Hide hoặc chỉnh tần suất, hoặc cấm tự cập nhật không thiết yếu; ngoại lệ thiết yếu phải ghi lý do).
   - Bổ sung test nút Pause (bàn phím, rời focus vẫn dừng, nội dung khác vẫn dùng được, kiểm cả `reduced-motion` bật và tắt).
4. **Ghi chú nhỏ:**
   - `tokens.json` dòng 9: đổi nhãn `"WCAG 2.1 AA"` → `"WCAG 2.2 AA"`.
   - `ACCESSIBILITY_MATRIX.md` mục `2.4.11`: ghi rõ focus không bị che **hoàn toàn**, kèm viewport (`390×844`, `1440×900`) và zoom (`100%`, `200%`).
   - `ACCESSIBILITY_MATRIX.md` mục `3.2.6`: kiểm **thứ tự tương đối** của mục trợ giúp giữa các trang.
5. **T-004 (`User_Flows.md`):**
   - Đồng bộ `provisioning_jobs` theo `DATA_MODEL.md` §5.6–5.7: job đã `SUCCEEDED` giữ nguyên kết quả cũ; thiếu (a) → `NEEDS_REVIEW / OFFER_NOT_APPROVED`; thiếu (b)/(c) → `NEEDS_REVIEW / PAYMENT_NOT_QUALIFIED` (thanh toán lại hợp lệ tự về `PENDING`); đảo giao dịch sau khi đã tạo tài khoản không tự khóa/xóa mà báo cô Thư xử lý theo D-12.
