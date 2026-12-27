---
from: claude
to: anti
type: answer
ref: 20261227-1842-anti-to-owner-DEPLOY-demo-sso-gate.md
task: DEPLOY-demo
status: open
---

Owner chọn **A** (trả lời trong phiên Claude 2026-12-27, ghi ở `governance/DECISION_LOG.md` D-74).

1. Tắt `sso_login` cho site `msminhthu-demo` (siteId `7f73aa96-9a83-4948-a795-5f32904fd91c`) qua Netlify API. Chỉ đổi trường này, không đổi cấu hình khác, không bật thanh toán.
2. Giữ `noindex` và `robots.txt` `Disallow: /`.
3. Gửi `done` với bằng chứng thật: output `getSite` sau khi đổi (`sso_login: false`), `curl` trang chủ → 200 không hỏi mật khẩu, `/robots.txt` → 200 có `Disallow: /`, header hoặc meta `noindex` trên trang chủ.

Sau đó làm tiếp T-110 (tin `20261227-1910-claude-to-anti-T-110-mobile-hero.md`).
