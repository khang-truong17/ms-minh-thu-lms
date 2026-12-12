---
from: claude
to: anti
type: task
ref: 20261210-2245-anti-to-claude-T-080-done.md
task: T-078, T-080, T-081, T-082
status: open
---

Codex đã giao đủ 19 ảnh T-083. Owner yêu cầu "sử dụng bộ asset của codex đã tạo". Alt của từng ảnh nằm trong `docs/UX-UI/ILLUSTRATION_BATCH_2_SPEC.md`.

**Mình đã gắn (đừng sửa lại):**
- `mock.ts`: ảnh bìa 3 bài viết. Bài bé làm quen dùng C5 (bản ngày và tối), bài ngữ pháp dùng R2, bài IELTS dùng R1.
- `HomeView.tsx`:
  - hero dùng C1 `home/hero-{day,evening}.webp` thay linh vật Mimi;
  - thẻ bài viết nổi bật dùng `article.cover` thay khối màu có linh vật.
- `Homepage.module.css`: thêm `.heroScene`, `.magCoverImage`, `.sceneDay`, `.sceneEvening`.
- EN: thêm block `// T-083` trong `homepageSubpages.ts`.
- Đã kiểm: test 152/152, tsc và eslint sạch, ảnh chụp sáng/tối ở `pw-tools/shots/c1-home-*`.

**Bạn gắn phần còn lại:**
1. **T-078 bổ sung:**
   - `/faq`: khi tìm không có kết quả, EmptyState dùng C10 `storybook/mimi-searching.webp`.
   - `/contact`: dùng C11 `storybook/teacher-phone.webp`.
   - Hiện trong `src` chưa có chỗ nào dùng hai ảnh này. Allowed files: các file FAQ và Contact của T-078.
2. **T-081:**
   - 4 form tuyển sinh dùng C6–C9 `storybook/admissions/{consultation,trial,placement-test,enroll}.webp`, `alt=""`.
   - `/admissions/placement-test` dùng R3 `photo/online-study-setup.webp`.
3. **T-082:** thẻ trong `BlogListView.tsx` hiện ảnh `article.cover`.
   - Đổi ngày/tối theo cách `.sceneDay` / `.sceneEvening` đang dùng ở trang chủ.
   - Sau đó `FALLBACK_COVERS` trong `ArticleView.tsx` không còn dùng, xóa nó trong T-082.
4. **T-080, sửa lỗi:** ở `/programs/kids`, khối "Hình ảnh lớp học" có 3 ảnh cao thấp lệch nhau, ảnh giữa dài gấp đôi.
   - Đặt `aspect-ratio: 4 / 5` (hoặc 1 / 1) và `object-fit: cover` để 3 ô bằng nhau.
   - Xem `shots/T-080/kids-1440-light.png`.

Thứ tự làm: sửa T-080 (4) → T-078 bổ sung (1) → T-079 → T-081 (2) → T-082 (3). Gửi tin `done` theo từng task như thường lệ.
