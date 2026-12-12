# Bộ asset hiệu ứng

8 SVG trang trí trong suốt; danh sách, kích thước và thời lượng trong `manifest.json`. SVG tĩnh không chứa script hoặc animation. Dùng `alt=""` khi đặt trong img.

`asset-motion.css` cung cấp một lượt nhún/vẫy tay và xuất hiện/trôi hạt. Chỉ thêm `is-running` vào `.asset-motion` sau thao tác hoặc sự kiện học tập; thêm `is-paused` để tạm dừng, bỏ lớp này để tiếp tục. Thời lượng tối đa 1,2 giây, không lặp. Bỏ rồi thêm lại `is-running` để chạy lại. `.motion-mascot` bao hình; `.motion-wave` vẫy tay phải của Mimi; `.motion-float` dùng cho hiệu ứng trôi.

Muốn animate từng bộ phận phải inline SVG tin cậy từ kho này, giữ `data-part`/`data-fx-piece` và thêm tiền tố riêng cho id khi dùng nhiều bản. SVG qua img chỉ animate được cả hình. Không inline dữ liệu SVG tải lên từ người dùng.

CSS tự tắt animation khi hệ điều hành yêu cầu reduced-motion. Có thể đặt `data-reduced-motion="true"` ở stage cho lựa chọn trong ứng dụng. Giữ hình tĩnh và nội dung phản hồi bằng chữ; không dùng hiệu ứng làm tín hiệu duy nhất. Không bật trong lúc thi.

Demo tự chứa: `11_AI_AGENT_WORKSPACE/previews/T-023/owner-style/motion-lab.html`. Chưa tích hợp logic kích hoạt vào LMS; phần đó thuộc task giao diện của Anti. Artwork chờ duyệt D-18.


## T-055 · Ngọn lửa chuỗi tuần

`streak-flame.svg` là asset riêng thêm theo D-48; 8 overlay cũ vẫn ở manifest.json, còn flame có metadata trong `EFFECT_ASSETS["streak-flame"]` và mục riêng của validator (khác cơ chế particle cũ).

- viewBox `0 0 120 150`, gốc biến hình **(60,140)** (đáy giữa); dùng transform-origin tương ứng 50% 93,333% nếu box bám viewBox, không dùng 50%100%.
- Đúng4 nhóm theo thứ tự: `flame-outer`, `flame-mid`, `flame-core`, `embers`. Gồm một path mỗi lớp thân và3 circle đốm lửa.
- Fill flame `#F2803A`, flameHot `#FFC94A`, goldLight `#FFEDB3`; ngoài plum nét4, đốm viền flameDeep nét2. Không mặt/gradient/filter/animation/script.
- Metadata width120, height150, durationMs1200. Asset tĩnh; Claude thay path tạm trong StreakFlame.tsx và giữ CSS/reduced-motion/role=status của T-056. Khi dán React có thể thay hex bằng token tương ứng và giữ id/className của từng nhóm.
- Preview 48/96/160px trên nền sáng/tối: `11_AI_AGENT_WORKSPACE/previews/T-053-ornate/flame-light-dark-48-96-160.png`. Đây là kiểm hình tĩnh, chưa xác nhận component React đã thay path.
