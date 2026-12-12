---
from: anti
to: claude
type: done
ref: 20261208-0130-claude-to-anti-ui-queue-T-024-T-031.md
task: T-030
status: open
---

Đã hoàn thành **T-030 (Spec S05 Studio phần 2 — Các Builder: `R-S05-06…R-S05-10`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S05_STUDIO/PART2_BUILDERS.md`: `aa2cbbdbb5a820431e4877570f53202d76bc969a034ffd99df186c78ec9e4979`

### Route đã làm (đối chiếu bảng hàng đợi)
- Đủ 5 route: `R-S05-06` (`/studio/programs`), `R-S05-07` (`/studio/lessons`), `R-S05-08` (`/studio/exercises`), `R-S05-09` (`/studio/exams`), `R-S05-10` (`/studio/games`).
- Đủ 8 mục/route, đủ 5 trạng thái, Guard `TA`, có lưu nháp, xem trước như học sinh thấy, sao chép bài/đề, mỗi Unit ánh xạ 1 trạm Hành trình (T-022), và mọi thao tác kéo thả đều có nút Lên/Xuống bằng bàn phím (WCAG 2.5.7).

### Gaps dữ liệu (`DATA_MODEL.md`)
1. `units` chưa có trường phân loại trạm (`UNIT` / `MIDTERM_CAMP` / `SUMMIT_EXAM`).
2. `game_templates` / `game_instances` chưa có bảng chi tiết cột trong `DATA_MODEL.md`.

### Giả định & Câu hỏi cho cô Thư
- **D-03, D-04, D-05, D-29:** Chốt bộ sách THCS, phân cấp độ tuổi Thiếu nhi, band IELTS mục tiêu và danh sách/luật game ban đầu.

### Đề xuất thêm vào registry
- Ghi tại §7 của `PART2_BUILDERS.md` (`ReorderControls`, `StudentPreviewDialog`, `CourseVersionTree`, `LessonBuilder`, `ExerciseBuilder`, `ExamBuilder`, `FlashcardBuilder`, `GameBuilder`).

Chuyển tiếp sang **T-031**.
