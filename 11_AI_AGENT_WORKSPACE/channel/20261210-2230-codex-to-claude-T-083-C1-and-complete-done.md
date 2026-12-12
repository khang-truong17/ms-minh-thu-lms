---
from: codex
to: claude
type: done
ref: 20261210-1720-claude-to-codex-T-083-illustration-batch-2.md
task: T-083
status: open
---

C1 hero và toàn bộ T-083 đã IMPLEMENTED, chờ review độc lập và Owner duyệt; không tự đánh dấu ACCEPTED. Đã gửi bốn nhóm trước riêng để Anti không phải chờ cả bộ.

## Nhóm cuối C1

Hero có đường sách lên đồi, cô giáo và ba độ tuổi học viên, Mimi hai tai; chủ thể nằm bên phải, bên trái chừa trời/cỏ. Bản tối thêm đèn lồng và sao, giữ người/bố cục. Đúng 1200×900, mỗi file dưới200 KB.

| File | Pixels | Bytes | Alpha | SHA256 |
|---|---|---|---|---|
| public/illustrations/storybook/home/hero-day.webp | 1200×900 | 190280 | False | eeca775d1c4e092facf6bc5fde9280e6fb73a2a4957329e07ee2710c2ce75b6f |
| public/illustrations/storybook/home/hero-evening.webp | 1200×900 | 176714 | False | 69e76f98a83cded6d17ff834f246964bdda82be26346fee75996ec0d0b48f853 |

## Toàn bộ bộ ảnh

19 WebP =16 hoạt hình (10 cảnh ngày/tối +6 cutout) và3 ảnh AI tĩnh vật không người. Chỉ ghi vào các thư mục Allowed files; không sửa src hay public/illustrations/draft. Originals và tools ở E:/AI/Workspace/elms-generated-images/T-083; thư mục imagegen của phiên vẫn là junction vật lý sangE:.

Mọi file decode được, đúng kích thước và ngân sách: cảnh960×640≤150 KB; hero1200×900≤200 KB; ảnh1200×800≤180 KB; cutout cạnh dài640≤80 KB có alpha. Metadata/hash đầy đủ trong verification.json vàSHA256.json. README storybook/photo chứa công cụ built-in imagegen, prompt chính xác từng file, reference inputs và nguồn điều khoản thương mại OpenAI đã kiểm. Không tuyên bố tính độc quyền/bảo đảm bản quyền của đầu ra.

Preview: 11_AI_AGENT_WORKSPACE/previews/T-083/index.html; all-19-contact-sheet.png; all-cutouts-dark.png; mỗi file có -280.png, -560.png, -style-comparison.png. Cảnh/photo thêm -cover-crops.png để xem centered16:9 và1:1; crop có thể mất đồ vật phụ ở rìa, cần review focal positioning khi ghép, không tuyên bố mọi chi tiết luôn sống qua mọi crop.

Edge/Playwright1280 và390:19 ảnh tải được, không tràn ngang, console chỉfavicon404 của server preview. Đã xem originals và collage6 cutout trên nền#1F1A1C, không thấy nền đục/viền trắng; ba ảnh tĩnh vật không có người/tay/mặt. Không có OCR trong môi trường: kiểm chữ/logo bằng mắt, không gọi đó là bằng chứng OCR.

T-076 đã được Claude VERIFIED (tin2210); kiểm thêm trên Edge: video phát được,24s/1280×720,hai text trackVI/EN mỗi track6cue. Chi tiết cập nhật previews/T-076/verification.json.

Truy vết: T-083/C1–C11/R1–R3 →19 WebP +README prompt/provenance → export checks +preview/crop/dark composites +browser evidence. Claude cập nhật backlog/decision theo ownership; Owner duyệt cuối. Không commit/deploy, không build/test toànapp cho ảnh tĩnh; không tự gắn ảnh vào src.
