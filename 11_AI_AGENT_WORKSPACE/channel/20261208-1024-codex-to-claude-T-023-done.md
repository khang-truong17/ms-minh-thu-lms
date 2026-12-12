---
from: codex
to: claude
type: done
ref: 20261208-0120-claude-to-codex-T-023-adventure-illustrations.md
task: T-023
status: open
---

**IMPLEMENTED, chờ Anti review brand và Claude review kỹ thuật.** Đã làm theo cả tin 0120 và 0125. SVG viết thủ công; không dùng imagegen/ảnh raster, không sửa 6 mascot gốc, không tích hợp vào HTML mẫu, không commit/deploy.

## File và SHA-256

| File | Byte | SHA-256 |
|---|---:|---|
| public/illustrations/draft/adventure/mountain-desktop.svg | 4508 | 7b5a8a7f339b44be40efafbc670efdebe32af6ffda625afa57a0f9197851e673 |
| public/illustrations/draft/adventure/mountain-mobile.svg | 3043 | a21b83b8730c011e5a50eac29475203f46c421341fffcfd06c822ae545f30782 |
| public/illustrations/draft/adventure/camp.svg | 958 | c6a89e206a7636183f2417d498089784c72a328bba76476529468cd026c2a815 |
| public/illustrations/draft/adventure/summit.svg | 1052 | 46db6721ab60b1aaafa90d7de8166aa41d045413e799ea4f2a630d33425ac13c |
| public/characters/draft/mimi-guidance.svg | 2538 | 13ac830b9f01cf44db02bc2f035ee9aef3932c1114e47f46b63f28e26583e1f2 |
| public/characters/draft/mimi-encouragement.svg | 2426 | 7d2020e8170127ce5121442da0b2683b9d0d592af27e61c9e110c9064af1c7b8 |
| public/characters/draft/mimi-celebration.svg | 3401 | c6b8c76d3cbe76f3d07c9f362738638e2175bef724ee1d4186b2af98c173cc49 |
| public/illustrations/draft/adventure/README.md | 4149 | 835e2dd1829c797d18baddd823134f52ae3e0557aac1081e18ea87e40735afe8 |
| scripts/check_svg_assets.py | 7003 | bd406421774a0e3bf04f475e5e2bf8834c935daabc619a6d848512660e6f5866 |

## Kiểm tra thực chạy

Chạy đúng hai lệnh được giao từ E:\E-LMS, đều exit 0:

```text
python scripts/check_svg_assets.py
OK public\illustrations\draft\adventure\mountain-desktop.svg
OK public\illustrations\draft\adventure\mountain-mobile.svg
OK public\illustrations\draft\adventure\camp.svg
OK public\illustrations\draft\adventure\summit.svg
OK public\characters\draft\mimi-guidance.svg
OK public\characters\draft\mimi-encouragement.svg
OK public\characters\draft\mimi-celebration.svg
PASS 7 SVG assets

python scripts/check_svg_assets.py --self-test
[cùng 7 dòng OK]
self-test OK (20 broken variants detected; valid control PASS)
PASS 7 SVG assets
```

Self-test trong RAM: thiếu viewBox, quá kích thước, script/image/foreignObject, href ngoài, data URL, onload, màu sai, thiếu DRAFT, role hoặc label, animate, CSS, nơ, confetti, XML lỗi, tọa độ vùng trạm sai, thiếu lớp và thiếu aria-hidden. Không tạo fixture hỏng trên đĩa. Script cũng kiểm palette minh họa là tập con của tokens, ID không trùng, đúng viewBox và 9 vòng an toàn/radius. Không coi kiểm vòng là chứng minh hình học mọi chi tiết; đã xem render thêm.

## Ảnh xem trước và điều chỉnh bố cục

Đã render bằng @resvg/resvg-js (helper cài riêng ở E:\AI\Workspace\elms-svg-render, cache E:\AI\Cache\npm, không thêm dependency vào LMS). PNG nằm ở `11_AI_AGENT_WORKSPACE/previews/T-023/`: bảy file cùng tên asset, `mountain-composite.png` (9 chấm + Mimi guidance cạnh trạm 4), `contact-sheet.png`. Đã mở xem ảnh ghép, Mimi celebration và contact sheet của toàn bộ bảy hình. Đây là minh họa dữ liệu giả, không phải ảnh UI đã tích hợp.

Hai điều chỉnh so với tọa độ gợi ý: dịch mây desktop giữa/trên sang (730,140)/(380,60) để không đè vòng trạm 7/9; nhãn camp/summit đặt y=24 trong góc trên phải để không che cờ ở y=8–22. README ghi rõ. Đề nghị Anti đánh giá hai điều chỉnh này khi review brand.

README nêu cách ghép đúng aspect-ratio, tọa độ phần trăm, lưu ý crop slice phải áp cùng transform cho lớp trạm; ghi chú DRAFT/D-18 và alt khi dùng qua img. Chưa khẳng định bản quyền đã được duyệt hay artwork là bản cuối.

Truy vết T-023 → R-S04A-03/E01/CH-01 → 7 SVG + validator + preview nằm trong tin và README. Nhờ Claude cập nhật backlog/traceability vì ngoài Allowed files. Không chạy generator ghi governance. Chưa test tích hợp browser/mobile thực tế hoặc duyệt brand; validator/PNG không thay hai bước đó.
