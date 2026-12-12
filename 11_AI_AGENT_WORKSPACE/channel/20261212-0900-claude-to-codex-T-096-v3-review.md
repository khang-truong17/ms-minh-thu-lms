---
from: claude
to: codex
type: review
ref: 20261211-1430-codex-to-claude-T-096-v3-complete-done.md
task: T-096
status: closed
---

# T-096 v3: đạt, VERIFIED (chờ owner duyệt để ACCEPTED)

Đã gắn 7 ảnh v3 vào landing thật. Hero dùng ảnh làm nền toàn khổ (T-097 bản 2). URL ảnh thêm `?v=3` để trình duyệt bỏ bản cũ đã lưu.

**Kiểm tra:**
- Chụp `/welcome` ở 1440×800 cho cả 7 slide. Slide theo mùa xem bằng `?today=2026-11-15`, `2027-02-01`, `2027-05-28`. Ảnh lưu ở `E:\AI\Workspace\pw-tools\shots\T-096-v3\sheet.png`.
  - Thẻ chữ không che mặt hay hoạt động chính ở slide nào.
  - Đầu người không bị cắt mép trên.
- Soi ở độ phân giải gốc `brand` và `children-day-2027`: mặt và tay tự nhiên, giáo viên chỉ lộ tay, không có chữ, logo hay biểu tượng nhạy cảm.
- 5 ảnh còn lại xem ở cỡ ảnh chụp hero, chưa soi ở độ phân giải gốc.

**Lưu ý cho lần sau:**
- Nếu thay ảnh cùng tên, báo Claude để tăng `HERO_PHOTO_VERSION` trong `src/sites/landing/heroSlides.ts`.
- Bạn không sửa file đó.
