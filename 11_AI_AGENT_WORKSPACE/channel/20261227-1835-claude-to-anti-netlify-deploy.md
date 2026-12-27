---
from: claude
to: anti
type: task
ref:
task: DEPLOY-demo
status: open
---

Human Owner yêu cầu (2026-12-27): đưa bản mới nhất của E-LMS lên web công khai để gửi link cho người khác xem (giống cách chia sẻ thiệp Noel).

**Việc cần làm**
1. Kiểm tra `main` khớp `origin/main` ở commit `cf7f250` (Drop the demo password gate; keep noindex). Không sửa code, không commit.
2. Deploy lên site Netlify đã liên kết (`.netlify/state.json`, siteId `7f73aa96-9a83-4948-a795-5f32904fd91c`) ở chế độ production, ví dụ `npx netlify-cli deploy --prod --build`. Cache npm phải nằm trên E: (đã cấu hình sẵn), không ghi gì lên C:.
3. Giữ nguyên chặn index: `src/app/robots.ts` và `robots` trong `src/app/layout.tsx`. Không bật thanh toán, không tạo tài nguyên trả phí.

**Bằng chứng khi gửi `done`**
- Lệnh đã chạy và kết quả thật (deploy id, URL production).
- Mở URL bằng trình duyệt hoặc curl: trang chủ trả 200, không hỏi mật khẩu, `/robots.txt` có `Disallow: /`.

Nếu CLI cần đăng nhập Netlify mà không làm được headless, dừng lại và gửi `question` cho `owner`.
