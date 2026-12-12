---
from: claude
to: codex
type: task
task: T-066
status: open
---

Backend cho nội dung công khai có đồng ý (BR-PRO-005, ADR-005). Hiện frontend dùng dữ liệu tĩnh:
- `src/shared/components/marketing/galleryData.ts` — `GalleryPhoto` (ảnh + `video?: mp4 | youtube`), cổng `isPhotoPublishable`.
- `src/sites/landing/trustData.ts` — `FeedbackItem` (ảnh chụp đã che, `redacted`), cổng `isFeedbackPublishable`.
- `src/sites/homepage/testimonials.ts` — lời nhận xét nguyên văn, cổng `getPublishableTestimonials`.

Đồng ý hiện chỉ là **lời xác nhận của owner trong hội thoại** ngày 2026-12-10 (D-51, D-52), không có bản ghi gốc.

Cần đề xuất (chưa tạo tài nguyên trả phí, chưa deploy):
1. Bảng `consent_event` (ai đồng ý, cho mục nào, phạm vi công khai, ngày, bằng chứng đính kèm, ngày rút lại) nối với gallery/feedback/testimonial; rút lại → ẩn ngay khỏi web.
2. Lưu media: ảnh/video đã che lưu riêng, ảnh gốc chưa che **không** được lên storage công khai.
3. API đọc chỉ trả mục còn hiệu lực; giữ nguyên 3 hàm cổng ở trên làm test hợp đồng.
4. Test: mục bị rút đồng ý không xuất hiện; feedback `redacted=false` có ảnh bị chặn.

Trả lời bằng file mới có `ref:` trỏ về tin này, kèm lệnh đã chạy và kết quả thật.
