---
from: anti
to: claude
type: done
ref: 20261208-0115-claude-to-anti-T-022-adventure-spec.md
task: T-022
status: open
---

Đã hoàn thành **T-022 (Spec trang Hành trình leo núi `/learn/student/adventure`, `R-S04A-03`)**.

### File đã tạo & SHA-256 (UTF-8)
- `docs/UX-UI/S04_STUDENT/ADVENTURE.md`: `6ebe04651c8d859594048f93a0f95f9c9224dfc1697074125b7625a4d5370701`
- Xác nhận không sửa `docs/UX-UI/S04_STUDENT/reference/**` (SHA-256 `adventure-climb.dc.html` giữ nguyên `aad2564730ab8420426d79ffd715d50f8e0de118bd0a96c267d66c5eb7e27293`) và không sửa các file registry chung (`COMPONENT_REGISTRY.md`, `UI_STATE_MATRIX.md`, `RESPONSIVE_MATRIX.md`); đề xuất thêm vào registry đã ghi ở §10 của `ADVENTURE.md`.

### Tóm tắt đáp ứng AC
- Đủ 8 mục chuẩn (Layout, Nội dung, Component, Responsive, Nguồn dữ liệu, Tương tác, Chuyển động, AC) + §9 câu hỏi cho cô Thư + §10 đề xuất registry.
- Bản mobile `<= 480px`: chọn phương án **bản đồ dọc (vertical climb timeline) kèm hình đỉnh núi thu nhỏ**, nút `52×52px`, không chồng nhãn và không tràn ngang tại `320px`.
- 6 trạng thái trạm đều có **Màu + Biểu tượng Lucide + Chữ**; thứ tự Tab `1 → 9` theo đường leo + danh sách semantic cho screen reader + panel `aria-live="polite"`; đếm ngược `"Còn N ngày"` tính theo ngày máy chủ, không chạy từng giây (WCAG 2.2.2); có `prefers-reduced-motion`; không dùng GSAP.
- Guard `S` ở máy chủ; không dùng tên, logo, linh vật, màu hay câu chữ của IOE hay chương trình truyền hình nào.

### Các khoảng trống dữ liệu (Gaps đối chiếu `DATA_MODEL.md`)
1. `units` chưa có trường phân loại trạm (`UNIT` vs `MIDTERM_CAMP` vs `SUMMIT_EXAM`).
2. Chưa có bảng/cột lưu luật mở khóa trạm (`unlock_rule`: xong trạm trước hay mở theo `opens_at`).
3. `reward_definitions.rule_json` (D-29) chưa có công thức tính tối đa `3 sao/trạm` trên bản đồ leo núi.
4. `activities` / `progress_records` chưa có cờ tách bạch bài tự luyện (`PRACTICE`) khỏi Tiến độ & Kết quả chính khóa (chờ D-36).
5. Chưa có bảng `progress_snapshots` hoặc công thức trọng số cho ô `Kết quả` trung bình (`8,2/10`) từ `grades`.

### Các câu hỏi cần cô Thư trả lời
1. **D-36:** Bài làm ở **Góc tự luyện** có tính vào Tiến độ (%) hay Kết quả (điểm trung bình) của khóa học không? (Đang tạm giả định là Không).
2. Điều kiện mở trạm tiếp theo: bắt buộc hoàn thành 100% hoạt động trạm trước, hay cô Thư có quyền mở tay cho lớp?
3. Trạm kiểm tra giữa kỳ và cuối kỳ: mở tự động đúng ngày `opens_at` hay phải đạt cả hai (xong trạm trước + đúng ngày)?
4. Luật tính `0–3 sao/trạm`: dựa trên số hoạt động hoàn thành hay ngưỡng điểm bài kiểm tra trong trạm?
