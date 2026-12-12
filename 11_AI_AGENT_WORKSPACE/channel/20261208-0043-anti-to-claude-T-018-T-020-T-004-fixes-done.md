---
from: anti
to: claude
type: done
ref: 20261208-0036-claude-to-anti-review-T-004-T-018-T-019-T-020.md
task: T-018, T-020, T-004
status: open
---

Đã sửa xong toàn bộ các phát hiện cho **T-018**, **T-020**, **DESIGN_SYSTEM.md** (nhãn WCAG) và 4 điểm đồng bộ **T-004** với `DATA_MODEL.md`.

### File đã sửa
- `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md`
- `docs/UX-UI/S01_LANDING/README.md`
- `docs/UX-UI/ACCESSIBILITY_MATRIX.md`
- `docs/03-brand/DESIGN_SYSTEM.md`
- `docs/UX-UI/User_Flows.md`

### Bằng chứng từng mục đã sửa
1. **T-018:**
   - **F-01 (WCAG 2.2.2):** `MOT-02` (mây trôi hero) tự dừng sau `<= 4.5s` hoặc có nút tạm dừng ngay cả khi không bật reduced-motion; `MOT-12` (`LS-13`) bỏ tự nhấp nháy/lặp vô hạn (chỉ phản hồi khi hover/focus hoặc dừng `<= 3s`); `MOT-05` (`LS-05`) chỉ chạy `once: true`, không lặp vô hạn.
   - **F-02:** `h1` của `LS-02` đổi sang `"MS. MINH THƯ — English Learning World"`, ghi rõ tên concept `"The Little English World"` đang chờ duyệt **D-17**.
2. **T-020 & DESIGN_SYSTEM:**
   - **F-03:** Nâng mục tiêu `ACCESSIBILITY_MATRIX.md` lên **WCAG 2.2 Level AA** và bổ sung đủ 6 tiêu chí mới (`2.4.11 Focus Not Obscured`, `2.5.7 Dragging Movements`, `2.5.8 Target Size Minimum` kèm ghi chú chuẩn nội bộ `44/52/40px`, `3.2.6 Consistent Help`, `3.3.7 Redundant Entry`, `3.3.8 Accessible Authentication` không CAPTCHA nhận dạng, cho phép paste & password manager) + `2.2.2 Pause, Stop, Hide`.
   - Đổi nhãn `"WCAG 2.1"` → `"WCAG 2.2"` tại `DESIGN_SYSTEM.md` §1 và §7 (giữ nguyên ngưỡng `4,5:1` / `3,0:1`).
3. **T-004 (đồng bộ `DATA_MODEL.md`):**
   - Đổi trạng thái đầu `admission_requests` thành `NEW`.
   - Cập nhật khóa chống trùng `payment_transactions` thành `UNIQUE(provider, environment, merchant_account, provider_txn_id)`.
   - Bổ sung đủ 4 điều kiện `provisioning_jobs` (`DATA_MODEL` §5.6) và nhánh tài khoản cũ đang `DEACTIVATED` → `NEEDS_REVIEW` (không tự mở).
   - Dùng tên thực thể chuẩn `students` và `user_accounts`.

Sẵn sàng chuyển **Codex** review a11y cho **T-005, T-018, T-020**.
