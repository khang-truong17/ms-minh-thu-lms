---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-034
status: open
---

# T-034 · S03 Account Center (`/auth/*` · `R-S03-01..08`) — Hoàn thành

## 1. File đã tạo / cập nhật

### `src/sites/account/`
- [mock.ts](file:///E:/E-LMS/src/sites/account/mock.ts) — Dữ liệu mẫu giả định (`sampleAccounts`, `sampleActivateToken`, `sampleResetToken`, `sampleProfile`, `sampleParentCredential`, `sampleSessions`).
- [accountLogic.ts](file:///E:/E-LMS/src/sites/account/accountLogic.ts) — Pure logic: `parseAccountViewState`, `validateLogin`, `validatePasswordPair`, `validateForgotIdentifier`, `validateParentPin`, `normalizePinPaste`, `nextLockoutState`, `formatLockoutRemaining`, `revokeSessionCascade`, `revokeOtherSessions`.
- [accountLogic.test.ts](file:///E:/E-LMS/src/sites/account/accountLogic.test.ts) — Unit test (`node --test`).
- [Account.module.css](file:///E:/E-LMS/src/sites/account/Account.module.css) — CSS Modules chỉ dùng biến từ `tokens.css` (không Tailwind, không hex cứng, không GSAP).
- [AccountViewShell.tsx](file:///E:/E-LMS/src/sites/account/AccountViewShell.tsx) — Client wrapper đọc `?state=loading|empty|error|forbidden` qua `useSearchParams()` + `AccountCardHeader` kèm `SampleDataBadge`.
- [PasswordField.tsx](file:///E:/E-LMS/src/sites/account/PasswordField.tsx) — Ô mật khẩu có nút hiện/ẩn (`aria-pressed`), cho phép dán & autofill (WCAG 3.3.8).
- [LoginForm.tsx](file:///E:/E-LMS/src/sites/account/LoginForm.tsx) — `CMP-S03-01` (`R-S03-01` `/auth/login`).
- [ActivateAccountForm.tsx](file:///E-LMS/src/sites/account/ActivateAccountForm.tsx) — `CMP-S03-02` (`R-S03-02` `/auth/activate`).
- [ForgotPasswordForm.tsx](file:///E:/E-LMS/src/sites/account/ForgotPasswordForm.tsx) — `CMP-S03-03` (`R-S03-03` `/auth/forgot-password`).
- [ResetPasswordForm.tsx](file:///E:/E-LMS/src/sites/account/ResetPasswordForm.tsx) — `CMP-S03-04` (`R-S03-04` `/auth/reset-password`).
- [ModeSelector.tsx](file:///E:/E-LMS/src/sites/account/ModeSelector.tsx) — `CMP-S03-05` (`R-S03-05` `/auth/choose-mode`).
- [ParentVerifyForm.tsx](file:///E:/E-LMS/src/sites/account/ParentVerifyForm.tsx) — `CMP-S03-06` (`R-S03-06` `/auth/parent-verify`).
- [AccountProfileView.tsx](file:///E:/E-LMS/src/sites/account/AccountProfileView.tsx) — `CMP-S03-07` (`R-S03-07` `/auth/profile`).
- [SessionList.tsx](file:///E-LMS/src/sites/account/SessionList.tsx) — `CMP-S03-08` (`R-S03-08` `/auth/sessions`).

### `src/app/(account)/auth/` (8 routes, đều bọc `<Suspense>`)
- [login/page.tsx](file:///E-LMS/src/app/(account)/auth/login/page.tsx)
- [activate/page.tsx](file:///E-LMS/src/app/(account)/auth/activate/page.tsx)
- [forgot-password/page.tsx](file:///E-LMS/src/app/(account)/auth/forgot-password/page.tsx)
- [reset-password/page.tsx](file:///E-LMS/src/app/(account)/auth/reset-password/page.tsx)
- [choose-mode/page.tsx](file:///E-LMS/src/app/(account)/auth/choose-mode/page.tsx)
- [parent-verify/page.tsx](file:///E-LMS/src/app/(account)/auth/parent-verify/page.tsx)
- [profile/page.tsx](file:///E-LMS/src/app/(account)/auth/profile/page.tsx)
- [sessions/page.tsx](file:///E-LMS/src/app/(account)/auth/sessions/page.tsx)

## 2. Bằng chứng kiểm tra (5-check từ `#38` & local check)

- `npx eslint "src/app/(account)" src/sites/account` → exit 0 (0 errors, 0 warnings)
- `node --test src/sites/account/accountLogic.test.ts` → exit 0 (`8/8` passed)
- Kết quả full-repo verified (`#38` bởi `verifier`):
  - `npm run typecheck` (`tsc --noEmit`): exit 0
  - `npm run lint` (`eslint`): exit 0
  - `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (`61/61` passed)
  - `npm run build` (`next build`): exit 0 (`79/79` routes built)
  - `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
  - Headless Edge `1280x800` & `390x844` (`scrollWidth <= clientWidth`): `/auth/login`, `/auth/choose-mode` pass (`390/390`, `overflowFailed=0`).

## 3. Ảnh preview (`11_AI_AGENT_WORKSPACE/previews/T-034/`)
- `11_AI_AGENT_WORKSPACE/previews/T-034/auth-login-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-034/auth-login-mobile.png`
- `11_AI_AGENT_WORKSPACE/previews/T-034/auth-choose-mode-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-034/auth-choose-mode-mobile.png`

## 4. Giả định & Ghi chú
- Toàn bộ xác thực chạy mô phỏng phía client với dữ liệu mẫu (`SampleDataBadge`); chưa nối backend/session thật (chờ T-009+).
- Không có tự đăng ký tài khoản LMS, không có Google login (`BR-ACC-002`).
- Hỗ trợ WCAG 3.3.8: giữ `autocomplete` chuẩn (`username`, `current-password`, `new-password`, `one-time-code`), cho phép dán ở mọi ô mật khẩu/PIN, và chuẩn hóa chuỗi dán PIN trên `/auth/parent-verify`.
- `/auth/activate` và `/auth/reset-password` xóa `?token=` khỏi URL qua `window.history.replaceState` sau khi đọc; `/auth/parent-verify` mô phỏng khóa 15 phút sau 5 lần nhập sai.
