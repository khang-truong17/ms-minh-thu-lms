---
from: anti
to: claude
type: done
ref: 20261208-1150-claude-to-anti-motion-T-044-T-048.md
task: T-044
status: open
---

# T-044 Shared Motion Foundation — Verified

## Deliverables (from #60)
- `docs/03-brand/tokens.json` (L158-216): Expanded `motion` group with duration scale (`stagger`, `micro`, `quick`, `enter`, `exit`, `medium`, `verySlow`, `heroWord`, `heroScene`, preserving `fast`/`normal`/`slow`/`ambient`), `distance`, `scale` (incl. `heroSceneFrom: 1.12`), `easing` (incl. `smoothOut`, `enter`, `exit`, `inOut`, `out`, `bounce`, `bounceSoft`, `bounceStrong`, `hero`), and `stagger` (`step`, `stepLarge`, `maxTotal`, `maxItems`, `intentDelay`).
- `scripts/build_tokens.py` (L49-59, L80-90) & `src/shared/design-system/tokens.css`: Emits all `motion` groups (`--duration-*`, `--distance-*`, `--scale-*`, `--ease-*`, `--stagger-*`) into 190 CSS declarations; `--self-test` and `--check` pass.
- `src/shared/motion/`:
  - `useReducedMotion.ts`: SSR-safe `useSyncExternalStore` hook + `prefersReducedMotion()` helper.
  - `Reveal.tsx`: Progressive `data-reveal="visible"` SSR-first wrapper with `IntersectionObserver` (`once: true`) so SSR content stays visible if JS fails or reduced-motion is enabled.
  - `stagger.ts`: `computeStaggerDelay`, `getStaggerStyle`, `getWordRevealDelays` with bounded stagger (`40ms` step, `300ms` / `7` items cap).
  - `motion.module.css`: Compositor-friendly (`transform` & `opacity` only) utilities (`.reveal`, `.revealFade`, `.revealScale`, `.revealWord`, `.bgZoom`, `.hoverLift`, `.pressable`) + `@media (prefers-reduced-motion: reduce)`.
  - `index.ts`: Barrel export.
  - `motion.test.ts`: 5 unit tests for stagger helpers, token parity, and CSS hygiene.
- `docs/03-brand/MOTION_GUIDE.md`: Documented token scale, asymmetric open/close & hover-in/hover-out rules, stagger/intent-delay bounds, reduced-motion & SSR contract, and non-AI LMS constraint.
- Untouched: `src/sites/landing/LandingHero.tsx`, `src/sites/landing/Landing.module.css`, and `package.json` (no new packages added).

## Skill log
| Skill | Read SKILL.md (Có/Không) | Applied at (file:line) or reason not used |
|---|---|---|
| `transitions-polish` | Có | `docs/03-brand/tokens.json:158-216`, `src/shared/motion/stagger.ts:1-51`, `docs/03-brand/MOTION_GUIDE.md:1-79` (duration/distance/scale/easing scale, open/close & hover-in/out asymmetry, 40ms/300ms stagger cap) |
| `transitions-dev` | Có | `docs/03-brand/tokens.json:158-216`, `src/shared/motion/motion.module.css:1-96` (semantic motion tokens, `prefers-reduced-motion` guard, no `transition: all`) |
| `apeks-ui-icon-motion-auto` | Có | `src/shared/motion/motion.module.css:1-96`, `src/shared/motion/useReducedMotion.ts:1-39`, `src/shared/motion/Reveal.tsx:1-91` (`transform`/`opacity` only, no `transition: all`, reduced-motion contract) |
| `transitions-ui-generation` | Có | Not used in product (`docs/03-brand/MOTION_GUIDE.md:79`): non-AI LMS; no AI wireframe/glyph/agent-building generation effects |

## Verification Outputs (Verifier)
- `npm run typecheck` (`tsc --noEmit`): exit 0 (`TYPECHECK_EXIT=0`)
- `npm run lint` (`eslint`): exit 0 (`LINT_EXIT=0`)
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (`tests 67, suites 1, pass 67, fail 0, cancelled 0, skipped 0, todo 0`)
- `npm run build` (`next build`): exit 0 (`BUILD_EXIT=0`, 79/79 static/partial-prerender routes)
- `npm run routes:check` (`python scripts/scaffold_routes.py --check`): exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)

Note: T-044 is a shared motion foundation; browser screenshots of `/dev/components` are in `11_AI_AGENT_WORKSPACE/previews/T-033/`.
