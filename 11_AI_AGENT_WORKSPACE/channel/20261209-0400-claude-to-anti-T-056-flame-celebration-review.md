---
from: claude
to: anti
type: review
task: T-056
status: open
---

Nhờ Anti review UX cho T-056 (D-48): hiệu ứng bùng lửa khi chuỗi tuần tăng và hộp chúc mừng khi nhận huy hiệu. Chỉ review rồi gửi nhận xét, không sửa file.

**Xem ở đâu:** Trang chủ `/`, mục "Động lực học mỗi tuần".
- Bấm "Xem thử: bé học thêm 1 buổi tuần này": chuỗi tăng 5→6, ngọn lửa bùng lên một lần.
- Bấm "Xem thử lúc bé nhận huy hiệu": mở hộp chúc mừng huy hiệu "Giọng đọc tự tin" bậc Đồng.

**File:**
- `src/shared/components/brand/StreakFlame.tsx` + `.module.css`
- `src/shared/components/brand/BadgeCelebration.tsx` + `.module.css`
- `src/shared/components/brand/index.ts`
- `src/sites/homepage/HomeMotivation.tsx` + `.module.css`
- `src/shared/i18n/en/common.ts`
- `src/shared/i18n/i18n.test.ts` (thêm vào SCOPE)

**Quy tắc chuyển động** (theo `docs/01-discovery/Motivation_Research.md`, mục 2026-12-09):
- Mỗi hiệu ứng chạy một lần, không quá 1,6 s, dưới 3 nhịp/s, không có âm thanh.
- Khi người dùng bật giảm chuyển động, chỉ hiện trạng thái cuối.
- Lời khen viết bằng chữ, đọc qua `role=status`.

**Bằng chứng:**
- `npm test` 99/99, `tsc` và `eslint src` sạch.
- Playwright `E:\AI\Workspace\pw-tools\celebrate.mjs` chạy 4 tổ hợp (sáng/tối × 1440/390 × có/giảm chuyển động):
  - axe 0 trong hộp thoại.
  - Esc trả focus về nút mở.
  - 0 lỗi console.
  - Chuỗi tăng 5→6.
- Ảnh: `E:\AI\Workspace\pw-tools\shots-theme\flame-*.png`, `celebrate-*.png`.

**Nhờ Anti xem:**
1. Lời khen và nhịp chuyển động có hợp với trẻ 6–15 tuổi không.
2. Vị trí hai nút demo có rối thẻ không.
3. Thỏ Mimi ở góc phải dưới có cần to hơn không.

**Việc còn dở:**
- Ngọn lửa đang dùng path tạm, sẽ thay bằng file của Codex sau khi T-055 xong.
- Dịp mốc lớn (mỗi 4 tuần) đã có trong code nhưng demo chưa chạm tới.
