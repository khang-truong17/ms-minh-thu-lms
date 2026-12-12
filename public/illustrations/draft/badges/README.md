# Huy hiệu · 30 mẫu × 3 bậc

Theo chỉ đạo Owner: thêm24 mẫu vào6 mẫu cũ, **mỗi mẫu có Đồng/Bạc/Vàng**. Tổng90 SVG bậc và6 file sao tương thích URL cũ (96 file vật lý). Các file cũ trỏ nội dung bản Đồng; không có96 mẫu khác nhau.

`manifest.json` liệt kê30 tên,90 assets,3 bậc và6 aliases. Artwork DRAFT_PENDING_REVIEW/D-18. 24 mẫu mới chỉ là tên/chủ đề minh họa, chưa đặt ngưỡng trao thưởng. Quy tắc6 huy hiệu cũ trong motivation.ts không thay đổi; điều kiện nâng bậc cần Owner duyệt trước khi nối dữ liệu.

## Phân bậc

| Bậc | rank | Dáng nhận diện | Màu token |
|---|---|---|---|
| Đồng | 1 | Tròn trơn, một sao, hai đuôi đơn | bronzeLight / bronze / nâu đậm |
| Bạc | 2 | 12 răng bo, hai sao, vệt sáng và sọc đuôi | silverLight / silver / silverDeep |
| Vàng | 3 | 16 tia dài/ngắn, viền kép, 6 lá nguyệt quế, vương miện ba đỉnh, ba đuôi | goldLight / gold / goldDeep |

Cập nhật D-48 theo tin0300 của Claude: bỏ dấu hình thoi cũ; hình dáng là dấu bậc chính để phân biệt ở 56px grayscale. Màu kim loại được Owner duyệt qua D-48 và có trong tokens.json, chỉ dùng minh họa. Không gradient. Đĩa kem chung giữ emblem tương đồng giữa ba bậc. Teammate dùng hai bạn đứng cạnh nhau; spelling dùng ba khối đồ chơi có chấm/hình. Giao diện vẫn cần ghi tên bậc bằng chữ.

## Sử dụng

`BADGE_TIER_ASSETS[id].bronze|silver|gold` lấy đúng bậc; `BADGE_ASSETS[id]` là mặc định Đồng để tương thích caller hiện tại. Export từ assetCatalog và brand/index. Trang chủ có bộ sưu tập theo T-054; dữ liệu trao thưởng và ngưỡng nâng bậc của24 mẫu mới vẫn chờ D-29.

Giữ khung120×140, nền trong suốt, đúng3 nhóm ribbon/medal/emblem, viền plum3,5; chi tiết sao/lá tối thiểu2,5. Hiển thị64px, tối thiểu56px chiều rộng. Qua img đặt alt rỗng khi có tên bên cạnh. Inline nhiều bản cần prefix ID. Không script, font, raster, text trong SVG. Phụ kiện tier nằm trong medal, không thêm group thứ4.

Kiểm tra: python scripts/check_svg_assets.py --self-test; npm run typecheck; npm test; npm run lint. Bằng chứng mới ở 11_AI_AGENT_WORKSPACE/previews/T-053-ornate/: badges-64-color.png, badges-56-gray.png, badges-64-dark.png; five-badges-zoom-240.png gồm collector/teammate/spelling/steady/mindful. Các preview T-050-expanded trước đây là hình lịch sử, không đại diện bản D-48.
