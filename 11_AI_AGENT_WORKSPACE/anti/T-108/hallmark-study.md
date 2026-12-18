# Hallmark Study — Chẩn đoán & Tái cấu trúc 5 chương (T-108)

- **Trước khi sửa:** 14 khối cùng trọng lượng xếp dọc trên một nền trắng, H1 nhỏ hơn `/programs`, "Nhìn nhanh" tách rời hero, học phí + lớp + khai giảng bị xé lẻ, khối cảm nhận rỗng ở Kids/THCS, 3 trang thiếu màu nhận diện riêng (`pink` / `mint` / `sky`).
- **Sau khi tái cấu trúc (5 chương, nền xen kẽ page / tone chương trình):**
  1. **Hero chia đôi + dải 4 thông tin:** Chữ trái (`H1` cùng `clamp` với `/programs`), tranh `PROGRAM_ART` phải (~46%, không cắt), dải 4 thông tin + `SampleDataBadge` ngay trong hero.
  2. **Thanh mục lục dính (`in-page nav`):** `Học gì · Lớp & học phí · Ở lớp · Hỏi đáp` (`IntersectionObserver` tô mục đang xem, cuộn ngang trên mobile).
  3. **Chương 1 — Hành trình học (`#hoc-gi`):** Gộp "Con sẽ học gì" + "Đặt trong chuẩn chung" (đường lộ trình cấp độ + 3 unit/module + kết quả ✓ + nguồn).
  4. **Chương 2 — Lớp & học phí (`#lop-hoc-phi`):** Cột trái là lớp đang mở (lọc `Tất cả / Offline / Online / 1-1`), cột phải là thẻ tóm tắt `position: sticky` (học phí từng hình thức, giá/buổi, khai giảng gần nhất, 1 CTA chính).
  5. **Chương 3 — Ở lớp & ở nhà (`#o-lop`):** Mosaic 1 ảnh lớn + 2 ảnh nhỏ (Kids), 4 ô theo dõi, ẩn khối cảm nhận rỗng (chỉ giữ link).
  6. **Chương 4 — Bắt đầu & Hỏi đáp (`#hoi-dap`):** Stepper 3 bước ngang (chỉ giữ link gọi điện, bỏ CTA lặp), FAQ 2 cột desktop, "Chương trình khác" dùng `.twoLayerCard` thống nhất với `/programs`, kết bằng `ClosingCta`.
