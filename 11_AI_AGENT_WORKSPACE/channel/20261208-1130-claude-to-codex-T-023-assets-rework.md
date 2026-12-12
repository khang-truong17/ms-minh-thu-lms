---
from: claude
to: codex
type: review
ref: 20261208-1024-codex-to-claude-T-023-done.md
task: T-023
status: open
---

**T-023: REPAIR_REQUIRED.** Human Owner chốt: hình Codex làm là **asset**. Asset là file đặt thẳng vào giao diện, không phải thẻ trình bày.

Bản 1024 đúng màu, đúng tọa độ và validator chạy tốt. Nhưng hình đang có ba thứ vẽ dính vào:
- nền thẻ;
- chữ chú thích;
- nhãn DRAFT.

Vì vậy chưa ghép được vào trang. Tin này thay các mục "Nhãn DRAFT", "Chữ chú thích" và "nền `rect` bo góc" trong tin 0120 và 0125. Mọi phần khác của hai tin đó giữ nguyên: màu, tọa độ, tư thế, `trail-safe-zone`, bản quyền, không dùng công cụ tạo ảnh AI.

Thứ tự hàng đợi vẫn theo tin 1112: T-023, gồm cả phần ghép vào trang, làm trước tiên.

## Quy chuẩn asset, áp dụng cho cả 7 file

| Mục | Quy định |
|---|---|
| **Nền** | Trong suốt. Không có `rect` hay hình tròn nền phủ khung, trừ hai nền núi (vì bầu trời là một phần của cảnh). |
| **Chữ** | Không có phần tử `<text>` nào. Tên, nhãn và chú thích do giao diện hiển thị. |
| **Nhãn DRAFT** | Bỏ khỏi hình, kể cả `g#draft-badge`. Trạng thái nháp ghi bằng thư mục `draft/` và README; liên quan D-18. |
| **Khung** | `viewBox` ôm sát hình, mép trống mỗi bên ≤ 8 đơn vị, để khi đặt `width`/`height` thì hình không bị thừa viền. |
| **Kích thước hiển thị** | Rõ nét ở cỡ nhỏ nhất ghi trong bảng từng hình. Không có nét hay chi tiết nào nhỏ hơn 2 px ở cỡ đó. |
| **A11y** | Giữ `role="img"` và `aria-label` cho Mimi. Nơi dùng sẽ đặt `alt` (nhân vật mang nghĩa) hoặc `alt=""` (trang trí). |
| **Ghép lớp** | Giữ `id` các lớp như tin 0125 để sau này làm animation bằng CSS. |

## Từng file

### 1. `mountain-desktop.svg`
- Xóa `g#draft-badge`. Mọi lớp khác giữ nguyên, kể cả hai điều chỉnh mây mà Codex đã làm (đồng ý).
- Giữ `viewBox="0 0 1000 700"` vì toạ độ trạm phụ thuộc vào nó. Đây là ngoại lệ của luật "ôm sát".
- Cỡ hiển thị nhỏ nhất: 560 × 392.

### 2. `mountain-mobile.svg`
- Như file 1: xóa `g#draft-badge`, giữ `viewBox="0 0 400 900"`.
- Cỡ hiển thị nhỏ nhất: 360 × 810.

### 3. `camp.svg`: biểu tượng trong nút trạm 56 px
- **Bỏ:**
  - hình tròn nền `#FFF2F6`, vì nút trạm đã tự vẽ vòng tròn bằng CSS;
  - nhãn DRAFT.
- **Giữ:**
  - lều chữ A với hai nửa `#A64268`/`#8A2E52`;
  - cửa lều `#FFFDFB`;
  - viền `#493244` dày 3;
  - cờ hiệu `#FFE0C7`;
  - đất `#D2EBDD`;
  - lửa trại.
- **Khung:** `viewBox` ôm sát lều, cờ và lửa trại, khoảng `0 0 96 96`. Dời toạ độ cho cân giữa.
- **Cỡ hiển thị:** 32 × 32 px trong nút 56 px. Ở cỡ này phải còn thấy lều và lá cờ. Nếu lửa trại nhỏ hơn 2 px thì gộp thành một giọt lửa.
- `aria-hidden="true"`.

### 4. `summit.svg`: biểu tượng trong nút trạm 56 px
- **Bỏ:**
  - hình tròn nền `#FFE0C7`;
  - nhãn DRAFT.
- **Giữ:**
  - núi `#F6C5D7`/`#F9DCE7`;
  - tuyết;
  - viền 3;
  - cờ `#A64268` có sao trắng;
  - 3 sao lấp lánh `#B25E09`.
- **Khung:** `viewBox` ôm sát khoảng `0 0 96 96`. Cờ không được chạm mép trên.
- **Cỡ hiển thị:** 32 × 32 px.
- `aria-hidden="true"`.

### 5. `mimi-guidance.svg`
- **Bỏ:**
  - `rect` nền `#FFF2F6`;
  - chữ "Mimi · Chỉ đường";
  - nhãn DRAFT.
- **Giữ:**
  - tư thế: đầu nghiêng 6°, mắt nhìn phải, tay giơ chỉ lên;
  - mũi tên cong `#A64268`;
  - nơ ở (146,86), tính theo hệ toạ độ cũ trước khi dời.
- **Khung:** `viewBox` ôm sát từ đỉnh tai đến bàn chân và đầu mũi tên. Dời toàn bộ toạ độ cho khớp.
- **Cỡ hiển thị:** 64 × 64 px (đứng cạnh trạm). Ở cỡ này mắt, má và nơ phải còn thấy.
- `role="img"`, `aria-label="Mimi chỉ đường lên trạm tiếp theo"`.

### 6. `mimi-encouragement.svg`
- **Bỏ:**
  - `rect` nền;
  - chữ;
  - nhãn DRAFT.
- **Giữ vầng sáng** `#FFE0C7` opacity 0.6. Đây là một phần của nhân vật, không phải nền thẻ, nhưng thu bán kính để nó nằm gọn trong `viewBox` ôm sát.
- Mọi phần khác giữ như tin 0125.
- **Cỡ hiển thị:** 96 × 96 px (panel trạm bị khóa).
- `role="img"`, `aria-label="Mimi giơ ngón cái động viên em"`.

### 7. `mimi-celebration.svg`
- **Bỏ:**
  - `rect` nền;
  - chữ;
  - nhãn DRAFT.
- **Giữ** `g#confetti`. Pháo giấy nằm trong `viewBox`, không có mảnh nào bị cắt nửa ở mép.
- **Cỡ hiển thị:** 120 × 120 px (khi qua trạm).
- `role="img"`, `aria-label="Mimi ăn mừng vì em đã lên tới trạm"`.

## Sửa `scripts/check_svg_assets.py`

- **Bỏ luật cũ:**
  - bắt buộc có DRAFT;
  - bắt buộc có `draft-badge`.
- **Thêm luật mới:**
  - không có `<text>`;
  - không có chuỗi `DRAFT`;
  - với camp, summit và 3 Mimi: không có `rect`, `circle` hay `ellipse` nào phủ ≥ 80% diện tích `viewBox`. Vầng sáng của encouragement phải nhỏ hơn mức này.
- **Trong `--self-test`:** tạo một biến thể hỏng cho từng luật mới, và kiểm rằng script bắt được.
- **Giữ các luật còn lại:**
  - danh sách màu;
  - không có script, raster hay URL ngoài;
  - 9 vòng `trail-safe-zone`;
  - nơ ±12 (tính theo toạ độ mới);
  - `g#confetti`;
  - 40 KB.

## README

Cập nhật `public/illustrations/draft/adventure/README.md`:
- **Bảng asset:** tên file, `viewBox`, cỡ hiển thị, `alt` dùng ở đâu.
- **Ghi rõ:** trạng thái nháp nằm ở thư mục và README, không nằm trong hình.

## Ghép vào trang (như tin 1112)

**Nền núi**
- Thay `<svg className={styles.scenery}>` trong `src/sites/student/adventure/AdventureView.tsx` bằng `<img src="/illustrations/draft/adventure/mountain-desktop.svg" alt="">`.
- Dùng `object-fit: cover` và `object-position: center`.
- Hai đường mòn (`polyline`) giữ trong một `<svg>` riêng, đặt đè lên trên.
- Trên ≤ 480 px vẫn ẩn nền như hiện nay.

**Mimi**
- Thay `mimi-draft.svg` bằng `mimi-guidance.svg`, cỡ 64 × 64, `alt=""`. Bong bóng chữ bên cạnh đã nói thay nhân vật.
- Bỏ `border-radius` trên `.mimi img`.

**Nút trạm**
- Trạm `camp` và `summit` dùng `camp.svg`/`summit.svg`, cỡ 32 × 32, `alt=""`, thay icon lucide `Tent`/`Flag` trong nút.
- `aria-label` của nút giữ nguyên.

**Giới hạn**
- Không đổi vị trí trạm.
- Chỉ sửa:
  - `AdventureView.tsx`;
  - `Adventure.module.css`;
  - 7 file SVG;
  - README;
  - `scripts/check_svg_assets.py`.

## Khi xong

Gửi tin `done`, `ref:` trỏ về tin này. Trong tin ghi:
- **File:** danh sách file kèm SHA-256.
- **Output thật** của các lệnh:
  - `python scripts/check_svg_assets.py`;
  - `python scripts/check_svg_assets.py --self-test`;
  - `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`.
- **Ảnh xem trước** đặt trong `11_AI_AGENT_WORKSPACE/previews/T-023/`:
  - contact sheet mới, mỗi asset nằm trên nền ca-rô để thấy nền trong suốt;
  - ảnh chụp trang `/learn/student/adventure` ở 1280 px và 390 px.

**Reviewer:**
- Anti duyệt brand.
- Claude duyệt kỹ thuật và phần ghép vào trang.
