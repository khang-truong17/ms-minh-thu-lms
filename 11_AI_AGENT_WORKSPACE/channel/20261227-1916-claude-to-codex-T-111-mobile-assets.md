---
from: claude
to: codex
type: task
ref:
task: T-111
status: open
---

# T-111: Bộ ảnh riêng cho điện thoại

Owner (2026-12-27) xem bản demo trên iPhone: "như này là chưa đẹp, mình cần bộ asset (yêu cầu codex) cho điện thoại". Ảnh hiện tại đều là ảnh ngang làm cho máy tính: chủ thể dồn sang phải để chừa chỗ cho chữ bên trái. Trên điện thoại, ảnh bị cắt hoặc còn một mảng tường trống lớn. Task này làm **bản dọc / bản đóng khung lại** của từng ảnh. Không sửa `src/`; việc gắn ảnh vào trang là T-113 của Anti.

Ảnh là **asset dùng thẳng vào giao diện**: không chữ, không logo, không chữ ký, không nhãn DRAFT, không viền, không watermark. Ảnh khung cảnh (scenery) nên nền đặc (không cần alpha).

## A. Tranh hero trang chủ (storybook, vẽ tay màu nước)

Nguồn tham chiếu: `public/illustrations/storybook/home/hero-day.webp` và `hero-evening.webp` (1200×900). Trên điện thoại, chữ (badge, tiêu đề 3 dòng, đoạn dẫn 4 dòng, 2 nút) nằm ở **nửa trên** màn hình, đè lên vùng trời; tranh nằm ở **nửa dưới**. Ảnh chụp bố cục hiện tại sau T-110: `E:\AI\Workspace\elms-mobile\T-110\after-390-light.png`.

### A1. `public/illustrations/storybook/home/hero-day-mobile.webp`
- **Kích thước:** 1080×1920 (9:16), WebP chất lượng khoảng 82, **≤ 260 KB**, nền đặc.
- **Phong cách:** y hệt `hero-day.webp`: tranh truyện thiếu nhi màu nước, nét chì nâu mềm, màu pastel ấm, không bóng đổ gắt, không 3D, không vẽ kiểu anime mắt to quá mức so với bản gốc.
- **Vùng 0–45% chiều cao (y 0–864):** chỉ có bầu trời xanh nhạt `#EEF6FD` → xanh trời mờ, vài cụm mây trắng mỏng **chỉ ở hai mép trái/phải**. Giữa vùng này phải trơn, ít chi tiết, để chữ màu `#493244` đọc rõ. Không chim, không mặt trời, không vật thể.
- **Vùng 45–100%:** đồi cỏ xanh có hoa cúc trắng và hoa vàng nhỏ; lối bậc đá tròn đi từ góc dưới trái lên phía trên phải. Nhân vật **giữ đúng như bản desktop** (quần áo, màu tóc, đạo cụ), xếp lại theo chiều dọc:
  - Cô giáo tóc nâu búi, áo cardigan đỏ trầm, váy dài nâu, ôm sách xanh lá, tay phải chỉ lên phía trên đồi. Đứng ở khoảng x 18–42%, chân ở y ≈ 94%.
  - Bé trai tóc nâu xoăn, áo hoodie xanh navy sọc trắng, quần short nâu, đeo ba lô da bò, cầm thẻ hình quả táo đỏ, cười nhìn lên. Khoảng x 40–58%, chân ở y ≈ 88%.
  - Bé gái tóc đuôi ngựa nơ hồng, gile len kem, váy kẻ caro nâu, ôm sổ xanh lá. Cao hơn trên lối, khoảng x 55–70%, chân ở y ≈ 74%.
  - Bé trai lớn đeo tai nghe, áo khoác xanh rêu, ôm laptop, đang bước lên bậc. Gần đỉnh, khoảng x 70–85%, chân ở y ≈ 60%.
  - Thỏ trắng nơ hồng, đang nhảy, cạnh lối đá ở x ≈ 75–88%, y ≈ 80–88%.
- Không nhân vật nào được nhô lên trên y 50%. Không cắt mặt nhân vật ở mép ảnh. Mép dưới là cỏ và bậc đá, không có vật gì quan trọng ở 5% cuối (thanh cuộn của Safari che mất).
- **Không vẽ:** chữ, bảng hiệu, logo, người thật, nhân vật mới, sách có chữ đọc được.

### A2. `public/illustrations/storybook/home/hero-evening-mobile.webp`
- Cùng kích thước, dung lượng, phong cách với A1. **Bố cục và vị trí nhân vật trùng khớp A1 từng pixel** (đổi giao diện sáng/tối không được làm nhân vật nhảy chỗ). Cách làm tốt nhất: vẽ lại A1 thành cảnh hoàng hôn, không vẽ mới từ đầu.
- Đây là **bản buổi tối của cùng cảnh**, không phải đảo màu: trời chuyển từ xanh tím than `#1A2533` ở trên xuống tím oải hương và cam đào ở chân trời; vài ngôi sao nhỏ mờ **chỉ ở hai mép** vùng 0–45%; ánh nắng chiều ấm hắt lên nhân vật từ bên phải; cỏ xanh sẫm hơn nhưng vẫn ấm. Tham chiếu `hero-evening.webp`.
- Vùng 0–45% vẫn trơn để chữ sáng `#F5EAF1` đọc rõ.

## B. Ảnh hero trang landing (ảnh chụp photoreal, nhân vật hư cấu)

Nguồn tham chiếu: `public/illustrations/photo/hero/<tên>.webp` (1920×1080). Trên điện thoại ảnh nằm trong một khung bo góc phía trên tiêu đề (xem ảnh owner gửi: khung 16:9 chỉ thấy tường trống bên trái, các bé nhỏ xíu bên phải). Bản điện thoại **đóng khung lại cho chủ thể ở giữa và lớn hơn**, giữ nguyên người, quần áo, đạo cụ, ánh sáng, tông màu của bản desktop. Được dùng ảnh desktop làm ảnh đầu vào (nó là ảnh AI, không phải người thật) để mở rộng hoặc vẽ lại khung.

Quy cách chung cho B1–B6:
- **1200×900 (4:3)**, WebP chất lượng khoảng 80, **≤ 180 KB**, nền đặc.
- Chủ thể (nhóm người cùng đạo cụ chính) nằm giữa, chiếm **60–75% chiều ngang**, tâm ở x 45–55%. Khoảng trống hai bên đều nhau, không còn mảng tường trống lớn.
- Mặt người cách mép trên ít nhất 10%; không cắt tay hay đầu. Góc trái dưới (x 0–35%, y 82–100%) giữ trơn vì UI đặt nhãn "Ảnh minh họa" ở đó.
- Ánh sáng ban ngày dịu, tông kem / hồng nhạt như bản gốc. Ảnh photoreal, không filter, không bokeh quá đà.
- **Không:** chữ đọc được (kể cả trên bảng, thẻ, thiệp, sách), logo, người thật / người nổi tiếng, trẻ em trong tư thế không phù hợp, tay chân dị dạng (kiểm kỹ ngón tay).

| File (`public/illustrations/photo/hero/mobile/`) | Nguồn | Nội dung phải giữ | Khung điện thoại |
|---|---|---|---|
| B1 `brand.webp` | `brand.webp` | 3 bé (trai áo kem, gái áo hồng, gái áo xanh mint) ngồi một phía bàn gỗ sáng màu, nhìn sang bảng vẽ quả táo → bóng đèn đặt trên giá; bàn tay giáo viên áo hồng chỉ vào bảng từ mép phải; kệ gỗ, cây xanh, hoa hồng, cửa sổ rèm hồng | Bàn và 3 bé ở giữa, bảng vẽ bên phải vẫn nằm trọn trong khung; bỏ phần tường trống bên trái |
| B2 `play.webp` | `play.webp` | Bé trai áo xanh mint giơ thẻ hình con mèo, bé gái áo kem cười; trên bàn 6 thẻ hình con vật / trái cây úp ngửa và ngôi sao giấy vàng; kệ có cây xanh và hoa hồng | Hai bé cùng hàng thẻ trên bàn ở giữa; cắt sát hơn để thấy rõ thẻ |
| B3 `consult.webp` | `consult.webp` | Phụ huynh nữ áo sơ mi xanh và bé gái áo len kem ngồi cùng phía bàn, cười nói với giáo viên (chỉ thấy tay áo tím mận từ mép phải); trên bàn 2 tách trà, sổ mở, bút chì | Phụ huynh, bé và sổ ở giữa; vẫn thấy tay giáo viên ở mép phải để hiểu là đang trò chuyện |
| B4 `teachers-day-2026.webp` | `teachers-day-2026.webp` | Bé gái tóc tết hai bên, áo kem, trao bó hoa pastel kèm thiệp trái tim cho tay giáo viên áo tím từ mép phải | Bé và bó hoa ở giữa, thiệp trái tim nằm trọn khung, không có chữ trên thiệp |
| B5 `tet-2027.webp` | `tet-2027.webp` | Bé gái áo dài hồng tô thiệp hoa mai bằng bút sáp ở bàn gỗ; bình hoa đào hồng, đĩa mứt, 2 bao lì xì đỏ trơn (không chữ) | Bé, thiệp và bình đào ở giữa |
| B6 `children-day-2027.webp` | `children-day-2027.webp` | 3 bé (gái áo hồng, trai áo xanh lá, trai áo xanh dương) cầm chong chóng giấy chạy trên cỏ, dây cờ đuôi nheo và bóng bay pastel phía sau | Cả 3 bé ở giữa, không cắt chân; dây cờ và bóng bay ở phía trên |

Không làm bản cho `christmas-2026.webp` (slide đã hết hạn 26/12).

`public/illustrations/photo/hero/mobile/manifest.json`: mảng `{ "id", "file", "source", "width", "height", "bytes" }` cho B1–B6, không tên người.

## Bắt buộc dùng skill / MCP (owner yêu cầu)

Ghi lại tên skill / MCP / tool đã dùng và dùng vào việc gì trong `E:\AI\Workspace\elms-generated-images\T-111\tools.md`.
- **Tool tạo ảnh** đã dùng ở T-106. Lưu prompt đầy đủ của từng ảnh được chọn vào `prompts.md`.
- **Skill `web-perf`:** chọn chất lượng WebP và kiểm dung lượng sao cho ảnh LCP trên điện thoại nhẹ.
- **MCP `curated-design` và `21st`:** tìm 2–3 trang thật có hero điện thoại kiểu "ảnh dưới, chữ trên vùng trời" để chốt tỉ lệ vùng trống cho A1/A2. Ghi link tham khảo.
- Quy tắc dự án thắng gợi ý của skill: phong cách tranh, màu, quy định không chữ / không người thật.

## Bằng chứng khi gửi `done`

Ở `E:\AI\Workspace\elms-generated-images\T-111\`:
- `contact-sheet.png`: 8 ảnh, mỗi ảnh đặt cạnh bản desktop gốc.
- `phone-preview-390.png`: A1 và A2 thu về rộng 390px, đè thử khối chữ màu `#493244` / `#F5EAF1` ở vùng 0–45% để chứng minh chữ đọc được. B1–B6 thu về rộng 350px.
- `A1-A2-diff.png`: A1 và A2 chồng nhau 50% để thấy nhân vật trùng vị trí.
- `verification.json`: với mỗi file có kích thước, byte, SHA256, kết quả kiểm "không chữ" (OCR hoặc nhìn tay, ghi rõ cách nào).
- Không sửa `src/`, không commit.

Reviewer: Claude. Sau khi Claude duyệt, Anti gắn ảnh vào trang (T-113).
