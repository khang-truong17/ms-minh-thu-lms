# Tham chiếu thiết kế & hiệu ứng cho khối "Dẫn đầu" (T-103 D-70)

## 1. `curated-design` (`search_sections`)
1. **Craft 3 — Bento, Features** (`https://curated.design/sections/149/`, site `https://www.craft.do/v3`)
   - *Học được:* Nhịp chia 2 tầng rõ ràng (ô nổi bật kích thước lớn hơn kết hợp bảng lưới gọn), bảng màu pastel dịu giữ độ tương phản cao trên nền sáng.
2. **Cap — Reviews, Bento** (`https://curated.design/sections/23/`, site `https://cap.so/`)
   - *Học được:* Thẻ bo tròn có avatar tròn + tên + nhãn phụ đặt gọn gàng, khoảng thở thoáng và ranh giới rõ giữa các khối trong cùng một thẻ.
3. **Cap — Features** (`https://curated.design/sections/22/`, site `https://cap.so/`)
   - *Học được:* Viền mảnh kết hợp khoảng trắng rộng giúp điểm nhấn nổi bật mà không cần đổ bóng nặng hay nhiều màu chói.
4. **Los York Studio — Hero** (`https://curated.design/sections/158/`, site `https://losyork.tv/`)
   - *Học được:* Phân cấp cỡ chữ rõ rệt giữa nhãn/tên và con số trung tâm (`tabular-nums`), không rải nhiều badge thừa.

## 2. `21st` (`find`)
1. **Leaderboard Podium** (`https://21st.dev/@trophyso/components/leaderboard-podium`, id `13057`)
   - *Học được:* Cấu trúc avatar tròn có huy hiệu `Crown` (lucide-react) gắn ở góc dưới/trên viền avatar, kết hợp tên và điểm `tabular-nums`. Khi viết lại cho MS. MINH THƯ: bỏ cột bậc 2/3 và bỏ số hạng 1/2/3 theo D-69/D-70, chỉ dùng bố cục avatar + vương miện cho khối "Dẫn đầu" / "Đồng dẫn đầu".
2. **Highlight Card** (`https://21st.dev/@lavikatiyar/components/card-5`, id `7635`) & **Card Spotlight** (`https://21st.dev/@manuarora700/components/card-spotlight`, id `986`)
   - *Học được:* Dùng một khung nhấn tách biệt ở đầu với con số điểm cỡ lớn (`2xl` display) và nhãn phân loại rõ ràng. Viết lại hoàn toàn bằng CSS Modules + semantic tokens, không Tailwind.

## 3. `originkit` (`search` + `fetch`)
- **Beam Sweep** (`https://www.originkit.dev/components/beam-sweep`) & **Shine Card** (`https://www.originkit.dev/components/shine-card`)
  - *Học được:* Nguyên lý tách lớp lõi sáng (`core`) và quầng dịu (`halo`) chạy dọc góc nghiêng qua bề mặt thẻ. Bản gốc dùng WebGL (`<canvas>`); để giữ hiệu năng và tuân thủ quy tắc không thêm dependency/WebGL trên trang chủ, viết lại thành vệt sáng CSS `@keyframes spotlightSheen` (`linear-gradient(110deg, transparent, rgba(255,255,255,0.45), transparent)`), chạy đúng 1 lần `800ms`, tắt hoàn toàn khi `prefers-reduced-motion: reduce`.

## 4. `threeui`
- **Ghi chú:** `threeui` không có trong danh sách MCP được nạp ở phiên làm việc này (`<mcp_servers>`), và quy tắc review cũng cấm đưa Three.js/WebGL vào trang chủ; biểu tượng vương miện dùng `Crown` từ `lucide-react` kết hợp viền vàng `--color-primitive-gold` và `box-shadow` CSS.

---

## Vòng 3 — Tham chiếu Bento Grid bất đối xứng (D-71)

### `curated-design` (`search_sections`, `type: "bento"`)
1. **Adora — Features Bento** (`https://curated.design/sections/99/`, `https://www.adora.so/`)
   - *Học được:* Tiêu đề cỡ lớn (`oversized`) dẫn dắt trực tiếp vào lưới bento sáng màu, các thẻ có chiều cao/nhịp thở cân đối thay vì đều tăm tắp.
2. **Osome — Bento** (`https://curated.design/sections/1956/`, `https://osome.com/`)
   - *Học được:* Phối màu pastel dịu trên lưới bất đối xứng vẫn giữ độ tương phản chữ cao nhờ nền thẻ sáng và viền phân tách rõ.
3. **Swapsmore — Bento** (`https://curated.design/sections/2067/`, `https://swapsmore.com/`)
   - *Học được:* Ghép thẻ rộng (feature) cùng thẻ phụ gọn trên cùng một hàng để mắt có điểm neo đầu tiên ngay khi cuộn tới.
4. **Stripe — Bento** (`https://curated.design/sections/1831/`, `https://stripe.com/en-nl`)
   - *Học được:* Kết hợp các ô số liệu nổi bật với các khối nội dung có tỷ lệ cột khác nhau (7/5, 4/4/4) tạo nhịp đọc tự nhiên.

### `21st` (`find`)
- **Bento Grid** (`https://21st.dev/@lavikatiyar/components/bento-grid`, id `9205`) & **Bento Grid** (`https://21st.dev/@my/components/bento-grid`, id `47373`)
  - *Học được:* Hàng đầu chia `7 + 5` (thẻ feature rộng ngang + thẻ phụ cao bằng), hàng sau chia `4 + 4 + 4`, giữ thứ tự DOM khớp hoàn toàn thứ tự nhìn (không dùng `grid-auto-flow: dense`). Viết lại hoàn toàn bằng CSS Grid 12 cột (desktop) / 6 cột (tablet) / 1 cột (mobile) trong `HonorBoard.module.css`, không Tailwind.
