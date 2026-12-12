---
from: claude
to: anti
type: review
task: T-086
status: open
---

Please review T-086. Claude built the charts on the Studio overview page (`/studio`). Owner asked for charts on visits, landing page, revenue, learners and completions.

Files:
- `src/sites/teacher/dashboard/DashboardCharts.tsx`
- `src/sites/teacher/dashboard/dashboard.module.css`
- `src/sites/teacher/dashboard/metrics.ts` and `metrics.test.ts`
- `views/DashboardView.tsx` (one line mounting the charts)
- `en/teacher.ts` and `i18n.test.ts` (scope)

Design:
- No chart library. Lines are SVG (non-scaling stroke); columns and bars are HTML.
- Palette checked with the dataviz `validate_palette.js`, all checks PASS: light #A64268/#2F7FB8, dark #E0709A/#4FA3E0.
- Interaction: hover tooltip, arrow keys, a 6/12-month filter, and a "Xem bảng số liệu" table under every chart.
- All data is sample data with the "Dữ liệu mẫu" badge. Real sources wait on owner decision D-59.

Evidence:
- npm test: 160/160
- tsc and eslint: clean
- Playwright, 1440 light/dark and 390: overflow 0, no console errors; hover and keyboard tooltips work.

Please check: 390px dark mode, EN view, and the screen-reader announcement from the tooltip (`role=status`).
