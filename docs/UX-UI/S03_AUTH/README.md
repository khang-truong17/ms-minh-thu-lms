# SPEC S03 ACCOUNT CENTER (`/auth/*` · `R-S03-01…R-S03-08`)

- **Task:** T-024 · **Mã yêu cầu:** V4.1 §04–06, R-S03-01…08, S02-01..04, BR-ACC-002/004/006/007, D-08, D-37
- **Quy tắc chung:**
  - Layout tối giản `(account)`: card căn giữa (`max-width: 440px`), nền `#FFF2F6`, logo `MS. MINH THƯ` và link quay về Homepage `/` (`R-S02-01`).
  - **Không** có link hay form tự đăng ký tài khoản LMS (`BR-ACC-002`), **không** có đăng nhập Google.
  - **WCAG 3.3.8:** Mọi ô mật khẩu, PIN, OTP đều cho phép dán (`paste`) và trình quản lý mật khẩu (`autocomplete`: `username`, `current-password`, `new-password`, `one-time-code`); nếu chia nhiều ô thì dán 1 lần điền đủ các ô; **không** dùng CAPTCHA nhận dạng.
  - Các route token (`R-S03-02`, `R-S03-04`) trả `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, không nhúng script bên thứ ba, xóa token khỏi URL sau khi kiểm tra.
  - Toàn bộ dữ liệu minh họa trong spec là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S03
- **ST-AUTH-FORM:**
  - *loading:* Nút submit hiện spinner + `aria-busy="true"`, vô hiệu hóa gửi trùng; giữ nguyên giá trị đang nhập.
  - *empty:* Không áp dụng cho form xác thực (hiển thị validation *"Vui lòng nhập đầy đủ thông tin bắt buộc"* nếu bỏ trống).
  - *error:* Hiện `StatusBanner` lỗi phía trên form + đưa focus về `StatusBanner` (`role="alert"`), giữ nguyên dữ liệu hợp lệ (trừ ô mật khẩu nhạy cảm nếu cần nhập lại).
  - *success:* Hiện thông báo thành công ngắn và chuyển hướng trang đích (hoặc chuyển focus về tiêu đề trang đích).
  - *không có quyền:* Theo guard từng route (`PERMISSION_MATRIX.md` §3.9).

---

## 1. `R-S03-01` · Đăng nhập (`/auth/login`)
- **Guard:** `pub` · **Hành động:** `A-01` (`PERMISSION_MATRIX.md` §3.9)
1. **Layout:** Card 1 cột căn giữa gồm logo, `<h1>` *"Đăng nhập"*, form tên đăng nhập + mật khẩu, nút primary *"Đăng nhập"*, link *"Quên mật khẩu?"* (`/auth/forgot-password`) và khối dẫn *"Chưa có tài khoản? Đăng ký tư vấn / học thử"* (`/admissions`).
2. **Nội dung:** Nhãn *"Tên đăng nhập"*, *"Mật khẩu"*, nút hiện/ẩn mật khẩu (`aria-pressed`). Không có nút "Đăng ký" hay "Đăng nhập Google".
3. **Component:** `LoginForm` (`src/sites/account/`), `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** `320px–639px` full-width padding `16px`; `>= 640px` card `max-width: 440px`; nút cao ≥ `44px`.
5. **Nguồn dữ liệu:** Đọc `user_accounts` (`username`, `password_hash`, `status`, `must_change_password`), tạo `auth_sessions`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-AUTH-FORM`, cụ thể:
   - *loading:* Nút *"Đang đăng nhập..."* (`aria-busy="true"`).
   - *empty:* Báo lỗi inline dưới ô trống; nếu đã có phiên đăng nhập thì hiện banner *"Bạn đã đăng nhập"* + nút *"Vào lớp học"*.
   - *error:* Thông báo chung *"Tên đăng nhập hoặc mật khẩu không đúng"* (không tiết lộ tài khoản tồn tại hay không), nút thử lại, giữ nguyên `username`.
   - *success:* `teacher_admin` → `/studio`; `student_account` → `/auth/choose-mode` (`R-S03-05`); `must_change_password = true` → ép đổi mật khẩu.
   - *không có quyền:* Không chặn (`pub`); phiên đang active được chuyển về trang chế độ tương ứng.
7. **Chuyển động:** CSS transition focus/hover `150ms`; tĩnh khi `reduced-motion`.
8. **AC:** Cho phép dán và autofill (`autocomplete="username"`, `autocomplete="current-password"`); thông báo lỗi đồng nhất; không có đăng ký tự do hay Google login.

---

## 2. `R-S03-02` · Kích hoạt tài khoản (`/auth/activate`)
- **Guard:** `tok:activate` · **Hành động:** `A-02` (tài khoản của token)
1. **Layout:** Card 1 cột hiển thị tên đăng nhập (hoặc tên viết tắt) + form đặt mật khẩu mới + nút *"Kích hoạt tài khoản"*.
2. **Nội dung:** Hướng dẫn đặt mật khẩu an toàn; không hiển thị thông tin nhạy cảm thừa.
3. **Component:** `ActivateAccountForm`, `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** `320px–1440px`, card `max-width: 440px`.
5. **Nguồn dữ liệu:** Đọc `one_time_tokens` (`purpose='ACTIVATE'`, `token_hash`, hạn `72 giờ`, `max_uses=1`), cập nhật `user_accounts` (`password_hash`, `status='ACTIVE'`), `one_time_tokens.used_at`.
6. **Tương tác & 5 Trạng thái:** Nhận token qua query, gửi `POST`, gọi `history.replaceState` xóa token khỏi URL. Theo `ST-AUTH-FORM`:
   - *loading:* Khóa form + spinner *"Đang kích hoạt..."*.
   - *empty:* Thiếu token trên URL → hiển thị cùng thông báo lỗi token chung bên dưới.
   - *error / không có quyền (`tok:activate` sai, hết hạn 72h, đã dùng):* Trả **cùng một thông báo chung** *"Liên kết kích hoạt không hợp lệ hoặc đã hết hạn. Vui lòng liên hệ cô Thư để cấp lại."* + nút về `/`.
   - *success:* Thông báo *"Kích hoạt thành công"* và chuyển `/auth/login` (focus về `StatusBanner`).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Token 1 lần, hash SHA-256, `Cache-Control: no-store`, `Referrer-Policy: no-referrer`, cho phép dán & password manager (`autocomplete="new-password"`).

---

## 3. `R-S03-03` · Quên mật khẩu (`/auth/forgot-password`)
- **Guard:** `pub` · **Hành động:** `A-03`
1. **Layout:** Card 1 cột: ô nhập tên đăng nhập / email liên hệ, nút *"Gửi hướng dẫn đặt lại"*, link quay lại `/auth/login`.
2. **Nội dung:** Giải thích ngắn về việc gửi liên kết đặt lại mật khẩu (hạn `30 phút`).
3. **Component:** `ForgotPasswordForm`, `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Card `max-width: 440px`.
5. **Nguồn dữ liệu:** Kiểm tra `user_accounts` / `guardians` (email đã xác minh), tạo `one_time_tokens` (`purpose='RESET'`, hạn `30 phút`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-AUTH-FORM`:
   - *loading:* Nút *"Đang gửi..."*.
   - *empty:* Validation *"Vui lòng nhập tên đăng nhập hoặc email"*.
   - *error:* Rate limit (`429`) hoặc lỗi mạng → *"Hệ thống đang bận, vui lòng thử lại sau ít phút"* + giữ giá trị đã nhập.
   - *success (kể cả khi tài khoản không tồn tại):* **Luôn trả cùng thông báo** *"Nếu thông tin khớp với hệ thống, hướng dẫn đặt lại mật khẩu đã được gửi."* (focus vào `StatusBanner`).
   - *không có quyền:* Không chặn (`pub`).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Phản hồi đồng nhất 100% bất kể tài khoản có tồn tại hay không; giới hạn tần suất theo IP và tài khoản.

---

## 4. `R-S03-04` · Đặt lại mật khẩu (`/auth/reset-password`)
- **Guard:** `tok:reset` · **Hành động:** `A-03`
1. **Layout:** Card 1 cột: ô mật khẩu mới + xác nhận mật khẩu mới + nút *"Lưu mật khẩu mới"*.
2. **Nội dung:** Quy tắc độ dài mật khẩu tối thiểu.
3. **Component:** `ResetPasswordForm`, `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Card `max-width: 440px`.
5. **Nguồn dữ liệu:** Kiểm tra `one_time_tokens` (`purpose='RESET'`, hạn `30 phút`), cập nhật `user_accounts.password_hash`, thu hồi toàn bộ `auth_sessions` và `parent_sessions` khác.
6. **Tương tác & 5 Trạng thái:** Theo `ST-AUTH-FORM`:
   - *loading:* Nút *"Đang lưu..."*.
   - *empty:* Thiếu token → thông báo chung của token không hợp lệ.
   - *error / không có quyền (`tok:reset` sai, hết hạn, đã dùng):* Trả **cùng 1 thông báo chung** *"Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn."* + link về `/auth/forgot-password`.
   - *success:* Xóa token khỏi URL, chuyển `/auth/login` kèm thông báo *"Đặt lại mật khẩu thành công"*.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Thu hồi mọi phiên cũ sau khi đổi mật khẩu; cho phép dán & password manager (`autocomplete="new-password"`).

---

## 5. `R-S03-05` · Chọn chế độ (`/auth/choose-mode`)
- **Guard:** `auth:SA` · **Hành động:** `A-05` (`own`)
1. **Layout:** 2 thẻ lựa chọn lớn: **Chế độ Học sinh (Student Mode)** và **Chế độ Phụ huynh (Parent Mode)**.
2. **Nội dung:** Mô tả rõ Student Mode để học/làm bài; Parent Mode cần xác thực riêng (không làm bài thay).
3. **Component:** `ModeSelector`, `Card` (`CMP-02`), `MascotFigure` (`CMP-11` Mimi `DRAFT`).
4. **Responsive:** `320px–639px` xếp dọc 1 cột (nút ≥ `52px`); `>= 640px` 2 cột.
5. **Nguồn dữ liệu:** Đọc `auth_sessions`, `students` (`full_name`); cập nhật `auth_sessions.active_mode = 'STUDENT'`.
6. **Tương tác & 5 Trạng thái:**
   - *loading:* Skeleton 2 thẻ khi tải hồ sơ; disable thẻ khi đang chuyển chế độ.
   - *empty:* Không áp dụng (mỗi `student_account` luôn có 2 chế độ).
   - *error:* *"Không thể chuyển chế độ, vui lòng thử lại"* + nút thử lại.
   - *success:* Chọn Học sinh → `/learn/student`; Chọn Phụ huynh → `/auth/parent-verify` (`R-S03-06`).
   - *không có quyền:* Chưa đăng nhập (`G`) → `401` chuyển `/auth/login`; `TA` → `403` chuyển `/studio`.
7. **Chuyển động:** Hover nâng thẻ `200ms`, tĩnh khi `reduced-motion`.
8. **AC:** Cập nhật `auth_sessions.active_mode` ở máy chủ (không lưu quyền ở client).

---

## 6. `R-S03-06` · Xác thực Parent Mode (`/auth/parent-verify`)
- **Guard:** `auth:SA` · **Hành động:** `A-06` (`own`)
1. **Layout:** Card 1 cột: tiêu đề *"Xác thực Phụ huynh"*, ô nhập PIN / OTP (theo **D-08**), nút *"Xác nhận"*, link quay lại `/auth/choose-mode`.
2. **Nội dung:** *(Giả định A-08 chờ D-08: PIN + mã email)*. Thông báo rõ nếu quên PIN thì liên hệ cô Thư khôi phục tại `/studio/parents`.
3. **Component:** `ParentVerifyForm`, `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Card `max-width: 440px`; bàn phím số thân thiện trên mobile.
5. **Nguồn dữ liệu:** Kiểm tra `parent_credentials` (`secret_hash`, `failed_count`, `locked_until`), tạo `parent_sessions` (hạn **20 phút**), ghi `audit_events`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-AUTH-FORM`:
   - *loading:* Nút *"Đang xác thực..."*.
   - *empty:* Nếu chưa thiết lập `parent_credentials` → *"Tài khoản chưa cài khóa phụ huynh, vui lòng liên hệ cô Thư"*.
   - *error:* Sai mã → *"Mã xác thực không đúng"* (không xóa phần PIN nếu lỗi mạng); **khóa 15 phút sau 5 lần sai** (`locked_until`), hiện thời gian mở khóa.
   - *success:* Tạo `parent_sessions` → chuyển `/learn/parent`.
   - *không có quyền:* `G` → `401` (`/auth/login`); `TA` → `403` (`/studio`).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Khóa đúng 15 phút sau 5 lần sai; cho phép dán và password manager (`autocomplete="one-time-code"` / `"current-password"`), dán 1 lần điền đủ các ô nếu chia nhiều ô (WCAG 3.3.8).

---

## 7. `R-S03-07` · Hồ sơ tài khoản (`/auth/profile`)
- **Guard:** `auth` · **Hành động:** `A-14, A-04` (`own`; riêng `PM` chỉ `A-14` chỉ đọc)
1. **Layout:** Card thông tin tài khoản (`username`, `role`, `status`) + khối đổi mật khẩu/liên hệ (ẩn với `PM`).
2. **Nội dung:** Hiển thị tên đăng nhập, liên hệ đã xác minh.
3. **Component:** `AccountProfileView`, `Card` (`CMP-02`), `Input` (`CMP-03`), `StatusBanner` (`CMP-06`).
4. **Responsive:** 1 cột mobile, card `max-width: 640px` desktop.
5. **Nguồn dữ liệu:** Đọc `user_accounts`, `students`, `guardians`; ghi `user_accounts` (`A-04`, trừ `PM`).
6. **Tương tác & 5 Trạng thái:**
   - *loading:* Skeleton 2 khối thông tin.
   - *empty:* Nếu chưa có email/SĐT phụ huynh xác minh → *"Chưa có thông tin liên hệ dự phòng"*.
   - *error:* *"Không thể lưu thay đổi, vui lòng thử lại"* + giữ dữ liệu đang sửa.
   - *success:* `StatusBanner` *"Đã cập nhật hồ sơ"* (focus vào banner).
   - *không có quyền:* `G` → `401` (`/auth/login`); `PM` cố gọi API sửa (`A-04`) → `403 Forbidden`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** `PM` chỉ xem (`A-14`), không có nút đổi mật khẩu hay đổi liên hệ.

---

## 8. `R-S03-08` · Quản lý phiên đăng nhập (`/auth/sessions`)
- **Guard:** `auth` · **Hành động:** `A-07` (`own`)
1. **Layout:** Danh sách phiên (`auth_sessions` và `parent_sessions`), đánh dấu *"Phiên hiện tại"*, nút *"Đăng xuất phiên này"* / *"Đăng xuất tất cả phiên khác"*.
2. **Nội dung:** Thời điểm tạo, lần hoạt động cuối, `ip_prefix` (che bớt), `active_mode`.
3. **Component:** `SessionList`, `DataTable` (`CMP-07`), `Dialog` (`CMP-05`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Mobile danh sách thẻ; Desktop `DataTable`.
5. **Nguồn dữ liệu:** Đọc/cập nhật `auth_sessions` (`revoked_at`) và thu hồi dây chuyền `parent_sessions`.
6. **Tương tác & 5 Trạng thái:**
   - *loading:* Skeleton danh sách 3 dòng.
   - *empty:* Chỉ còn phiên hiện tại → *"Không có phiên đăng nhập nào khác đang hoạt động"* + nút quay về `/auth/profile`.
   - *error:* *"Không thể thu hồi phiên, vui lòng thử lại"*.
   - *success:* *"Đã đăng xuất phiên đã chọn"* (focus về `StatusBanner`).
   - *không có quyền:* `G` → `401` (`/auth/login`); `PM` gọi thu hồi phiên → `403 Forbidden` (`PERMISSION_MATRIX.md` §3.9).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Thu hồi `auth_session` phải thu hồi luôn mọi `parent_sessions` con trong cùng transaction.

---

## 9. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-08 (A-08):** Tạm giả định Parent Mode dùng PIN + mã email.
  - **D-37:** Thời hạn phiên `auth_sessions.expires_at` chờ chốt.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. `auth_sessions.expires_at` chưa có cấu hình hằng số thời gian hết hạn phiên (chờ **D-37**).
  2. `policy_settings` (`DATA_MODEL.md`) chưa có khóa tham số cụ thể cho độ dài/độ phức tạp mật khẩu tối thiểu và ngưỡng khóa tài khoản trên `/auth/login`.

## 10. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md` (`src/sites/account/`):** `CMP-S03-01` (`LoginForm`), `CMP-S03-02` (`ActivateAccountForm`), `CMP-S03-03` (`ForgotPasswordForm`), `CMP-S03-04` (`ResetPasswordForm`), `CMP-S03-05` (`ModeSelector`), `CMP-S03-06` (`ParentVerifyForm`), `CMP-S03-07` (`AccountProfileView`), `CMP-S03-08` (`SessionList`).
- **`UI_STATE_MATRIX.md` (`R-S03-06`):** `locked_15m`.
