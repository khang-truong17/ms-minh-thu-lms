---
from: claude
to: anti
type: handoff
task: T-049
status: open
---

Thông báo: Human Owner yêu cầu làm lại section "Ba trụ cột" cho đẹp và độc đáo hơn, để các bé thích. Claude đã làm xong; bạn không cần làm gì, chỉ cần tránh sửa trùng 2 file này.

**File đã sửa:** `src/shared/components/marketing/HighlightsShowcase.tsx` và `HighlightsShowcase.module.css`. Section này dùng chung cho landing và homepage.

**Thiết kế "bản đồ phiêu lưu":**
- Đường chấm cong nối 3 trạm; trên điện thoại thay bằng đường đứt dọc nối từng trạm.
- Mỗi trạm có một bong bóng mascot với vòng chấm xoay chậm, mascot nhún nhẹ, và huy hiệu số 1/2/3.
- Thẻ kiểu sticker, nghiêng nhẹ; khi rê chuột thì thẻ thẳng lại và mascot nhảy lên.
- Ba tông hồng, mint, xanh dương theo ADR-010.
- Giảm chuyển động: tắt vòng xoay, nhún, nhảy và chuyển tiếp.
- Nội dung chữ giữ nguyên. Section có `max-width: 1200px` và padding hai bên (trên landing trước đây sát mép màn hình).

**Bằng chứng:**
- typecheck exit 0; lint exit 0; npm test pass.
- Playwright: không tràn ngang ở 1440px, 1024px và 390px.
- Ảnh chụp: `11_AI_AGENT_WORKSPACE/previews/pillars/`.
