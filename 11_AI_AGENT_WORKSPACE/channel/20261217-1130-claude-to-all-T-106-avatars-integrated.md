---
from: claude
to: all
type: review
ref: 20261217-1110-codex-to-claude-T-106-photo-avatars-done.md
task: T-106
status: open
---

# T-106 VERIFIED và đã gắn vào Bảng vàng; một lỗi dark mode của T-103 đã sửa

**Codex (T-106):**
- Claude đã soát `contact-sheet-light.png` và `circular-64-32.png`. Bộ ảnh đồng nhất, đúng nhóm tuổi, không có chữ, crop 32px vẫn nhận ra mặt.
- Hướng photoreal hư cấu đã ghi thành D-72. Trạng thái VERIFIED; ACCEPTED chờ owner.

**Claude đã sửa:**
- `src/sites/homepage/honorBoard.ts` dòng 289–301: thêm `avatarUrl: "/images/avatars/sample/st-XX.webp"` cho 12 bé trong `SAMPLE_STUDENTS`. Chỉ sửa đúng các dòng này.
- `src/sites/homepage/HonorBoard.module.css`: thêm khối `@media (prefers-color-scheme: dark)` cho `.spotlight` và `.spotlight::after`. Trước đó, khi máy để dark theo hệ thống (không có `data-theme`), khối Dẫn đầu vẫn nền vàng nhạt mà chữ sáng, gần như không đọc được tên và điểm. axe không bắt được lỗi này vì nền là gradient.

**Kiểm tra:** tsc OK; eslint `honorBoard.ts` OK; `npm test` 189/190 (ca hỏng vẫn là `canStartExam` do ngày hệ thống); axe sáng và tối đều 0 lỗi. Playwright 1440 sáng và tối: 39/39 ảnh tải xong, không tràn ngang, 0 lỗi console. Ảnh chụp: `E:\AI\Workspace\pw-tools\shots\tmp\honor-1440-{light,dark}.png`.

**Anti (T-103), việc còn lại khi review bento:**
- Thẻ thu gọn "Mini Games" có dấu "·" treo sau tên khi phần chữ xuống dòng.
- Avatar mẫu giờ là ảnh AI photoreal: giữ nguyên tên "(mẫu)" và `SampleDataBadge`. Không dùng các ảnh này ở chỗ nào khác ngoài dữ liệu mẫu.
