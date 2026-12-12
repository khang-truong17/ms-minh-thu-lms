# SPEC S04-A STUDENT MODE (PHẦN 3) — MS. MINH THƯ

- **Task:** T-027 · **Phạm vi:** `R-S04A-11…R-S04A-14` · **Mã yêu cầu:** V4.1 §04–06, E02, E03, D-36, BR-PRO-006..010
- **Guard chung:** **`S`** (`PERMISSION_MATRIX.md` §3.9).

## Mẫu trạng thái chuẩn dùng trong S04-A Phần 3
- **ST-S04A-P3:**
  - *loading:* Skeleton giữ nguyên khung tránh CLS; trong phòng thi không chặn đồng hồ máy chủ.
  - *error:* `StatusBanner` báo lỗi rõ ràng + nút *"Thử lại"* (trong phòng thi giữ bản nháp cục bộ theo `attempt_id`).
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); `PM` hoặc `TA` → `403 Forbidden` (đặc biệt `PM` gọi API làm/nộp bài thi bị từ chối `403`).

---

## 1. `R-S04A-11` · Danh sách bài kiểm tra & Luyện đề IELTS (`/learn/student/exams`)
- **Guard:** `S` · **Hành động:** `L-04` (`own`)
1. **Layout:** Tab (`T`): *Sắp tới / Đang mở* · *Đã hoàn thành*, danh sách thẻ bài kiểm tra (`QUIZ`, `EXAM`, `IELTS_MOCK`).
2. **Nội dung:** Tiêu đề đề, thời lượng (`time_limit_sec`), số lượt tối đa (`attempt_limit`), hạn (`opens_at`, `due_at`), trạng thái lượt làm.
3. **Component:** `Tabs` (`CMP-04`), `Card` (`CMP-02`), `Button` (`CMP-01`), `EmptyState` (`CMP-08`).
4. **Responsive:** 1 cột mobile (`320px+`), 2 cột desktop.
5. **Nguồn dữ liệu:** `assignments`, `assignment_targets`, `assessments`, `assessment_versions`, `attempts`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P3`:
   - *empty:* *"Hiện chưa có bài kiểm tra nào"* + nút *"Quay lại Hành trình"*.
   - *success:* Bấm *"Bắt đầu làm bài"* mở dialog xác nhận quy chế → vào `/learn/student/exams/[examId]`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Chỉ mở nút bắt đầu khi trong thời gian `opens_at..due_at` và số lượt `< attempt_limit`.

---

## 2. `R-S04A-12` · Phòng thi (`/learn/student/exams/[examId]`)
- **Guard:** `S` · **Hành động:** `L-05, L-06, L-07` (`own`)
1. **Layout:** Thanh trên cố định (không che focus — WCAG 2.4.11) gồm: tên đề, **đồng hồ đếm ngược theo `attempts.deadline_at` của máy chủ** (`JetBrains Mono`, `tabular-nums`), chỉ báo trạng thái lưu (`Đã lưu` / `Đang lưu` / `Mất mạng`), và nút *"Nộp bài"*. Bên dưới là 2 cột: câu hỏi (trái) và bảng điều hướng số câu (phải).
2. **Nội dung:** Đề thi lấy từ `assessment_versions` được ghim bởi `attempts.assessment_version_id` (`BR-PRO-007`); không bao giờ nhận `answer_key_json` trước khi được phép (`BR-PRO-006`). Bài thi IELTS dùng biến thể `ieltsAcademy` tối giản.
3. **Component:** `ExamRoom` (`src/sites/learning/student/`), `ExamTimer`, `Dialog` (`CMP-05`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Mobile: bảng số câu thu gọn dạng drawer/dải cuộn ngang dưới thanh trên; Desktop: `8/4` cột.
5. **Nguồn dữ liệu:** `attempts` (`assessment_version_id`, `deadline_at`, `status`, `seed`, `submit_kind`), `assessment_versions`, `assessment_items`, `question_versions` (ẩn `answer_key_json`), `attempt_answers`.
6. **Tương tác & 5 Trạng thái (Xử lý mất mạng, tải lại, hết giờ):**
   - **Chính sách giới hạn giờ làm bài (WCAG 2.2.1 — khoảng trống chờ quyết định `D-42`, không tự chốt):**
     - `QUIZ` (luyện tập / kiểm tra ngắn): không phải sự kiện thời gian thực; cần cơ chế đáp ứng WCAG 2.2.1 (tắt / điều chỉnh / gia hạn giờ).
     - `EXAM` (kiểm tra định kỳ): phân biệt rõ khi nào cần hỗ trợ thêm giờ cho học sinh đủ điều kiện.
     - `IELTS_MOCK` (thi mô phỏng chuẩn): giữ giờ chuẩn theo format bài thi và gắn nhãn rõ **"Thi mô phỏng theo thời gian chuẩn"**, tách biệt khỏi bài có hỗ trợ gia hạn.
     - *Phương án đề xuất trình cô Thư duyệt (`D-42` OPEN):* cô Thư bật cấu hình thêm giờ theo từng học sinh trước khi mở bài (`QUIZ`/`EXAM`), máy chủ cập nhật `attempts.deadline_at` và giao diện hiển thị rõ nhãn gia hạn; `IELTS_MOCK` giữ giờ chuẩn với nhãn `"thi mô phỏng"`.
   - **Hợp đồng trợ năng đồng hồ & trạng thái thi (WCAG 4.1.3 / 2.2.2):**
     - `ExamTimer` có nhãn/role phù hợp nhưng **không phải live region đọc mỗi giây**.
     - Chỉ thông báo ngắn (`role="status"` / `aria-live="polite"`) **một lần** ở mỗi mốc đã cấu hình (ví dụ 5 phút, 1 phút) và **một lần** mỗi khi chuyển trạng thái `online` ↔ `offline` (không dựng lại banner lặp alert mỗi chu kỳ autosave).
     - Chỉ báo `"Đang lưu"` / `"Đã lưu"` **không** lấy focus.
     - `offline_unsynced`: **giữ nguyên focus ở câu đang làm**, thông báo một lần câu chưa đồng bộ kèm lối đi tới danh sách câu chưa lưu.
   - **Tự lưu câu trả lời:** Tự động gửi `L-05` (`attempt_answers`) khi chọn đáp án hoặc mỗi `15–30s`.
   - **Bản lưu tạm trên máy khi mất mạng:** Lưu theo khóa `attempt_id` (trong `localStorage`/`IndexedDB`); **xóa ngay bản lưu tạm này** khi đồng bộ lên máy chủ thành công, khi nộp bài, hoặc khi đăng xuất (tránh lộ trên thiết bị dùng chung cả nhà).
   - **Đồng hồ khi mất mạng:** Đồng hồ **vẫn chạy liên tục theo `attempts.deadline_at`** đã nhận từ máy chủ — **thời gian không dừng** khi mất mạng.
   - **Câu đồng bộ sau hạn:** Câu trả lời gửi lên máy chủ sau `deadline_at` bị máy chủ từ chối; giao diện **bắt buộc thông báo rõ cho học sinh biết những câu nào chưa kịp lưu**, tuyệt đối không im lặng.
   - **Tải lại trang hoặc mở tab thứ hai giữa giờ:** Ràng buộc `C-20` chỉ cho phép một lượt `IN_PROGRESS` cho mỗi `(assignment_id, student_id)`. Khi tải lại trang hoặc mở tab thứ 2, hệ thống nối lại đúng `attempt_id` đang `IN_PROGRESS` từ máy chủ kết hợp các câu chưa đồng bộ trên máy; dùng kênh đồng bộ giữa các tab (`BroadcastChannel` hoặc thông báo cảnh báo) để nhắc học sinh chỉ làm trên một tab.
   - **Xử lý hết giờ (`expired_auto_submitted`):** Khi chạm `deadline_at`, máy chủ tự chốt (`submit_kind = 'SYSTEM_EXPIRY'`); giao diện khóa chỉnh sửa, hiện thông báo *"Đã hết thời gian làm bài, hệ thống đã tự động thu bài"* và **chỉ chuyển trang + focus vào tiêu đề kết quả một lần sau khi máy chủ xác nhận** (khi đang mất mạng không khẳng định thu bài thành công chỉ dựa vào đồng hồ client).
   - *5 trạng thái:* *loading:* skeleton đề thi; *empty:* đề rỗng/lỗi cấu hình báo *"Đề thi chưa sẵn sàng, vui lòng báo cô Thư"*; *error:* `StatusBanner` báo mất mạng hoặc danh sách câu chưa đồng bộ sau hạn (không cướp focus câu đang làm); *success:* nộp bài thành công → chuyển `/learn/student/progress` (focus về thông báo kết quả một lần); *không có quyền:* `401` (`/auth/login`), `PM`/`TA` → `403`.
7. **Chuyển động:** **Tắt toàn bộ animation** (cả mascot lẫn chuyển động trang) trong phòng thi; đồng hồ không nhấp nháy màu/độ mờ (WCAG 2.2.2).
8. **AC:** Đồng hồ tính từ `attempts.deadline_at` (không dừng khi mất mạng, không live mỗi giây); kiểm thử cả hạn thông thường và cấu hình thêm giờ (tải lại/mất mạng vẫn đúng `deadline_at`, thao tác cảnh báo/gia hạn dùng được bằng bàn phím); tắt 100% animation; bản lưu tạm gắn `attempt_id` và tự xóa khi sync/nộp/đăng xuất; `offline_unsynced` giữ focus câu đang làm; `expired_auto_submitted` chỉ chuyển và focus kết quả một lần sau xác nhận máy chủ; kiểm ở viewport `320px`, `390px`, zoom `200%`/`400%` và `Tab` giữa câu hỏi/drawer/Nộp bảo đảm focus luôn nhìn thấy (không bị thanh trên che — WCAG 2.4.11); không lộ `answer_key_json`.

---

## 3. `R-S04A-13` · Kết quả & Tiến độ (`/learn/student/progress`)
- **Guard:** `S` · **Hành động:** `G-04, G-05, L-08, L-11` (`own`)
1. **Layout:** 2 khối chỉ số tách biệt rõ ràng (**Tiến độ %** và **Kết quả điểm/band** — theo **D-36**), bên dưới là danh sách bài đã làm kèm điểm, nhận xét cô Thư (`feedback`), và chi tiết đáp án (theo `review_policy`).
2. **Nội dung:**
   - Bài IELTS luôn gắn nhãn **"Không phải chứng chỉ chính thức"** (`BR-PRO-008`).
   - **Luật xem đáp án (`review_policy` lấy từ `attempts.assessment_version_id`, KHÔNG lấy version hiện hành của đề):**
     - `AFTER_SUBMIT`: được xem ngay sau khi lượt làm bài đã nộp.
     - `AFTER_PUBLISH`: chỉ được xem khi `grades.status = 'PUBLISHED'`.
     - `NEVER`: không bao giờ hiển thị đáp án.
     - Đáp án chỉ đi qua hàm/chế độ **`app.review_answers`** (`PERMISSION_MATRIX.md` §4.3, test `RLS-25`).
3. **Component:** `Card` (`CMP-02`), `DataTable` (`CMP-07`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile thẻ chỉ số xếp dọc + danh sách card; Desktop bảng đầy đủ.
5. **Nguồn dữ liệu:** `progress_records`, `attempts` (`assessment_version_id`), `assessment_versions.review_policy`, `grades`, `feedback`, `app.review_answers`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P3`:
   - *empty:* *"Chưa có kết quả bài làm nào"* + hình Lulu (`DRAFT`) + CTA *"Làm bài tập"* (`/learn/student/homework`).
   - *success:* Hiển thị điểm, nhận xét và nút *"Xem đáp án"* khi thỏa `review_policy` trên `attempts.assessment_version_id`.
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Tiến độ và Kết quả là hai chỉ số riêng; `AFTER_SUBMIT` cho xem ngay sau nộp mà không cần chờ `PUBLISHED`, `AFTER_PUBLISH` chờ `PUBLISHED`, `NEVER` ẩn hoàn toàn; đáp án chỉ qua `app.review_answers`.

---

## 4. `R-S04A-14` · Phần thưởng (`/learn/student/rewards`)
- **Guard:** `S` · **Hành động:** `L-11` (`own`; **chứng nhận làm sau** theo IA §4)
1. **Layout:** Tổng số sao đã nhận + lưới huy hiệu (`reward_definitions` / `reward_grants`), khu vực chứng nhận ghi chú sắp ra mắt (sau MVP).
2. **Nội dung:** Huy hiệu khích lệ tiến bộ cá nhân; **không có bảng xếp hạng công khai** và **không trừ sao/phạt đứt streak** (`BR-PRO-010`).
3. **Component:** `Card` (`CMP-02`), `MascotFigure` (`CMP-11` Mimi `DRAFT`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 2 cột huy hiệu; Desktop 4 cột.
5. **Nguồn dữ liệu:** `reward_definitions`, `reward_grants` (`student_id`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P3`:
   - *empty:* *"Em chưa có huy hiệu nào. Hoàn thành trạm đầu tiên để nhận sao nhé!"* + CTA *"Mở Hành trình"*.
   - *success:* Hiển thị tổng sao và danh sách huy hiệu đạt được.
7. **Chuyển động:** Huy hiệu mới có thể hiện hiệu ứng nhẹ 1 lần (`<= 500ms`), tắt khi `reduced-motion`.
8. **AC:** Không có bảng xếp hạng công khai, không phạt streak, chứng nhận đánh dấu làm sau MVP.

---

## 5. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định & Decision chờ duyệt:**
  - **D-42 (OPEN — WCAG 2.2.1):** Chính sách bật thêm giờ cho từng học sinh (`QUIZ`/`EXAM` do cô Thư cấu hình trước giờ làm bài; `IELTS_MOCK` giữ giờ chuẩn và ghi nhãn `"thi mô phỏng"`).
  - **D-36:** Tiến độ (%) và Kết quả (điểm) tách biệt hoàn toàn; bài tự luyện không cộng vào hai chỉ số này.
  - **D-29:** Luật cấp sao/huy hiệu trong `reward_definitions.rule_json` chờ cô Thư duyệt.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. Chưa có trường/bảng cấu hình thêm giờ theo từng học sinh (`time_extension_sec` / `accommodation_policy`) gắn với `attempts.deadline_at` (phục vụ `D-42`).
  2. Nếu đề thi có câu hỏi dạng `UPLOAD`/`SPEAKING` cần giữ file tạm khi mất mạng, cần quy định rõ cơ chế đồng bộ lại tệp đính kèm khi có mạng (hiện `attempt_answers` lưu `response_json`).
  3. Chưa có bảng `progress_snapshots` hoặc công thức tổng hợp điểm trung bình khóa học.

## 6. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md` (`src/sites/learning/student/`):** `CMP-S04A-09` (`ExamRoom`), `CMP-S04A-10` (`ExamTimer`), `CMP-S04A-11` (`RewardBadgeGrid`).
- **`UI_STATE_MATRIX.md` (`R-S04A-12`):** `offline_unsynced`, `expired_auto_submitted`.
