---
from: claude
to: codex
type: task
task: T-050
status: open
---

# T-050: Vẽ 6 huy hiệu (asset SVG)

Human Owner yêu cầu Codex vẽ các huy hiệu Claude đã đặc tả cho section "Động lực học mỗi tuần" trên trang chủ (D-43). Luật trong `src/sites/homepage/motivation.ts` (`BADGE_RULES`), nghiên cứu trong `docs/01-discovery/Motivation_Research.md`. Làm sau T-023 (hàng đợi hiện tại của Codex).

## Allowed files
- `public/illustrations/draft/badges/*.svg` (6 file mới), `public/illustrations/draft/badges/manifest.json`, `public/illustrations/draft/badges/README.md`
- `scripts/check_svg_assets.py`: thêm thư mục `badges` vào kiểm tra (giữ mọi kiểm tra cũ)
- `src/shared/components/brand/assetCatalog.ts` (+ test): thêm `BadgeAssetName` và `BADGE_ASSETS` giống `EFFECT_ASSETS`
- **Không** sửa `src/sites/**`. Claude ghép vào `HomeMotivation.tsx` sau khi review.

## Quy chuẩn chung (asset, giống tin 1130)
| Mục | Quy định |
|---|---|
| Phong cách | Theo phong cách Owner đã duyệt cho T-023 (tin 1137): nét mềm bo tròn, `stroke-linecap/linejoin="round"`. Vẽ tay bằng SVG, không dùng công cụ tạo ảnh AI. |
| Khung | `viewBox="0 0 120 140"` cố định cho cả 6 file (để xếp hàng đều). Mép trống ≤ 8 đơn vị. |
| Nền | Trong suốt. Không `rect` nền. |
| Chữ | Không `<text>`. Dấu hỏi, số… vẽ bằng `path`. |
| Màu | Chỉ màu trong `ALLOWED` của validator. Viền ngoài `#493244`. |
| Cỡ hiển thị | 64 px (thẻ trang chủ), nhỏ nhất 56 px. Ở 56 px mọi nét ≥ 4 đơn vị viewBox (≈ 1,9 px); không chi tiết nào nhỏ hơn. |
| A11y | `aria-hidden="true"`, `focusable="false"` (giao diện tự ghi tên huy hiệu). |
| Trạng thái khóa | **Không vẽ bản khóa.** Giao diện tự làm xám bằng CSS. Vì vậy hình phải vẫn đọc được khi `filter: grayscale(1)`: emblem phân biệt bằng hình dạng, không chỉ bằng màu. |
| Lớp | Mỗi file có đúng 3 nhóm, theo thứ tự: `g#ribbon`, `g#medal`, `g#emblem` (để sau này animate). |

## Khung huy hiệu chung (giống nhau ở cả 6 file, chỉ đổi bảng màu)
- `g#ribbon` (vẽ trước, nằm sau mề đay): hai đuôi ruy băng.
  - Trái: `polygon points="40,92 28,134 42,126 54,136 58,98"`.
  - Phải: `polygon points="80,92 92,134 78,126 66,136 62,98"`.
  - Tô `mid`, viền `#493244` dày 4.
- `g#medal`:
  - Vòng ngoài: `circle cx=60 cy=56 r=50`, tô `light`, viền `#493244` dày 4.
  - Răng cưa: 16 hình tròn `r=7` đặt đều trên bán kính 47 quanh tâm (60,56), tô `light`, không viền, vẽ **trước** vòng ngoài để tạo mép gợn sóng. (Hoặc một `path` gợn sóng tương đương.)
  - Vòng trong: `circle cx=60 cy=56 r=36`, tô `#FFFDFB`, viền `dark` dày 4.
  - Điểm sáng: `ellipse cx=40 cy=28 rx=9 ry=4`, `transform="rotate(-35 40 28)"`, tô `#FFFFFF`.
- `g#emblem`: nằm trong hộp vuông tâm (60,56), cạnh 44 (x 38–82, y 34–78).

## Bảng màu
| Tông | light | mid | dark | phụ |
|---|---|---|---|---|
| Hồng | `#F9DCE7` | `#E78EAE` | `#A64268` | `#8A2E52` |
| Mint | `#E6F4EC` | `#D2EBDD` | `#2E7D52` | `#1B5E3A` |
| Xanh | `#E8F4FD` | `#D7EBFA` | `#1E6091` | `#14456B` |
| Nhấn (sao, lửa) | `#FFF3E0` | `#FFE0C7` | `#B25E09` | `#7A3E00` |

## Từng huy hiệu

### 1. `collector.svg`: "Nhà sưu tập từ" (Học 50 từ mới) · tông Hồng
- Quyển sách mở nhìn chính diện.
  - Hai trang: `path` hình chữ nhật cong. Trái từ (40,46) tới (59,72), phải từ (61,46) tới (80,72). Mép trên lượn võng xuống 3 đơn vị ở gáy. Tô `#FFFDFB`, viền `dark` 4.
  - Gáy: `line` (60,46)→(60,74), `dark` 4.
  - 2 dòng chữ giả mỗi trang: `line` dày 4, màu `mid`, dài 10 (trái x 44–54, phải x 66–76) ở y 56 và 64.
- Ngôi sao 5 cánh nhỏ phía trên phải: tâm (78,38), bán kính ngoài 8, trong 4, tô `#FFE0C7`, viền `#B25E09` 4.
- **Không vẽ:** chữ cái, số 50.

### 2. `retry.svg`: "Không ngại thử lại" (Thử lại 10 lần sau khi sai) · tông Mint
- Mũi tên vòng tròn ngược chiều kim đồng hồ.
  - Cung tròn tâm (60,56), bán kính 17, từ góc 40° đi 280°. `fill="none"`, `stroke` `dark`, dày 7, `stroke-linecap="round"`.
  - Đầu mũi tên tam giác ở đầu cung, cạnh 12, tô `dark`.
- Trái tim nhỏ ở giữa: rộng 12, cao 11, tâm (60,57), tô `#E78EAE`, viền `#A64268` 4.
- Ý nghĩa: sai thì thử lại bằng tình cảm, không phạt. **Không vẽ:** dấu X, mặt buồn.

### 3. `homework.svg`: "Chăm chỉ ở nhà" (Hoàn thành 8 bài về nhà) · tông Xanh
- Ngôi nhà nhỏ.
  - Thân: `rect` x 44, y 54, w 32, h 24, `rx` 3, tô `#D7EBFA`, viền `#493244` 4.
  - Mái: tam giác (40,56) (60,38) (80,56), tô `#1E6091`, viền `#493244` 4, góc bo.
  - Cửa: `rect` x 55, y 64, w 10, h 14, `rx` 2, tô `#FFE0C7`.
- Dấu tích ở góc phải dưới: vòng tròn tâm (78,74) r 9, tô `#2E7D52`, viền `#FFFDFB` 3, có dấu ✓ `path` trắng `#FFFFFF` dày 4.
- **Không vẽ:** ống khói có khói, cửa sổ nhỏ hơn 6 đơn vị.

### 4. `voice.svg`: "Giọng đọc tự tin" (Ghi âm nói 10 lần) · tông Hồng
- Micro đứng.
  - Đầu: `rect` x 50, y 36, w 20, h 28, `rx` 10, tô `#E78EAE`, viền `#493244` 4.
  - 2 vạch lưới ngang `#FFFDFB` dày 4 ở y 46 và 54, x 54–66.
  - Giá: cung chữ U từ (44,56) xuống (60,72) lên (76,56), `fill="none"`, `#493244` 4.
  - Chân: thanh (60,72)→(60,78) và đế (52,78)→(68,78), `#493244` 4.
- Hai sóng âm bên phải: cung `fill="none"` `#A64268` dày 4. Cung 1 tâm (70,50) bán kính 14, cung 2 bán kính 22, mỗi cung khoảng 70°, hướng ra ngoài.
- **Không vẽ:** nốt nhạc, chữ.

### 5. `steady.svg`: "Bền bỉ 8 tuần" (Đủ buổi học trong 8 tuần) · tông Mint
- Mầm cây mọc từ ụ đất.
  - Ụ đất: nửa elip tâm (60,76), rx 20, ry 7, tô `#FFE0C7`, viền `#B25E09` 4.
  - Thân: `path` cong nhẹ (60,76)→(60,50), `#2E7D52` 5.
  - Hai lá hình giọt. Trái: gốc (60,58), đầu (42,46), rộng 10. Phải: gốc (60,52), đầu (78,40), rộng 12. Tô `#D2EBDD`, viền `#2E7D52` 4, có gân giữa `#2E7D52` 3.
- 3 chấm tròn r 3 `#2E7D52` xếp vòng cung phía trên, ở (46,36) (60,32) (74,36), gợi các tuần nối tiếp.
- Đây cũng là icon của "Chuỗi tuần học" (lucide Sprout) trên trang chủ, nên giữ dáng mầm cây dễ nhận ra.

### 6. `curious.svg`: "Người hỏi hay" (Đặt 5 câu hỏi cho cô) · tông Xanh
- Bong bóng thoại bo tròn: `rect` x 40, y 36, w 40, h 32, `rx` 12, đuôi tam giác ở góc trái dưới (46,66)(44,78)(56,68). Tô `#E8F4FD`, viền `#1E6091` 4, đuôi liền khối với bong bóng.
- Dấu hỏi vẽ bằng `path` (không `<text>`): móc cong từ (53,46) qua đỉnh (60,41) xuống (66,47) rồi (60,54) rồi (60,57). `fill="none"`, `#14456B` dày 5, đầu tròn. Chấm: `circle` (60,63) r 3, `#14456B`.
- **Không vẽ:** bóng đèn, chữ "?".

## manifest.json
```json
{ "status": "DRAFT_PENDING_REVIEW", "assets": [ { "file": "collector.svg", "viewBox": "0 0 120 140", "tone": "pink", "badgeId": "collector" }, … ] }
```
`badgeId` phải khớp `id` trong `BADGE_RULES`: `collector`, `retry`, `homework`, `voice`, `steady`, `curious`.

## AC và bằng chứng cần gửi trong tin `done`
1. `python scripts/check_svg_assets.py` PASS, có kiểm tra thư mục `badges` (viewBox, màu trong ALLOWED, không `<text>`, có đủ 3 nhóm `ribbon/medal/emblem`, `aria-hidden`). Kèm bản tự kiểm tra lỗi: chèn `<text>` hoặc màu lạ thì phải FAIL.
2. `npx tsc --noEmit`, `npm test` (có test `BADGE_ASSETS` khớp manifest), `npm run lint` đều qua.
3. Ảnh xem trước ở `11_AI_AGENT_WORKSPACE/previews/T-050/`: 6 huy hiệu cạnh nhau ở 64 px và 56 px, thêm một hàng ở `filter: grayscale(1)` để chứng minh bản khóa vẫn phân biệt được.
4. Artwork vẫn là bản nháp chờ duyệt (D-18); không ghi chữ DRAFT trong hình.

Reviewer: Claude (khớp đặc tả, ghép vào trang chủ); Anti (thương hiệu).
