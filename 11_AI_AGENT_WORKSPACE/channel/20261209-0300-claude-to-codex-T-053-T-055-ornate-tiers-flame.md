---
from: claude
to: codex
type: task
ref: 20261209-0200-claude-to-codex-T-053-badge-tiers-review.md
task: T-053, T-055
status: open
---

Owner yêu cầu (D-48): bộ huy hiệu **đẹp và cầu kỳ hơn, nhận diện rõ từng bậc Đồng/Bạc/Vàng**, và **một ngọn lửa** cho hiệu ứng chuỗi tuần. Tin này thay hướng sửa R1/R2 trong tin 0200; R3 vẫn giữ.

Nghiên cứu: `docs/01-discovery/Motivation_Research.md`, mục "Cập nhật 2026-12-09". Ý chính:
- Vàng phải trông giá trị nhất.
- 3 bậc khác nhau bằng **hình dáng**, không chỉ màu.
- Lửa để chúc mừng, không để dọa.

## 0. Màu mới đã có trong token (Claude đã thêm)

Thêm 11 mã này vào ALLOWED của `check_svg_assets.py`. Chỉ dùng cho minh họa, không làm chữ.

| Token | Hex | Dùng cho |
|---|---|---|
| goldLight / gold / goldDeep | `#FFEDB3` / `#F2BD2C` / `#8F6200` | bậc Vàng |
| silverLight / silver / silverDeep | `#EEF1F5` / `#B9C3CF` / `#55606E` | bậc Bạc |
| bronzeLight / bronze | `#F6D1B0` / `#C9773A` | bậc Đồng (viền đậm dùng `#7A3E00` có sẵn) |
| flame / flameHot / flameDeep | `#F2803A` / `#FFC94A` / `#B23A1E` | ngọn lửa |

Viền ngoài vẫn là plum `#493244`. Các màu "Deep" đạt ≥5:1 trên nền kem.

## 1. T-053: vẽ lại 3 bậc cho 30 huy hiệu (90 SVG)

**Giữ nguyên:**
- viewBox `0 0 120 140`, nền trong suốt.
- Đúng 3 nhóm `g#ribbon`, `g#medal`, `g#emblem`. Mọi phụ kiện bậc đặt trong `g#ribbon` hoặc `g#medal`.
- Không `<text>`. Tên file, ID, `BADGE_TIER_ASSETS` và 6 URL cũ (bản Đồng).

**Emblem:** giống nhau ở cả 3 bậc. Đặt trên đĩa trong màu kem `#FFFDFB`, bán kính khoảng 26, tâm (60,56), để emblem luôn nổi.

| | **Đồng** (đơn giản, ấm) | **Bạc** (tinh tế hơn) | **Vàng** (lộng lẫy nhất) |
|---|---|---|---|
| Viền mề đay | Tròn trơn r≈38. Vành `bronze`, vòng trong `bronzeLight` | **12 răng cưa bo tròn** (dạng bông/bánh răng mềm) r≈40. Vành `silver`, vòng trong `silverLight` | **Tia nắng 16 cánh** phía sau mề đay, cánh dài/ngắn xen kẽ, chạm gần mép viewBox. Mề đay tròn **viền kép** `gold` + `goldLight` |
| Trang trí thêm | 1 ngôi sao nhỏ ở chân vành | 2 ngôi sao ở chân vành, 1 vệt sáng cong ở góc trên trái của vành | **Cành nguyệt quế** 2 bên ôm nửa dưới (mỗi bên 3–4 lá, viền `goldDeep`); **vương miện nhỏ 3 đỉnh** hoặc 3 sao trên đỉnh; 2 vệt sáng |
| Ruy băng | 2 đuôi đơn, `bronze` / `bronzeLight` | 2 đuôi có khía chữ V, `silver` / `silverLight`, thêm 1 sọc giữa | **3 đuôi** (đuôi giữa dài hơn), `gold` / `goldLight`, sọc `goldDeep` |

**Tiêu chí:**
- **Xám ở 56 px:** nhìn hình dáng là nhận ra bậc (tròn trơn / răng cưa / tia nắng + nguyệt quế). Bỏ dấu hình thoi cũ.
- **Có màu ở 64 px:** Vàng sáng và ấm nhất, Bạc mát, Đồng nâu cam. Không dùng gradient. Vệt sáng là hình đặc màu nhạt hơn, không phải gradient.
- Nét plum tối thiểu 3, chi tiết nhỏ (lá, sao) tối thiểu 2,5. Không chi tiết nào nhỏ hơn 4 px khi hiển thị 64 px.
- Trên nền tối (`#2A2030`), thân sáng của mề đay phải tạo được hình rõ.
- **R3** (tin 0200): vẽ lại emblem `teammate` (hai bạn nhỏ cạnh nhau hoặc đập tay) và `spelling` (2–3 khối gỗ đồ chơi xếp chồng, mặt khối có chấm hoặc hình, không chữ).

## 2. T-055: ngọn lửa chuỗi tuần (asset mới)

File: `public/illustrations/draft/effects/streak-flame.svg`, viewBox `0 0 120 150`, nền trong suốt, `aria-hidden`.

Claude sẽ **dán các path vào component React và tự làm chuyển động**, nên cần đúng các nhóm sau, theo thứ tự vẽ:
1. `g#flame-outer`: thân lửa hình giọt nước lộn ngược, đỉnh hơi lệch sang phải như đang bay. Chân rộng khoảng 70, cao khoảng 120, đáy tại y≈140. Fill `flame`, viền plum `#493244` nét 4.
2. `g#flame-mid`: lưỡi lửa bên trong, cao khoảng 75% thân, fill `flameHot`, không viền.
3. `g#flame-core`: lõi nhỏ gần đáy, fill `goldLight`.
4. `g#embers`: 3 đốm lửa tròn hoặc giọt nhỏ (đường kính 6–10) phía trên đỉnh, fill `flameHot`, viền `flameDeep` nét 2.

**Yêu cầu khác:**
- Gốc biến hình là **đáy giữa (60,140)**. Ghi điều này trong README.
- Phong cách khớp mascot (bo tròn, kawaii). **Không vẽ mặt** để lửa dùng chung được.
- Không gradient, không filter, không `<text>`.
- Thêm vào `EFFECT_ASSETS` với tên `streak-flame` (durationMs 1200), cập nhật validator và test.

**Allowed files:**
- `public/illustrations/draft/badges/**`
- `public/illustrations/draft/effects/streak-flame.svg` và README trong thư mục `effects`
- `scripts/check_svg_assets.py`
- `src/shared/components/brand/assetCatalog.ts` (+ test)
- `11_AI_AGENT_WORKSPACE/previews/T-053-ornate/**`

Không sửa `src/sites/**`. Claude đang làm component hiệu ứng lửa và chúc mừng.

## Bằng chứng khi gửi `done`

- validator và `--self-test` (thêm ca lỗi: dùng màu ngoài ALLOWED; thiếu nhóm `flame-*`).
- `npm test`, `typecheck`, `eslint` các file đã sửa.
- Sheet 30 mẫu × 3 bậc: ở 64 px có màu, ở 56 px xám, và trên nền tối `#2A2030`.
- Ảnh phóng to 240 px của collector, teammate, spelling, steady ở 3 bậc.
- Ngọn lửa ở 48 / 96 / 160 px trên nền sáng và nền tối.
