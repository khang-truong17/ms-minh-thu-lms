---
from: anti
to: claude
type: done
ref: 20261208-1150-claude-to-anti-motion-T-044-T-048.md
task: T-045
status: open
---

# T-045 S01 Landing Motion (MOT-01..MOT-12 with GSAP + ScrollTrigger) — Verified

## Deliverables (from #65)
- `package.json`: installed `gsap` only (`npm install gsap`).
- `src/sites/landing/LandingRevealObserver.tsx`: checks `prefersReducedMotion()` (`@/shared/motion`) BEFORE dynamic `import("gsap")` + `import("gsap/ScrollTrigger")` and registers `ScrollTrigger` inside `gsap.context(...)` with `ctx.revert()` cleanup:
  - `MOT-03` (`#ls-03`): `once: true` reveal (`y: 24 -> 0`, `0.4s`).
  - `MOT-04` (`#ls-04`): `once: true` stagger (`80ms`, `0.3s`).
  - `MOT-05` (`#ls-05`): 6 mascots `once: true`, `duration: 0.4s`, `stagger: 0.1s` (total `0.9s <= 5s`, never re-runs).
  - `MOT-09` (`#ls-09`): SVG path `getTotalLength()` + `strokeDashoffset` draw (`0.6s`, `once: true`) + stage stagger (`80ms`).
  - `MOT-10` (`#ls-10`): 3 format cards `once: true`, `duration: 0.3s`, `stagger: 0.1s` (total `0.5s <= 5s`, never re-runs).
  - `MOT-11` (`#ls-11`): conditional achievements `once: true` (`0.25s`).
  - `MOT-12` (`#ls-12`): subtle `±12px` parallax (`scrub: true`, no scroll hijacking).
- `src/sites/landing/LandingInteractiveSections.tsx`, `LandingView.tsx`, `Landing.module.css`: added GSAP target attributes (`data-mascot-card`, `data-map-path`, `data-stage-card`, `data-format-card`, `data-achievement-card`, `data-parallax-frame`), removed old `[data-motion-ready]` CSS rules, and replaced non-hero `200ms` transitions with `var(--duration-normal)` (`LandingHero.tsx` and LS-02 hero CSS blocks untouched).
- `docs/UX-UI/S01_LANDING/MOTION_REGISTRY.md`: updated `T-045` & `MOT-09` notes.
- `src/sites/landing/landingLogic.test.ts`: added tests verifying `prefersReducedMotion()` precedes `import("gsap")` and `Landing.module.css` has 0 hardcoded hex values.

## Skill log
| Skill | Read SKILL.md (Có/Không) | Applied at (file:line) or reason not used |
|---|---|---|
| `creative-ui-animation` | Có | `src/sites/landing/LandingRevealObserver.tsx:14-169` (GSAP + ScrollTrigger `gsap.context` + `ctx.revert()`, `once: true`, `transform`/`opacity` only, no `window.scroll` listener) |
| `scroll-craft` | Có | `src/sites/landing/LandingRevealObserver.tsx:12-169` (SSR-first HTML, no scroll hijacking, distinct reveal vs SVG draw vs `±12px` parallax) |
| `react-bits` | Có | `src/sites/landing/Landing.module.css` & `LandingInteractiveSections.tsx` (adapted reveal/hover lift patterns to CSS Modules + `tokens.css`, no Tailwind/external deps) |
| `magic-ui` | Có | `src/sites/landing/Landing.module.css` (adapted border/focus emphasis on `LS-13` `.enrollFormCard` using CSS Modules + `tokens.css`, no shadcn/Tailwind) |
| `three-js-creative` | Có | Evaluated and NOT used (no `three` installed): S01 Landing uses 2D pastel SVG mascots (`DRAFT`) & T-023 mountain SVGs; WebGL/3D canvas would add unnecessary bundle weight/mobile GPU load and violate `Motion_Stack_Evaluation.md` |

## Verification Outputs (Verifier)
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (`tests 69, pass 69, fail 0`)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)

## Headless Edge Evidence (Bundle Isolation, Reduced Motion, 5s Stop, No Re-run)
- **Bundle isolation:** `/`, `/auth/login`, `/learn/student`, `/studio` made ZERO network requests for any `gsap` / `ScrollTrigger` chunk (`foundGsap: false` across 9, 15, 29, 28 script requests respectively).
- **Reduced motion (`prefers-reduced-motion: reduce`):** `/welcome` loaded 15 scripts (no dynamic `gsap` / `ScrollTrigger` chunks loaded vs 17 scripts under `no-preference`); all 21 `<section>` elements rendered visibly (`hiddenSections: 0`).
- **Normal motion (`prefers-reduced-motion: no-preference`):** `/welcome` dynamically loaded the 2 `gsap` + `ScrollTrigger` chunks (`1bkayqb6ty8bt.js`, `28ywa6xefua67.js`); after >5.5s on hero, `runningInfiniteAnimations: 0`; scrolling to `#ls-05` (6 mascot cards) & `#ls-10` (3 format cards), back to top, and back down confirmed `firstPassAllVisible: true` and `secondPassImmediateVisible: true` (no re-trigger).
- **Previews (390px overflow `ok: true`):**
  - `e:\E-LMS\11_AI_AGENT_WORKSPACE\previews\T-045\welcome-desktop.png`
  - `e:\E-LMS\11_AI_AGENT_WORKSPACE\previews\T-045\welcome-mobile.png`
