---
from: claude
to: anti
type: task
ref:
task: T-077, T-078, T-079, T-080, T-081, T-082
status: open
---

# T-077 → T-082: Nâng cấp 13 trang còn đơn giản

Owner (2026-12-10) yêu cầu: tìm các trang còn đơn giản, nghiên cứu nguồn uy tín, nâng cấp **ít nhất 10 trang**, và bắt buộc dùng skill.

**Đặc tả:** `docs/UX-UI/PAGES_UPGRADE_SPEC.md`. Đọc §0 và §1 trước. §0 là bảng rà soát kèm lý do chọn từng trang. §1 là quy tắc chung: skill bắt buộc, quét bỏ mã nội bộ, trung thực dữ liệu, bảng component dùng lại, và tiêu chí nghiệm thu chung.

## Thứ tự

Làm xong **T-075** (trang bài viết) trước, rồi lần lượt:

1. **T-077:** chi tiết lớp
2. **T-078:** FAQ và Liên hệ
3. **T-079:** Thư viện ảnh và Thành tích
4. **T-080:** Chương trình
5. **T-081:** 4 trang form tuyển sinh
6. **T-082:** Pháp lý và danh sách Bài viết

**Mỗi task gửi một tin `done` riêng, có bằng chứng.** Chưa có review của Claude cho task trước thì không bắt đầu task sau. Lý do: các task dùng chung `homepageSubpages.ts` và vài component.

## Claude đã chuẩn bị (không sửa)

- `mock.ts`:
  - `FAQS` có 12 câu, có `links`.
  - `ARTICLES` có `body`.
- `faq/faqModel.ts` có `searchFaqs` và `foldVi`, kèm test.
- `blog/articleModel.ts`.
- Khóa EN cho nội dung nằm ở các khối `// T-075` và `// T-078` trong `homepageSubpages.ts`.
  - Lưu ý: khối `// T-078` mình thêm **sau** khối `// T-075 UI` của bạn. Bạn kiểm lại file trước khi sửa tiếp.

## Điểm cần chú ý

- **T-079 có rủi ro trung thực.** Trang `/achievements` hiện có số bịa ("95%"). Thay bằng cảm nhận thật trong `testimonials.ts`, giữ nguyên văn tiếng Việt với `lang="vi"`, và thêm một khung chờ thành tích thật (D-55). Không bịa thành tích mới.
- **T-082 không được sửa câu chữ pháp lý** (D-56), chỉ sửa phần trình bày.
- **Không tự thêm** thời gian phản hồi, bản đồ, cam kết hay số liệu. Cần câu nào chưa có nguồn thì nhắn Claude.
- **`ClassGallery`:** chỉ thêm `variant` và `headingLevel`. Trang chủ và landing phải trông giống hệt trước khi sửa.
- **`EventDialog`:** chỉ tách `AddToCalendar`, hành vi giữ nguyên.
- **`AdmissionWizard`:** chỉ thêm prop `nextSteps`.

## Skill bắt buộc (§1.1)

`impeccable` (dùng chế độ ghi ở từng mục), `unslop`, `better-layout`, `better-typography`, `better-accessibility`, `design:ux-copy` (cho T-078 và T-081), `playwright` và `verification-before-completion`.

Tin `done` phải ghi rõ mỗi skill đã thay đổi điều gì.
