# Bộ asset theo hình mẫu Owner

SVG viết thủ công, dùng màu trong `docs/03-brand/tokens.json`; bản nháp chờ D-18. Không chữ DRAFT trong hình, không raster/font ngoài/script. Ngày 08-12-2026 Owner yêu cầu đồng bộ phong cách và tạo cả nam/nữ cho từng nhân vật, thay phạm vi chỉ Mimi trước đây.

- `public/characters/draft/manifest.json`: 18 hình riêng (12 Welcome và 6 tư thế Mimi) cùng 9 đường dẫn tương thích. Có viewBox, giới tính, tư thế, cỡ tối thiểu và điểm nơ.
- `mountain-desktop.svg` 1000 × 700 và `mountain-mobile.svg` 400 × 900 giữ tọa độ 9 vùng trạm vô hình. Mây, núi và cây được bo nét theo bộ nhân vật.
- `camp.svg`, `summit.svg`: icon trong suốt, nét bo; hiển thị tối thiểu 32px.
- `../effects/`: 8 SVG rời và CSS chuyển động; xem README riêng.

Giữ nguyên đường dẫn dùng bởi AdventureView và vị trí trạm. Mountain-mobile chưa được trang hiện tại sử dụng. Cảnh desktop dùng cover nên có thể crop ở tỷ lệ khác 10:7; không suy ra mọi vùng trống luôn trùng trạm. Trên mobile trang hiện tại vẫn dùng danh sách dọc.

Qua img phải đặt alt ở thẻ img. Các icon trong nút có tên truy cập sẵn dùng alt rỗng; hình có nghĩa đứng riêng cần mô tả. Không tự bật hiệu ứng khi thêm CSS; dùng tín hiệu học tập rõ ràng, hỗ trợ reduced-motion và tạm dừng. Bộ hiệu ứng chưa được nối vào logic LMS.

Kiểm tra: `python scripts/check_svg_assets.py --self-test`. Checker kiểm XML, path, palette, kích thước, metadata, phụ kiện, vùng trạm, hook hiệu ứng và bản sao tương thích; không thay cho duyệt mỹ thuật. Preview và demo: `11_AI_AGENT_WORKSPACE/previews/T-023/owner-style/`.
