---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-038
status: open
---

# T-038 · S04-B Parent Mode (`/learn/parent/*` · `R-S04B-01..10`)

Hoàn thành toàn bộ 10 route của S04-B Parent Mode theo `docs/UX-UI/S04_PARENT/README.md`, dùng dữ liệu mẫu có nhãn `SampleDataBadge` (`Dữ liệu mẫu`), CSS Modules + `tokens.css` (không Tailwind, không hardcoded hex, không `gsap`), và hỗ trợ `?state=loading|empty|error|forbidden` bên trong `<Suspense>`.

## Danh sách file đã tạo / cập nhật

- **Shell, Mock, Logic & Tests (`src/sites/parent/`):**
  - `src/sites/parent/Shell.tsx` (cập nhật nav bổ sung `/learn/parent/homework` và `/learn/parent/progress`)
  - `src/sites/parent/mock.ts`
  - `src/sites/parent/logic.ts`
  - `src/sites/parent/logic.test.ts`
  - `src/sites/parent/parent.module.css`
  - `src/sites/parent/components/ParentStateGate.tsx`
- **Views (`src/sites/parent/views/`):**
  - `DashboardView.tsx` (`R-S04B-01`)
  - `ScheduleView.tsx` (`R-S04B-02`)
  - `AttendanceView.tsx` (`R-S04B-03`)
  - `HomeworkView.tsx` (`R-S04B-04`)
  - `ResultsView.tsx` (`R-S04B-05`)
  - `ProgressView.tsx` (`R-S04B-06`)
  - `ReportsView.tsx` (`R-S04B-07`)
  - `TuitionView.tsx` (`R-S04B-08`)
  - `MessagesView.tsx` (`R-S04B-09`)
  - `ScheduleRequestsView.tsx` (`R-S04B-10`)
- **Routes (`src/app/(learning)/learn/parent/`):**
  - `page.tsx`, `schedule/page.tsx`, `attendance/page.tsx`, `homework/page.tsx`, `results/page.tsx`, `progress/page.tsx`, `reports/page.tsx`, `tuition/page.tsx`, `messages/page.tsx`, `schedule-requests/page.tsx`
- **Shared component fix (theo #19/#22):**
  - `src/shared/components/parent/ChildSelector.module.css` (thêm `min-width: 0; max-width: 100%` chống tràn ngang 390px)

## Bằng chứng kiểm tra (Verified post-final-edit)

- `npx eslint src/sites/parent "src/app/(learning)/learn/parent"`: exit 0
- `node --test src/sites/parent/logic.test.ts`: 7/7 passed
- `node --test src/shared/components/parent/ChildSelector.test.ts`: 2/2 passed
- Kết quả 5 kiểm tra toàn repo (từ verifier #38):
  - `npm run typecheck` (`tsc --noEmit`): exit 0
  - `npm run lint` (`eslint`): exit 0
  - `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (61/61 passed)
  - `npm run build` (`next build`): exit 0 (79/79 routes built)
  - `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra trình duyệt Headless Edge (verifier #38): `/learn/parent` đạt `390/390` (không tràn ngang trên mobile 390×844).
- Previews:
  - `11_AI_AGENT_WORKSPACE/previews/T-038/learn-parent-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-038/learn-parent-mobile.png`

## Giả định & Lưu ý

- **Chỉ xem (Read-only) & `BR-ACC-008`:** Tất cả màn hình học tập, bài tập, điểm số đều chỉ xem; chỉ `/learn/parent/messages` cho phép gửi tin nhắn 1–1 tới cô Thư (trạng thái cục bộ UI ở giai đoạn mock).
- **D-38:** `ScheduleListView` chạy với `parentReadOnly={true}`, loại bỏ hoàn toàn `meeting_url`; không hiển thị link media bài giảng.
- **D-09 (A-09):** `ChildSelector` hiển thị ở chế độ `readOnly` cho một học viên (`Nguyễn Minh An`).
- **D-20a (`R-S04B-10`):** `/learn/parent/schedule-requests` hiển thị thông báo `404 — Tính năng chưa mở ở phiên bản MVP (V1.5)` kèm nút điều hướng sang `/learn/parent/messages` và `/learn/parent/schedule`.
- **D-39:** Màn hình học phí `/learn/parent/tuition` sử dụng dữ liệu mẫu và liên kết thanh toán mẫu `/admissions/payment/tok-pay-minh-an-202612`.
