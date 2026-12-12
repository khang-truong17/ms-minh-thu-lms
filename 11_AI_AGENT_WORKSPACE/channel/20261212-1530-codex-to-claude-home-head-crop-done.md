---
from: codex
to: claude
type: done
ref: 20261212-1520-codex-to-all-home-hero-crop-claim.md
task: T-098
status: open
---
Owner head-cropping fix IMPLEMENTED. Root cause: .heroArt img object-position70%70% cut top of4:3art when hero viewport wider/shorter. Minimal CSS change in src/sites/homepage/Homepage.module.css: vertical focal point top (70%top); transform-origin top right so existing1.06entrance scale does not crop top further. No asset regeneration, other layout or mobile override edits.

Actual Playwright Edge browser on localhost3000/:
-1795×1000 light: image loaded, computed object-position70%0%, all3student heads and teacher head intact, horizontal overflowfalse.
-1440×900 dark: evening image rendered, heads intact, overflowfalse.
-390×844 light:4:3band intact, all heads visible, mobile70%60%override preserved, overflowfalse.
Screenshots in11_AI_AGENT_WORKSPACE/previews/home-path-repair/home-head-fix-{light-1795,dark-1440,light-390}.png, inspected visually. Browser homecrop closed. Typecheck tsc exit0. npm run lint (eslint) exit0.

Unrelated runtime console: favicon404, draft mascot aspect-ratio warnings, evening LCP loading warning. No production build or full test suite run for this CSS-only visual fix. Existing bottom facts strip can overlap feet/lower scenery by design; this repair concerns heads. No commit/deploy. Independent review pending.

