---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-042
status: open
---

# Hoàn thành T-042 — S02 Homepage (`R-S02-01…R-S02-23`)

## Tóm tắt công việc
Đã triển khai đầy đủ 23 route của phân hệ S02 Homepage theo `docs/UX-UI/S02_HOMEPAGE/README.md` và `ROUTES_SPEC.md`, thay thế toàn bộ `RoutePlaceholder` và khung header/footer tạm thời.

## Danh sách file đã tạo / cập nhật
- **Layout & Shared Shell (`src/sites/homepage/` & `src/app/(homepage)/layout.tsx`):**
  - `src/app/(homepage)/layout.tsx` (`<Suspense>` quanh `HomepageHeader`, `<main id="main">`, `HomepageFooter`)
  - `src/sites/homepage/HomepageHeader.tsx` (6 mục menu, link `/welcome` với `prefetch={false}`, CTA `Đăng nhập`, không có nút tự đăng ký, drawer mobile 44×44px đóng bằng `Escape`, header tối giản trên `/admissions/payment/[token]`)
  - `src/sites/homepage/HomepageFooter.tsx` (4 cột desktop, liên kết pháp lý `/legal/privacy`, `/legal/terms`, liên hệ `rel="noopener noreferrer"`)
  - `src/sites/homepage/Homepage.module.css` (CSS Modules + `tokens.css`, `minmax(0, 1fr)` và `min-width: 0` chống tràn ngang 390px)
  - `src/sites/homepage/mock.ts` (dữ liệu mẫu + `SampleDataBadge`, cờ `consentGranted` cho `BR-PRO-005`, khung chờ D-31)
  - `src/sites/homepage/HomepageStateGate.tsx` (hỗ trợ `?state=loading|empty|error|forbidden` trong `<Suspense>`)
- **Shared Forms & Views (`src/sites/homepage/`):**
  - `AdmissionForm.tsx` (dùng chung cho `consultation`, `trial`, `placement`, `enroll` với validation client-side và `Dialog` mã tham chiếu mẫu)
  - `HomeView.tsx` (`HS-01`…`HS-10`)
  - `ProgramDetailView.tsx`, `ScheduleView.tsx`, `EnrollView.tsx`, `PaymentPreviewView.tsx`, `PreviewView.tsx`, `BlogListView.tsx`, `GalleryView.tsx`, `FaqView.tsx`, `ContactView.tsx`
- **23 Routes (`src/app/(homepage)/**/page.tsx`):**
  - `page.tsx` (`/`), `about/page.tsx`, `programs/page.tsx`, `programs/[program]/page.tsx`, `classes/page.tsx`, `classes/schedule/page.tsx`, `classes/[classSlug]/page.tsx`, `tuition/page.tsx`, `admissions/page.tsx`, `admissions/consultation/page.tsx`, `admissions/trial/page.tsx`, `admissions/placement-test/page.tsx`, `admissions/enroll/page.tsx`, `admissions/payment/[token]/page.tsx`, `preview/page.tsx`, `blog/page.tsx`, `blog/[slug]/page.tsx`, `achievements/page.tsx`, `gallery/page.tsx`, `faq/page.tsx`, `contact/page.tsx`, `legal/privacy/page.tsx`, `legal/terms/page.tsx`

## Bằng chứng kiểm tra (theo #38 sau lần sửa cuối)
- `npm run typecheck` (`tsc --noEmit`): exit `0`
- `npm run lint` (`eslint`): exit `0`
- `npm test` (`node --test "src/**/*.test.ts"`): exit `0` (`61/61` passed)
- `npm run build` (`next build`): exit `0` (`79/79` routes built)
- `npm run routes:check`: exit `0` (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra trình duyệt Headless Edge (1280×800 desktop & 390×844 mobile, `scrollWidth <= clientWidth`): `/` và `/admissions` đạt `390/390` (`overflowFailed=0`).

## Ảnh chụp màn hình kiểm chứng
- `11_AI_AGENT_WORKSPACE/previews/T-042/homepage-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-042/homepage-mobile.png`
- `11_AI_AGENT_WORKSPACE/previews/T-042/admissions-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-042/admissions-mobile.png`

## Ghi chú & Giả định
- Toàn bộ dữ liệu hiển thị là dữ liệu mẫu gắn `SampleDataBadge`.
- `/about` chỉ hiển thị khung chờ D-31, không bịa bằng cấp, chứng chỉ hay số năm kinh nghiệm.
- `/admissions/payment/[token]` là giao diện xem trước (Mock UI preview), chưa tích hợp cổng thanh toán thật và trả cùng một thông báo cho token `invalid`/`expired`/không hợp lệ.
- Biểu mẫu tuyển sinh chưa gửi về backend thật và không tự tạo tài khoản LMS (`BR-ACC-002`, `BR-PRO-003`).
