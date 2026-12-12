# SPEC S04-B PARENT MODE (`/learn/parent/*` · `R-S04B-01…R-S04B-10`)

- **Task:** T-028 · **Mã yêu cầu:** V4.1 §04–06, S05-01..13, BR-ACC-007/008, D-09, D-20a, D-38, D-39
- **Guard chung:** **`PM`** (`student_account` + `parent_sessions` hợp lệ ở máy chủ, hạn 20 phút, `PERMISSION_MATRIX.md` §3.9).
- **Quy tắc bất biến:**
  - **Chỉ xem (Read-only)** toàn bộ dữ liệu học tập, bài tập, điểm số; **tuyệt đối không** có nút nộp bài, làm bài thi, sửa điểm (`BR-ACC-008`). Hai thao tác ghi duy nhất là **tin nhắn (`R-S04B-09`)** và **xin nghỉ/đổi lịch (`R-S04B-10`, V1.5)**.
  - **Không** hiển thị link vào lớp học online (`meeting_url`) và **không** mở media bài giảng *(giả định chờ **D-38**)*.
  - Giao diện dùng biến thể `parentMode` (`16px`, rõ ràng, ít thao tác). Nếu phụ huynh có nhiều con (chờ **D-09**), đặt `ChildSelector` ở header; ở MVP (giả định `A-09`) hiển thị tên học viên của tài khoản hiện tại.
  - Dữ liệu minh họa trong tài liệu là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S04-B
- **ST-PARENT:**
  - *loading:* Skeleton thẻ/bảng giữ nguyên kích thước tránh CLS.
  - *error:* `StatusBanner` *"Không tải được dữ liệu, vui lòng thử lại"* + nút *"Thử lại"*.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); hết hạn `parent_sessions` (20 phút) → chuyển `/auth/parent-verify` (`R-S03-06`); `S` hoặc `TA` không có phiên `PM` → `403 Forbidden`.

---

## 1. `R-S04B-01` · Parent Dashboard (`/learn/parent`)
- **Guard:** `PM` · **Hành động:** `L-04, L-11, G-04, C-05` (`own`)
1. **Layout:** 4 thẻ chỉ số chính (Chuyên cần %, Bài tập đã làm/tổng, Điểm trung bình, Số buổi còn lại), bên dưới là nhận xét gần nhất của cô Thư và nhắc học phí.
2. **Nội dung:** *(Dữ liệu mẫu)* Chuyên cần `95%`, Bài tập `18/20`, Điểm trung bình `8,5/10`, Số buổi còn lại `4`.
3. **Component:** `ParentShell` (`src/sites/learning/parent/`), `ChildSelector` (ẩn/chỉ đọc ở MVP chờ D-09), `ParentSummaryCards`, `Card` (`CMP-02`).
4. **Responsive:** Mobile `2×2` hoặc 1 cột; Desktop 4 cột ngang.
5. **Nguồn dữ liệu:** `attendance_records`, `assignments`, `submissions`/`attempts`, `grades` (`PUBLISHED`), `enrollments` (`sessions_purchased - sessions_used`), `feedback` (`visible_to_parent = true`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`:
   - *empty:* *"Chưa có dữ liệu học tập trong kỳ này"* + nút *"Xem lịch học"*.
   - *success:* Hiển thị đủ 4 chỉ số và nhận xét mới nhất.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chỉ đọc; không hiển thị link vào lớp hay nút làm bài.

---

## 2. `R-S04B-02` · Lịch học của con (`/learn/parent/schedule`)
- **Guard:** `PM` · **Hành động:** `C-01` (`enrolled`, **không `meeting_url`**)
1. **Layout:** Danh sách buổi học và lịch kiểm tra sắp tới theo tuần/tháng.
2. **Nội dung:** Ngày, giờ, tên lớp, hình thức, trạng thái buổi (`SCHEDULED`, `DONE`, `CANCELLED`, `MOVED`). **Không có `meeting_url`**.
3. **Component:** `ScheduleListView` (chế độ `parentReadOnly`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile danh sách thẻ; Desktop bảng/danh sách.
5. **Nguồn dữ liệu:** `class_sessions`, `classes` (ẩn `meeting_url` ở API/RLS cho `PM`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Con chưa có buổi học nào được xếp lịch trong tuần này"*; *success:* hiển thị lịch học không kèm link họp.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Tuyệt đối không chứa `meeting_url` (`PERMISSION_MATRIX.md` §3.9).

---

## 3. `R-S04B-03` · Điểm danh (`/learn/parent/attendance`)
- **Guard:** `PM` · **Hành động:** `C-05` (`own`)
1. **Layout:** Tóm tắt số buổi Có mặt / Vắng / Đi trễ / Có phép + bảng lịch sử từng buổi.
2. **Nội dung:** Ngày buổi học, trạng thái (`PRESENT`, `LATE`, `ABSENT`, `EXCUSED` kèm màu + icon + chữ), ghi chú cô Thư (`note`).
3. **Component:** `DataTable` (`CMP-07`), `Card` (`CMP-02`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile danh sách thẻ; Desktop `DataTable`.
5. **Nguồn dữ liệu:** `attendance_records`, `class_sessions`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Chưa có dữ liệu điểm danh nào"* + nút quay về `/learn/parent`; *success:* hiển thị đầy đủ lịch sử điểm danh.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chỉ đọc; cập nhật ngay sau khi cô Thư điểm danh ở `/studio/attendance`.

---

## 4. `R-S04B-04` · Bài tập của con (`/learn/parent/homework`)
- **Guard:** `PM` · **Hành động:** `L-04` (`own`)
1. **Layout:** Tab (`T`): *Chưa hoàn thành* · *Đã nộp* · *Đã chấm*, danh sách bài tập kèm hạn nộp.
2. **Nội dung:** Tên bài, hạn nộp, trạng thái (chưa làm / đã nộp / trễ). **Không có nút "Làm bài" hay "Nộp bài"**.
3. **Component:** `Tabs` (`CMP-04`), `DataTable` (`CMP-07`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ dọc; Desktop bảng.
5. **Nguồn dữ liệu:** `assignments`, `assignment_targets`, `attempts`, `submissions`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Con không có bài tập nào trong mục này"*; *success:* chỉ xem trạng thái bài tập, không mở form nộp.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Không có bất kỳ thao tác nộp bài/làm bài nào (`BR-ACC-008`).

---

## 5. `R-S04B-05` · Kết quả & Nhận xét (`/learn/parent/results`)
- **Guard:** `PM` · **Hành động:** `G-04, G-05, L-08` (`own`)
1. **Layout:** Bảng điểm kiểm tra/bài tập đã công bố + thẻ nhận xét của cô Thư.
2. **Nội dung:** Điểm số, band IELTS (kèm nhãn **"Không phải chứng chỉ chính thức"** `BR-PRO-008`), nhận xét (`feedback` có `visible_to_parent = true`).
3. **Component:** `DataTable` (`CMP-07`), `Card` (`CMP-02`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ dọc; Desktop `DataTable`.
5. **Nguồn dữ liệu:** `grades` (`status = 'PUBLISHED'`), `feedback` (`visible_to_parent = true`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Chưa có kết quả hoặc nhận xét nào được công bố"*; *success:* hiển thị điểm đã công bố và nhận xét dành cho phụ huynh.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chỉ hiện điểm đã `PUBLISHED` và nhận xét có `visible_to_parent = true`; không có nút sửa điểm.

---

## 6. `R-S04B-06` · Biểu đồ tiến bộ (`/learn/parent/progress`)
- **Guard:** `PM` · **Hành động:** `L-11` (`own`)
1. **Layout:** 2 chỉ số tách biệt (Tiến độ hoàn thành % và Điểm trung bình theo giai đoạn) + biểu đồ đường/cột đơn giản kèm bảng số liệu thay thế cho screen reader.
2. **Nội dung:** Xu hướng học tập qua các tuần/tháng.
3. **Component:** `ProgressChart` (`src/sites/learning/parent/`), `Card` (`CMP-02`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile `100%` chiều rộng; Desktop `max-width: 960px`.
5. **Nguồn dữ liệu:** `progress_records`, `grades` (`PUBLISHED`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Chưa đủ dữ liệu để vẽ biểu đồ tiến bộ"*; *success:* hiển thị biểu đồ kèm bảng số liệu cho screen reader.
7. **Chuyển động:** Tắt hiệu ứng vẽ biểu đồ khi `reduced-motion`.
8. **AC:** Biểu đồ có bảng/text tóm tắt đi kèm (không chỉ truyền đạt bằng màu/hình).

---

## 7. `R-S04B-07` · Báo cáo định kỳ (`/learn/parent/reports`)
- **Guard:** `PM` · **Hành động:** `M-04` (`own, status='SENT'`)
1. **Layout:** Bộ lọc `kind` (`STUDENT_WEEKLY` / `STUDENT_MONTHLY`) + danh sách báo cáo định kỳ cô Thư đã gửi, xem chi tiết báo cáo.
2. **Nội dung:** Tổng hợp chuyên cần, bài tập, điểm số và nhận xét kỳ `period_start`–`period_end`.
3. **Component:** `Tabs` (`CMP-04`), `Card` (`CMP-02`), `EmptyState` (`CMP-08`).
4. **Responsive:** 1 cột mobile, 2 cột desktop.
5. **Nguồn dữ liệu:** `reports` (`kind`, `student_id`, `period_start`, `period_end`, `status = 'SENT'`, `sent_at`, `file_media_id`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Cô Thư chưa gửi báo cáo định kỳ nào cho con"* + nút *"Xem kết quả gần nhất"*; *success:* hiển thị nội dung/tải báo cáo `status = 'SENT'`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Chỉ hiển thị báo cáo trong `reports` có `status = 'SENT'` và đúng `student_id`, không hiện bản `DRAFT`.

---

## 8. `R-S04B-08` · Học phí & Thanh toán (`/learn/parent/tuition`)
- **Guard:** `PM` · **Hành động:** `F-02, F-08, F-09` (`own`)
1. **Layout:** Khối khoản phải thu hiện tại (kèm nút **"Thanh toán kỳ tiếp theo"** mở `/admissions/payment/[token]`) + bảng lịch sử giao dịch đã xác minh.
2. **Nội dung:** Số tiền, hạn đóng, trạng thái (`OPEN`, `PARTIALLY_PAID`, `PAID`), mã giao dịch xác minh.
   - *(Giả định **D-39**, chưa chốt):* Tạm giả định học phí hiển thị ở Parent Mode; ngoại lệ đang hỏi cô Thư (câu 33 `Client_Questions.md`) cho phép **học viên người lớn tự đóng học phí** (như IELTS, không có phụ huynh) xem khoản phải đóng của chính mình.
3. **Component:** `DataTable` (`CMP-07`), `Button` (`CMP-01`), `Card` (`CMP-02`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ + bảng cuộn ngang; Desktop bảng đầy đủ.
5. **Nguồn dữ liệu:** `tuition_obligations`, `payment_transactions` (`VERIFIED`), `one_time_tokens` (`purpose='PAY'`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Hiện chưa có khoản học phí nào cần thanh toán"*; *success:* bấm nút thanh toán mở link `/admissions/payment/[token]` (`R-S02-14`).
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Không lộ dữ liệu học sinh khác; thanh toán kỳ tiếp dùng link token `tok:pay`.

---

## 9. `R-S04B-09` · Tin nhắn & Thông báo (`/learn/parent/messages`)
- **Guard:** `PM` · **Hành động:** `M-01, M-03` (`own` — hành động ghi MVP của `PM`)
1. **Layout:** Tab *Thông báo* & *Trao đổi với cô Thư*, kèm link mở Zalo liên hệ nhanh (`contact_info`).
2. **Nội dung:** Luồng tin nhắn 1–1 giữa phụ huynh của học sinh này và cô Thư.
3. **Component:** `Tabs` (`CMP-04`), `MessageThread`, `Input` (`CMP-03`), `Button` (`CMP-01`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile full-screen; Desktop 2 cột.
5. **Nguồn dữ liệu:** `notifications`, `message_threads` (`student_id`, `status`), `messages` (`thread_id`, `sender_account_id`, `sender_mode`, `body`, `attachments`, `read_at`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-PARENT`; *empty:* *"Chưa có tin nhắn nào với cô Thư"*; *error:* lỗi gửi tin giữ nguyên nội dung đang gõ + nút *"Gửi lại"*; *success:* tin gửi xong hiển thị trong luồng với `sender_mode = 'PARENT'`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Cho phép gửi tin nhắn tới cô Thư; không gửi tới học sinh/phụ huynh khác.

---

## 10. `R-S04B-10` · Xin nghỉ / Đổi lịch (`/learn/parent/schedule-requests` · **V1.5**)
- **Guard:** `PM` · **Hành động:** `C-06` (`own`) · **Giai đoạn:** **V1.5 (D-20a) — Trả `404` ở MVP**.
1. **Layout (khi mở V1.5):** Form chọn buổi học sắp tới (`class_sessions`) + lý do xin nghỉ/đổi lịch + danh sách trạng thái yêu cầu.
2. **Nội dung:** Trạng thái `PENDING`, `APPROVED`, `REJECTED`.
3. **Component:** `AbsenceRequestForm`, `DataTable` (`CMP-07`), `EmptyState` (`CMP-08`).
4. **Responsive:** 1 cột `max-width: 640px`.
5. **Nguồn dữ liệu:** `absence_requests` (`DATA_MODEL` §4.7).
6. **Tương tác & 5 Trạng thái:** Ở MVP route trả `404`. Khi mở V1.5 theo `ST-PARENT`: *empty:* *"Chưa có yêu cầu xin nghỉ hoặc đổi lịch nào"*; *error:* giữ lý do đang nhập + nút gửi lại; *success:* *"Đã gửi yêu cầu tới cô Thư"*.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Ở MVP trả `404`; khi mở V1.5, chỉ gửi được cho buổi học `SCHEDULED` trong tương lai của con.

---

## 11. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-09 (A-09):** Mỗi con vào riêng ở MVP; `ChildSelector` kích hoạt khi D-09 chốt mô hình nhiều con.
  - **D-20a:** Xin nghỉ/đổi lịch (`R-S04B-10`) lùi sang V1.5.
  - **D-38:** Phụ huynh không thấy link lớp online và không mở media bài giảng.
  - **D-39:** Tạm giả định học phí ở Parent Mode; ngoại lệ đang hỏi cô Thư cho phép học viên người lớn tự đóng học phí (IELTS) xem khoản phải đóng của mình.
- **Gaps đối chiếu `DATA_MODEL.md`:** Không còn gap bảng `reports` (đã đối chiếu khớp `DATA_MODEL.md` §4.8 dòng 269).

## 12. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-18` (`ScheduleListView`), `CMP-19` (`ChildSelector`), `CMP-S04B-01` (`ParentShell`), `CMP-S04B-02` (`ParentSummaryCards`), `CMP-S04B-03` (`ProgressChart`), `CMP-S04B-04` (`AbsenceRequestForm`).
