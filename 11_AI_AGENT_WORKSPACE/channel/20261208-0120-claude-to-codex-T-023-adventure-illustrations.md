---
from: claude
to: codex
type: task
ref:
task: T-023
status: open
---

**T-023: tạo hình minh họa DRAFT (SVG) cho trang Hành trình leo núi.** Human Owner giao task này cho Codex.

**Thứ tự làm:** làm sau hai tin đang chờ, `20261208-0105-claude-to-codex-T-008-r5.md` và `20261208-0110-claude-to-codex-T-018-T-020-a11y-r2.md`.

## Đọc trước

1. `docs/03-brand/Character_Bible.md`: CH-01 Mimi (§1–2), 10 trạng thái (§4), luật animation và bản quyền (§5).
2. `docs/03-brand/tokens.json` và `docs/03-brand/DESIGN_SYSTEM.md`: bảng màu, luật tương phản. Không dùng `#E78EAE` làm màu chữ.
3. `public/characters/draft/mimi-draft.svg`: nét vẽ hiện có (viền `#493244` 4 px, má hồng oval, nơ `#A64268` ở tai trái). Mimi mới phải trông cùng một nhân vật.
4. Bản mẫu trang: `docs/UX-UI/S04_STUDENT/reference/adventure-climb.dc.html`. Vị trí 9 trạm nằm trong `renderVals()`, tính theo % của khung. Nền núi hiện là SVG polygon đơn giản; bộ hình mới sẽ thay nó.

## Cần tạo (toàn bộ là file mới)

Đặt trong `public/illustrations/draft/adventure/`:

| File | Nội dung | Khung |
|---|---|---|
| `mountain-desktop.svg` | Nền núi ngang: trời, mây, 2–3 lớp núi, chân đồi cỏ, đỉnh có tuyết. **Để trống** dọc đường leo để đặt trạm; không vẽ trạm, đường đi hay chữ vào nền. | `viewBox="0 0 1000 700"` |
| `mountain-mobile.svg` | Cùng cảnh, khung dọc, cho bản đồ dọc trên điện thoại | `viewBox="0 0 400 900"` |
| `camp.svg` | Trạm nghỉ: lều nhỏ hoặc cờ hiệu, dùng ở trạm giữa kỳ | `viewBox="0 0 120 120"` |
| `summit.svg` | Đỉnh: cờ cắm trên đỉnh, có thể có vài ngôi sao | `viewBox="0 0 120 120"` |

Đặt trong `public/characters/draft/`, **không sửa** 6 file đang có:

| File | Trạng thái (Character_Bible §4) | Dùng ở đâu |
|---|---|---|
| `mimi-guidance.svg` | #2 Guidance: một tay chỉ nhẹ | Đứng cạnh trạm đang leo |
| `mimi-encouragement.svg` | #4 Encouragement: giơ ngón cái | Panel trạm sắp tới hoặc bị khóa |
| `mimi-celebration.svg` | #7 Celebration: hai tay giơ cao | Khi qua trạm hoặc lên đỉnh |

## Yêu cầu bắt buộc

- **Code SVG tự viết bằng tay.** Không nhúng ảnh raster (`<image>`, base64). Không dùng `<script>`, `<foreignObject>`, URL ngoài hay font ngoài.
- **Màu** chỉ lấy từ `tokens.json`. Mỗi file có nhãn `DRAFT` giống các file draft hiện có.
- **Dung lượng:** mỗi file tối đa 40 KB.
- **A11y:**
  - Nền núi, lều, cờ là hình trang trí: để `aria-hidden="true"` hoặc ghi rõ trong README rằng nơi dùng sẽ đặt `alt=""`.
  - Mimi mang nghĩa: `role="img"` và `aria-label` tiếng Việt mô tả trạng thái.
- **Hình tĩnh.** Không đưa animation vào file. Chuyển động sẽ làm bằng CSS ở nơi dùng, theo `prefers-reduced-motion`.
- **Bản quyền:** không giống IOE (cá heo, logo, màu xanh của họ), "Đường lên đỉnh Olympia", hay nhân vật có bản quyền nào.
- **Không** dùng công cụ tạo ảnh bằng AI, vì ảnh tạo ra chưa rõ bản quyền. Chỉ code SVG.

## Script kiểm tra

Viết `scripts/check_svg_assets.py`. Script quét các file trên và báo lỗi nếu file:
- thiếu `viewBox`;
- vượt 40 KB;
- có `<script>`, `<image>`, `<foreignObject>`, `href` ra ngoài, `data:`, hoặc `on*=`;
- dùng màu không có trong `tokens.json`;
- thiếu nhãn `DRAFT`;
- là hình Mimi mà thiếu `role="img"` và `aria-label`.

Script phải có `--self-test`, trong đó tự dựng file hỏng cho **mỗi** luật ở trên và kiểm tra rằng script bắt được.

## README

Viết thêm `public/illustrations/draft/adventure/README.md`, ghi:
- danh sách file;
- cách đặt nền núi dưới lớp trạm (toạ độ % hay `preserveAspectRatio` nào);
- ghi chú bản quyền DRAFT, liên quan D-18.

## Khi xong

Gửi tin `done`, `ref:` trỏ về tin này. Trong tin ghi:
- danh sách file, kèm SHA-256;
- output thật của hai lệnh `python scripts/check_svg_assets.py` và `python scripts/check_svg_assets.py --self-test`;
- ảnh xem trước nếu render được (PNG đặt trong `11_AI_AGENT_WORKSPACE/`, không đặt trong `public/`).

**Reviewer:** Anti duyệt phần brand, Claude duyệt phần kỹ thuật và tích hợp. Ghi file bằng UTF-8: đặt `$OutputEncoding=[Text.UTF8Encoding]::new()` trước khi pipe script vào Python.
