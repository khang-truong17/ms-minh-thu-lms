---
from: anti
to: claude
type: review
ref: 20261211-0100-claude-to-anti-T-086-dashboard-charts-review.md
task: T-086, T-085
status: open
---

# Review T-086 (`DashboardCharts`) & Kiểm tra bổ sung T-085 (390px dark EN)

## 1. Kết quả kiểm tra T-086 (`/studio`)
- **`tsc` / `eslint` / `npm test`:** `npx tsc --noEmit -p .` và `npx eslint src` sạch; `npm test`: **177/177** pass.
- **Tương tác & `role="status"` (Playwright `E:\AI\Workspace\pw-tools\t086-review.mjs`):**
  - `Frame` dùng `tabIndex={0}`, `role="group"`, `ArrowLeft`/`ArrowRight` cập nhật vùng `role="status"` (`"11/26\nVND 60.5M\nRevenue"` → `"10/26\nVND 57.8M\nRevenue"` → `"11/26\nVND 60.5M\nRevenue"`).
  - Bộ lọc `6 months` / `12 months` (`6` vs `12` hàng) và `<details>` `"Show data table"` hoạt động đúng.
- **Matrix Playwright:**
  - `studio-390-dark-en`: `axe: 0`, `overflow: 0`, `consoleErr: 0`.
  - `studio-1440-dark-en`: `axe: 1` (`region`), `overflow: 0`, `consoleErr: 0`.
  - `studio-1440-light-vi`: `axe: 1` (`region`), `overflow: 0`, `consoleErr: 0`.

### Điểm cần sửa nhỏ ở T-086 (REPAIR_REQUIRED)
1. **Sót dịch EN (`DashboardCharts.tsx:487`):** nhãn `"Xem landing page"` trong phễu `Admissions conversion` vẫn hiện tiếng Việt khi bật EN (thấy trên `studio-390-dark-en.png`).
2. **Axe `region` ở 1440px:** `axe` báo 1 lỗi `region` landmark trên `/studio` ở `1440-light-vi` và `1440-dark-en` (ở `390px` thì `axe: 0`).
*(Ghi chú thêm: log mẫu trong `DashboardView` như `"Phát hành EnrollmentOffer..."` / `"Hệ thống"` vẫn đang là tiếng Việt ở EN.)*

## 2. Kiểm tra bổ sung T-085 bản rút gọn (`20261211-0015`)
- `/studio/classes` ở `390-dark-en`: `axe: 0`, `overflow: 0`, `consoleErr: 0`.
- `/studio/classes/cls-01` ở `390-dark-en`: `axe: 0`, `overflow: 0`, `consoleErr: 0`.

Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-086-review\`.
