# SPEC S04-A STUDENT MODE (PHẦN 1) — MS. MINH THƯ

- **Task:** T-025 · **Phạm vi:** `R-S04A-01`, `R-S04A-02`, `R-S04A-04`, `R-S04A-05`, `R-S04A-15`, `R-S04A-16`, `R-S04A-17` · **Mã yêu cầu:** V4.1 §04–06, D-38, D-39
- **Guard chung:** **`S`** (`student_account` + phiên `auth_sessions.active_mode = 'STUDENT'`, `PERMISSION_MATRIX.md` §3.9). Mọi truy vấn dữ liệu giới hạn trong `own` / `enrolled`.
- **Quy tắc chung:**
  - Giao diện tự động thích ứng theo biến thể chương trình (`kidsWorld` / `teenAcademy` / `ieltsAcademy`, `DESIGN_SYSTEM.md` §5).
  - Media học tập (video, audio, PDF) luôn dùng **URL ký ngắn hạn** (`PERMISSION_MATRIX.md` §4.5 `app.media_url`), không lộ `storage_key` gốc.
  - Link lớp học online (`meeting_url`) **chỉ hiển thị ở Student Mode**, không hiển thị ở Parent Mode *(giả định chờ **D-38**)*.
  - Học phí mặc định không hiển thị ở Student Mode *(giả định **D-39**, chờ cô Thư xác nhận ngoại lệ cho học viên người lớn tự đóng học phí như IELTS)*.
  - Dữ liệu minh họa trong tài liệu là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S04-A Phần 1
- **ST-STUDENT-PAGE:**
  - *loading:* Skeleton giữ nguyên kích thước lưới/thẻ tránh CLS.
  - *error:* `StatusBanner` *"Không tải được dữ liệu, vui lòng thử lại"* + nút *"Thử lại"*.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` chuyển `/auth/login`; `PM` hoặc `TA` → `403 Forbidden` (kèm nút quay về chế độ đúng của mình).

---

## 1. `R-S04A-01` · My World (`/learn/student`)
- **Guard:** `S` · **Hành động:** `L-04, L-11, C-01, M-03` (`own, enrolled`)
1. **Layout:** Khối chào mừng cùng Mimi (`DRAFT`) + thẻ CTA nổi bật **"Tiếp tục Hành trình leo núi"** (dẫn tới `/learn/student/adventure`, `R-S04A-03`), bên dưới là 3 khối: *Bài tập sắp đến hạn*, *Buổi học gần nhất* (kèm nút vào lớp online nếu có), *Tổng quan tiến độ & sao*.
2. **Nội dung:** Lời chào theo tên học viên (`students.full_name`), tên lớp đang học, tối đa 3 việc cần làm ngay.
3. **Component:** `StudentShell` (`src/sites/learning/student/`), `Card` (`CMP-02`), `Button` (`CMP-01`), `MascotFigure` (`CMP-11`), `StatusBanner` (`CMP-06`), `EmptyState`/`Skeleton` (`CMP-08`).
4. **Responsive:** Mobile (`320px–767px`) 1 cột + bottom nav; Tablet/Desktop (`>= 768px`) sidebar trái `240px` + lưới 2–3 cột.
5. **Nguồn dữ liệu:** `students`, `enrollments`, `classes`, `class_sessions`, `assignments`, `progress_records`, `reward_grants`, `notifications`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`, cụ thể:
   - *empty:* Chưa có bài tập chờ → `EmptyState` với Mimi (`DRAFT`): *"Hôm nay chưa có bài tập mới. Em vào Hành trình ôn bài nhé!"* + CTA *"Mở Hành trình"*.
   - *success:* Hiển thị đủ 3 khối; bấm *"Mở Hành trình"* → `/learn/student/adventure`.
7. **Chuyển động:** CSS hover `150ms`; tĩnh khi `reduced-motion`.
8. **AC:** Có lối vào trực tiếp Hành trình (`R-S04A-03`); chỉ hiện dữ liệu lớp `ACTIVE` của học sinh đang đăng nhập.

---

## 2. `R-S04A-02` · My Classes (`/learn/student/classes`)
- **Guard:** `S` · **Hành động:** `C-01` (`enrolled`)
1. **Layout:** Tab `Đang học` (`ACTIVE`) và `Đã hoàn thành` (`COMPLETED` / `PAUSED`), danh sách thẻ lớp.
2. **Nội dung:** Tên lớp, chương trình, lịch học định kỳ, hình thức (Offline/Online/1–1), nút *"Xem Hành trình"* & *"Xem bài giảng"*.
3. **Component:** `Tabs` (`CMP-04`), `Card` (`CMP-02`), `Button` (`CMP-01`), `EmptyState` (`CMP-08`).
4. **Responsive:** 1 cột mobile, 2 cột desktop.
5. **Nguồn dữ liệu:** `enrollments`, `classes`, `programs`, `schedule_rules`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`; *empty:* *"Chưa có lớp học nào trong mục này"* + nút về `/learn/student`; *success:* hiển thị thẻ lớp đúng trạng thái.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Chỉ hiển thị lớp có `enrollments` của `student_id`; học sinh đăng ký thêm lớp thấy đủ cả lớp cũ và mới (`BR-ACC-009`).

---

## 3. `R-S04A-04` · Danh sách bài giảng (`/learn/student/lessons`)
- **Guard:** `S` · **Hành động:** `L-01` (`enrolled`)
1. **Layout:** Bộ lọc theo lớp / Unit + danh sách bài giảng theo buổi học.
2. **Nội dung:** Tiêu đề buổi/bài (`lessons.title`), mục tiêu (`objectives`), trạng thái đã xem/chưa xem.
3. **Component:** `DataTable` (`CMP-07`) / `Card` (`CMP-02`), `Tabs` (`CMP-04`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ dọc; Desktop lưới hoặc danh sách 2 cột.
5. **Nguồn dữ liệu:** `session_lessons`, `class_sessions`, `lessons`, `units`, `progress_records`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`; *empty:* *"Cô Thư chưa mở bài giảng cho lớp này"* + nút về Hành trình; *success:* bấm bài → `/learn/student/lessons/[lessonId]`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Nhịp mở bài bám đúng `session_lessons` của lớp đang theo học (`DATA_MODEL` §4.5).

---

## 4. `R-S04A-05` · Chi tiết bài giảng (`/learn/student/lessons/[lessonId]`)
- **Guard:** `S` · **Hành động:** `L-01` (`enrolled`)
1. **Layout:** 2 cột: bên trái trình phát media (`MediaPlayer` video/audio hoặc trình xem tài liệu) + mô tả mục tiêu; bên phải danh sách tài liệu đính kèm (`learning_resources`) và các hoạt động (`activities`).
2. **Nội dung:** Video/audio bài giảng, tài liệu tải về (nếu `downloadable = true`), bản ghi buổi học (chờ **D-06**).
3. **Component:** `MediaPlayer`, `Card` (`CMP-02`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Mobile player `16:9` trên cùng, tài liệu dưới; Desktop `8/4` cột.
5. **Nguồn dữ liệu:** `lessons`, `activities`, `learning_resources`, `media_assets` (URL ký ngắn hạn `app.media_url` — `PERMISSION_MATRIX` §4.5).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`:
   - *empty:* *"Bài giảng chưa có tài liệu đính kèm"*.
   - *error:* URL ký hết hạn hoặc lỗi tải → *"Không phát được tệp media"* + nút *"Tải lại liên kết"*.
   - *success:* Phát media mượt, đánh dấu hoàn thành hoạt động xem/nghe.
   - *không có quyền:* Lesson không thuộc lớp đã ghi danh → `403` / `404`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Không lộ `storage_key` gốc; điều khiển được player bằng bàn phím.

---

## 5. `R-S04A-15` · Lịch học & Lịch kiểm tra (`/learn/student/schedule`)
- **Guard:** `S` · **Hành động:** `C-01, C-05` (`enrolled, own`)
1. **Layout:** Chuyển đổi xem *Tuần* / *Danh sách*, đánh dấu buổi học thường, buổi bù, và mốc kiểm tra.
2. **Nội dung:** Thời gian (`starts_at`–`ends_at`), hình thức, địa điểm (`location_text`) hoặc **link phòng học online (`meeting_url`)** (chỉ ở Student Mode, giả định **D-38**), trạng thái điểm danh (`attendance_records.status`).
3. **Component:** `ScheduleListView`, `Tabs` (`CMP-04`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile mặc định *Danh sách*; Desktop *Tuần* hoặc *Danh sách*.
5. **Nguồn dữ liệu:** `class_sessions`, `classes`, `attendance_records`, `assignments` (`opens_at`, `due_at`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`; *empty:* *"Chưa có lịch học trong tuần này"* + nút *"Xem tất cả lớp"*; *success:* link `meeting_url` mở tab mới `rel="noopener noreferrer"`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chỉ hiện buổi học của lớp đã ghi danh; hiển thị rõ buổi `CANCELLED`/`MOVED` và buổi bù (`makeup_for_session_id`).

---

## 6. `R-S04A-16` · Tin nhắn & Thông báo (`/learn/student/messages`)
- **Guard:** `S` · **Hành động:** `M-01, M-03` (`own`)
1. **Layout:** 2 tab (`T`): *Thông báo hệ thống* và *Trao đổi với cô Thư*.
2. **Nội dung:** Thông báo bài tập mới, kết quả chấm, lịch đổi; khung chat 1–1 với cô Thư (không có chat giữa học sinh với nhau).
3. **Component:** `Tabs` (`CMP-04`), `MessageThread`, `Input` (`CMP-03`), `Button` (`CMP-01`).
4. **Responsive:** Mobile full-screen list → mở hội thoại; Desktop 2 cột.
5. **Nguồn dữ liệu:** `notifications`, `message_threads` (`student_id`, `status`), `messages` (`thread_id`, `sender_account_id`, `sender_mode`, `body`, `attachments`, `read_at`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`; *empty:* *"Chưa có thông báo hoặc tin nhắn nào"* + nút *"Nhắn cô Thư"*; *error:* lỗi gửi tin giữ nguyên nội dung đã gõ + nút *"Gửi lại"*; *success:* tin hiển thị ngay trong luồng hội thoại và focus trả về ô nhập.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Không cho phép nhắn tin tới học sinh khác; gửi tin kiểm tra Guard `S` ở máy chủ.

---

## 7. `R-S04A-17` · Hồ sơ học viên (`/learn/student/profile`)
- **Guard:** `S` · **Hành động:** `A-14, L-13` (`own`; mục tiêu chung ngoài IELTS làm sau)
1. **Layout:** Card thông tin học viên, ô đặt **Band mục tiêu IELTS** (nếu học chương trình IELTS, `L-13`), link sang `/auth/profile` & `/auth/sessions`.
2. **Nội dung:** Hiển thị thông tin đọc từ hồ sơ; nút lưu mục tiêu IELTS.
3. **Component:** `Card` (`CMP-02`), `Input` (`CMP-03`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`).
4. **Responsive:** 1 cột `max-width: 640px`.
5. **Nguồn dữ liệu:** Đọc/cập nhật `students.ielts_target_band` (`L-13`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDENT-PAGE`; *empty:* *"Chưa đặt band mục tiêu IELTS"*; *error:* giữ giá trị đang nhập + báo lỗi bước `0.5` (`4.0–9.0`); *success:* `StatusBanner` *"Đã lưu mục tiêu IELTS"* (focus về banner).
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Học sinh chỉ sửa được mục tiêu của chính mình (`L-13`); các mục tiêu chung khác đánh dấu làm sau theo IA §4.

---

## 8. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-38:** Link phòng học online (`meeting_url`) và media bài giảng chỉ hiển thị ở Student Mode, ẩn ở Parent Mode.
  - **D-39:** Giả định học phí chỉ hiển thị ở Parent Mode; ngoại lệ đang hỏi cô Thư cho phép học viên người lớn tự đóng học phí (như IELTS) xem khoản phải đóng của mình.
  - **D-06:** Bản ghi buổi học mặc định tắt cho tới khi cô Thư xác nhận.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. `class_sessions` chưa có trường tách biệt link bản ghi buổi học (`recording_media_id`) nếu D-06 bật ghi hình.
  2. `students` chưa có trường mục tiêu chung cho Thiếu nhi/THCS (hiện IA §4 ghi làm sau).

## 9. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-14` (`MediaPlayer`), `CMP-17` (`MessageThread`), `CMP-18` (`ScheduleListView`), `CMP-S04A-01` (`StudentShell`).
