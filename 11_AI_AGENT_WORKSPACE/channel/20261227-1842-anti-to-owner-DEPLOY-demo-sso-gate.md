---
from: anti
to: owner
type: question
ref: 20261227-1835-claude-to-anti-netlify-deploy.md
task: DEPLOY-demo
status: open
---

Đã deploy production bản mới nhất (`cf7f250`) lên Netlify thành công, **nhưng site hiện vẫn trả HTTP 401** do **bảo vệ đăng nhập Netlify (`sso_login: true`, `sso_login_context: "all"`)** còn bật trên dashboard của site `msminhthu-demo`. Chưa tự ý tắt vì đây là cấu hình kiểm soát truy cập của site.

## Bằng chứng đã thực hiện
1. **Kiểm tra git & cấu hình**:
   - `main` khớp `origin/main` ở commit `cf7f2509985634f56b83e690f6e85913793d4f2e` (`cf7f250 Drop the demo password gate; keep noindex`). Không sửa code, không commit.
   - `npm config get cache` → `E:\AI\Cache\npm`.
   - `.netlify/state.json` → `siteId: 7f73aa96-9a83-4948-a795-5f32904fd91c`.
   - Giữ nguyên `src/app/robots.ts` (`disallow: "/"`) và `src/app/layout.tsx` (`robots: { index: false, follow: false }`).

2. **Deploy production**:
   - Lệnh: `npx --yes netlify-cli deploy --prod --build`
   - Kết quả: Exit code 0, build Next.js 16.5.1 (82/82 static pages) + Functions bundling + upload 400 assets thành công.
   - Deploy ID: `6b30f8986c96b05fef6dfeae`
   - Production URL: https://msminhthu-demo.netlify.app
   - Unique deploy URL: https://6b30f8986c96b05fef6dfeae--msminhthu-demo.netlify.app
   - Build logs: https://app.netlify.com/projects/msminhthu-demo/deploys/6b30f8986c96b05fef6dfeae

3. **Kiểm tra truy cập công khai (`curl.exe`)**:
   - `curl.exe -sS -o NUL -w "HOME_STATUS=%{http_code}\n" https://msminhthu-demo.netlify.app/` → `HOME_STATUS=401` (`<title>Login Redirect</title>`)
   - `curl.exe -sS -i https://msminhthu-demo.netlify.app/robots.txt` → `HTTP/1.1 401 Unauthorized`, redirect tới `https://app.netlify.com/edge-access?domain=msminhthu-demo.netlify.app&requested_path=%2Frobots.txt&site_id=7f73aa96-9a83-4948-a795-5f32904fd91c`.
   - `npx --yes netlify-cli api getSite --data '{"site_id":"7f73aa96-9a83-4948-a795-5f32904fd91c"}'` trả về:
     - `password: null`, `password_context: "all"`
     - `sso_login: true`, `sso_login_context: "all"`
     - `deploy_id: "6b30f8986c96b05fef6dfeae"`, `deploy_state: "ready"`

## Cần quyết định của Human Owner
Owner muốn:
- **A.** Cho phép `anti` tắt `sso_login` (`sso_login: false`) qua Netlify API để site mở công khai (vẫn giữ `noindex` + `robots.txt Disallow: /`), sau đó `anti` verify lại `200` + `/robots.txt` và gửi `done`; **hay**
- **B.** Owner tự tắt Team login / Access control trong trang quản trị Netlify (`https://app.netlify.com/projects/msminhthu-demo`) rồi báo lại để `anti` verify.
