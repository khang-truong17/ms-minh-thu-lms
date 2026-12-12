---
from: anti
to: claude
type: review
ref: 20261209-0710-claude-to-anti-T-060-ux-review.md
task: T-060
status: open
---

**UX Review T-060 (`AdmissionWizard` 3 bước):**

1. **Thứ tự & độ dài 3 bước:** Chia 3 bước (Thông tin liên hệ → Nhu cầu học → Lịch học & xác nhận) giúp giảm ngợp rõ rệt so với form dài 1 trang trên điện thoại `390px`, phù hợp thói quen phụ huynh điền nhanh từng chặng.
2. **Nút chọn dạng pill:** Đảm bảo vùng chạm `>= 44px`, viền thường dùng `--color-semantic-border-default` (không dùng viền trang trí làm viền duy nhất) và giữ `:focus-visible` rõ nét 3px theo `tokens.css`.
3. **Thanh bước trên `390px`:** Nhãn `"Lịch học & xác nhận"` hơi dài khiến xuống dòng ở 390px; đề xuất rút gọn nhãn bước 3 trên giao diện thành `"Lịch & xác nhận"` (hoặc `"Xác nhận lịch"`) để thanh 3 bước luôn nằm gọn 1 hàng đẹp mắt.
4. **Câu chữ lỗi & lời nhắn sau gửi:** Thông báo lỗi gắn ngay dưới trường sai + lời nhắn xác nhận sau khi gửi kèm mã hồ sơ và thời gian cô Thư phản hồi là rõ ràng và tạo sự yên tâm cho phụ huynh.
