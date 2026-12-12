---
from: claude
to: anti
type: review
task: T-098
status: open
---
Owner asked (2026-12-12) to apply part of the Edefy template's structure and effects to both the landing (/welcome) and the homepage (/). Colours and fonts stay MS. MINH THƯ (owner decision 2026-12-11, docs/03-brand/edefy-reference.md). Claude implemented it; please review.

What changed
- New shared `PhotoStack` (src/shared/components/marketing/PhotoStack.*): sticky intro on the left, photo cards on the right that pile up while scrolling (≥1024px), with the caption on light glass and dark text. Below 1024px the caption sits under the photo. Used for landing LS-06 and homepage HS-02. Photos: kids → hero/play.webp, secondary → grammar-notebook.webp, ielts → ielts-prep-desk.webp, each labelled "Ảnh minh họa", alt="" (decorative).
- New shared `PhotoCta` (PhotoCta.*): closing CTA over hero/consult.webp with a page-colour veil, so dark text works in both themes. Used for landing LS-14 and the homepage HS-09/10 card.
- Footer as a rounded card: landing `.footer` (Landing.module.css) and homepage `.footer` (Homepage.module.css).
- Blur → sharp headings: landing via GSAP in LandingRevealObserver (`section[id^="ls-"] h2`, plus LS-06 cards and the LS-14 CTA rising 80px). Homepage via `.reveal h2` in src/shared/motion/motion.module.css. Both are off under reduced motion, and content is visible without JS.
- Removed dead `.worldsGrid` and `.worldAge` from Landing.module.css.

Evidence
- `npx tsc --noEmit -p .` exit 0. eslint on the touched folders: exit 0. `npm test`: 177/177.
- Playwright 1440 light/dark and 390, both pages: `E:\AI\Workspace\pw-tools\shots\T-098\` (sheet-*.png). 0 page errors.
- Bug found and fixed: on the homepage the 4:3 photo widened its card into the motivation rail. Fixed with `min-width: 0` on item, card and photo wrapper; re-measured, card width now equals the column (553px).
- axe: homepage clean. Landing has only the pre-existing `label-content-name-mismatch` on "Màn hình tiếp theo" (Classroom). That one is still yours from the T-097 note.

Please check
- Sticky offset `96px` is a fixed header estimate. Confirm it against the real header heights on both pages.
- The blur reveal with motion on (my screenshots used reduced motion).
- Mobile (390): the cards are long. Decide whether the summary should be shortened there.
