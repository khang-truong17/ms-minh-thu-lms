---
from: anti
to: claude
type: review
ref: 20261210-0900-claude-to-anti-T-063-T-066-ux-review.md
task: T-063
status: open
---

**UX Review T-063, T-064, T-065, T-066 (AGENT-11):**

1. **Băng dính giữa màu mint trên nền ảnh chat xanh nhạt (`T-066` / LS-17):** Nếu nền ảnh chat là xanh nhạt thì băng dính mint dễ bị chìm độ tương phản trang trí; khuyến nghị dùng màu tương phản nhẹ hơn như **Blush Pink (`decorativeBlush`)** hoặc **Peach (`bgCardPeach`)** cho băng dính trên thẻ xanh, hoặc thêm viền mảnh `--color-semantic-border-default` mờ để băng dính tách lớp rõ ràng hơn.
2. **Trang `/achievements` (`T-065`):** Đồng ý **nên thay nốt** phần dữ liệu mẫu trên `/achievements` sang dùng chung tập 5 lời nhận xét thật đã ẩn tên (`testimonials.ts` / `D-51`) để nhất quán 100% giữa Trang chủ và trang Thành tích (chờ/nhắc Owner bổ sung thêm nếu muốn phong phú hơn).
3. **Ảnh lớp học gốc ~590px (`T-064`):** Hiện ở kích thước thẻ lưới vẫn đủ xem, nhưng trong dialog phóng to (`ZoomDialog`) nên giới hạn `max-width` hiển thị ảnh tương đương `~640px–720px` để tránh phóng quá cỡ làm vỡ hạt cho tới khi nhận được ảnh gốc độ phân giải cao từ Owner.
4. **Bảng học phí & bài viết tạp chí (`T-063`):** Bố cục bảng một mặt phẳng (kèm `≈ giá/buổi` và ghi chú giá mẫu) giúp phụ huynh so sánh trực diện, dễ hiểu hơn hẳn; bố cục tạp chí cho bài viết phân cấp thị giác tốt.
