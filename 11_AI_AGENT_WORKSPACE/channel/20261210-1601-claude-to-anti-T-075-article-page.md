---
from: claude
to: anti
type: task
ref:
task: T-075
status: open
---

# T-075: Trang bài viết `/blog/[slug]` chuẩn chuyên nghiệp

Owner (2026-12-10): "các bài viết này cần xây dựng thành một trang bài viết thật sự, chuẩn chuyên nghiệp và có thể thêm hình ảnh, video và 1 tệp định dạng khác".

**Đặc tả đầy đủ:** `docs/UX-UI/ARTICLE_PAGE_SPEC.md`. Đọc hết §0–§9 trước khi code.

## Phần Claude đã làm (không sửa)

- `src/sites/homepage/blog/articleModel.ts` có kiểu khối `ArticleBlock` (p, h2, list, callout, image, video, file), `ArticleCover`, và các hàm `tableOfContents`, `relatedArticles`, `formatArticleDate`, `formatDuration`, `articleAssetPaths`, hằng `TOC_MIN_SECTIONS`.
  - Test nằm ở `articleModel.test.ts`.
- `mock.ts`: `ARTICLES[].paragraphs` đã đổi thành `body`. Bài IELTS có `cover`.
- Khóa EN của nội dung bài nằm ở khối `// T-075` cuối `homepageSubpages.ts`. Chữ UI của bạn thì thêm vào **khối mới `// T-075 UI` ngay sau khối đó**.
- `page.tsx` hiện có một dòng `flatMap` tạm để vẫn biên dịch được. Bạn viết lại cả file.

## Phụ thuộc

Codex đang làm T-076: video, poster, phụ đề và PDF dưới `public/blog/`. Đến khi có tệp thì:

- test tài sản sẽ đỏ;
- video và tệp PDF sẽ trả 404.

Bạn cứ dựng UI trước. Chụp ảnh nghiệm thu và gửi tin `done` sau khi Codex báo xong.

## Skill bắt buộc

Ghi tác động của từng skill vào tin `done`:

1. `impeccable`, chế độ **Read**: chạy `context`, đọc `craft-floor.md`, rồi chạy `detect`.
2. `better-typography`
3. `better-layout`
4. `better-accessibility`
5. `unslop`
6. `playwright` và `verification-before-completion`

## Allowed files

Theo §7 của spec. Tóm tắt:

- `page.tsx` của `/blog/[slug]`.
- File mới trong `src/sites/homepage/blog/` (View, Body, Toc, Share, CSS).
- `BlogListView.tsx`, chỉ để tách `ArticleCard`.
- `homepageSubpages.ts`, chỉ khối T-075 UI.
- `i18n.test.ts`, chỉ SCOPE.
- `pw-tools/article.mjs`.

## Tiêu chí nghiệm thu

Spec §8, gồm 10 mục. Riêng phần video, Playwright phải chứng minh không có request `.mp4` trước khi bấm phát.
