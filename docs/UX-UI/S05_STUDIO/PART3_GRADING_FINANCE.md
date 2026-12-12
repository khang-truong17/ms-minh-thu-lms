# SPEC S05 TEACHER STUDIO (PHẦN 3 — CHẤM BÀI, HỌC PHÍ, BÁO CÁO, CÀI ĐẶT)

- **Task:** T-031 · **Phạm vi:** `R-S05-11`, `R-S05-13`, `R-S05-16`, `R-S05-17` · **Mã yêu cầu:** V4.1 §04–06, D-11..D-13, D-20c, D-40, BR-PRO-001/002/009
- **Guard chung:** **`TA`** (`teacher_admin`, `PERMISSION_MATRIX.md` §3.9).
- **Quy tắc bất biến:**
  - Sửa điểm đã `PUBLISHED` bắt buộc nhập lý do (`grade_revisions.reason` không rỗng, `BR-PRO-009`).
  - Xác nhận thanh toán tay (`ManualProvider`) và xử lý hàng `REVIEW` phải qua bước xác nhận (`ConfirmDialog`) và ghi `audit_events`.
  - **Không có nút bật thanh toán thật (live payment)** trên giao diện (`ADR-004`, `AGENTS.md`).
  - Dữ liệu minh họa trong tài liệu là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S05 Phần 3
- **ST-STUDIO-P3:**
  - *loading:* Skeleton bảng/khung làm việc giữ nguyên kích thước tránh CLS.
  - *error:* `StatusBanner` báo lỗi rõ ràng + nút *"Thử lại"*, **giữ nguyên** điểm/nhận xét/tham số cô Thư đang nhập.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); `S` hoặc `PM` → `403 Forbidden`.

---

## 1. `R-S05-11` · Chấm điểm & Sổ điểm (`/studio/grading`)
- **Guard:** `TA` · **Hành động:** `G-01, G-02, G-03, G-05` (toàn bộ)
1. **Layout:** 2 tab (`T`): *Bài chờ chấm* và *Sổ điểm theo lớp*. Chi tiết mở `GradingWorkspace`: bài làm học sinh (qua URL ký ngắn hạn), ô nhập `score`/`ielts_band`, nhận xét (`feedback`, tùy chọn `visible_to_parent`), nút *"Lưu nháp"* & *"Công bố điểm"*.
2. **Nội dung:** Khi sửa một điểm đã `PUBLISHED`, form tự động mở trường bắt buộc **"Lý do sửa điểm"** (`grade_revisions.reason`) và hiển thị lịch sử sửa (`grade_revisions`).
3. **Component:** `Tabs` (`CMP-04`), `DataTable` (`CMP-07`), `GradingWorkspace` (`src/sites/teacher/`), `MediaPlayer`, `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile danh sách bài chờ chấm + mở chi tiết toàn màn hình; Desktop 2 cột.
5. **Nguồn dữ liệu:** `attempts`, `submissions`, `submission_files`, `grades` (`DRAFT`, `PUBLISHED`), `grade_revisions` (chỉ INSERT), `feedback`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-P3`:
   - *empty:* *"Không có bài nộp nào đang chờ chấm"* + nút chuyển sang tab *Sổ điểm*.
   - *error:* Chặn lưu nếu sửa điểm `PUBLISHED` mà bỏ trống `reason` (focus về ô `reason`).
   - *success:* Lưu/Công bố điểm → `StatusBanner` *"Đã công bố điểm"* (focus về banner).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Sửa điểm đã công bố bắt buộc nhập lý do; ghi bản ghi mới vào `grade_revisions`; không xóa cứng điểm cũ.

---

## 2. `R-S05-13` · Học phí, Thanh toán & Hàng REVIEW (`/studio/tuition`)
- **Guard:** `TA` · **Hành động:** `F-02, F-03, F-04, F-06, F-07, F-09` (toàn bộ)
1. **Layout:** 3 tab (`T`): *Khoản phải thu (`tuition_obligations`)*, *Giao dịch & Xác nhận tay (`payment_transactions`)*, và *Hàng REVIEW* (giao dịch thiếu/thừa tiền D-11, hoặc `provisioning_jobs` ở `NEEDS_REVIEW`). Kèm khu vực quản lý `tuition_plans` (dùng chung S02 `/tuition`).
2. **Nội dung:** Nhãn trạng thái môi trường: `SANDBOX / MANUAL`, **tuyệt đối không có nút chuyển sang thanh toán thật / live**. Nút *"Xác nhận đã thu tiền"* cho `ManualProvider` và *"Xử lý hàng REVIEW"*.
3. **Component:** `Tabs` (`CMP-04`), `DataTable` (`CMP-07`), `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ + bảng cuộn ngang; Desktop `DataTable` đầy đủ tìm/lọc/phân trang.
5. **Nguồn dữ liệu:** `tuition_plans`, `tuition_obligations`, `payment_transactions`, `provisioning_jobs`, `audit_events`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-P3`:
   - *empty:* *"Không có giao dịch nào đang chờ xác nhận hoặc rà soát"*.
   - *success:* Bấm *"Xác nhận thanh toán tay"* → qua **`ConfirmDialog`** (`CMP-05`) → cập nhật `payment_transactions = VERIFIED`, ghi `audit_events`, kích hoạt `provisioning_jobs` + focus về `StatusBanner`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Xác nhận thanh toán tay có bước xác nhận & ghi nhật ký; không có nút bật thanh toán thật; thay đổi `tuition_plans` đồng bộ sang S02 `/tuition`.

---

## 3. `R-S05-16` · Báo cáo, Nhập & Xuất Excel/PDF (`/studio/reports`)
- **Guard:** `TA` · **Hành động:** `M-04, M-05, M-06, F-10` (toàn bộ; `M-05` xuất Excel chờ D-20c)
1. **Layout:** 3 tab (`T`): *Báo cáo học tập & gửi phụ huynh (`reports`)*, *Báo cáo tài chính*, và *Nhập / Xuất dữ liệu (Excel, PDF)*.
2. **Nội dung:** Tạo báo cáo `kind` (`STUDENT_WEEKLY`, `STUDENT_MONTHLY`, `CLASS`, `REVENUE`, `EXPORT_XLSX`, `EXPORT_PDF`), chọn `period_start`–`period_end`, xem tổng hợp doanh thu `VERIFIED`, tải lên file Excel nhập liệu (`FileUploadBox`) có bước xem trước lỗi dòng trước khi lưu.
3. **Component:** `Tabs` (`CMP-04`), `DataTable` (`CMP-07`), `FileUploadBox`, `Button` (`CMP-01`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột; Desktop bảng & bộ lọc ngày/lớp.
5. **Nguồn dữ liệu:** `reports` (`kind`, `student_id`, `scope_json`, `period_start`, `period_end`, `status` [`DRAFT`, `SENT`], `sent_at`, `file_media_id`, `requested_by`), `grades`, `attendance_records`, `payment_transactions` (`VERIFIED`), `audit_events`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-P3`:
   - *empty:* *"Chưa có báo cáo nào được tạo"* + CTA *"Tạo báo cáo mới"*.
   - *error:* Khi import Excel sai cột/kiểu dữ liệu, báo rõ từng số dòng lỗi và không ghi một phần dữ liệu hỏng.
   - *success:* Gửi báo cáo phụ huynh (`status = 'SENT'`, `sent_at`) hoặc tải xuống file Excel/PDF thành công.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Xuất Excel/PDF không lỗi font tiếng Việt; báo cáo phụ huynh chỉ hiện ở `R-S04B-07` sau khi chuyển `status = 'SENT'`.

---

## 4. `R-S05-17` · Cài đặt, Sao lưu & Nhật ký kiểm toán (`/studio/settings`)
- **Guard:** `TA` · **Hành động:** `S-06, S-07a, S-08` (toàn bộ)
1. **Layout:** 3 tab (`T`): *Cài đặt chính sách (`policy_settings`)*, *Sao lưu & Khôi phục dữ liệu*, và *Nhật ký kiểm toán (`audit_events`)*.
2. **Nội dung:**
   - *Cài đặt chính sách:* Đọc/cập nhật `policy_settings` (`key`, `value_json`, `status`, `decision_ref`).
   - *Sao lưu & Khôi phục:* Danh sách `backups` (`started_at`, `finished_at`, `status`, `location_ref`, `checksum`) và **khôi phục dữ liệu theo từng mục / bản ghi** *(giả định **D-40**)* qua `ConfirmDialog` (`CMP-05`).
   - *Nhật ký kiểm toán:* Bảng `audit_events` chỉ đọc (không có nút sửa/xóa), lọc theo hành động, đối tượng, thời gian.
3. **Component:** `Tabs` (`CMP-04`), `DataTable` (`CMP-07`), `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ tóm tắt; Desktop `DataTable` tìm/lọc/phân trang.
5. **Nguồn dữ liệu:** `policy_settings`, `backups` (`DATA_MODEL` §4.10), `audit_events` (chỉ INSERT/SELECT) *(xem Gap về `restore_jobs`)*.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-P3`:
   - *empty:* *"Chưa có bản sao lưu hoặc nhật ký nào khớp bộ lọc"*.
   - *success:* Lưu `policy_settings` hoặc khôi phục từng mục thành công → `StatusBanner` + ghi `audit_events`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Khôi phục dữ liệu theo từng mục (giả định D-40) có `ConfirmDialog` và ghi `audit_events`; nhật ký kiểm toán không thể sửa hay xóa.

---

## 5. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-40:** Khôi phục dữ liệu thực hiện theo từng mục/bản ghi.
  - **D-20c:** Đưa tính năng xuất Excel vào MVP.
  - **D-11 / D-12 / D-13:** Thanh toán thiếu/thừa vào hàng REVIEW; không hoàn tiền tự động; chỉ chạy sandbox/ManualProvider cho tới khi Human Owner duyệt live.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. Bảng `restore_jobs` (liên quan **D-40**) chưa có trong `DATA_MODEL.md` §4.10 (bảng `backups` và `policy_settings` đã có).

## 6. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-13` (`ConfirmDialog`), `CMP-14` (`MediaPlayer`), `CMP-15` (`FileUploadBox`), `CMP-S05-11` (`GradingWorkspace`), `CMP-S05-13` (`AuditLogTable`).
- **`UI_STATE_MATRIX.md`:** `reason_required`, `sandbox_only`.
