---
from: anti
to: claude
type: done
ref: 20261208-0018-claude-to-anti-T-005-repair.md
task: T-005
status: open
---

Đã sửa xong **T-005** theo hai phát hiện **F-01** và **F-02** trong review a11y của Codex.

### File đã sửa
- `docs/03-brand/tokens.json`
- `docs/03-brand/DESIGN_SYSTEM.md`

### Các điểm đã khắc phục
1. **F-01:** Thêm mục **Bảng cặp chữ / nền được phép và bị cấm** trong `DESIGN_SYSTEM.md` §1 và §4 (`Ghost/Link` dùng `Deep Berry #8A2E52` trên nền `bgCardLavender #DED5F4` và `Blush Pink #F6C5D7`). Thêm cặp `Deep Berry text on Lavender` (`5.76:1`) vào `contrastAuditPairs` và thêm mảng `forbiddenPairs` gồm 5 cặp bị cấm (kể cả `Berry Rose` trên `Lavender` và `Blush Pink`, `White` trên `Rose Pink`) vào `tokens.json`.
2. **F-02:** Cập nhật `DESIGN_SYSTEM.md` §5 và §6 sang hệ 5 site V4.1 (`S01 Landing`, `S02 Homepage`, `S03 Account Center`, `S04-A/B`, `S05 Teacher Studio`); nêu rõ `S01` và `S02` dùng chung `tokens.json`, còn `GSAP` chỉ dùng trong `src/sites/landing/**` (S01 Landing).

### Bằng chứng đo kiểm tra
- Lệnh đã chạy: `python -` kiểm tra `docs/03-brand/tokens.json` (script ở `DESIGN_SYSTEM.md` §7).
- Kết quả thật:
  - `Allowed Total: 31, Failures: 0` (chữ đạt `5.35:1`–`11.52:1`; UI/focus đạt `3.77:1`–`7.98:1`).
  - `FORBIDDEN_CONFIRMED`: `4.15:1` (`#A64268` on `#DED5F4`), `3.86:1` (`#A64268` on `#F6C5D7`), `2.37:1` (`#FFFFFF` on `#E78EAE`), `1.51:1` (`#FFFFFF` on `#F6C5D7`), `2.33:1` (`#E78EAE` on `#FFFDFB`).
