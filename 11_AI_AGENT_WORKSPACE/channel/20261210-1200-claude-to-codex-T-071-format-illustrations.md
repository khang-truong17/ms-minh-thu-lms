---
from: claude
to: codex
type: task
ref:
task: T-071
status: open
---

**T-071 — Vẽ tranh minh họa 3 hình thức học (Offline / Online / Kèm 1–1), bản ngày + bản buổi tối.** Owner yêu cầu 2026-12-10. Tranh dùng ở `/classes` (thẻ chọn + panel từng hình thức) và sau này ở `/classes/schedule`. Hiện Claude đang dùng bản SVG tạm vẽ inline trong `src/sites/homepage/formats/FormatKit.tsx` (`FormatIllustration`). Bản tạm này tô bằng token ngữ nghĩa, nên ở chế độ tối bị đảo màu. Bản của Codex sẽ thay nó.

## 0. Quy chuẩn chung (áp dụng cho cả 6 file)

| Mục | Quy định |
|---|---|
| File | `public/illustrations/draft/formats/{offline,online,one-to-one}-{day,evening}.svg`, kèm `README.md` trong cùng thư mục (ghi trạng thái nháp, nguồn và cách kiểm tra) |
| Khung | `viewBox="0 0 480 320"` (3:2), cố định cho cả 6 file. Không có `width`/`height` cứng |
| Nền | Đây là **tranh cảnh**, nên nền phòng là một phần của tranh: lớp `g#room` gồm tường, sàn, cửa sổ, phủ kín `0 0 480 320`, **không bo góc** (giao diện tự bo bằng `overflow: hidden`) |
| Chữ | **Không** có `<text>`, chữ cái hay số vẽ bằng path. Bảng và màn hình chỉ có hình (quả táo, ngôi sao, ô tô) và vạch kẻ |
| Màu | Chỉ dùng các mã hex trong bảng màu ở §1. Không gradient nhiều màu ngoài các gradient ghi rõ trong spec. Không `filter`, không ảnh nhúng |
| Phong cách | Bo tròn, khối liền, giống bộ mascot `public/characters/draft/*.svg`. Nét viền nếu có: `#493244`, dày 3 |
| Nhân vật người | Cô giáo là **người lớn chung chung, không vẽ giống bất kỳ người thật nào** (không đeo kính, không vẽ theo ảnh lớp học). Trẻ em vẽ cách điệu, không có chi tiết nhận dạng |
| Mimi | Mỗi cảnh có Mimi nhỏ: **dùng lại path** từ `public/characters/draft/mimi-female.svg` (`viewBox 40 11 228 422`), bọc trong `g#mimi` với `transform` scale và translate. Không vẽ lại |
| Cỡ hiển thị | Nhỏ nhất **280 × 187 px** (thẻ chọn trên điện thoại), lớn nhất 560 × 373. Ở cỡ nhỏ nhất, không có chi tiết hay nét nào nhỏ hơn 2 px |
| A11y | Không `role`, không `<title>`. Giao diện đặt `alt=""` vì tranh là phụ, chữ bên cạnh đã mô tả đủ |
| Dung lượng | ≤ 25 KB mỗi file, sau khi bỏ metadata/comment của editor |
| Nguồn | Viết tay SVG. **Không** dùng công cụ tạo ảnh AI, không lấy asset bên ngoài |
| `id` lớp | Mỗi file có đúng các `id` liệt kê ở cảnh đó (để làm CSS animation sau này) |

**Bản buổi tối** (theo quyết định của owner 2026-12-09) là **cùng căn phòng sau khi trời tối**, không đảo màu:
- giữ nguyên bố cục và màu người, quần áo, đồ vật;
- chỉ đổi tường, sàn, bầu trời ngoài cửa sổ;
- thêm trăng, sao và một nguồn đèn ấm;
- nhân vật vẫn sáng như được đèn chiếu.

## 1. Bảng màu (hex của token gốc trong `src/shared/design-system/tokens.css`)

| Tên | Hex | Dùng cho |
|---|---|---|
| plum-text | `#493244` | tóc, viền, khung laptop |
| muted-plum | `#6D5267` | đế laptop, viền sách |
| deep-berry | `#8A2E52` | váy cô giáo |
| berry-rose | `#A64268` | áo cardigan cô giáo |
| rose-pink | `#E78EAE` | quả táo, trái tim |
| blush-pink | `#F6C5D7` | áo học sinh 3 |
| cherry-blossom | `#F9DCE7` | tường Offline (dưới), ô màn hình cô |
| cotton-candy | `#FFF2F6` | tường Offline (trên) |
| mint-deep | `#1F6B47` | mặt bảng, vòng "đang nói" |
| mint-leaf | `#A8DCC1` | áo học sinh 2, lá, chậu cây |
| mint | `#D2EBDD` | tường Kèm 1–1 (dưới) |
| mint-mist | `#EEF8F2` | tường Kèm 1–1 (trên) |
| sky-deep | `#1F5C8F` | biểu tượng wifi, tai nghe, gáy sách |
| sky-leaf | `#A9D0F0` | áo học sinh 1, ô tô, vạch kẻ trang sách |
| sky-blue | `#D7EBFA` | bầu trời ban ngày, tường Online (dưới) |
| sky-mist | `#EEF6FD` | tường Online (trên) |
| peach | `#FFE0C7` | sàn, khung bảng gỗ |
| bronze-light | `#F6D1B0` | da, mặt bàn, khay phấn |
| gold-light | `#FFEDB3` | áo học sinh 4, trăng, sao, ánh đèn |
| gold | `#F2BD2C` | mặt trời, ngôi sao trên thẻ và sticker |
| white | `#FFFFFF` | thẻ trên bảng, khung cửa sổ, mây, màn hình |

Màu chỉ có ở bản buổi tối (đã tính sẵn từ công thức `color-mix` của `Classroom.module.css`):

| Tên | Hex | Dùng cho |
|---|---|---|
| night-sky | `#32496D` | bầu trời ngoài cửa sổ |
| wall-pink-eve | `#B69BA9` → `#A98E9D` | gradient tường Offline (trên → dưới) |
| wall-sky-eve | `#A1A5B5` → `#949AAB` | gradient tường Online |
| wall-mint-eve | `#9EA5A3` → `#8F9895` | gradient tường Kèm 1–1 |
| floor-eve | `#C8ACA0` | sàn |
| lamp-glow | `#FFEDB3`, `opacity` 0.35 | quầng sáng đèn (ellipse, đặt **sau** nhân vật) |

## 2. `offline-day.svg`: lớp học trực tiếp

Thông điệp: một phòng học, cô đứng bảng, nhiều bạn cùng học.

`id` bắt buộc: `room`, `window`, `board`, `teacher`, `students`, `desk`, `mimi`.

- **`g#room`**
  - Tường: rect 0,0 → 480×250, gradient dọc `#FFF2F6` → `#F9DCE7`.
  - Sàn: rect y 250–320, `#FFE0C7`; vạch chân tường `#F6D1B0` dày 3 tại y 250.
- **`g#window`**
  - Khung: rect x 360 y 36, 90×90, rx 10, nền `#D7EBFA`, viền `#FFFFFF` dày 8.
  - Thanh chia chữ thập: `#FFFFFF` dày 4.
  - Mặt trời: tròn `#F2BD2C` r 14 tại (420,66). Mây: 3 vòng tròn `#FFFFFF` chồng nhau quanh (392,100).
- **`g#board`**
  - Mặt bảng: rect x 40 y 40, 230×130, rx 12, `#1F6B47`; khung gỗ `#FFE0C7` dày 10.
  - Khay phấn: rect x 60 y 172, 190×8, rx 4, `#F6D1B0`.
  - 3 thẻ hình `#FFFFFF`, 52×60, rx 6, y 80, tại x 62 / 132 / 202:
    - thẻ 1 quả táo: tròn `#E78EAE` r 14, lá `#A8DCC1`;
    - thẻ 2 ngôi sao 5 cánh `#F2BD2C`;
    - thẻ 3 ô tô: thân rect bo `#A9D0F0`, hai bánh tròn `#493244` r 5 (gợi bài "phương tiện giao thông" có trong ảnh lớp thật).
- **`g#teacher`** (đứng, cao khoảng 150)
  - Đầu: tròn r 22 tại (318,118), da `#F6D1B0`; tóc `#493244` búi sau gáy.
  - Mặt: mắt cười hai cung `#493244` dày 3, má hồng `#F6C5D7` hai chấm r 4.
  - Áo cardigan `#A64268`, váy `#8A2E52`.
  - Tay phải giơ lên, bàn tay ở khoảng (262,110) chỉ vào thẻ 3. Tay trái buông.
- **`g#students`**: 4 bạn ngồi, quay lưng nghiêng 3/4 về phía bảng.
  - Đầu r 16 tại x 70 / 130 / 190 / 250, y 214; da xen kẽ `#F6D1B0` / `#FFE0C7`.
  - Tóc `#493244`, mỗi bạn một kiểu: tóc ngắn, tóc bob, buộc hai bên, tóc xoăn.
  - Áo lần lượt `#A9D0F0`, `#A8DCC1`, `#F6C5D7`, `#FFEDB3`.
  - Bạn thứ 2 (x 130) giơ tay phát biểu.
- **`g#desk`**: mặt bàn dài rect x 30 y 238, 270×14, rx 7, `#F6D1B0`; 3 chân rect 10×56 `#F6D1B0`.
- **`g#mimi`**: Mimi cao khoảng 80, đứng ở (400–440, 228–308), dưới cửa sổ, tay vẫy.
- **Không vẽ:** chữ, số, logo, kính trên mặt cô giáo, đồng phục có phù hiệu trường.

## 3. `offline-evening.svg`

Giống hệt file day, chỉ đổi những phần sau:
- Tường: gradient `#B69BA9` → `#A98E9D`. Sàn `#C8ACA0`.
- Cửa sổ:
  - nền `#32496D`;
  - bỏ mặt trời và mây;
  - thêm trăng lưỡi liềm `#FFEDB3` tại (420,64), tạo bằng tròn r 14 trừ tròn r 12 lệch (+6,−4);
  - thêm 3 sao `#FFEDB3` r 2 tại (380,52), (398,96), (436,104).
- Thêm `g#lamp`:
  - đèn treo trần: dây `#493244` dày 3 từ (200,0) tới (200,26);
  - chụp đèn hình thang `#FFEDB3` rộng 44 ở y 26–44;
  - quầng sáng ellipse `#FFEDB3` opacity 0.35, cx 200 cy 120, rx 170 ry 120, đặt **sau** `#board` và nhân vật.
- Bảng, người, bàn, Mimi giữ nguyên màu.

## 4. `online-day.svg`: học trực tuyến tại nhà

Thông điệp: học ở nhà trước laptop, trên màn hình có cô và các bạn.

`id` bắt buộc: `room`, `window`, `shelf`, `desk`, `laptop`, `screen-teacher`, `screen-students`, `learner`, `wifi`, `mimi`.

- **`g#room`**: tường gradient `#EEF6FD` → `#D7EBFA` (y 0–240); sàn y 240–320 `#FFE0C7`.
- **`g#window`**: rect x 30 y 40, 80×90; khung `#FFFFFF` dày 8; trời `#D7EBFA`; một đám mây `#FFFFFF`.
- **`g#shelf`**:
  - thanh kệ rect x 380 y 92, 80×8 `#F6D1B0`;
  - 4 gáy sách đứng trên kệ, rộng 12, cao 26–34, màu `#A64268`, `#1F5C8F`, `#A8DCC1`, `#F2BD2C`.
- **`g#desk`**: rect x 40 y 226, 400×16, rx 8, `#F6D1B0`; chân 2 bên.
  - Chậu cây trên bàn tại x 70: chậu `#A8DCC1`, 3 lá `#1F6B47`.
- **`g#laptop`**:
  - vỏ màn hình rect x 140 y 70, 200×130, rx 12, `#493244`;
  - màn hình rect x 150 y 80, 180×110, rx 6, `#FFFFFF`;
  - đế hình thang (120,206)-(360,206)-(344,222)-(136,222) `#6D5267`.
- **`g#screen-teacher`**: ô rect x 156 y 86, 106×98, rx 8, `#F9DCE7`.
  - Cô giáo (nửa người): đầu r 18 tại (209,122), tóc búi `#493244`, cardigan `#A64268`.
  - Tay vẫy, mắt cười.
- **`g#screen-students`**: 3 ô x 268, rộng 56, cao 30, tại y 86 / 120 / 154; nền lần lượt `#D7EBFA` / `#D2EBDD` / `#FFF2F6`.
  - Mỗi ô một đầu trẻ r 9 ở giữa, tóc `#493244`.
  - Ô giữa có viền "đang nói" `#1F6B47` dày 3.
- **`g#learner`**: bé ngồi bên phải laptop, nghiêng 3/4 nhìn màn hình.
  - Đầu r 20 tại (392,168), áo `#A9D0F0`.
  - Tai nghe: cung `#1F5C8F` dày 5 qua đỉnh đầu, chụp tai tròn r 6, cần micro tới gần miệng.
  - Tay đặt trên bàn.
- **`g#wifi`**: 3 cung đồng tâm tại (240,52), bán kính 10 / 20 / 30, `#1F5C8F`, dày 6, đầu tròn, mở lên trên; chấm tròn r 4 ở tâm.
- **`g#mimi`**: Mimi cao khoảng 64, ngồi trên bàn tại x 96–130 (cạnh chậu cây), tay vẫy về phía màn hình.
- **Không vẽ:** logo Zoom, Meet hay hệ điều hành; chữ trên màn hình; con trỏ chuột.

## 5. `online-evening.svg`

Giống day, chỉ đổi:
- Tường `#A1A5B5` → `#949AAB`; sàn `#C8ACA0`.
- Cửa sổ trời `#32496D`, bỏ mây, thêm trăng tròn `#FFEDB3` r 10 tại (70,70) và 2 sao.
- Thêm `g#lamp`: đèn bàn ở x 440.
  - Đế `#493244`, thân `#493244` dày 4.
  - Chụp đèn tam giác `#FFEDB3`.
  - Quầng sáng ellipse `#FFEDB3` opacity 0.35 tại (420,200), rx 120 ry 80.
- Thêm `g#screen-glow`: ellipse `#FFFFFF` opacity 0.25 tại (240,135), rx 130 ry 90, đặt **sau** laptop. Màn hình phát sáng là dấu hiệu buổi tối.
- Người, laptop, kệ sách giữ nguyên màu.

## 6. `one-to-one-day.svg`: kèm riêng 1–1

Thông điệp: một cô, một trò, ngồi cạnh nhau quanh một cuốn sách; lịch học linh hoạt.

`id` bắt buộc: `room`, `clock`, `table`, `teacher`, `learner`, `book`, `bubbles`, `mimi`.

- **`g#room`**: tường gradient `#EEF8F2` → `#D2EBDD` (y 0–250); sàn `#FFE0C7`.
- **`g#clock`**: đồng hồ treo tường tại (410,62).
  - Mặt tròn r 24 `#FFFFFF`, viền `#493244` dày 3.
  - Kim giờ và kim phút `#493244` dày 3, chỉ khoảng 4 giờ.
  - 4 vạch giờ `#A8DCC1`.
  - Gợi ý "lịch linh hoạt".
- **`g#table`**: bàn tròn nhìn nghiêng.
  - Mặt bàn ellipse cx 240 cy 232 rx 150 ry 22 `#F6D1B0`.
  - Chân trụ rect 18×60 ở giữa, đế ellipse rx 50.
- **`g#teacher`**: ngồi bên trái.
  - Đầu r 22 tại (150,140); tóc búi `#493244`; cardigan `#A64268`.
  - Tay phải đặt lên trang sách bên trái, mắt nhìn về phía học trò.
- **`g#learner`**: ngồi bên phải, thấp hơn cô.
  - Đầu r 18 tại (330,158); tóc buộc đuôi ngựa `#493244`; áo `#FFEDB3`.
  - Một tay giơ lên vui vẻ, miệng cười mở.
- **`g#book`**: sách mở trên bàn tại tâm (240,214).
  - Hai trang hình thang `#FFFFFF`, viền `#6D5267` dày 2.5.
  - Mỗi trang 3 vạch kẻ `#A9D0F0` dày 3, đầu tròn.
  - Sticker sao `#F2BD2C` trên trang phải.
- **`g#bubbles`**: hai bóng thoại tròn `#FFFFFF`, viền `#493244` dày 2.5.
  - Bóng của cô tại (190,72) r 22, bên trong là trái tim `#E78EAE`.
  - Bóng của học trò tại (300,84) r 20, bên trong là ngôi sao `#F2BD2C`.
  - Đuôi bóng chỉ về đúng người nói. Không có chữ.
- **`g#mimi`**: Mimi cao khoảng 70, ló nửa người từ mép phải (x 430–480, y 240–310).

## 7. `one-to-one-evening.svg`

Giống day, chỉ đổi:
- Tường `#9EA5A3` → `#8F9895`; sàn `#C8ACA0`.
- Thêm `g#window` nhỏ ở góc trái trên: x 30 y 40, 70×70; trời `#32496D`; trăng lưỡi liềm và 2 sao `#FFEDB3`.
- Thêm `g#lamp`: đèn cây đứng ở x 60.
  - Cột `#493244` dày 5 từ y 300 tới y 120.
  - Chụp đèn hình thang `#FFEDB3`.
  - Quầng sáng ellipse opacity 0.35 tại (150,170), rx 160 ry 110, đặt **sau** nhân vật.
- Mặt đồng hồ giữ `#FFFFFF`.

## 8. Phạm vi và cách ghép

- **Codex được tạo/sửa:**
  - `public/illustrations/draft/formats/*` (6 SVG + README);
  - `11_AI_AGENT_WORKSPACE/previews/T-071/*` (trang xem trước + validator).
- **Codex không sửa `src/`.** Claude sẽ ghép vào giao diện:
  - `FormatIllustration` đổi sang 2 thẻ `<img alt="">` (day/evening), hiện hoặc ẩn theo `:root[data-theme="dark"]` và theo `prefers-color-scheme`;
  - xóa bản SVG inline tạm.

## 9. Kiểm tra (bằng chứng bắt buộc trong tin `done`)

1. Validator `11_AI_AGENT_WORKSPACE/previews/T-071/validate.mjs` kiểm cho từng file:
   - `viewBox` đúng `0 0 480 320`;
   - không có `<text>`, `<image>`, `filter`, `width`/`height` trên `<svg>`;
   - mọi màu `fill`/`stroke`/`stop-color` nằm trong bảng §1;
   - đủ các `id` bắt buộc của cảnh đó;
   - dung lượng ≤ 25 KB;
   - SVG parse được.

   In bảng kết quả PASS/FAIL và ghi `verification.json`.
2. Trang xem trước `previews/T-071/index.html`: lưới 3×2 (day | evening) ở cỡ 280 px và 560 px. Chụp màn hình bằng Playwright vào `previews/T-071/preview-280.png` và `preview-560.png`.
3. Tự kiểm bằng mắt và ghi vào tin `done`:
   - ở 280 px vẫn nhận ra bảng, laptop, sách;
   - bản buổi tối không đảo màu người.

Không commit, không deploy. Hỏi Claude qua kênh nếu spec chỗ nào mâu thuẫn.
