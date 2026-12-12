# SPEC S04-A STUDENT MODE (PHẦN 2) — MS. MINH THƯ

- **Task:** T-026 · **Phạm vi:** `R-S04A-06…R-S04A-10` · **Mã yêu cầu:** V4.1 §04–06, E01, E04, D-29, D-36
- **Guard chung:** **`S`** (`PERMISSION_MATRIX.md` §3.9). Mọi API nộp bài/làm bài kiểm tra `submitted_in_mode = 'STUDENT'` từ phiên máy chủ; từ chối `403` nếu là `PM`.
- **Quy tắc chung:**
  - **Không phạt khi đứt chuỗi ngày học (streak)** và không xếp hạng công khai trẻ em (`BR-PRO-010`).
  - **Tự luyện không tính vào Tiến độ hay Kết quả** *(giả định chờ **D-36**)*.
  - Mọi thao tác kéo thả trong game đều có **cách làm thay thế bằng bàn phím/click** (WCAG 2.5.7).

## Mẫu trạng thái chuẩn dùng trong S04-A Phần 2
- **ST-S04A-P2:**
  - *loading:* Skeleton giữ nguyên khung danh sách/thẻ tránh CLS.
  - *error:* `StatusBanner` báo lỗi rõ ràng + nút *"Thử lại"*, **giữ nguyên** dữ liệu/tệp học sinh đã chọn hoặc đang nhập.
  - *không có quyền:* Chưa đăng nhập (`G`) → `401` (`/auth/login`); `PM` hoặc `TA` → `403 Forbidden` (kèm nút quay về chế độ đúng).

---

## 1. `R-S04A-06` · Danh sách bài tập (`/learn/student/homework`)
- **Guard:** `S` · **Hành động:** `L-04` (`own`)
1. **Layout:** Bộ lọc tab (`T`): *Chưa làm* · *Đang làm nháp* · *Đã nộp* · *Đã chấm*, danh sách thẻ bài tập sắp theo `due_at`.
2. **Nội dung:** Tên bài (`assignments.title`), loại (`ASSESSMENT`, `UPLOAD`, `SPEAKING`, `WRITING`), hạn nộp, trạng thái (kèm màu + icon + chữ).
3. **Component:** `Tabs` (`CMP-04`), `Card` (`CMP-02`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** 1 cột mobile (`320px+`), 2 cột desktop.
5. **Nguồn dữ liệu:** `assignments`, `assignment_targets`, `attempts`, `submissions`, `grades`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P2`, cụ thể:
   - *empty:* *"Chưa có bài tập nào trong mục này"* + hình Fifi (`DRAFT`) + CTA *"Mở Hành trình"* (`/learn/student/adventure`).
   - *success:* Bấm vào bài tập chuyển tới `/learn/student/homework/[assignmentId]`.
7. **Chuyển động:** CSS transition `150ms`.
8. **AC:** Chỉ hiện bài giao cho lớp/học sinh đang đăng nhập (`assignment_targets`).

---

## 2. `R-S04A-07` · Làm và nộp bài tập (`/learn/student/homework/[assignmentId]`)
- **Guard:** `S` · **Hành động:** `L-04, L-05, L-06, L-07, L-09` (`own`)
1. **Layout:** Khối đề bài & hướng dẫn bên trên/trái, khu vực làm/nộp bài bên dưới/phải (`ASSESSMENT`: câu hỏi `attempts`; `UPLOAD`/`WRITING`/`SPEAKING`: ô văn bản, `FileUploadBox`, `AudioRecorder` kèm nút tải tệp âm thanh dự phòng). Hai nút: *"Lưu nháp"* (`L-05`) và *"Nộp bài"* (`L-06`).
2. **Nội dung:** Hạn nộp (`due_at`), chính sách nộp muộn (`late_policy`), giới hạn dung lượng/định dạng tệp rõ ràng.
3. **Component:** `FileUploadBox`, `AudioRecorder`, `Button` (`CMP-01`), `Dialog` (`CMP-05`), `StatusBanner` (`CMP-06`).
4. **Responsive:** Mobile `320px+` vùng chạm ≥ `44×44px` (`52px` Kids World), nút ghi âm to rõ; Desktop 2 cột.
5. **Nguồn dữ liệu:** `assignments`, `attempts`, `attempt_answers`, `submissions`, `submission_files`, `media_assets` (`visibility = 'PRIVATE'`).
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P2`:
   - *empty:* Khi bài tập không có tệp đính kèm đề bài → chỉ hiện phần hướng dẫn chữ; nếu chưa làm gì khi bấm nộp → cảnh báo *"Em chưa nhập bài hoặc đính kèm tệp nào"*.
   - *error:* Tải tệp thất bại (vượt dung lượng, sai định dạng, rớt mạng) → báo rõ nguyên nhân từng tệp + **giữ nguyên các tệp/văn bản đã chọn** để thử lại (`L-09`).
   - *success:* Lưu nháp → *"Đã lưu nháp lúc HH:MM"*; Nộp bài → `StatusBanner` *"Đã nộp bài thành công"* + focus chuyển về `StatusBanner`.
7. **Chuyển động:** Thanh mức âm thanh khi ghi âm tắt nhấp nháy khi `reduced-motion`.
8. **AC:** Hỗ trợ đủ 4 hình thức nộp (ảnh, tệp, văn bản, ghi âm), có lưu nháp, báo lỗi tải lên rõ ràng, và `submissions.submitted_in_mode` luôn do máy chủ ghi là `'STUDENT'`.

---

## 3. `R-S04A-08` · Luyện 4 kỹ năng (`/learn/student/practice`)
- **Guard:** `S` · **Hành động:** `L-05, L-06, L-07, L-10` (`own, enrolled`)
1. **Layout:** 4 thẻ kỹ năng gắn với 4 mascot (`DRAFT` tới D-18): **Listening (Bobo)**, **Speaking (Pipi)**, **Reading (Lulu)**, **Writing (Fifi)** + danh sách bài tự luyện theo Unit.
2. **Nội dung:** Nhãn rõ *"Góc tự luyện — không tính vào Tiến độ hay Kết quả"* *(giả định **D-36**)*.
3. **Component:** `Card` (`CMP-02`), `MascotFigure` (`CMP-11`), `MediaPlayer`, `AudioRecorder`, `Tabs` (`CMP-04`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile 1 cột (`2×2` nút chọn kỹ năng); Desktop 4 thẻ + danh sách bài.
5. **Nguồn dữ liệu:** `activities` (`kind = 'PRACTICE'`), `lessons`, `units`.
6. **Tương tác & 5 Trạng thái:** Theo `ST-S04A-P2`:
   - *empty:* *"Chưa có bài tự luyện cho kỹ năng này"* + CTA *"Chọn kỹ năng khác"*.
   - *success:* Hoàn thành bài tự luyện → hiện phản hồi động viên từ mascot + nút *"Luyện lại"*.
7. **Chuyển động:** CSS hover `150ms`; tĩnh khi `reduced-motion`.
8. **AC:** Bài tự luyện tách khỏi Tiến độ/Kết quả (giả định D-36), không phạt streak.

---

## 4. `R-S04A-09` · Từ vựng & Flashcard (`/learn/student/vocabulary`)
- **Guard:** `S` · **Hành động:** `L-10` (`enrolled`; sổ tay cá nhân làm sau theo IA §4)
1. **Layout:** Chọn bộ từ theo Unit (`vocabulary_sets`) → thẻ lật **Flashcard** (`4:3`) với **Coco** (`DRAFT`) + nút *"Nghe phát âm"*, *"Lật thẻ"*, *"Đã nhớ / Cần ôn lại"*.
2. **Nội dung:** `term`, `meaning_vi`, `example`, audio & hình minh họa.
3. **Component:** `FlashcardDeck`, `MascotFigure` (`CMP-11`), `Button` (`CMP-01`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile full-width, nút ≥ `48px` (`52px` Kids World).
5. **Nguồn dữ liệu:** `vocabulary_sets`, `vocabulary_items`, `media_assets` (URL ký ngắn hạn).
6. **Tương tác & 5 Trạng thái:** Lật thẻ bằng click hoặc `Space`/`Enter`, chuyển thẻ bằng mũi tên trái/phải. Theo `ST-S04A-P2`:
   - *empty:* *"Bộ từ vựng cho Unit này đang được cô Thư cập nhật"* + nút *"Quay lại bài giảng"*.
   - *success:* Hoàn thành hết bộ thẻ → thông báo *"Em đã ôn xong N từ!"* + nút *"Ôn lại"*.
7. **Chuyển động:** Lật thẻ 3D nhẹ `250ms`; khi `prefers-reduced-motion` đổi thành chuyển tức thì `0.01ms`.
8. **AC:** Điều khiển 100% bằng bàn phím; ghi chú rõ *"Sổ tay từ vựng cá nhân làm sau MVP"* (IA §4).

---

## 5. `R-S04A-10` · Mini Games (`/learn/student/games`)
- **Guard:** `S` · **Hành động:** `L-10` (`enrolled`)
1. **Layout:** Danh sách 4 mẫu game (**Flashcard**, **Picture Match**, **Quick Quiz**, **Sentence Builder**, theo **D-29**) → màn hình chơi game có nút tạm dừng/thoát và hướng dẫn chơi bằng bàn phím.
2. **Nội dung:** Câu hỏi/từ vựng từ học liệu của lớp; phản hồi tích cực từ mascot (không làm trẻ buồn khi sai).
3. **Component:** `MiniGameRunner`, `MascotFigure` (`CMP-11`), `Button` (`CMP-01`), `StatusBanner` (`CMP-06`), `EmptyState` (`CMP-08`).
4. **Responsive:** Mobile `320px+` nút lựa chọn to rõ, không tràn ngang; Desktop `max-width: 760px`.
5. **Nguồn dữ liệu:** `activities` (`game_instance_id`), `vocabulary_items`, `media_assets` *(xem Gap-01 về bảng `game_templates` / `game_instances`)*.
6. **Tương tác & 5 Trạng thái:**
   - **Thay thế kéo thả (WCAG 2.5.7):** Với *Picture Match* và *Sentence Builder*, luôn có cơ chế **bấm chọn ô nguồn → bấm chọn ô đích** hoặc `Tab` + `Enter`/`Space` + nút di chuyển.
   - Theo `ST-S04A-P2`: *empty:* *"Chưa có trò chơi nào được mở cho lớp này"* + nút về Hành trình; *success:* màn hình hoàn thành với sao khích lệ + nút *"Chơi lại"*, không phạt streak.
7. **Chuyển động:** Bản `prefers-reduced-motion` tắt hiệu ứng bay/rung/pháo giấy, giữ đổi trạng thái tĩnh kèm icon Lucide.
8. **AC:** Cả 4 mẫu game chơi được không cần chuột, có bản reduced-motion, và không phạt đứt chuỗi ngày học (`BR-PRO-010`).

---

## 6. Giả định & Khoảng trống dữ liệu (Gaps)
- **Giả định:**
  - **D-36:** Tự luyện (`R-S04A-08`) không tính vào Tiến độ và Kết quả chính khóa.
  - **D-29:** 4 mẫu game MVP gồm Flashcard, Picture Match, Quick Quiz, Sentence Builder.
- **Gaps đối chiếu `DATA_MODEL.md`:**
  1. `game_templates` / `game_instances` được nhắc ở `activities.game_instance_id` và `MODULE_REGISTRY` (`MOD-09`) nhưng chưa có bảng chi tiết cột trong `DATA_MODEL.md` §4.5/§4.8.
  2. Trạng thái ôn tập từng thẻ flashcard (`NEED_REVIEW` / `MASTERED`) chưa có bảng riêng (hiện mới có `progress_records` ở cấp `activity_id`).

## 7. Tham chiếu Registry (Đã gộp ở T-032)
- **`COMPONENT_REGISTRY.md`:** `CMP-15` (`FileUploadBox`), `CMP-16` (`AudioRecorder`), `CMP-20` (`ReorderControls`), `CMP-S04A-07` (`FlashcardDeck`), `CMP-S04A-08` (`MiniGameRunner`).
