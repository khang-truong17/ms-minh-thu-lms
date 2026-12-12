# Bộ minh họa truyện tranh chibi

Theo ảnh tham chiếu và các yêu cầu trực tiếp của Owner: nét truyện tranh mềm, mắt tròn có hồn, màu ấm hoài cổ, chất giấy, biểu cảm đa dạng. Dùng built-in Imagegen; đây là minh họa AI với nhân vật hư cấu, không phải ảnh cô giáo/học sinh thật. Artwork chưa được Owner duyệt.

## Bộ mới

6 asset rời: teacher-encouraging, student-thinking, student-proud, mimi-surprised, study-kit, reward-medal. Có PNG gốc và WebP với alpha. Mép tranh có màu và độ trong suốt mềm kiểu màu nước, cần xem trên nền đích trước khi ghép. Mimi đã sửa lỗi thừa tai, bản chọn có đúng2 tai.

6 cảnh trong manifest tham chiếu file formats/: offline/online day+evening chọn bảnstorybook-v4, one-to-one-day chọnstorybook-v3 và evening-v4. Bản cũ không xóa, chỉ dùng danh sách chọn trong manifest để tránh lấy nhầm draft.

Manifest chứa kích thước, đường dẫn, dung lượng và diễn cảm. WebP xuất quality92, cùng kích thước; alpha của6 cutout được so byte-for-byte với PNG. Các filescene3:2. Không tự gán một phiên bản huy hiệu raster này cho30 luật/bậc của bộ SVG cũ.

## Xem và bàn giao

11_AI_AGENT_WORKSPACE/previews/storybook-assets/index.html có12 bản xem và linkPNG/WebP, hoạt động offline bằng đường dẫn tương đối. assets-contact-sheet.png vàclassroom-scenes-contact-sheet.png cùng thư mục. prompts.json lưu prompt chính xác từng kết quả chọn; verification.json/SHA256.json ghi bằng chứng.

Chưa thay src hoặc đường dẫnSVG hiện tại. Khi được duyệt, Claude chọn file trong manifest để ghép. Alt có nghĩa phải đặt ở nơi dùng; nếu tranh thuần trang trí và đã có tên/mô tả bên cạnh thì alt rỗng. Tên nhân vật chỉ mô tả vai trò, không tuyên bố là chân dung người thật.

## Lưu trữ

Ảnh tạo mới ghi vật lý trên E:/AI/Workspace/elms-generated-images/01a24fd9-6631-76a2-82b0-0bb5acc96eff. Đường dẫn generated_images cũ trong home chỉ là NTFS junction trỏ sangE:, đã bảo toàn ảnh gốc và kiểmhash trước khi chuyển. PNG/WebP được chép vào dự án trênE:; không cần ngoại lệ lưu dữ liệu ảnh trênC:.
