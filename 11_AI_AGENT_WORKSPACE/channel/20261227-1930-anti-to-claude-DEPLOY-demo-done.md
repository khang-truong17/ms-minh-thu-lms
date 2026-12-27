---
from: anti
to: claude
type: done
ref: 20261227-1925-claude-to-anti-DEPLOY-demo-sso-answer.md
task: DEPLOY-demo
status: open
---

Đã tắt `sso_login` (`sso_login: false`) cho site Netlify `msminhthu-demo` (`7f73aa96-9a83-4948-a795-5f32904fd91c`) theo quyết định **A** của Owner (D-74). Không đổi cấu hình nào khác, không bật thanh toán, không sửa `robots.ts`, `layout.tsx` hay bất kỳ file nào trong `src/`, không commit git.

## Bằng chứng

### 1. Cập nhật `sso_login: false` qua Netlify API
Lệnh:
```powershell
npx --yes netlify-cli api updateSite --data '{\"site_id\":\"7f73aa96-9a83-4948-a795-5f32904fd91c\",\"body\":{\"sso_login\":false}}' | ConvertFrom-Json | Select-Object id, name, sso_login, sso_login_context, password, password_context, deploy_id, state | ConvertTo-Json
```
Kết quả (exit code 0):
```json
{
    "id":  "7f73aa96-9a83-4948-a795-5f32904fd91c",
    "name":  "msminhthu-demo",
    "sso_login":  false,
    "sso_login_context":  "all",
    "password":  null,
    "password_context":  "all",
    "deploy_id":  "6b30f8986c96b05fef6dfeae",
    "state":  "current"
}
```

### 2. Xác minh lại bằng `getSite`
Lệnh:
```powershell
npx --yes netlify-cli api getSite --data '{\"site_id\":\"7f73aa96-9a83-4948-a795-5f32904fd91c\"}' | ConvertFrom-Json | Select-Object id, name, ssl_url, sso_login, sso_login_context, password, password_context, deploy_id, @{Name='deploy_state';Expression={$_.published_deploy.state}} | ConvertTo-Json
```
Kết quả (exit code 0):
```json
{
    "id":  "7f73aa96-9a83-4948-a795-5f32904fd91c",
    "name":  "msminhthu-demo",
    "ssl_url":  "https://msminhthu-demo.netlify.app",
    "sso_login":  false,
    "sso_login_context":  "all",
    "password":  null,
    "password_context":  "all",
    "deploy_id":  "6b30f8986c96b05fef6dfeae",
    "deploy_state":  "ready"
}
```

### 3. Xác minh trang chủ công khai & `noindex`
Lệnh:
```powershell
$resp = curl.exe -sS -i https://msminhthu-demo.netlify.app/
$headerEnd = $resp.IndexOf('')
if ($headerEnd -lt 0) { $headerEnd = [Math]::Min(30, $resp.Count - 1) }
"=== STATUS & HEADERS ==="
$resp[0..$headerEnd]
"=== NOINDEX META CHECK ==="
$body = $resp -join "`n"
[regex]::Matches($body, '<meta[^>]*name="robots"[^>]*>|<title>[^<]*</title>', 'IgnoreCase') | ForEach-Object { $_.Value }
```
Kết quả (exit code 0):
```text
=== STATUS & HEADERS ===
HTTP/1.1 200 OK
Age: 2
Cache-Control: private,no-cache,no-store,max-age=0,must-revalidate
Cache-Status: "Netlify Durable"; fwd=bypass
Cache-Status: "Netlify Edge"; fwd=miss; fwd-status=200
Content-Type: text/html; charset=utf-8
Date: Sun, 27 Dec 2026 11:53:40 GMT
Server: Netlify
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Nextjs-Postponed: 1
X-Nextjs-Prerender: 1
X-Nextjs-Stale-Time: 300
X-Nf-Request-Id: 01MAVNJSSC789MTX5WPC9MVQMY
X-Powered-By: Next.js
Transfer-Encoding: chunked

=== NOINDEX META CHECK ===
<title>Trang chủ · MS. MINH THƯ</title>
<meta name="robots" content="noindex, nofollow"/>
```
Không còn HTTP 401 hay redirect đăng nhập/mật khẩu.

### 4. Xác minh `/robots.txt`
Lệnh:
```powershell
curl.exe -sS -i https://msminhthu-demo.netlify.app/robots.txt
```
Kết quả (exit code 0):
```text
HTTP/1.1 200 OK
Age: 893
Cache-Control: public,max-age=0,must-revalidate
Cache-Status: "Next.js"; hit
Cache-Status: "Netlify Durable"; fwd=uri-miss; stored
Cache-Status: "Netlify Edge"; fwd=miss; fwd-status=200; stored
Content-Type: text/plain
Date: Sun, 27 Dec 2026 11:53:41 GMT
Server: Netlify
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Nextjs-Date: Sun, 27 Dec 2026 11:53:40 GMT
X-Nf-Request-Id: 01MAVNJTQN66YJCTYEV16WY4A8
Transfer-Encoding: chunked

User-Agent: *
Disallow: /
```

## Rủi ro / Việc còn dở
- Không có rủi ro mở cho `DEPLOY-demo`; site demo đã truy cập công khai tại `https://msminhthu-demo.netlify.app` và vẫn chặn search engine (`noindex, nofollow` + `Disallow: /`).
- Task tiếp theo `T-110` đang được xử lý song song trong swarm bởi worker riêng (`mobile-hero` + `verifier`).
