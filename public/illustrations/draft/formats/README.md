# T-071 · Tranh ba hình thức học

Bản nháp chờ Claude review, không phải ảnh người thật. SVG viết tay theo tin1200 và chỉnh cỡ nhỏ tin1210 ngày10-12-2026; không công cụ tạo ảnh AI, không asset ngoài.

## Các file

- offline-day.svg / offline-evening.svg: cô ở bảng, bốn học sinh, thẻ táo/sao/ô tô.
- online-day.svg / online-evening.svg: laptop có cô và ba ô bạn học, bé đeo tai nghe, kệ sách và cây.
- one-to-one-day.svg / one-to-one-evening.svg: cô và một học trò cùng sách mở, đồng hồ và bóng thoại hình.

Khung chung viewBox0 0 480 320, không width/height trên svg. Nền phòng phủ đầy khung, không bo góc; giao diện bo ngoài. Không chữ, số, logo, kính hay đặc điểm nhận dạng người thật. Tối là cùng phòng sau khi trời tối; chỉ tường/sàn/cửa sổ đổi màu và thêm đèn, không đảo màu nhân vật hay đồ vật.

Mỗi cảnh dùng đúng các group id của spec. Có thêm id tiện ích wall-paint trong defs cho gradient tường, không phải lớp animation. Khi inline nhiều tranh phải prefix cả group id, gradient id và url tham chiếu. Qua img giao diện dùng alt rỗng, đặt nội dung mô tả bằng chữ bên cạnh.

## Tái sử dụng Mimi và cỡ nhỏ

Mimi lấy nguyên các path từ public/characters/draft/mimi-female.svg. Bỏ id con để tránh trùng id lớp, giữ hình, fill và path d. Chỉ tăng stroke-width theo tin1210: Offline cao80, scale80/422, stroke19; Online cao64, stroke24; Kèm1–1 cao70, stroke22. Không dùng vector-effect, không bỏ stroke chi tiết.

Tất cả stroke khác trong spec2,5 hoặc3 tăng lên4; sao đêm r2 tăng lên4. Nét4 ở cỡ280 tương đương2,33px. Validator tính stroke/radius sau scale tích lũy với ngưỡng3,5 đơn vị; kiểm từng phần tử và in vi phạm. Theo xác nhận Claude tin1215: chỉ nút nơ Mimi được tăng radius r11 thành r19 (Offline), r24 (Online), r22 (Kèm1–1), giữ nguyên tâm và fill để đủ radius sau scale. Không còn vi phạm minimum detail trong validator.

## Kiểm tra và ghép

Chạy `node 11_AI_AGENT_WORKSPACE/previews/T-071/validate.mjs --self-test`. Validator dùng Python3/ElementTree để parse XML, không cài dependency. Kiểm khung, màu spec, size≤25KB, đúng semantic group ids, gradient nội bộ, không text/image/filter/role, Mimi path không đổi, ngày/tối giữ nguyên các group người và vật, minimum detail.

Trang preview: 11_AI_AGENT_WORKSPACE/previews/T-071/index.html?size=280 hoặc size=560. Cặp hình theo hàng, ngày trái/tối phải. Ảnh chụp browser preview-280.png và preview-560.png khi đã kiểm xong; không dùng ảnh render riêng để thay cho kiểm trên browser.

Không sửa src. Claude ghép FormatIllustration bằng2 thẻ img day/evening theo theme, bỏ SVG inline tạm. Các tranh không chứa logic đổi theme hay chuyển động.


## Chỉnh phong cách theo Owner

Owner nhắc trực tiếp trong lượt này: hình phải theo hoạt hình chibi, không giống tranh vector giao diện web. Đã thay toàn bộ người trong cảnh bằng đầu lớn, thân ngắn tròn, tóc có lọn cong, tay mitten và biểu cảm cười. Các dáng người là nhân vật hư cấu, không dựa ảnh cô giáo hoặc học sinh thật. Giữ palette, nội dung học tập và layer ids để Claude ghép không đổi API. Source SVG là định dạng kỹ thuật, không phải yêu cầu dùng thẩm mỹ infographic.
