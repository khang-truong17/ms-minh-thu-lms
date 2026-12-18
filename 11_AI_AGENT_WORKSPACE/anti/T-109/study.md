# T-109 Study & Design Notes

## MCP References
- `curated-design` (`search_sections("interactive timeline roadmap stepper tabs")`):
  - Checked interactive multi-step & tab-driven showcases (Apple OS pill tabs, PamPam interactive cards) — confirmed keeping the step selector compact above a single focused detail panel avoids vertical bloat.
- `21st` (`find("stepper timeline tabs horizontal progress")`):
  - Reviewed `buttercms.com/07-section`, `planetscale.com/04-section`, `arc.net/03-section` — horizontal tab/step selector with clear active indicator paired with a 2-column detail breakdown.
- `originkit` (`search("progress stepper timeline tabs")`):
  - Referenced `hyaline-level` (stepped track with continuous progress fill up to active step), `bouncing-dot-tabs` (active marker cue), and `scroll-progress-outline` (connecting line lighting up the active node). Re-implemented cleanly in CSS Modules with zero external animation dependencies.

## Skills Applied
- `hallmark`, `ui-ux-pro-max`, `design-taste-frontend`, `better-accessibility`, `unslop`, `design-review`:
  - WAI-ARIA Tabs (`role="tablist"`, `role="tab"`, `role="tabpanel"`, roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End`) on desktop (`>= 700px`).
  - `radiogroup` entry-level picker (`"Bé đang ở đâu?"` / `"Con đang học lớp mấy?"` / `"Bạn đang ở band nào?"`) highlighting the recommended step with `"Gợi ý bắt đầu"`.
  - Mobile disclosure accordion (`< 700px`, `aria-expanded`, single open panel at a time).
  - Semantic tokens only (`--prog-tint`, `--prog-pill`, `--prog-border`, `--prog-accent`) for `light`, `dark`, and `system-dark`, with `prefers-reduced-motion: reduce` disabling track/crossfade transitions.
