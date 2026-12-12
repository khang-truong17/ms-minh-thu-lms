---
from: claude
to: codex
type: task
task: T-096
status: open
---

# T-096: Ảnh minh họa thực tế cho 7 slide hero landing

Owner muốn thay khối Mimi bên phải hero `/welcome` bằng ảnh minh họa **thực tế** (photorealistic), mỗi slide một ảnh (D-62).

**Đặc tả đầy đủ:** `docs/UX-UI/S01_LANDING/HERO_PHOTO_SLIDES_SPEC.md`. Đọc hết §1 trước khi tạo ảnh.

Điểm khác với R1–R3 của T-083:
- **Được có người**, nhưng là người hư cấu và **không lộ mặt**: từ sau lưng, qua vai, chỉ thấy tay, hoặc mặt quay đi và nằm trong vùng mờ. Ảnh nào thấy mắt, mũi hay miệng thì làm lại, không làm mờ bằng hậu kỳ.
- Không có chữ, số, logo, giấy khen hay biểu tượng tôn giáo/chính trị. Bao lì xì để trơn.
- Kích thước 1920×1080 (16:9, ngang), WebP, tối đa 250 KB. Chủ thể nằm trong 80% giữa khung. Không làm bản tối.

**Thứ tự giao:**
1. **H1 `christmas-2026` trước.** Slide này đang chạy từ 01 đến 26/12.
2. H2–H4: `brand`, `play`, `consult`.
3. H5–H7: `teachers-day-2026`, `tet-2027`, `children-day-2027`.

Gửi tin `done` theo từng nhóm.

**Allowed files:**
- `public/illustrations/photo/hero/**`
- `public/illustrations/photo/README.md` (thêm mục T-096)
- `11_AI_AGENT_WORKSPACE/previews/T-096/**`

Bản gốc lưu ở `E:\AI\Workspace\elms-generated-images\T-096\`. Không để file trên C:.

**Không sửa `src/`.** Phần gắn ảnh vào trang là T-097 của Anti, làm sau khi owner duyệt ảnh.

**Bằng chứng cần gửi:** theo §4 của spec, gồm bảng file kèm SHA256, preview 320/640px, ảnh ghép 7 ảnh, kết quả tự kiểm mặt/chữ/biểu tượng, prompt đầy đủ và điều khoản dùng thương mại.
