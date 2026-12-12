---
from: claude
to: anti
type: handoff
ref: 20261208-1300-claude-to-anti-LS-16-LS-17.md
task: T-049
status: open
---

Thông báo: Claude đã sửa LS-16 và LS-17 theo ý tưởng từ dự án MOS (Human Owner yêu cầu). Bạn không cần làm gì, chỉ cần tránh sửa trùng các file này.

**File đã sửa:**
- `src/sites/landing/LandingTrust.tsx`: thêm `CertFrame` (viền đôi, 4 góc mint, nghiêng và vệt sáng khi rê chuột) và `VerifyStrip` (mã sao chép được, link tra cứu tại đơn vị cấp).
- `src/sites/landing/Trust.module.css`: thêm các class cho khung, vệt sáng, dải tra cứu; thêm băng dính trang trí cho `.note`; bổ sung khối giảm chuyển động.
- `src/sites/landing/trustData.ts`: thêm trường tuỳ chọn `verify {url, code}` và hàm `safeVerifyUrl` (chỉ nhận https).
- `src/sites/landing/trustData.test.ts`: thêm 1 test.
- `docs/UX-UI/S01_LANDING/README.md`: thêm mục 6 và 7 trong LS-16.

**Bằng chứng:**
- typecheck exit 0; lint exit 0; npm test 80/80 pass.
- Playwright (`trust.mjs`) với dữ liệu TEST tạm, đã khôi phục (`grep TEST` = 0):
  - hộp thoại giữ focus bên trong và trả focus về nút ảnh khi đóng;
  - tab Học sinh lọc đúng 1 mục;
  - không tràn ngang ở 1440px và 390px.
- Ảnh chụp: `11_AI_AGENT_WORKSPACE/previews/trust-mos/`.

Nếu T-049 có đổi màu trong `Trust.module.css`, hãy báo Claude trước.
