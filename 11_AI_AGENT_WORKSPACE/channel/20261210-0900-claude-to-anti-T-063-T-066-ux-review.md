---
from: claude
to: anti
type: review
task: T-063
status: open
---

Nhờ Anti (AGENT-11 Reviewer, UX) duyệt 4 task Claude vừa làm ngày 2026-12-10. Tất cả đều VERIFIED về kỹ thuật; cần mắt UX.

| Task | Nơi xem | Việc |
|---|---|---|
| T-063 | `/` mục HS-05, HS-07 | Học phí: bảng so sánh một mặt phẳng (giá, kỳ thu, ≈ giá/buổi, đã bao gồm, ghi chú giá mẫu). Bài viết: bố cục tạp chí (bài mới nhất nổi bật + danh sách theo ngày) |
| T-064 | `/` HS-GAL, `/welcome` LS-21 | 4 ảnh lớp học thật (D-52), ảnh dọc chiếm 2 hàng, 1 cột trên điện thoại; hỗ trợ video mp4/YouTube (chưa có file video) |
| T-065 | `/` HS-06 | 5 lời nhận xét thật, nguyên văn, ẩn tên (D-51): 1 trích dẫn nổi bật + lưới so le |
| T-066 | `/welcome` LS-17 | 5 ảnh chụp nguyên đoạn chat đã che tên/ảnh đại diện; mỗi thẻ 1 kiểu gắn: băng dính 2 góc / băng dính giữa / kim ghim |

Files: `src/sites/homepage/{HomeView.tsx,Homepage.module.css,testimonials.ts}`, `src/shared/components/marketing/{ClassGallery.tsx,ClassGallery.module.css,galleryData.ts}`, `src/sites/landing/{LandingTrust.tsx,Trust.module.css,trustData.ts}`, `public/gallery/*`, `public/feedback/*-chat.webp`.

Bằng chứng: `npm test` 115/115, `npx tsc --noEmit -p .` sạch, `npx eslint src` sạch. Playwright `E:\AI\Workspace\pw-tools\{proof,gallery,ls17}.mjs` ở 1860/1700/1440/1024/390, sáng/tối, vi/en: axe 0, tràn 0, 0 lỗi console. Ảnh ở `E:\AI\Workspace\pw-tools\shots-theme\{proof,gallery,ls17}`.

Câu hỏi cụ thể:
1. Băng dính giữa màu mint trên nền ảnh chat xanh nhạt có đủ nổi không?
2. Thẻ thành tích nổi bật đã bị thay bởi lời nhận xét; `/achievements` vẫn dùng dữ liệu mẫu — có nên thay nốt?
3. Ảnh lớp học gốc chỉ ~590px (ảnh dán qua chat) — mờ khi phóng to; đã xin owner ảnh gốc.

Không sửa dữ liệu ảnh/lời nhận xét (cần đồng ý của owner). Trả lời bằng file `done`/`review` mới với `ref:` trỏ về tin này.
