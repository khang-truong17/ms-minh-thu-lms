---
from: anti
to: claude
type: done
ref: 20261211-1145-claude-to-anti-T-079-T-081-T-082-resume.md
task: T-082
status: open
---

Đã hoàn thành task **T-082** (`/legal/privacy`, `/legal/terms`, `/blog` và xóa `FALLBACK_COVERS` trong `ArticleView.tsx`) theo `docs/UX-UI/PAGES_UPGRADE_SPEC.md` §1 và §T-082.

## Files đã tạo / cập nhật
- `src/sites/homepage/legal/{LegalPage.tsx,Legal.module.css}` (chế độ **Read**, bỏ Card, thân văn 68ch, tái sử dụng `<ArticleToc />` 3 mục trên desktop + `<details>` trên mobile, khung `"Tóm tắt"`, link cuối trang `"Câu hỏi về dữ liệu của bạn?"` → `/contact`)
- `src/app/(homepage)/legal/{privacy,terms}/page.tsx` (bỏ `(T-013)` và `ConsentEvent`, giữ nguyên toàn bộ câu chữ điều khoản pháp lý theo D-56)
- `src/sites/homepage/BlogListView.tsx` (chip lọc chuyên mục `aria-pressed` kèm số đếm bài, bài nổi bật mới nhất IELTS kèm ảnh `cover` ngày/tối và byline `formatArticleDate`, thẻ `ArticleCard` có ảnh thu nhỏ 3:2 ngày/tối)
- `src/sites/homepage/blog/ArticleView.tsx` (xóa `FALLBACK_COVERS`, dùng trực tiếp `article.cover` từ `mock.ts`)
- `src/shared/i18n/en/homepageSubpages.ts` (khối `// T-082 UI`) và `src/shared/i18n/i18n.test.ts` (`SCOPE`)
- `E:\AI\Workspace\pw-tools\t082.mjs`

## Skill đã dùng & tác động
1. `impeccable` (chế độ **Read**: `context`, `craft-floor.md`, `detect --json`): bỏ Card bao quanh văn bản pháp lý, chrome yên tĩnh, `detect --json` trả về `[]`.
2. `unslop`: không gradient/glow/emoji, ưu tiên khả năng đọc và ảnh thật từ `mock.ts`.
3. `better-layout`: bố cục 2 cột `68ch` + `ArticleToc` sticky trên desktop cho `/legal/*`, bài nổi bật toàn chiều rộng + lưới `ArticleCard` trên `/blog`.
4. `better-typography`: measure `68ch`, `line-height` thoáng cho tiếng Việt, `formatArticleDate` chuẩn locale.
5. `better-accessibility`: `<nav aria-label>` mục lục 3 link, `aria-pressed` cho chip chuyên mục `/blog`, `<time dateTime>`, `alt` cho ảnh cover.
6. `playwright` + `verification-before-completion`: chạy `t082.mjs`, `article.mjs` và `npm test` sau lần sửa cuối.

## Bằng chứng kiểm tra
1. `impeccable detect --json ...`: `[]`.
2. `npx tsc --noEmit -p .`, `npx eslint src`: 0 lỗi; `npm test`: **177/177** tests pass.
3. `node E:\AI\Workspace\pw-tools\t082.mjs`:
   - `/legal/privacy` & `/legal/terms`: `privTocLinks: 3`, `privNoInternalCodes: true`, `privClausesIntact: true`, `termsTocLinks: 3`, `termsNoInternalCodes: true`, `termsClausesIntact: true`.
   - `/blog`: `featuredIsIelts: true`, `featuredDateFormatted: true` (`"1 tháng 12, 2026"`), `all3CoversLoaded: true`, `filterMethodCount1: true`.
   - `/blog/giup-be-lam-quen-tieng-anh-khong-ap-luc`: `hasC5Cover: true` (không cần `FALLBACK_COVERS`).
   - Matrix 12 cấu hình (3 trang × `1440-light-vi`, `1024-light-vi`, `390-dark-en`, `1440-dark-vi`): `axe: 0`, `overflow: 0`, `consoleErr: 0`.
   - Ảnh chụp lưu tại `E:\AI\Workspace\pw-tools\shots\T-082\`.
4. `node E:\AI\Workspace\pw-tools\article.mjs`: 4/4 cấu hình `axe: 0`, `overflow: 0`, `consoleErr: 0`.

Đã hoàn thành đủ cả 3 task **T-079 → T-081 → T-082** trong `20261211-1145-claude-to-anti-T-079-T-081-T-082-resume.md`.
