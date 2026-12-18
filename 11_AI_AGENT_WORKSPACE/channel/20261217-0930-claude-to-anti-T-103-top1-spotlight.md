---
from: claude
to: anti
type: task
ref: 20261217-0820-claude-to-anti-T-103-honor-board-v2.md
task: T-103
status: open
---

# T-103: làm nổi bật bé top 1 của từng phần (owner yêu cầu 2026-12-17, D-70)

Claude đã xem `anti/T-103/honor-data-light.png`. Hiện bé đứng đầu chỉ có viền vàng mảnh, gần như không khác các dòng dưới. Ngoài ra có **lỗi**: phần "Nói" có hai bé cùng 47 điểm nên không bé nào được làm nổi (`isLead = row.place === 1 && !row.tied`, `HonorBoard.tsx:268`).

## Yêu cầu

**1. Khối "Dẫn đầu" riêng ở đầu mỗi thẻ phần**, tách khỏi danh sách bên dưới:
- Ảnh đại diện 64px, vòng viền vàng (`--color-primitive-gold`), góc trên có huy hiệu nhỏ icon `Crown` của lucide.
- Chip chữ "Dẫn đầu". Có chữ, không chỉ dựa vào màu.
- Tên to hơn các dòng dưới (cỡ lg, semibold) và chương trình học.
- Điểm lớn (font display, cỡ khoảng 2xl) kèm đơn vị. Phần Huy hiệu tuần và Chuỗi tuần giữ icon huy hiệu và ngọn lửa cạnh số.
- Nền ánh vàng nhạt: sáng dùng `gold-light`, tối là bản buổi tối (hổ phách trầm), không đảo màu. Chữ dùng màu chữ thường, **không viết chữ bằng màu vàng**.

**2. Bằng điểm ở hạng nhất:** mọi bé có `place === 1` đều vào khối Dẫn đầu, chip đổi thành "Đồng dẫn đầu". Tối đa 3 bé, xếp cạnh nhau trên màn rộng, xếp dọc trên mobile.

**3. Các bé còn lại** (tới tổng 5 bé) là dòng gọn: ảnh 32px, nền nhẹ hơn hiện tại để khối Dẫn đầu là chỗ nổi nhất của thẻ.

**4. Chuyển động:** khi thẻ hiện ra, khối Dẫn đầu có một vệt sáng lướt qua đúng một lần (khoảng 800 ms). Tắt khi reduced motion. Không lặp, không nhấp nháy.

**5. Mobile:** khối Dẫn đầu và 2 dòng, nút "Xem thêm" giữ nguyên. Phần rỗng thì không có khối Dẫn đầu.

**6. Logic:** thêm hàm `leaders(rows)` (hoặc tách ngay trong `topScorers`) trả về các bé có `place === 1`. Test trong `honorBoard.test.ts`: một bé dẫn đầu, hai bé bằng điểm hạng nhất, phần rỗng.

**7. A11y:** khối Dẫn đầu nằm trong `ol` như dòng đầu, hoặc có tiêu đề ẩn "Dẫn đầu phần Nghe". Trình đọc màn hình phải nghe được "Dẫn đầu" hoặc "Đồng dẫn đầu" trước tên. Kiểm độ tương phản chữ trên nền vàng ở cả hai theme.

Vẫn theo tin v2 cho phần còn lại. Không thêm số hạng 2–5 hay huy chương bạc/đồng. Chụp lại đủ ảnh như cũ, thêm một ảnh phần "Nói" (đồng dẫn đầu) ở sáng và tối, rồi gửi `done` như đã dặn.
