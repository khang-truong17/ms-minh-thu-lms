# SPEC S05 TEACHER STUDIO (PHẦN 1 — VẬN HÀNH LỚP) — MS. MINH THƯ

- **Task:** T-029 · **Phạm vi:** `R-S05-01…05`, `R-S05-12`, `R-S05-14`, `R-S05-15` · **Mã yêu cầu:** V4.1 §04–06
- **Guard chung:** **`TA`** (`teacher_admin`, `PERMISSION_MATRIX.md` §3.9). Mọi truy cập từ `G`, `S`, `PM` bị từ chối ở máy chủ (`401`/`403`).
- **Quy tắc chung:**
  - Giao diện dùng biến thể `teacherStudio` (`40px` controls, mật độ thông tin hợp lý cho 1 giáo viên duy nhất).
  - Mọi `DataTable` (`CMP-07`) đều có **tìm kiếm, lọc, phân trang và bản mobile**.
  - Thao tác nhạy cảm (**cấp/khóa/khôi phục tài khoản**, **tạo `EnrollmentOffer`**) bắt buộc có bước **`ConfirmDialog` (`CMP-05`)**.
  - Dữ liệu minh họa trong tài liệu là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S05 Phần 1
- **ST-STUDIO-OP:**
  - *loading:* Skeleton bảng/thẻ giữ nguyên chiều cao tránh CLS.
  - *error:* `StatusBanner` báo lỗi rõ ràng + nút *"Thử lại"*, **giữ nguyên** dữ liệu form/bộ lọc đang chọn.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); `S` hoặc `PM` → `403 Forbidden` (kèm link quay về `/learn/student` hoặc `/learn/parent`).

---

## 1. `R-S05-01` · Studio Dashboard (`/studio`)
- **Guard:** `TA` · **Hành động:** `P-03, G-01, F-02` (toàn bộ)
1. **Layout:** 4 thẻ việc cần xử lý ngay: *Đơn tuyển sinh mới (`NEW`)*, *Lớp dạy hôm nay*, *Bài tập/thi chờ chấm*, *Giao dịch học phí cần rà soát (`REVIEW`)*. Bên dưới là lối tắt nhanh tới Điểm danh, Tạo bài giảng, CMS Landing/Homepage.
2. **Nội dung:** Số lượng thực tế (dữ liệu mẫu khi demo).
3. **Component:** `StudioShell` (`src/sites/teacher/`), `Card` (`CMP-02`), `Button` (`CMP-01`), `EmptyState`/`Skeleton` (`CMP-08`).
4. **Responsive:** Mobile 1 cột + drawer menu; Desktop sidebar `240px` + lưới 4 cột.
5. **Nguồn dữ liệu:** `admission_requests`, `class_sessions`, `attempts`/`submissions`, `payment_transactions`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Hôm nay chưa có việc tồn đọng"* + lối tắt *"Soạn bài giảng mới"*.
   - *success:* Hiển thị đủ 4 thẻ số liệu; bấm từng thẻ đi thẳng tới hàng đợi tương ứng.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Gom đủ việc trong ngày trên 1 màn hình; bấm vào từng thẻ đi thẳng tới hàng đợi tương ứng.

---

## 2. `R-S05-02` · Tuyển sinh & `EnrollmentOffer` (`/studio/admissions`)
- **Guard:** `TA` · **Hành động:** `P-03, P-04` (toàn bộ)
1. **Layout:** Thanh tìm kiếm + tab trạng thái (`NEW`, `CONTACTED`, `SCHEDULED`, `ASSESSED`, `OFFERED`, `CONVERTED`, `CLOSED`) + `DataTable` danh sách `admission_requests` + drawer chi tiết xử lý đơn & tạo `EnrollmentOffer`.
2. **Nội dung:** Thông tin người đăng ký, học viên, chương trình, `source_site` (`S01`/`S02`/`STUDIO`), ghi chú/kết quả đầu vào (`placement_result_json`), form tạo `EnrollmentOffer` + nút phát hành link `/admissions/payment/[token]`.
3. **Component:** `DataTable` (`CMP-07`), `Tabs` (`CMP-04`), `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile danh sách thẻ + nút lọc; Desktop bảng + drawer chi tiết.
5. **Nguồn dữ liệu:** `admission_requests`, `students` (`dedupe_key`), `guardians`, `enrollment_offers`, `tuition_obligations`, `one_time_tokens` (`PAY`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Không có hồ sơ tuyển sinh nào trong mục này"*.
   - *success:* Tạo `EnrollmentOffer` (`APPROVED`) qua **`ConfirmDialog`** (`CMP-05`), hiện link `/admissions/payment/[token]` và focus về `StatusBanner`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Form tạo offer có bước xác nhận, kiểm tra `C-10`, sinh link `/admissions/payment/[token]` và ghi `audit_events`.

---

## 3. `R-S05-03` · Học viên & Tài khoản (`/studio/students`)
- **Guard:** `TA` · **Hành động:** `A-08, A-09, A-10` (toàn bộ)
1. **Layout:** Tìm kiếm/lọc + `DataTable` hồ sơ học viên (`students` + `user_accounts.status`) + drawer chi tiết hồ sơ, ghi danh lớp và nút *"Cấp lại link kích hoạt"*, *"Khóa tài khoản"*, *"Khôi phục tài khoản"*.
2. **Nội dung:** Thông tin học viên, danh sách `enrollments`, trạng thái tài khoản (`PENDING_ACTIVATION`, `ACTIVE`, `DEACTIVATED`, `LOCKED`).
3. **Component:** `DataTable` (`CMP-07`), `ConfirmDialog` (`CMP-05`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile card list; Desktop bảng tìm/lọc/phân trang.
5. **Nguồn dữ liệu:** `students`, `user_accounts`, `enrollments`, `one_time_tokens` (`ACTIVATE`), `audit_events`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Chưa có học viên nào khớp bộ lọc"* + nút *"Xóa bộ lọc"*.
   - *success:* Mọi thao tác **cấp / khóa / khôi phục tài khoản** qua **`ConfirmDialog`** (`CMP-05`) → thông báo thành công & ghi `audit_events`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Cấp/khóa/khôi phục tài khoản có bước xác nhận; không xóa cứng lịch sử học tập (`BR-ACC-011`).

---

## 4. `R-S05-04` · Lớp học (`/studio/classes`)
- **Guard:** `TA` · **Hành động:** `C-02` (toàn bộ)
1. **Layout:** Bộ lọc loại lớp (`GROUP`, `ONE_ON_ONE`), hình thức (`OFFLINE`, `ONLINE`, `HYBRID`), trạng thái (`PLANNED`, `OPEN`, `RUNNING`, `FINISHED`) + `DataTable` + form tạo/sửa lớp.
2. **Nội dung:** Mã lớp, tên lớp, chương trình & `course_version_id`, sĩ số (`capacity`), phòng học/`meeting_url`, cờ `listed_publicly`.
3. **Component:** `DataTable` (`CMP-07`), `Input` (`CMP-03`), `Dialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ tóm tắt; Desktop bảng + modal/drawer tạo lớp.
5. **Nguồn dữ liệu:** `classes`, `programs`, `course_versions`, `enrollments`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Chưa có lớp học nào"* + CTA *"Tạo lớp mới"*.
   - *success:* Lưu lớp thành công → `StatusBanner` + tự làm mới cache S01/S02 nếu `listed_publicly = true`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Bảng có tìm/lọc/phân trang/mobile; `ONE_ON_ONE` tự khóa `capacity = 1`.

---

## 5. `R-S05-05` · Lịch dạy (`/studio/schedule`)
- **Guard:** `TA` · **Hành động:** `C-03` (toàn bộ)
1. **Layout:** Lịch tuần/tháng + danh sách `class_sessions`, nút *"Tạo lịch định kỳ"*, *"Đổi lịch / Tạo buổi bù"*, *"Hủy buổi"*.
2. **Nội dung:** Giờ học, lớp, trạng thái (`SCHEDULED`, `DONE`, `CANCELLED`, `MOVED`), cảnh báo trùng giờ cô Thư (`C-24`).
3. **Component:** `ScheduleListView`, `Dialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile chế độ Danh sách theo ngày; Desktop Lịch tuần + Danh sách.
5. **Nguồn dữ liệu:** `schedule_rules`, `class_sessions` (`C-24` không chồng giờ).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Chưa có buổi học nào trong khoảng thời gian này"* + CTA *"Tạo lịch định kỳ"*.
   - *error:* Nếu chọn giờ trùng (`C-24`), giữ nguyên form và báo rõ buổi bị trùng giờ.
   - *success:* Lưu lịch/buổi bù thành công + focus về `StatusBanner`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chặn chồng giờ dạy trên cùng 1 giáo viên (`C-24`), hỗ trợ đánh dấu buổi bù (`makeup_for_session_id`).

---

## 6. `R-S05-12` · Điểm danh nhanh (`/studio/attendance`)
- **Guard:** `TA` · **Hành động:** `C-04` (toàn bộ)
1. **Layout:** Chọn buổi học hôm nay → danh sách học sinh với **4 nút chọn 1 chạm** (`Có mặt`, `Trễ`, `Vắng`, `Có phép`) + ô ghi chú + nút *"Lưu điểm danh"*.
2. **Nội dung:** Tên học sinh, trạng thái chuyên cần, số buổi còn lại dự kiến.
3. **Component:** `QuickAttendanceBoard` (`src/sites/teacher/`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Tối ưu cho điện thoại (`320px–480px`): mỗi học sinh 1 thẻ gọn, 4 nút ≥ `44×44px`, không cuộn ngang.
5. **Nguồn dữ liệu:** `class_sessions`, `enrollments`, `attendance_records` (`PRESENT`, `LATE`, `ABSENT`, `EXCUSED`, `C-25`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Buổi học này chưa có học viên ghi danh"* hoặc *"Hôm nay không có buổi học nào"*.
   - *success:* Lưu điểm danh thành công → cập nhật `enrollments.sessions_used` (nếu `counts_toward_quota = true`) + `StatusBanner`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Điểm danh 1 lớp 10 học sinh trên điện thoại thao tác 1 chạm cho mỗi học viên, không tràn ngang ở `320px`.

---

## 7. `R-S05-14` · Quản lý Phụ huynh (`/studio/parents`)
- **Guard:** `TA` · **Hành động:** `A-11, A-12, G-05` (toàn bộ)
1. **Layout:** Tìm/lọc phụ huynh theo học sinh + `DataTable` `guardians`, trạng thái liên kết (`PENDING`, `VERIFIED`, `REVOKED`), trạng thái `parent_credentials`, nút *"Đặt lại khóa Parent Mode"* và *"Gửi nhận xét"*.
2. **Nội dung:** Tên phụ huynh, quan hệ, SĐT/email, trạng thái khóa (đang khóa 15p hay bình thường).
3. **Component:** `DataTable` (`CMP-07`), `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ dọc; Desktop bảng tìm/lọc/phân trang.
5. **Nguồn dữ liệu:** `guardians`, `parent_access_relationships`, `parent_credentials`, `feedback`, `audit_events`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Chưa có liên kết phụ huynh nào khớp bộ lọc"*.
   - *success:* Đặt lại khóa Parent Mode qua `ConfirmDialog` (`CMP-05`) → `StatusBanner` + ghi `audit_events`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Cô Thư đặt lại được khóa Parent Mode khi phụ huynh quên/bị khóa; mọi thao tác ghi nhật ký.

---

## 8. `R-S05-15` · Thông báo & Tin nhắn (`/studio/notifications`)
- **Guard:** `TA` · **Hành động:** `M-02` (toàn bộ)
1. **Layout:** 2 tab (`T`): *Hộp thư trao đổi* và *Gửi thông báo mới* (theo lớp, học sinh, hoặc phụ huynh).
2. **Nội dung:** Soạn tiêu đề, nội dung thông báo, chọn kênh gửi (Web + Email nếu có; Zalo theo **D-21**).
3. **Component:** `Tabs` (`CMP-04`), `MessageThread`, `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột; Desktop 2 cột.
5. **Nguồn dữ liệu:** `notifications`, `message_threads` (`student_id`, `status`), `messages` (`thread_id`, `sender_account_id`, `sender_mode`, `body`, `attachments`, `read_at`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-OP`:
   - *empty:* *"Chưa có hội thoại hoặc thông báo nào đã gửi"*.
   - *error:* Giữ nguyên nội dung tin nhắn/thông báo đang soạn + nút *"Gửi lại"*.
   - *success:* *"Đã gửi thông báo"* / tin mới hiện ngay trong luồng với `sender_mode = 'TEACHER'`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Gửi được thông báo theo lớp/cá nhân/phụ huynh; không gửi nhầm sang lớp khác.

---

## 9. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-06:** Hình thức lớp (Offline/Online/1–1) và ghi hình chờ cô Thư xác nhận.
  - **D-21:** Kênh thông báo MVP dùng Web + Email + link Zalo thủ công (Zalo OA/ZNS chờ xác nhận).
- **Gaps đối chiếu `DATA_MODEL.md`:** Không có gap bảng ở nhóm vận hành; lưu ý `classes.capacity` (`2–10` cho `GROUP`) đang chờ cô Thư xác nhận.

## 10. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-13` (`ConfirmDialog`), `CMP-17` (`MessageThread`), `CMP-18` (`ScheduleListView`), `CMP-S05-01` (`StudioShell`), `CMP-S05-02` (`QuickAttendanceBoard`).
- **`RESPONSIVE_MATRIX.md` (`R-S05-12`):** `QuickAttendanceBoard` (`320px–480px`).
