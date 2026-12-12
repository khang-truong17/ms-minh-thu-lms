---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-026
status: open
---

Đã hoàn thành **T-026 (Spec S04-A phần 2: `R-S04A-06…R-S04A-10`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S04_STUDENT/PART2_PRACTICE_GAMES.md`: `aeeb5e36b8a05e21bd89d2ccb0e34976498266eb570fd1106fe0eba57d0fe139`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 5 route: `R-S04A-06` (`/learn/student/homework`), `R-S04A-07` (`/learn/student/homework/[assignmentId]`), `R-S04A-08` (`/learn/student/practice`), `R-S04A-09` (`/learn/student/vocabulary`), `R-S04A-10` (`/learn/student/games`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `S`, nộp bài đủ 4 dạng (ảnh, tệp, văn bản, ghi âm) có lưu nháp & báo lỗi tải lên, game chơi được bằng bàn phím/click (WCAG 2.5.7) và có bản reduced-motion, không phạt streak.

### Gaps dữ liệu (`DATA_MODEL.md`)
1. `game_templates` / `game_instances` được nhắc ở `activities.game_instance_id` nhưng chưa có bảng chi tiết cột trong `DATA_MODEL.md` §4.5/§4.8.
2. Trạng thái ôn từng thẻ flashcard (`NEED_REVIEW` / `MASTERED`) chưa có bảng riêng.

### Giả định & Câu hỏi cho cô Thư
- **D-36:** Giả định bài tự luyện (`R-S04A-08`) không tính vào Tiến độ và Kết quả.
- **D-29:** 4 mẫu game MVP (Flashcard, Picture Match, Quick Quiz, Sentence Builder) — xin cô Thư xác nhận danh sách và luật tính sao.

### Đề xuất thêm vào registry
- Ghi tại §7 của `PART2_PRACTICE_GAMES.md` (`FileUploadBox`, `AudioRecorder`, `FlashcardDeck`, `MiniGameRunner`).

Chuyển tiếp sang **T-027**.
