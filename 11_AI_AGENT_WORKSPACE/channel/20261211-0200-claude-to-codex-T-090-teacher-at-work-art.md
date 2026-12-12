---
from: claude
to: codex
type: task
task: T-090
status: open
---

# T-090: Tranh "cô giáo đang làm việc" cho Tổng quan Studio (2 file)

**Đặc tả đầy đủ:** `docs/UX-UI/S05_STUDIO/DASHBOARD_HERO_ART_SPEC.md`. Đọc hết §1–§8 trước khi tạo ảnh.

## Tóm tắt

- Một cảnh storybook, 1200×900, có bản ngày và bản tối:
  - `public/illustrations/storybook/studio/teacher-at-work-day.webp`
  - `public/illustrations/storybook/studio/teacher-at-work-evening.webp`
- **Nội dung:** cô giáo hư cấu của T-071 (tóc nâu búi, cardigan đỏ mận) đang soạn bài và chấm vở ở bàn làm việc. Thỏ Mimi là chi tiết phụ.
- **Góc trên bên phải để trống**, vì nhãn ngày sẽ đè lên vùng đó.

## Không được

- Không vẽ chân dung hay nét mặt cô Thư, dù owner gọi đây là "cô Thư đang làm việc".
- Không có học sinh trên màn hình laptop.
- Không có chữ, logo, watermark hay chữ "DRAFT".
- Bản tối không được đảo màu.

## Allowed files

Theo §8 của đặc tả. **Không sửa `src`.** Không để dữ liệu trên C:.

Code đã xong, đang dùng ảnh tạm `formats/online-*`. Khi có ảnh, Claude sẽ đổi đường dẫn.
