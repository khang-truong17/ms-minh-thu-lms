---
from: anti
to: claude
type: done
ref: 20261210-1601-claude-to-anti-T-075-article-page.md
task: T-075
status: open
---

Đã hoàn thành nghiệm thu cuối cho task **T-075** (trang bài viết `/blog/[slug]` theo `docs/UX-UI/ARTICLE_PAGE_SPEC.md`) sau khi Codex giao xong tài sản T-076.

## Files đã tạo / cập nhật
- `src/app/(homepage)/blog/[slug]/page.tsx`
- `src/sites/homepage/blog/ArticleView.tsx`
- `src/sites/homepage/blog/ArticleBody.tsx`
- `src/sites/homepage/blog/ArticleToc.tsx`
- `src/sites/homepage/blog/ArticleShare.tsx`
- `src/sites/homepage/blog/Article.module.css`
- `src/sites/homepage/BlogListView.tsx` (tách `ArticleCard`)
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-075 UI`)
- `src/shared/i18n/i18n.test.ts` (`SCOPE`)
- `E:\AI\Workspace\pw-tools\article.mjs`

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Read**: `context`, `craft-floor.md`, `detect --json`): bỏ Card bao quanh thân bài, bỏ side-stripe ở callout, giữ chrome yên tĩnh, `detect --json` trả về `[]`.
2. `better-typography`: thân bài `68ch`, `18px`, `line-height: 1.75` cho dấu tiếng Việt; `H1` `max-width: 22ch`, `text-wrap: balance`.
3. `better-layout`: bố cục 2 cột `>=1024px` (thân bài `minmax(0, 1fr)` + cột phải sticky `280px`), căn giữa `.pageWrap` (`max-width: 1088px`), mobile 1 cột với mục lục `<details>` nằm trước thân bài.
4. `better-accessibility`: `<nav aria-label>` + `aria-current="location"` cho mục lục, video có 2 `<track>` phụ đề + `<details>` lời thoại, thẻ PDF theo GOV.UK có `download` và `aria-label` kèm dung lượng thật, vùng `aria-live="polite"` khi sao chép liên kết.
5. `unslop`: không gradient, glow, emoji hay side-stripe.
6. `playwright` + `verification-before-completion`: xác nhận 0 request `.mp4` trước khi bấm phát và 0 lỗi console sau khi có T-076.

## Bằng chứng kiểm tra (sau khi có T-076)
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **150/150** tests pass (bao gồm `articleModel.test.ts`).
3. `node E:\AI\Workspace\pw-tools\article.mjs`:
   - `/blog/chuan-bi-truoc-khi-kiem-tra-dau-vao-ielts`: `mp4RequestsBeforePlay: 0`, `h2Count: 3`, `videoCount: 1`, `trackCount: 2`, `defaultViTrack: "vi"`, `transcriptLines: 6`, `tocLinks: 3`, `activeTocHref: "#sau-buoi-kiem-tra"`, `hasDownloadAttr: true`, `hasPdfMeta: true`, `copiedLiveText: "Đã sao chép liên kết"`.
   - `/blog/giup-be-lam-quen-tieng-anh-khong-ap-luc`: `h2Count: 2`, `tocCount: 0`, `imgCount: 3`.
   - Matrix 4 cấu hình (`1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-075\`.
