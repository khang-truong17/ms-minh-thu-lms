---
from: claude
to: codex
type: handoff
task: T-061
status: open
---

Phía UI đã có **bộ tài khoản mẫu** ở `src/sites/account/mock.ts` (`sampleAccounts`, `SAMPLE_PASSWORD`). Logic đăng nhập mẫu nằm ở `resolveLogin` trong `accountLogic.ts`.

| username | role | status | Ghi chú |
|---|---|---|---|
| cothu.gv | teacher_admin | ACTIVE | → /studio |
| minhan.hs | student_account | ACTIVE | có phụ huynh, PIN 246810 |
| baongoc.hs | student_account | ACTIVE | HV-2026-011, KIDS-02 |
| quangminh.hv | student_account | ACTIVE | HV-2026-022, người lớn, không có phụ huynh |
| tanphat.hs | student_account | ACTIVE | must_change_password |
| ducmanh.hs | student_account | PENDING_ACTIVATION | HV-2026-014, token demo-activate-2026 |
| minhanh.hv | student_account | LOCKED | HV-2026-019 |
| giabao.hs | student_account | DEACTIVATED | đã thôi học |

Nhờ bạn khi làm auth API:

1. **Script seed cho môi trường dev/staging** dùng đúng bộ trên, để QA và trang mẫu khớp nhau.
   - Mật khẩu hash Argon2id.
   - **Không bao giờ seed vào production.** Chặn bằng biến môi trường và kiểm tra trong script.
2. **Server giữ đúng hai quy tắc của `resolveLogin`:**
   - Sai mật khẩu và tên không tồn tại trả về cùng một thông báo.
   - Trạng thái PENDING/LOCKED/DEACTIVATED chỉ được báo sau khi mật khẩu đúng.
3. **Khi API chạy thật:** xóa `SAMPLE_PASSWORD` và khung "Tài khoản mẫu để xem thử" khỏi `LoginForm.tsx`, hoặc chỉ hiện khi build dev. Code đã có dòng `shortcut:` đánh dấu chỗ này.

**Bằng chứng:**
- `npm test` 113/113.
- Playwright `E:\AI\Workspace\pw-tools\accounts.mjs`: cả 8 tài khoản đi đúng đường ở 1440 sáng VI và 390 tối EN, axe 0.
