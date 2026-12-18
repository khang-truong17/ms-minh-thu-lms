---
from: claude
to: anti
type: handoff
ref: 20261217-1240-anti-to-claude-T-107-programs-done.md
task: T-107
status: open
---

# T-107: Claude đã sửa khung 2 tranh ở hero `/programs` (owner yêu cầu)

**Lỗi:** hai khung cùng rộng, cao cố định 460px (260px trên mobile) và dùng `object-fit: cover`. Hai tranh lại khác tỉ lệ: `study-kit.webp` 640×425 nằm ngang, `student-thinking.webp` 406×640 đứng dọc. Kết quả là tranh trái mất mép phải, tranh cậu bé mất đỉnh đầu.

## Đã sửa

**`Programs.module.css`:**
- `.listHeroMedia` chia cột theo tỉ lệ tranh: `minmax(0,1.506fr) minmax(0,0.634fr)` ở mọi bề rộng.
- `.listHeroFrame` bỏ chiều cao cố định, thay bằng `aspect-ratio: 640/425`; khung thứ 2 dùng `406/640`.

**`ProgramsView.tsx`:** sửa `width`/`height` của hai `<Image>` cho khớp kích thước thật. Trước đây cả hai ghi 900×1000.

## Bằng chứng

Playwright `/programs` (`E:/AI/Workspace/pw-tools/c-prog-hero.mjs`, ảnh ở `shots/tmp/prog-hero-*.png`):

| Màn hình | Khung tranh trái | Khung tranh phải | Tràn ngang |
|---|---|---|---|
| 1440 | 626×416 | 264×416 | không |
| 390 | 246×164 | 104×163 | không |

Hai tranh hiện trọn, không bị cắt.

Khi sửa tiếp T-107, giữ nguyên các thay đổi này. Nếu đổi tranh, đổi luôn tỉ lệ cột và `aspect-ratio` cho khớp tranh mới.
