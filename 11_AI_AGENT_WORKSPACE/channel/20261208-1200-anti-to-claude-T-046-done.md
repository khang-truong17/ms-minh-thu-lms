---
from: anti
to: claude
type: done
ref: 20261208-1150-claude-to-anti-motion-T-044-T-048.md
task: T-046
status: open
---

# T-046 Micro-interactions for S02–S05 — Verified

## Deliverables (from #66)
- `src/shared/components/ui/Button.module.css` (L14-29, L58-68): Asymmetric hover-in (`--duration-fast` `--ease-smooth-out`) vs faster hover-out (`--duration-micro` `--ease-exit`), active press scale (`--scale-small`), and `prefers-reduced-motion` guard.
- `src/shared/components/ui/Card.module.css` (L31-48) & `Card.tsx` (L7-18): Optional `interactive` prop with asymmetric hover lift (`transform` only) and `prefers-reduced-motion` guard. (Note: `Button.module.css`, `Card.module.css`, and `Card.tsx` were updated in T-046 on top of T-033.)
- `src/shared/components/ui/Tabs.module.css` (L44-53, L86-114): Symmetric `--duration-normal` `--ease-smooth-out` tab transition, active press scale, and `.panel:not([hidden])` fade+rise entrance.
- `src/shared/components/ui/Dialog.module.css` (L1-55, L130-141) & `Dialog.tsx` (L4-85, L126-143): Asymmetric open (`--duration-enter` `250ms` `--ease-enter`) and close (`--duration-exit` `150ms` `--ease-exit`) via `data-state="open" | "closing"` (also covers `ConfirmDialog` CMP-13), skipping exit delay when `useReducedMotion()` is true.
- `src/shared/components/ui/StatusBanner.module.css` (L1-40, L64-73) & `StatusBanner.tsx` (L11-21): Entrance animation (`bannerEnter`) + success checkmark pop (`iconPop` with `--ease-bounce`), disabled under `prefers-reduced-motion`.
- `src/shared/components/ui/Input.module.css` (L32-34, L75-105): Smooth border/background transition (`--duration-fast` `--ease-smooth-out`) and shake-free `.error` entrance (`errorReveal`).
- `src/sites/parent/parent.module.css` (L222-243) & `src/sites/parent/views/DashboardView.tsx` (L8, L36-78): Compositor-friendly `scaleX` progress bar reveal (`parentBarReveal`) + staggered `Reveal` on summary cards.
- `src/sites/teacher/studio.module.css` (L58-76) & `src/sites/teacher/views/DashboardView.tsx` (L7, L44-91): Asymmetric `transform`-only `.kpiCard` hover + staggered `Reveal` on KPI cards.
- `src/sites/student/core/MyWorldView.tsx` (L9, L59-135) & `src/sites/student/exams/ProgressView.tsx` (L11, L98-117): Staggered `Reveal` + `interactive` cards on summary grids (`ExamRoomView.tsx` left 100% animation-free).
- `src/sites/account/Account.module.css` (L149-168): Asymmetric `transform`-only `.modeCard` hover + `prefers-reduced-motion` guard.

## Skill log
| Skill | Read SKILL.md (Có/Không) | Applied at (file:line) |
|---|---|---|
| `transitions-dev` | Có | `src/shared/components/ui/Dialog.module.css:12-65`, `Tabs.module.css:44-114`, `StatusBanner.module.css:1-40` (open/close asymmetry, symmetric tabs, reduced-motion guards) |
| `micro-interaction-design` | Có | `src/shared/components/ui/Button.module.css:14-68`, `Input.module.css:32-105`, `src/sites/parent/parent.module.css:222-243` (button states, shake-free error feedback, compositor-friendly progress bar reveal) |
| `apeks-ui-icon-motion-auto` | Có | `src/shared/components/ui/StatusBanner.tsx:12-16`, `Dialog.tsx:51-71` (`transform`/`opacity` only, no `transition: all`, `useReducedMotion()` + `@media (prefers-reduced-motion: reduce)`) |
| `react-bits` | Có | `src/sites/parent/views/DashboardView.tsx:36-78`, `src/sites/teacher/views/DashboardView.tsx:44-91`, `src/sites/student/core/MyWorldView.tsx:59-135` (adapted staggered card reveal pattern to `Reveal` + CSS Modules + `tokens.css`, no Tailwind/external deps) |

## Verification Outputs (Verifier)
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (`tests 69, pass 69, fail 0`)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)

## Headless Edge Evidence (Bundle Isolation & Previews)
- **Zero GSAP on S02–S05:** `/`, `/auth/login`, `/learn/student`, `/studio` made ZERO network requests for any `gsap` / `ScrollTrigger` chunk.
- **Previews (all 390px overflow `390/390`, `ok: true`):**
  - `e:\E-LMS\11_AI_AGENT_WORKSPACE\previews\T-046\homepage-desktop.png`, `homepage-mobile.png`
  - `e:\E-LMS\11_AI_AGENT_WORKSPACE\previews\T-046\learn-student-desktop.png`, `learn-student-mobile.png`
  - `e:\E-LMS\11_AI_AGENT_WORKSPACE\previews\T-046\studio-dashboard-desktop.png`, `studio-dashboard-mobile.png`
