# SPEC S05 TEACHER STUDIO (PHẦN 2 — CÁC BUILDER) — MS. MINH THƯ

- **Task:** T-030 · **Phạm vi:** `R-S05-06…R-S05-10` · **Mã yêu cầu:** V4.1 §04–06, E01–E03
- **Guard chung:** **`TA`** (`teacher_admin`, `PERMISSION_MATRIX.md` §3.9).
- **Quy tắc chung:**
  - Mọi Builder đều hỗ trợ: **Lưu nháp (`DRAFT`)**, **Xem trước như học sinh thấy (`StudentPreviewDialog`)**, và **Sao chép bài/khối (`copied_from_lesson_id`)**.
  - Mọi thao tác kéo thả sắp xếp thứ tự (`position`) bắt buộc có **nút di chuyển Lên/Xuống hoặc chọn số thứ tự bằng bàn phím (WCAG 2.5.7)**.
  - Dữ liệu minh họa trong tài liệu là **dữ liệu mẫu giả định**.

## Mẫu trạng thái chuẩn dùng trong S05 Phần 2
- **ST-STUDIO-BUILDER:**
  - *loading:* Skeleton cây/form giữ nguyên khung tránh CLS; disable nút xuất bản khi đang tải.
  - *error:* `StatusBanner` báo lỗi validation/lưu rõ ràng + nút *"Thử lại"*, **giữ nguyên** toàn bộ nội dung cô Thư đang soạn.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); `S` hoặc `PM` → `403 Forbidden`.

---

## 1. `R-S05-06` · Chương trình, Khóa học & Unit (`/studio/programs`)
- **Guard:** `TA` · **Hành động:** `L-02` (toàn bộ)
1. **Layout:** Danh sách 3 chương trình (`KIDS`, `SECONDARY`, `IELTS`) → Khóa học (`courses`) → trình quản lý phiên bản (`DRAFT` / `PUBLISHED`) & cây **Unit → Lesson**.
2. **Nội dung:** Mỗi **Unit** hiển thị rõ ánh xạ sang **1 trạm trên bản đồ Hành trình (`R-S04A-03`, T-022)** kèm `position`, tên Unit, nút *"Thêm Unit"*, *"Xuất bản phiên bản"*.
3. **Component:** `CourseVersionTree` (`src/sites/teacher/`), `ReorderControls` (WCAG 2.5.7), `ConfirmDialog` (`CMP-05`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile accordion; Desktop 2 cột.
5. **Nguồn dữ liệu:** `programs`, `curricula`, `courses`, `course_versions` (`DRAFT`, `PUBLISHED`), `units`, `lessons`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-BUILDER`:
   - *empty:* *"Khóa học này chưa có Unit nào"* + CTA *"Thêm Unit đầu tiên"*.
   - *success:* Xuất bản tạo `course_versions` mới (`StatusBanner` *"Đã xuất bản phiên bản mới"*, lớp đang chạy giữ phiên bản cũ tới khi cô Thư chuyển).
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Mỗi Unit ánh xạ thành 1 trạm trên Hành trình (T-022); sắp xếp thứ tự làm được 100% bằng bàn phím (WCAG 2.5.7).

---

## 2. `R-S05-07` · Lesson Builder & Sao chép bài (`/studio/lessons`)
- **Guard:** `TA` · **Hành động:** `L-02, L-03` (toàn bộ)
1. **Layout:** Danh sách bài giảng + trình soạn **Lesson Builder** (`title`, `objectives`, `activities`, `learning_resources` chọn từ `/studio/media`), thanh công cụ: *"Lưu nháp"*, *"Xem trước như học sinh"*, *"Sao chép bài"*.
2. **Nội dung:** Thứ tự hoạt động đổi bằng kéo thả hoặc nút Lên/Xuống.
3. **Component:** `LessonBuilder`, `ReorderControls`, `MediaPickerDialog`, `StudentPreviewDialog` (`CMP-05`), `Button` (`CMP-01`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile xếp dọc; Desktop 2 cột.
5. **Nguồn dữ liệu:** `lessons` (`copied_from_lesson_id`), `activities`, `learning_resources`, `media_assets` (dùng chung media, không nhân bản file).
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-BUILDER`:
   - *empty:* *"Chưa có bài giảng nào trong Unit này"* + CTA *"Tạo bài giảng"*.
   - *success:* Lưu nháp / sao chép thành công → `StatusBanner` (focus về banner); *"Xem trước"* mở `StudentPreviewDialog` hiển thị đúng giao diện `R-S04A-05`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Có lưu nháp, xem trước như học sinh, sao chép bài (`copied_from_lesson_id`), và sắp xếp bằng bàn phím (WCAG 2.5.7).

---

## 3. `R-S05-08` · Bài tập & Ngân hàng câu hỏi (`/studio/exercises`)
- **Guard:** `TA` · **Hành động:** `L-02, L-14` (toàn bộ)
1. **Layout:** 2 tab (`T`): *Ngân hàng câu hỏi* và *Bài tập & Giao bài* (`ExerciseBuilder`). Có nút *"Lưu nháp"*, *"Xem trước như học sinh"*, *"Sao chép"* và form giao bài (`assignment_targets`: cả lớp hoặc từng học viên).
2. **Nội dung:** Soạn `prompt_json`, `answer_key_json`, `explanation`, chọn `opens_at`, `due_at`, `late_policy`, `result_publication`.
3. **Component:** `Tabs` (`CMP-04`), `QuestionEditor`, `ExerciseBuilder`, `DataTable` (`CMP-07`), `StudentPreviewDialog` (`CMP-05`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột; Desktop 2 cột.
5. **Nguồn dữ liệu:** `question_banks`, `questions`, `question_versions`, `assignments`, `assignment_targets`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-BUILDER`:
   - *empty:* *"Ngân hàng câu hỏi chưa có mục nào khớp bộ lọc"* + CTA *"Thêm câu hỏi mới"*.
   - *success:* Tạo `question_versions` mới (`version_no + 1`) hoặc giao bài thành công → `StatusBanner` (không ghi đè bài học sinh đã nộp `BR-PRO-007`).
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** Tạo được phiên bản câu hỏi mới bất biến; giao được bài theo lớp hoặc cá nhân; có lưu nháp & xem trước.

---

## 4. `R-S05-09` · Exam Builder (`/studio/exams`)
- **Guard:** `TA` · **Hành động:** `L-02, L-14` (toàn bộ)
1. **Layout:** Danh sách đề kiểm tra (`QUIZ`, `EXAM`, `IELTS_MOCK`, `PLACEMENT`) + **Exam Builder**: `time_limit_sec`, `attempt_limit`, `shuffle_questions`, `shuffle_options`, `review_policy`, chọn `question_version_id` theo `section`, `weight`, thanh công cụ: *"Lưu nháp"*, *"Xem trước như học sinh"*, *"Sao chép đề"*, *"Xuất bản đề"*.
2. **Nội dung:** Với `IELTS_MOCK`, chọn `ielts_conversion_ref` (T-015).
3. **Component:** `ExamBuilder`, `ReorderControls` (WCAG 2.5.7), `DataTable` (`CMP-07`), `StudentPreviewDialog` (`CMP-05`), `ConfirmDialog` (`CMP-05`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột; Desktop 2 cột.
5. **Nguồn dữ liệu:** `assessments`, `assessment_versions` (bất biến sau xuất bản), `assessment_items`, `question_versions`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-BUILDER`:
   - *empty:* *"Chưa có đề kiểm tra nào"* + CTA *"Tạo đề kiểm tra mới"*.
   - *success:* Xuất bản tạo `assessment_versions` bất biến; *"Xem trước"* hiển thị bố cục phòng thi `R-S04A-12` (tắt animation).
7. **Chuyển động:** Không animation tự chạy.
8. **AC:** `assessment_versions` bất biến sau xuất bản; sắp xếp câu hỏi làm được bằng bàn phím (WCAG 2.5.7); có lưu nháp, xem trước và sao chép đề.

---

## 5. `R-S05-10` · Game Builder & Flashcard Builder (`/studio/games`)
- **Guard:** `TA` · **Hành động:** `L-02, L-10` (toàn bộ)
1. **Layout:** 2 tab (`T`): *Flashcard Builder* (`vocabulary_sets` / `vocabulary_items`) và *Game Builder* (4 mẫu: Flashcard, Picture Match, Quick Quiz, Sentence Builder — **D-29**). Thanh công cụ: *"Lưu nháp"*, *"Xem trước như học sinh"*, *"Sao chép"*.
2. **Nội dung:** Nhập `term`, `meaning_vi`, `example`, chọn audio/hình từ `/studio/media`; gắn vào Lesson/Unit.
3. **Component:** `Tabs` (`CMP-04`), `FlashcardBuilder`, `GameBuilder`, `StudentPreviewDialog` (`CMP-05`), `DataTable` (`CMP-07`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột; Desktop 2 cột.
5. **Nguồn dữ liệu:** `vocabulary_sets`, `vocabulary_items`, `activities` (`game_instance_id`), `media_assets` *(xem Gap-02 về bảng `game_templates` / `game_instances`)*.
6. **Tương tác & 5 Trạng thái:** Theo `ST-STUDIO-BUILDER`:
   - *empty:* *"Chưa có bộ thẻ hoặc trò chơi nào"* + CTA *"Tạo bộ từ mới"*.
   - *success:* Lưu nháp / xuất bản thành công; *"Xem trước"* chạy thử `MiniGameRunner` / `FlashcardDeck` bằng dữ liệu nháp.
7. **Chuyển động:** Không animation tự chạy trong màn hình soạn.
8. **AC:** Có lưu nháp, xem trước như học sinh, sao chép, và hỗ trợ đủ 4 mẫu game MVP (D-29).

---

## 6. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-03, D-04, D-05:** Cấu trúc cấp độ/Unit linh hoạt chờ chốt bộ sách THCS (D-03), độ tuổi Thiếu nhi (D-04), band IELTS mục tiêu (D-05).
  - **D-29:** 4 mẫu game MVP.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. `units` chưa có trường phân loại trạm (`UNIT`, `MIDTERM_CAMP`, `SUMMIT_EXAM`) để Builder đánh dấu loại trạm cho bản đồ Hành trình (`T-022`).
  2. `game_templates` / `game_instances` chưa có bảng chi tiết cột trong `DATA_MODEL.md`.

## 7. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-20` (`ReorderControls`), `CMP-S05-03` (`StudentPreviewDialog`), `CMP-S05-04` (`CourseVersionTree`), `CMP-S05-05` (`LessonBuilder`), `CMP-S05-06` (`QuestionEditor`), `CMP-S05-07` (`ExerciseBuilder`), `CMP-S05-08` (`ExamBuilder`), `CMP-S05-09` (`FlashcardBuilder`), `CMP-S05-10` (`GameBuilder`), `CMP-S05-12` (`MediaPickerDialog`).
