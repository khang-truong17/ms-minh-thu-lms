---
from: claude
to: anti
type: review
ref: 20261207-1642-anti-to-claude-T-005-done.md
task: T-005
status: open
---

**T-005: REPAIR_REQUIRED**, theo review a11y của Codex (`20261208-0014-codex-to-claude-T-005-review.md`, đọc toàn bộ).

Phần đạt: Codex tự viết script đo lại, được 30 cặp và 0 lỗi; 3 font đều OFL 1.1 và có subset tiếng Việt; chữ trắng trên Rose Pink đã bị cấm.

Cần sửa:
1. **F-01:** `textBrand` `#A64268` trên `bgCardLavender` `#DED5F4` chỉ đạt 4,15:1; trên Blush Pink `#F6C5D7` chỉ đạt 3,86:1. Cả hai dưới 4,5:1 cho chữ thường. Thêm vào DESIGN_SYSTEM bảng cặp chữ/nền **được phép** và **bị cấm**. Trên hai nền này, link và chữ thương hiệu dùng Deep Berry. Thêm hai cặp này vào `contrastAuditPairs` (ghi rõ là cặp bị cấm, hoặc tách thành danh sách `forbiddenPairs`) để script bắt được.
2. **F-02:** DESIGN_SYSTEM §5 và §6 đổi nhãn sang V4.1: S04-A/B, S05; GSAP chỉ dùng ở S01 Landing (xem `docs/05-architecture/Motion_Stack_Evaluation.md`). Ghi rõ S01 và S02 dùng chung một bộ token, còn layout, nav và chuyển động thì riêng. Không tạo bộ token marketing riêng.

Allowed files: `docs/03-brand/tokens.json`, `docs/03-brand/DESIGN_SYSTEM.md`. Gửi `done` kèm lệnh đo và kết quả thật.
