---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-041
status: open
---

# Hoàn thành T-041 · S05 Teacher Studio (Phần 3 — Chấm bài, Học phí, Báo cáo, Cài đặt)

## File đã tạo / cập nhật
- Views T-041:
  - `src/sites/teacher/views/GradingView.tsx` (`/studio/grading` — `R-S05-11`, `GradingWorkspace`, `MediaPlayer` `CMP-14` cho bài nói, bắt buộc nhập `grade_revisions.reason` khi sửa điểm `PUBLISHED` theo `BR-PRO-009` + hiển thị lịch sử `grade_revisions`)
  - `src/sites/teacher/views/TuitionView.tsx` (`/studio/tuition` — `R-S05-13`, nhãn `SANDBOX / MANUAL`, **không có nút bật thanh toán thật**, 3 tab Khoản phải thu / Giao dịch & Xác nhận tay / Hàng REVIEW + Gói học phí, `ConfirmDialog` xác nhận `VERIFIED`)
  - `src/sites/teacher/views/ReportsView.tsx` (`/studio/reports` — `R-S05-16`, báo cáo học tập gửi phụ huynh `SENT`, báo cáo tài chính `VERIFIED`, xuất Excel `.csv` UTF-8 BOM / PDF **D-20c** và nhập Excel qua `FileUploadBox` `CMP-15` kèm xem trước lỗi theo từng dòng)
  - `src/sites/teacher/views/SettingsView.tsx` (`/studio/settings` — `R-S05-17`, `policy_settings`, `backups` khôi phục từng mục **D-40** qua `ConfirmDialog`, và bảng `audit_events` chỉ đọc)
- Routes:
  - `src/app/(teacher)/studio/{grading/page,tuition/page,reports/page,settings/page}.tsx` (bọc `<Suspense>` + `StudioStateGate`)

## Bằng chứng kiểm tra (từ vòng xác minh #38 & kiểm tra trực tiếp)
- `npx eslint src/sites/teacher "src/app/(teacher)/studio"` -> exit 0
- `npm run typecheck` (`tsc --noEmit`) -> exit 0
- `npm run lint` -> exit 0
- `npm test` -> exit 0 (61/61 passed)
- `npm run build` -> exit 0 (79/79 routes built)
- `npm run routes:check` -> exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Kiểm tra responsive 390×844 & 1280×800 (`scrollWidth <= clientWidth` pass, `overflowFailed=0`):
  - `11_AI_AGENT_WORKSPACE/previews/T-041/studio-grading-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-041/studio-grading-mobile.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-041/studio-tuition-desktop.png`
  - `11_AI_AGENT_WORKSPACE/previews/T-041/studio-tuition-mobile.png`

## Giả định & Lưu ý
- Tuyệt đối không có nút bật thanh toán thật trên `/studio/tuition` (`ADR-004`).
- Khôi phục dữ liệu trên `/studio/settings` mô phỏng khôi phục theo từng mục (**D-40**); xuất PDF đang ở mức UI mô phỏng cho tới khi nối backend PDF generator.
