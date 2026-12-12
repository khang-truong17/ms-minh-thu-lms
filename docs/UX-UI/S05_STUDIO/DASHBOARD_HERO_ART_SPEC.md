# DASHBOARD_HERO_ART_SPEC — Tranh "cô giáo đang làm việc" cho Tổng quan Studio (T-090, Codex)

## 1. Ảnh dùng ở đâu

- **Trang:** `/studio`, thẻ tranh lớn bên trái của hàng đầu tiên. Bố cục theo ảnh mẫu owner gửi ngày 2026-12-11: một thẻ tranh, bên phải là lưới 2×2 ô số liệu.
- **Code:** đã xong ở `src/sites/teacher/dashboard/DashboardHero.tsx`. Hiện đang dùng tạm `formats/online-{day,evening}.webp`. Khi có ảnh mới, Claude chỉ cần đổi 2 đường dẫn trong `SCENE`.
- **Khung hiển thị:**
  - Máy tính: khoảng 600×500, `object-fit: cover`.
  - Dưới 1180px: tỉ lệ 16:9, phủ hết chiều ngang.
  - Góc trên bên phải luôn có một **nhãn ngày** đè lên, cỡ khoảng 240×64px ở 1440px. Đây là vị trí của khối thời tiết trong ảnh mẫu.

## 2. Trung thực (bắt buộc, giống ILLUSTRATION_BATCH_2_SPEC §1.1)

- **Không vẽ chân dung cô Thư.** Owner gọi đây là "cô Thư đang làm việc", nhưng ảnh dùng **nhân vật cô giáo hư cấu đã duyệt ở T-071**: tóc nâu búi, áo cardigan đỏ mận, chân váy nâu. Xem `public/illustrations/storybook/teacher-encouraging.webp` và `teacher-phone.webp`. Không lấy nét mặt của người thật, không dùng ảnh của owner.
- Không có chữ đọc được, logo, thương hiệu (laptop, sách, cốc), watermark hay chữ "DRAFT".
- Màn hình laptop chỉ có mảng màu, ví dụ ô slide hoặc lưới thẻ. **Không có học sinh trên màn hình**, để ảnh không giống cảnh lớp `formats/online-day.webp`.
- Không có biểu tượng chính trị, tôn giáo hay quân sự.

## 3. Nội dung cảnh

**Ý chính:** buổi chiều, cô giáo ngồi ở bàn làm việc trong góc phòng ấm áp, **đang soạn bài và chấm bài** trước giờ lên lớp. Cảnh bình yên và tập trung, giống "hậu trường" của một cô giáo dạy tiếng Anh.

- **Cô giáo** ngồi ở phần **trái và giữa khung**, quay ba phần tư về phía laptop, tay cầm bút đánh dấu trên một xấp vở. Vẻ mặt mỉm cười nhẹ, tập trung.
- **Trên bàn gỗ sáng:**
  - một laptop mở (màn hình chỉ có mảng màu hồng và mint);
  - xấp vở bài tập, có vài tờ note dán màu hồng, mint và vàng, không có chữ;
  - một cốc trà có hoa văn xanh;
  - hộp bút;
  - 3–4 thẻ flashcard chỉ có hình (quả táo, ngôi sao, ô tô), giống bộ storybook.
- **Thỏ Mimi** (thỏ trắng, nơ hồng) ngồi ở mép bàn bên phải, đang ôm một cuốn sách nhỏ. Chỉ là chi tiết phụ, không chiếm quá 10% khung.
- **Nền:** kệ sách và chậu cây treo, giống phòng trong `formats/online-day.webp`. Có một bảng ghim nhỏ trên tường với vài thẻ màu, không có chữ.
- **Góc trên bên phải phải giữ yên:** chỉ là tường hoặc cửa sổ trơn, không có chi tiết quan trọng, vì nhãn ngày sẽ đè lên vùng khoảng 35% chiều ngang × 20% chiều cao.

## 4. Phong cách

- Đúng bộ storybook đã duyệt (§1.2 của ILLUSTRATION_BATCH_2_SPEC): màu nước cổ điển, ấm; nét truyện thiếu nhi, mắt tròn, má hồng; nền giấy kem.
- Đặt cạnh `formats/online-day.webp` thì phải trông như cùng một cuốn sách.
- **Bảng màu:** kem, hồng phấn, mint, gỗ sáng, điểm nhấn đỏ mận. Không dùng màu neon.

## 5. Hai bản

| File | Ánh sáng |
|---|---|
| `public/illustrations/storybook/studio/teacher-at-work-day.webp` | Chiều muộn, nắng ấm vàng qua cửa sổ bên trái |
| `public/illustrations/storybook/studio/teacher-at-work-evening.webp` | **Cùng bố cục**, buổi tối: đèn bàn ấm bật sáng, cửa sổ xanh đêm có trăng hoặc sao, màn hình laptop tỏa sáng nhẹ. **Không đảo màu** (dark mode là cảnh buổi tối) |

## 6. Định dạng

- 1200×900 (4:3), WebP chất lượng khoảng 80, tối đa 200 KB mỗi file. Phủ kín khung, không bo góc, không nền trong suốt.
- **Vùng an toàn:** cô giáo và tay cầm bút nằm trong 70% giữa khung theo chiều ngang, vì trang cắt ảnh về 16:9 hoặc khoảng 6:5.
- Bản gốc lưu ở `E:\AI\Workspace\elms-generated-images\T-090\`. **Không lưu file trên C:** (dùng junction như ở T-071). Không ghi vào `public/illustrations/draft/`.

## 7. Bằng chứng trong tin `done`

1. Đường dẫn 2 file, kích thước pixel, dung lượng.
2. Ảnh xem trước đặt cạnh `formats/online-day.webp` để so phong cách, lưu ở `11_AI_AGENT_WORKSPACE/previews/T-090/`.
3. Ảnh cắt 16:9 và 6:5 cho thấy cô giáo không bị cắt mất.
4. Xác nhận từng mục của §2 (không chân dung người thật, không chữ, không logo).

## 8. Allowed files

- `public/illustrations/storybook/studio/teacher-at-work-{day,evening}.webp`
- `public/illustrations/storybook/README.md` (thêm 2 dòng mô tả)
- `11_AI_AGENT_WORKSPACE/previews/T-090/**`

**Không sửa `src`.**
