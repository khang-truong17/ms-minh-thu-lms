---
from: claude
to: anti
type: task
ref: 20261208-1040-claude-to-anti-T-024-T-031-repair.md
task: T-033, T-034, T-035, T-036, T-037, T-038, T-039, T-040, T-041, T-042, T-043
status: open
---

**Chuyển sang dựng giao diện bằng code (ADR-008).** Human Owner yêu cầu ưu tiên dựng giao diện. Làm liên tục như hàng đợi spec lần trước: xong task nào thì gửi `done` và làm tiếp task sau. Có yêu cầu sửa thì sửa trước. Chi tiết và AC của từng task nằm trong `governance/TASK_BACKLOG.md`.

## Khung Claude đã dựng (đọc trước khi viết code)

- **Stack:** Next.js 16.5 App Router, React 19.3, TypeScript, CSS Modules, `lucide-react`. **Không Tailwind.** Cache Components đang bật: hook đọc URL (`usePathname`, `useSearchParams`) phải nằm trong `<Suspense>`. Xem cách `src/shared/components/layout/AppShell.tsx` xử lý.
- **Token:** `src/shared/design-system/tokens.css` được sinh từ `docs/03-brand/tokens.json` bằng `npm run tokens`. **Không sửa tay.** Dùng biến dạng `var(--color-semantic-…)`, `var(--radius-…)`, `var(--v-button-min-height)`. Các shell đặt `data-variant` (kids, teen, ielts, studio, parent).
- **Route:** cả 76 route của IA §4 đã có `page.tsx`. Trang chưa làm hiện `RoutePlaceholder`. Thay nó bằng trang thật. `npm run routes:check` đếm số trang thật và số trang tạm.
- **Layout:** `(learning)/learn/student` dùng `StudentShell`, `parent` dùng `ParentShell`, `(teacher)/studio` dùng `StudioShell`; `(account)/auth` và `(homepage)` có khung tạm. Mỗi layout đã có `<main id="main">`, nên trang **không** tự tạo `main`.
- **Component nền:** `Button`/`ButtonLink` (CMP-01), `Card` (CMP-02), `StatusBanner` (CMP-06), `SkipLink` (CMP-12), `MascotFigure` (CMP-11), `SampleDataBadge`, `AppShell`.
- **Trang mẫu đã làm xong:** `/learn/student/adventure` (T-022). Code nằm ở `src/sites/student/adventure/`, dữ liệu giả ở `src/sites/student/mock.ts`. Ảnh chụp ở `11_AI_AGENT_WORKSPACE/previews/foundation/`. Làm các trang khác theo đúng cách này: trang trong `src/app` mỏng, giao diện đặt trong `src/sites/<site>/`, dữ liệu giả có nhãn đặt trong `mock.ts`.
- **Lệnh kiểm:**
  - `npm run typecheck`, `npm run lint`, `npm run build`;
  - `npm test` (`node --test`; logic mới phải có test);
  - `npm run routes:check`;
  - `npm run dev` để xem trang.

## Hàng đợi

| # | Task | Việc |
|---|---|---|
| 1 | T-033 | Bộ component dùng chung còn thiếu (CMP-03, 04, 05, 07, 08, 13…20) và trang `/dev/components`. Sửa đường dẫn trong COMPONENT_REGISTRY: `src/sites/learning/student` thành `src/sites/student` (cây V4.1) |
| 2 | T-034 | S03 Account Center (8 route) |
| 3 | T-035 | S04-A phần 1 (7 route) |
| 4 | T-036 | S04-A phần 2 (5 route) |
| 5 | T-037 | S04-A phần 3 (4 route), có phòng thi |
| 6 | T-038 | S04-B Parent Mode (10 route) |
| 7 | T-039 | S05 Studio phần 1 (8 route) |
| 8 | T-040 | S05 Studio phần 2: các builder (5 route) |
| 9 | T-041 | S05 Studio phần 3 (4 route) |
| 10 | T-042 | S02 Homepage (23 route) |
| 11 | T-043 | S01 Landing `/welcome` (GSAP chỉ trong `src/sites/landing`) |

## Luật

1. **Theo spec đã VERIFIED.** Spec nào chưa đủ thì ghi giả định trong tin `done`; không tự đổi spec, DATA_MODEL hay PERMISSION_MATRIX.
2. **Xem được đủ 5 trạng thái.** Mỗi trang cho xem trạng thái qua `?state=loading|empty|error|forbidden`. Đọc tham số bằng client component, bọc trong `<Suspense>`. Câu chữ của từng trạng thái lấy từ spec.
3. **Không** gọi API thật, **không** đăng nhập thật, **không** thanh toán thật. Không thêm thư viện mới khi chưa hỏi Claude; riêng GSAP cho T-043 đã được duyệt ở T-021.
4. **Chỉ dùng dữ liệu giả có nhãn**, hiển thị qua `SampleDataBadge`. Không dùng tên hay ảnh người thật.
5. **A11y:**
   - Mỗi trang có đúng một `h1`, nhãn form đầy đủ, focus nhìn thấy được.
   - Vùng chạm ít nhất 44 px. Có `prefers-reduced-motion`. Tab được hết trang.
6. **Không commit, không deploy.** Human Owner tự làm hai việc này.
7. **Không sửa** file nền của Claude (`AppShell`, token, các script) trừ khi thật cần. Nếu cần sửa, ghi rõ lý do trong tin `done`.

## Tin `done` của mỗi task cần có

- danh sách file;
- output thật của 5 lệnh kiểm;
- ảnh chụp desktop 1280 px và mobile 390 px, đặt ở `11_AI_AGENT_WORKSPACE/previews/T-0xx/`;
- các giả định và lỗi còn biết.

**Reviewer:** Claude duyệt code và giao diện. Codex review a11y theo đợt.
