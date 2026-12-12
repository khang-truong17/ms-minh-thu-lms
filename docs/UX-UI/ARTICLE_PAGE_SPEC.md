# ARTICLE_PAGE_SPEC — Trang bài viết `/blog/[slug]` (T-075, tài sản T-076)

- Người viết: Claude (BA/Architect). Người làm UI: Anti. Người làm tài sản media: Codex. Reviewer: Claude.
- Yêu cầu của owner (2026-12-10): "các bài viết này cần xây dựng thành một trang bài viết thật sự, chuẩn chuyên nghiệp và có thể thêm hình ảnh, video và 1 tệp định dạng khác".
- Đã có sẵn (Claude làm, **Anti không sửa**):
  - `src/sites/homepage/blog/articleModel.ts`: kiểu `ArticleBlock`, `ArticleCover`, các hàm `tableOfContents`, `headingId`, `relatedArticles`, `formatArticleDate`, `formatDuration`, `articleAssetPaths`, hằng `TOC_MIN_SECTIONS`.
  - `articleModel.test.ts`: 5 test. Test "every image… exists in public/" sẽ đỏ cho tới khi Codex nộp T-076.
  - `mock.ts`: `ArticleItem.paragraphs` đổi thành `body: ArticleBlock[]`, thêm `cover?` và `updatedAt?`. Bài IELTS có ảnh bìa, danh sách, video, tệp PDF và hộp ghi chú. Hai bài kia có ảnh cutout.
  - Khóa EN cho nội dung bài viết nằm ở khối `// T-075` trong `homepageSubpages.ts`.

## 0. Vấn đề của trang hiện tại

1. Thân bài chỉ là các đoạn văn, nằm trong một Card. Không có tiêu đề mục, danh sách, ảnh, video hay tệp đính kèm.
2. Chưa có tác giả. Ngày hiển thị dạng thô `2026-12-01`.
3. Dòng chữ dài hết cả Card, khoảng 110 ký tự mỗi dòng ở 1440px. Khó đọc.
4. Đọc xong bài không có lối đi tiếp: không có bài liên quan, không có cách chia sẻ.

## 1. Nghiên cứu và điều rút ra

| Nguồn | Điều rút ra cho trang này |
|---|---|
| NN/g, [Table of Contents: The Ultimate Design Guide](https://www.nngroup.com/articles/table-of-contents/) | Mục lục cho tổng quan và nhảy thẳng tới phần cần đọc. Nhãn mục lục phải trùng chữ với tiêu đề mục. Đặt ở cột phải và dính khi cuộn (sticky) trên màn rộng. **Bài ngắn thì không cần mục lục**, nên chỉ hiện khi có từ 3 mục (`TOC_MIN_SECTIONS`). |
| NN/g, [5 Formatting Techniques for Long-Form Content](https://www.nngroup.com/articles/formatting-long-form-content/) và [In-Page Links](https://www.nngroup.com/articles/in-page-links-content-navigation/) | Dùng tiêu đề mục, gạch đầu dòng và hộp ghi chú để người đọc lướt được. Link trong trang phải cuộn tới đúng tiêu đề, không bị header che. |
| Smashing Magazine, [Balancing Line Length And Font Size](https://www.smashingmagazine.com/2014/09/balancing-line-length-font-size-responsive-web-design/) | Mỗi dòng nên dài 45–75 ký tự. Chọn tối đa **68ch** cho thân bài, chữ 18px. |
| W3C WAI, [Making Audio and Video Media Accessible](https://www.w3.org/WAI/media/av/) và [Planning](https://www.w3.org/WAI/media/av/planning/) | Nên có **cả phụ đề và bản lời thoại riêng** (WCAG 1.2.2 mức A, 1.2.3, 1.2.8). Bản lời thoại phải dễ tìm, nằm ngay cạnh video. Trình phát phải dùng được bằng bàn phím. |
| GOV.UK, [Attachment component](https://design-guide.publishing.service.gov.uk/components/attachment/) và [Attachments guidance](https://guidance.publishing.service.gov.uk/formatting-content/attachments/) | Thẻ tệp đính kèm gồm: hình đại diện tài liệu, tiêu đề là link, sau đó **định dạng và dung lượng**, rồi mô tả ngắn. Chữ của link phải có nghĩa khi đứng một mình. |
| web.dev, [Best practices for third-party embeds](https://web.dev/articles/embed-best-practices) và Chrome, [Third-party facades](https://developer.chrome.com/docs/lighthouse/performance/third-party-facades) | Video không được tải trước khi người đọc bấm phát. Video tự lưu trữ dùng `preload="none"` cùng `poster`. Video YouTube (sau này) dùng mặt nạ thay thế (facade): ảnh thumbnail và nút phát, bấm mới chèn iframe. |
| Next.js 16, `node_modules/next/dist/docs/app/guides/json-ld.md` | Dữ liệu có cấu trúc (JSON-LD) nhúng bằng `<script type="application/ld+json">`, thay `<` bằng `\u003c`. **Chưa làm ở task này** vì schema `Article` cần URL tuyệt đối mà site chưa có domain. Xem §9. |

## 2. Bố cục

**Từ 1024px trở lên** có hai cột. Cột bài viết dùng `minmax(0, 1fr)`, tối đa 760px. Cột phải rộng 280px, cách cột bài `--space-12`.

```
Breadcrumb: Trang chủ / Bài viết / Thông báo
┌───────────────────────────────────────────────┐ ┌──────────────────────┐
│ [Thông báo] [Dữ liệu mẫu]                     │ │ TRONG BÀI NÀY        │  ← sticky, top 96px
│ H1 Cần chuẩn bị gì trước buổi kiểm tra…       │ │ │ Bài kiểm tra gồm…  │  (aria-current = mục đang đọc)
│ Lead (excerpt), chữ lớn, màu phụ               │ │   Bạn cần chuẩn bị gì│
│ (avatar) Cô Minh Thư · 1 tháng 12, 2026 · 3 phút│ │   Sau buổi kiểm tra  │
│ ┌───────────── ảnh bìa 3:2 ─────────────────┐ │ ├──────────────────────┤
│ └────────────────────────────────────────────┘ │ │ Cần tư vấn lộ trình? │
│ Thân bài (tối đa 68ch)                         │ │ [Đăng ký tư vấn]     │
│   đoạn · H2 · danh sách · video · tệp · ghi chú│ │ [Xem bài viết khác]  │
│ ─────────                                      │ └──────────────────────┘
│ Chia sẻ: [Sao chép liên kết]                   │
└───────────────────────────────────────────────┘
Bài viết liên quan: 2 thẻ
```

**Dưới 1024px** chỉ có một cột, theo thứ tự:

1. Header bài
2. Ảnh bìa
3. Mục lục dạng `<details>` "Trong bài này (3 mục)", đóng sẵn
4. Thân bài
5. Chia sẻ
6. Thẻ "Cần tư vấn lộ trình?"
7. Bài liên quan

Bỏ Card bao quanh thân bài. Một bài đọc dài đặt trong Card trông giống form. Thân bài nằm thẳng trên nền trang. Chỉ thẻ tư vấn và thẻ bài liên quan dùng Card.

## 3. Thành phần

### 3.1 Header bài (`<header>` bên trong `<article>`)

- **Dòng nhãn:** pill chuyên mục và `<SampleDataBadge />`, giữ như hiện tại.
- **H1:** cỡ chữ `pageTitle` hiện có, `max-width: 22ch`, `text-wrap: balance`.
- **Lead:** chính là `excerpt`. Dùng `--text-lg-size`, màu chữ phụ, `max-width: 60ch`.
- **Byline:**
  - Avatar tròn 40px, file `/images/teacher/ms-minh-thu-avatar.webp`, `alt=""` vì tên đã đứng ngay cạnh.
  - Tên "Cô Minh Thư" là link tới `/about`.
  - `<time dateTime="2026-12-01">` hiển thị `formatArticleDate(iso, locale)`.
  - Nếu có `updatedAt` thì thêm "· Cập nhật {ngày}" bằng một `<time>` thứ hai.
  - Sau cùng là `readTime`.
  - Ngăn cách bằng dấu "·" có `aria-hidden`.

### 3.2 Ảnh bìa (khi có `cover`)

- Dùng `<figure>` với tỉ lệ 3:2, bo góc `--radius-lg`.
- Ảnh ngày và ảnh tối đi theo cặp, giống `FormatIllustration` trong `FormatKit.tsx`: `.day` hiện mặc định, `.evening` hiện khi `:root[data-theme="dark"]` hoặc khi `prefers-color-scheme: dark` mà không có `data-theme="light"`. Chép quy tắc CSS này, không import `FormatKit`.
- Dùng `next/image` có `unoptimized`. Đây là ảnh LCP nên cần preload. Next 16 đã đổi API `priority`, nên đọc `node_modules/next/dist/docs/` mục Image trước khi chọn prop. Chỉ ảnh ngày được preload.

### 3.3 Thân bài: `ArticleBody` render từng khối

| Khối | HTML | Chi tiết |
|---|---|---|
| `p` | `<p>` | `--text-lg-size` (18px), `line-height: 1.75`. Tiếng Việt có dấu chồng nên cần dòng cao hơn 1.5. `max-width: 68ch`, cách đoạn `1em`. |
| `h2` | `<h2 id>` | `id` lấy **theo đúng thứ tự** từ `tableOfContents(body)`, không tự tạo id khác. `scroll-margin-top: 96px` để header cố định không che. Cách trên `--space-12`, cách dưới `--space-4`. |
| `list` | `<ul>` / `<ol>` | `::marker` dùng màu accent của brand. Cách giữa các mục `--space-2`. |
| `callout` | `<aside aria-label={title}>` | Nền `--color-semantic-bg-subtle`, bo `--radius-lg`, padding `--space-6`. Icon `Lightbulb` 18px, tiêu đề đậm 600, sau đó là đoạn văn. **Không** dùng viền trái tô màu (side-stripe). |
| `image` | `<figure>` + `<figcaption>` | `fit: "scene"`: rộng hết cột, bo góc. `fit: "cutout"` (ảnh nhân vật hoặc đồ vật nền trong): căn giữa trên một panel `bg-subtle`, bo `--radius-lg`, padding `--space-6`, ảnh cao tối đa 280px, `object-fit: contain`. Dùng `alt` của khối qua `t()`. Chú thích nhỏ (`--text-sm-size`), màu phụ. Ảnh lazy. |
| `video` | `<figure>` | Xem §3.4 |
| `file` | thẻ tệp | Xem §3.5 |

Mọi chữ trong khối đều đi qua `t()`. Nội dung tiếng Việt chính là khóa dịch.

### 3.4 Video

- Dùng `<video controls preload="none" poster={poster} playsInline>`. Chiều rộng 100%, `aspect-ratio: 16 / 9`, bo góc, nền `#000`.
  - Không dùng `MediaPlayer` của LMS. Component đó dành cho URL có chữ ký và không hỗ trợ `<track>`. Trình điều khiển gốc của trình duyệt đã có menu phụ đề, toàn màn hình và phím tắt.
- Mỗi phần tử trong `tracks` thành một `<track kind="captions" srcLang={lang} label={lang === "vi" ? "Tiếng Việt" : "English"} src>`. Track trùng ngôn ngữ đang chọn có `default`.
- `<figcaption>` nằm dưới video, gồm:
  - tiêu đề `title` (đậm);
  - thời lượng `formatDuration(durationSec)`, ví dụ "0:24", dạng `<span>` có `aria-label` "Thời lượng 0:24";
  - dòng `caption`.
- Dưới figcaption là `<details>` với `<summary>` "Xem lời thoại". Bên trong mỗi dòng `transcript` là một `<p>`.
- Video YouTube **chưa làm** vì chưa có video thật. Khi có thì thêm `provider: "youtube"` vào kiểu dữ liệu (việc của Claude) và dùng facade như §1.

### 3.5 Thẻ tệp đính kèm (theo GOV.UK)

```
┌────────┐  Danh sách chuẩn bị trước buổi kiểm tra đầu vào   ← link, mở tệp
│  PDF   │  PDF · 182.4 KB                                    ← màu phụ, tabular-nums
│  ▤     │  Một trang, in ra để đánh dấu từng mục…            ← mô tả
└────────┘  [⤓ Tải xuống]                                     ← nút secondary, có thuộc tính download
```

- Hình đại diện tài liệu là khối 56×72, viền 1px, góc trên bên phải gấp xuống (dùng `clip-path`, không dùng ảnh). Bên trong có icon `FileText` và nhãn `format`.
- **Dung lượng không ghi tay.** `page.tsx` là server component, tự đo bằng `statSync(join(process.cwd(), "public", href)).size` cho mọi khối `file`, rồi truyền `fileSizes: Record<string, number>` xuống view. Định dạng bằng `formatFileSize` có sẵn trong `src/shared/components/media/fileUploadLogic.ts`.
- `aria-label` của nút: "Tải xuống {title} ({format}, {size})". Link tiêu đề mở tệp trong cùng tab, để trình duyệt tự xem PDF.
- Toàn thẻ có nền trang, viền `--color-semantic-border`, bo `--radius-lg`, padding `--space-5`.

### 3.6 Mục lục (`ArticleToc`)

- Chỉ render khi `tableOfContents(body).length >= TOC_MIN_SECTIONS`. Bài IELTS có 3 mục nên có mục lục. Hai bài còn lại chỉ có 2 mục nên không có.
- Cấu trúc: `<nav aria-label="Trong bài này">`, tiêu đề nhỏ "Trong bài này", rồi `<ol>` các link `#id`.
- Theo dõi mục đang đọc bằng `IntersectionObserver` với `rootMargin: "-96px 0px -60% 0px"`.
  - Link đang active có `aria-current="location"`, màu accent, và một chấm 6px bên trái. Không làm thanh dọc.
- Khi bấm link: để trình duyệt tự cuộn, vì `scroll-margin-top` đã lo khoảng trống.
  - Nếu `prefers-reduced-motion` thì không cuộn mượt. Kiểm tra lại `scroll-behavior` trong `globals.css`.
- Dưới 1024px: bọc trong `<details>`, `<summary>` "Trong bài này ({n} mục)". Bấm một link thì đóng `<details>`.

### 3.7 Chia sẻ

- Một nút "Sao chép liên kết" (icon `Link`). Bấm thì gọi `navigator.clipboard.writeText(location.href)`.
- Thành công: trong 2 giây đổi chữ thành "Đã sao chép liên kết", có vùng `aria-live="polite"` để trình đọc màn hình báo.
- Lỗi (không có quyền clipboard): hiện ô input readonly chứa URL đã được chọn sẵn.
- Không nhúng nút mạng xã hội. Ở Việt Nam, phụ huynh chủ yếu dán link vào Zalo, nên chỉ cần sao chép liên kết.

### 3.8 Thẻ tư vấn và bài liên quan

- Thẻ "Cần tư vấn lộ trình?" giữ nguyên chữ và link như hiện tại. Trên màn rộng thì nằm trong cột phải, dưới mục lục.
- **Bài liên quan:**
  - Tiêu đề h2 "Bài viết liên quan", lấy 2 bài từ `relatedArticles(article, ARTICLES)`.
  - Dùng lại thẻ bài viết của `BlogListView`. Được phép tách thẻ đó thành `ArticleCard` export từ `BlogListView.tsx`, hoặc chuyển sang file riêng trong `blog/`.
  - Không tạo kiểu thẻ thứ hai.

### 3.9 Metadata

`generateMetadata` giữ `title` và `description`, thêm:

```ts
openGraph: {
  type: "article",
  title,
  description,
  publishedTime,
  modifiedTime: updatedAt ?? publishedTime,
}
```

Không thêm ảnh OG, vì chưa có `metadataBase`.

## 4. Giao diện

- Bề mặt này thuộc chế độ **Read** (impeccable). Ưu tiên đọc thoải mái, phần khung để yên.
  - Điểm giàu màu duy nhất là ảnh bìa và ảnh minh họa storybook.
  - Không gradient, không glow, không emoji.
- Theme tối:
  - Ảnh bìa đổi sang bản tối (evening). Panel ảnh cutout dùng `bg-subtle` của theme tối.
  - Poster video giữ nguyên.
  - Tương phản chữ phụ (lead, chú thích, dòng định dạng tệp) phải đạt ít nhất 4.5:1 ở cả 2 theme.
- Hiệu ứng: chỉ cần đổi màu link mục lục trong 120ms. Không có hiệu ứng xuất hiện khi cuộn trong thân bài.

## 5. i18n

- Chữ UI mới (ví dụ "Trong bài này", "Xem lời thoại", "Tải xuống", "Sao chép liên kết", "Đã sao chép liên kết", "Bài viết liên quan", "Cập nhật", "Thời lượng", "Tiếng Việt") thêm vào **khối mới `// T-075 UI`** ở cuối `homepageSubpages.ts`, ngay sau khối nội dung của Claude.
  - Trước khi thêm, grep để chắc khóa chưa có. Khóa trùng gây lỗi TS1117.
- `t()` hỗ trợ `{vars}`. Ví dụ: `t("Trong bài này ({n} mục)", { n })`, `t("Tải xuống {title} ({format}, {size})", …)`.
- Thêm các file UI mới vào `SCOPE` của `i18n.test.ts`.
- Bản EN của ngày dùng `formatArticleDate(iso, "en")`.

## 6. Skill Anti phải dùng (ghi tác động của từng skill vào tin `done`)

1. **`impeccable`**
   - Chạy `context --target src/sites/homepage/blog`.
   - Đọc `reference/craft-floor.md` trước khi sửa UI.
   - Chế độ **Read**. Cuối cùng chạy `detect`.
2. **`better-typography`**: độ dài dòng 68ch, line-height cho tiếng Việt, thang chữ H1/lead/H2/body/caption, `text-wrap`.
3. **`better-layout`**: lưới 2 cột và cột phải sticky, nhịp khoảng cách 4px, thứ tự các khối trên mobile.
4. **`better-accessibility`**: `nav` của mục lục, `aria-current`, video có track phụ đề, bản lời thoại, nhãn của link tải, vùng `aria-live`.
5. **`unslop`**: kiểm tra phần khung có yên không, và không có side-stripe, glow hay chữ gradient.
6. **`playwright`** và **`verification-before-completion`**: có bằng chứng thật trước khi gửi tin `done`.

## 7. Allowed files

- **Viết lại:** `src/app/(homepage)/blog/[slug]/page.tsx`
  - Server component: tìm bài, đo `fileSizes`, khai báo metadata, render view.
  - Dòng `flatMap` tạm của Claude trong file này được phép thay bỏ.
- **File mới** trong `src/sites/homepage/blog/`: `ArticleView.tsx`, `ArticleBody.tsx`, `ArticleToc.tsx`, `ArticleShare.tsx`, `Article.module.css`. Mỗi file dưới khoảng 250 dòng.
- **Sửa:** `src/sites/homepage/BlogListView.tsx` (chỉ để tách `ArticleCard`), `src/shared/i18n/en/homepageSubpages.ts` (chỉ khối T-075 UI), `src/shared/i18n/i18n.test.ts` (SCOPE).
- **Script:** `E:\AI\Workspace\pw-tools\article.mjs`. Ảnh chụp lưu ở `E:\AI\Workspace\pw-tools\shots\T-075\`.
- **Không sửa:** `articleModel.ts` và test của nó, `mock.ts`, `MediaPlayer.tsx`, `FormatKit.tsx`, `public/blog/**` (thuộc Codex). Cần đổi gì ở những file này thì nhắn Claude.
- Không thêm dependency.

## 8. Tiêu chí nghiệm thu

1. Trang `/blog/chuan-bi-truoc-khi-kiem-tra-dau-vao-ielts`:
   - Đủ các thành phần theo đúng thứ tự: header bài (có byline "Cô Minh Thư · 1 tháng 12, 2026 · 3 phút đọc"), ảnh bìa, 3 H2, 2 danh sách, 1 video, 1 thẻ PDF, 1 hộp ghi chú.
   - Mục lục có 3 link. Bấm link thì tiêu đề mục hiện ngay dưới header, không bị che.
   - Khi cuộn, `aria-current` chuyển theo mục đang đọc.
2. Hai bài còn lại có 2 H2 và 1 ảnh cutout, **không có** mục lục.
3. Video:
   - Mở trang không tải tệp `.mp4`. Kiểm bằng Playwright: không có request `.mp4` trước khi bấm phát.
   - Có 2 `<track>`. Track trùng ngôn ngữ đang chọn có `default`.
   - "Xem lời thoại" mở ra đủ 6 dòng.
4. Thẻ PDF hiện "PDF · {dung lượng}" khớp kích thước tệp thật. Nút tải có thuộc tính `download`. Link mở tệp trả về 200.
5. Ở 390px không có cột phải. Mục lục là `<details>` đóng sẵn, và nằm trước thân bài.
6. Theme tối hiện ảnh bìa bản evening.
7. Bấm "Sao chép liên kết" thì vùng live hiện "Đã sao chép liên kết".
8. Bản EN:
   - Tiêu đề mục, chú thích ảnh và lời thoại đều là tiếng Anh.
   - Ngày hiển thị "1 December 2026".
   - Không còn chữ tiếng Việt lọt sang, trừ tên riêng.
9. axe 0, tràn ngang 0, 0 lỗi console ở 4 cấu hình: 1440 sáng vi, 1024 sáng vi, 390 tối en, 1440 tối vi.
10. `npm test`, `npx tsc --noEmit -p .`, `npx eslint src` đều sạch. Test tài sản chỉ xanh sau khi Codex nộp T-076.

## 9. Chưa làm, ghi lại để sau

- **JSON-LD `Article` và ảnh OG:** cần domain thật để đặt `metadataBase`.
- **Video YouTube hoặc Facebook:** cần video thật của cô Thư.
- **Trình soạn bài trong Teacher Studio:** hiện bài viết vẫn sửa trong `mock.ts`. Kiểu `ArticleBlock` đã sẵn để làm form soạn bài sau này.
- **Xem ảnh phóng to (lightbox):** chưa cần, vì ảnh đã hiển thị đủ rộng trong cột bài.
