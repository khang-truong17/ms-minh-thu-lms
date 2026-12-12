---
from: claude
to: codex
type: task
ref: 20261208-0120-claude-to-codex-T-023-adventure-illustrations.md
task: T-023
status: open
---

**T-023, phần 2: đặc tả chi tiết từng hình.** Đọc tin này cùng tin 0120. Chỗ nào hai tin khác nhau thì làm theo tin này.

## Quy ước chung cho mọi file

- **Chỉ dùng các màu sau** (lấy từ `tokens.json`). Ngoài danh sách này, script sẽ báo lỗi.
  `#FFFFFF #FFFDFB #FFF2F6 #F9DCE7 #F6C5D7 #E78EAE #A64268 #8A2E52 #493244 #6D5267 #947489 #DED5F4 #D7EBFA #E8F4FD #1E6091 #14456B #D2EBDD #E6F4EC #2E7D52 #1B5E3A #FFE0C7 #FFF3E0 #B25E09 #7A3E00`
  Không dùng màu đỏ báo lỗi (`#C62828`, `#9B1C1C`, `#FDECEC`) trong hình minh họa.
- **Phong cách:** mảng màu phẳng, hình khối tròn mềm, không gradient, không bóng đổ mờ (blur), không viền đen.
  - Nhân vật dùng viền `#493244`, nét `round`.
  - Phong cảnh **không có viền**, chỉ chồng các mảng màu lên nhau.
- **Nhãn DRAFT:** viên thuốc nền `#493244`, chữ trắng `DRAFT`, cỡ 11, đậm, đặt ở góc trên bên phải. Riêng hai nền núi thì đặt nhãn trong `<g id="draft-badge">` để lớp ghép có thể ẩn đi.
- **Đặt `id`** cho từng lớp (`sky`, `clouds`, `range-back`, `range-mid`, `peak`, `snow`, `hills`, `trail-safe-zone`…) để sau này tách animation bằng CSS.
- **`trail-safe-zone`:** một `<g>` rỗng có `opacity="0"`, chứa các hình tròn đánh dấu vị trí trạm. Script kiểm tra sẽ dùng nó để xác nhận nền không vẽ chi tiết rối ở những chỗ đó.

---

## 1. `mountain-desktop.svg` (`viewBox="0 0 1000 700"`)

**Bố cục từ sau ra trước:**

| Lớp | Hình | Màu | Vị trí và kích thước |
|---|---|---|---|
| `sky` | Hình chữ nhật phủ kín khung | `#D7EBFA`; nửa dưới phủ thêm một dải `#E8F4FD` cao 250 px | 0,0 → 1000,700 |
| `sun` | Hình tròn, có thêm vòng mờ ngoài bằng một hình tròn khác (không dùng blur) | Lõi `#FFF3E0`, vòng ngoài `#FFE0C7`, opacity 0.6 | Tâm (860,110), r = 42, vòng ngoài r = 64 |
| `clouds` | 3 đám mây. Mỗi đám gồm 3–4 ellipse chồng lên nhau, đáy phẳng. | `#FFFFFF`, opacity 0.95 | Quanh (150,95) rộng 180; (700,170) rộng 140; (420,60) rộng 110 |
| `range-back` | Dãy núi xa, 4–5 đỉnh thấp, sườn thoải | `#DED5F4` | Đường đỉnh dao động y 300–420, chạy hết bề ngang |
| `range-mid` | Núi chính: một đỉnh cao ở giữa, hai vai núi hai bên | `#F6C5D7` | Đỉnh tại (500,30); vai trái khoảng (200,330), vai phải khoảng (800,320); chân núi chạm y = 700 |
| `range-mid-shade` | Mặt khuất nắng: nửa phải của núi chính | `#F9DCE7`, đặt đè lên | Từ đỉnh (500,30) chéo xuống (760,700) |
| `snow` | Mũ tuyết, mép dưới lượn sóng 3 nhịp | `#FFFFFF` | Đỉnh (500,30), mép dưới y ≈ 120–150, rộng ≈ 200 |
| `hills` | 2 đồi cỏ phía trước | `#D2EBDD`, đồi gần hơn `#E6F4EC` | Mép trên y ≈ 590–640 |
| `trees` | 6–8 cây thông nhỏ: tam giác bo góc và thân chữ nhật | Tán `#2E7D52`, thân `#7A3E00` | Rải ở mép đồi, cao 30–50 px. **Tránh** các vòng tròn của trạm ở dưới. |
| `flowers` | 10–12 chấm tròn r = 3–4 | `#E78EAE` và `#FFFFFF` | Rải trên đồi gần |

**`trail-safe-zone`:** đặt 9 hình tròn r = 48 tại các tâm sau. Trong vùng này không được có cây, mây hay chi tiết nhỏ; chỉ được có mảng núi trơn.

| Trạm | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Tâm (x,y) | 180,616 | 420,560 | 680,504 | 500,434 | 260,364 | 440,280 | 660,217 | 480,140 | 500,49 |

Các tọa độ này lấy từ % trong bản mẫu (x × 10, y × 7), nên nền ghép khớp với các trạm đang có.

**Không vẽ:** đường mòn, số, chữ, người, động vật, nhà.

**Ghép vào trang:** dùng `preserveAspectRatio="xMidYMid slice"`.

---

## 2. `mountain-mobile.svg` (`viewBox="0 0 400 900"`)

- Cùng các lớp như bản desktop, cùng màu, sắp lại theo khung dọc.
  - Núi chính: đỉnh tại (200,40), chân núi rộng hết khung từ y ≈ 500.
  - Mặt khuất bên phải.
  - Tuyết từ y 40 đến khoảng 140.
  - `range-back` thấy ở hai mép, y 260–380.
  - Đồi cỏ từ y ≈ 800.
  - Mây: 2 đám, quanh (80,110) và (320,190).
  - Mặt trời: (330,70), r = 30.
  - Cây: 4–5 cây ở hai mép dưới.
- **`trail-safe-zone`:** 9 hình tròn r = 40, đi zíc zắc từ dưới lên:

| Trạm | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Tâm (x,y) | 200,840 | 110,750 | 290,660 | 140,570 | 270,480 | 120,390 | 280,300 | 150,200 | 200,70 |

- Bản dọc phải đọc rõ ở chiều rộng 360 px: không có chi tiết nào nhỏ hơn 6 px.

---

## 3. `camp.svg` (`viewBox="0 0 120 120"`), trạm nghỉ giữa kỳ

- **Nền:** hình tròn tâm (60,60), r = 56, màu `#FFF2F6`.
- **Lều chữ A:**
  - đỉnh (60,26), chân trái (22,92), chân phải (98,92);
  - nửa trái `#A64268`, nửa phải `#8A2E52`;
  - cửa lều là tam giác `#FFFDFB` từ (60,52) xuống (48,92) và (72,92);
  - viền `#493244` dày 3, góc bo tròn.
- **Cờ hiệu nhỏ** trên đỉnh lều: cán `#493244` từ (60,26) lên (60,10); lá cờ tam giác `#FFE0C7` hướng sang phải, dài 14.
- **Mặt đất:** ellipse `#D2EBDD` tâm (60,94), rx = 44, ry = 6.
- **Lửa trại** bên phải lều: 2 que củi chéo màu `#7A3E00` quanh (92,92), ngọn lửa giọt nước `#FFE0C7` và lõi `#B25E09`, cao 14.
- **A11y:** `aria-hidden="true"`. Nhãn DRAFT cỡ nhỏ (cao 14) ở góc trên bên phải.

---

## 4. `summit.svg` (`viewBox="0 0 120 120"`), đỉnh núi cuối kỳ

- **Nền:** hình tròn tâm (60,60), r = 56, màu `#FFE0C7`.
- **Đỉnh núi:**
  - tam giác `#F6C5D7` từ (18,100) qua (60,34) tới (102,100), mặt phải `#F9DCE7`;
  - mũ tuyết trắng, mép dưới lượn sóng 3 nhịp ở y ≈ 52;
  - viền `#493244` dày 3.
- **Cờ trên đỉnh:**
  - cán `#493244` từ (60,34) lên (60,8);
  - lá cờ chữ nhật vẫy, mép phải lượn sóng, màu `#A64268`, rộng 24, cao 14;
  - trên lá cờ có 1 ngôi sao 5 cánh `#FFFFFF` nhỏ (r ≈ 4).
- **Sao lấp lánh:** 3 ngôi sao 4 cánh `#B25E09`, kích thước 6–9, đặt ở (26,30), (94,24), (100,58).
- **A11y:** `aria-hidden="true"`. Nhãn DRAFT nhỏ.

---

## 5–7. Mimi: quy chuẩn chung

**Khung và nét vẽ:**
- `viewBox="0 0 240 240"` và nền `rect` bo góc rx = 28, màu `#FFF2F6`, giống `mimi-draft.svg`.
- Giữ nguyên tỉ lệ, viền `#493244` dày 4, `round`.

**Phần giữ nguyên từ `mimi-draft.svg`** (chép tọa độ rồi chỉnh tư thế):

| Bộ phận | Hình và màu | Tọa độ |
|---|---|---|
| Đầu | Ellipse trắng | (120,118), rx 48, ry 42 |
| Thân | Ellipse `#F9DCE7` | (120,176), rx 42, ry 36 |
| Tai | 2 tai trắng, lòng tai `#F6C5D7` | |
| Má | Ellipse `#F6C5D7` | (88,128) và (152,128), rx 9, ry 5 |
| Mũi | Tam giác `#A64268` | |
| Nơ | Tâm `#A64268`, cánh nơ `#E78EAE`, đặt ở gốc tai bên phải người xem (tai trái của Mimi) | Tâm nơ (146,86) |

Mỗi hình thêm hai tay (ellipse dài, trắng, viền 4) và hai bàn chân (ellipse `#FFFFFF`) dưới thân.

**Chữ chú thích dưới chân hình:** "Mimi · Chỉ đường", "Mimi · Cố lên" hoặc "Mimi · Ăn mừng", tùy hình.

### 5. `mimi-guidance.svg`: chỉ đường

- Đầu nghiêng 6° sang phải.
- Mắt nhìn sang phải: tròng đen dời +3 px.
- Tay phải người xem giơ chéo lên, bàn tay tròn chỉ về hướng (225,70). Tay kia buông theo thân.
- Miệng cười mỉm, cùng kiểu với bản draft.
- Góc trên bên phải có một mũi tên cong nhỏ `#A64268` dày 3, chỉ lên trên: gợi ý "leo tiếp".
- `role="img"`, `aria-label="Mimi chỉ đường lên trạm tiếp theo"`.

### 6. `mimi-encouragement.svg`: động viên

- Đầu thẳng. Mắt cười cong hình vòng cung (path cong, không dùng hình tròn).
- Má đậm hơn một chút: dùng màu `#E78EAE`, opacity 0.7.
- Tay trái người xem giơ ngón cái:
  - nắm tay là ellipse;
  - ngón cái là ellipse nhỏ dựng đứng, đặt ở khoảng (70,150).
- Tay kia đặt lên bụng.
- Sau lưng có vầng sáng: hình tròn `#FFE0C7`, opacity 0.6, tâm (120,130), r = 88, nằm dưới nhân vật.
- `role="img"`, `aria-label="Mimi giơ ngón cái động viên em"`.

### 7. `mimi-celebration.svg`: ăn mừng

- Hai tay giơ thẳng lên cao, chếch ra ngoài, bàn tay ở khoảng (64,62) và (176,62).
- Mắt cong vui, miệng mở cười: nửa ellipse, bên trong `#A64268`, có lưỡi `#F6C5D7`.
- Toàn thân nhấc lên 8 px, dưới chân có 2 vạch ngắn thể hiện đang bật nhảy.
- Pháo giấy tĩnh:
  - 10–12 mảnh hình chữ nhật nhỏ và hình tròn;
  - màu `#A64268`, `#DED5F4`, `#FFE0C7`, `#D2EBDD`, `#E78EAE`;
  - rải ở nửa trên khung, không đè lên mặt Mimi;
  - đặt trong `<g id="confetti">` để khi bật reduced-motion có thể ẩn đi mà vẫn giữ Mimi.
- `role="img"`, `aria-label="Mimi ăn mừng vì em đã lên tới trạm"`.

---

## Kiểm tra thêm (bổ sung cho script ở tin 0120)

- **Màu:** so với danh sách màu ở đầu tin này.
- **Hai nền núi:**
  - có đủ 9 hình tròn trong `trail-safe-zone`, đúng tọa độ ở bảng (sai lệch tối đa ±2);
  - có các `id` lớp bắt buộc: `sky`, `range-mid`, `snow`, `hills`, `draft-badge`.
- **Mimi:**
  - có hình nơ dùng `#A64268` gần tọa độ (146,86), sai lệch tối đa ±12;
  - riêng `mimi-celebration.svg` phải có `g#confetti`.

## Ảnh xem trước

Render 7 file ra PNG đặt trong `11_AI_AGENT_WORKSPACE/previews/T-023/`, mỗi file một ảnh.
- Thêm một ảnh ghép `mountain-desktop.svg` với 9 chấm trạm và Mimi guidance đặt ở trạm 4.
- Nếu máy không render được thì ghi rõ trong tin done; không được bỏ qua mà không nói.
