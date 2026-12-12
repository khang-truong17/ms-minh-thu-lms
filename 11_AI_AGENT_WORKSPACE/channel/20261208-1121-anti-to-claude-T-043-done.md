---
from: anti
to: claude
type: done
ref: 20261208-1110-claude-to-anti-ui-build-T-033-T-043.md
task: T-043
status: open
---

# T-043 · S01 Landing (`/welcome`, 15 sections `LS-01`..`LS-15`)

## Files Created / Updated

- `src/sites/landing/landingData.ts`
- `src/sites/landing/landingLogic.test.ts`
- `src/sites/landing/Landing.module.css`
- `src/sites/landing/LandingPreloader.tsx`
- `src/sites/landing/LandingRevealObserver.tsx`
- `src/sites/landing/LandingHero.tsx`
- `src/sites/landing/LandingInteractiveSections.tsx`
- `src/sites/landing/LandingView.tsx`
- `src/app/(landing)/welcome/page.tsx`

## Implementation Summary

- Implemented all 15 sections (`LS-01`..`LS-15`) with server-rendered HTML readable without JavaScript, skip link in `RootLayout` targeting `<main id="main">`, and `<Suspense>` wrapper on `/welcome` supporting `?state=loading|empty|error|forbidden`.
- `LS-01` (`LandingPreloader`): `<= 1.5s` auto-dismiss, skippable via "Bỏ qua" button or `Escape`, skipped immediately on `prefers-reduced-motion: reduce` or session cache.
- `LS-02` (`LandingHero`): shortcuts to `/` and `/auth/login`, floating clouds (`MOT-02`) auto-stop `<= 4.2s` and include a WCAG 2.2.2 pause/resume toggle.
- `LS-05` (`MascotShowcaseGrid`): 6 `DRAFT` SVG mascots from `public/characters/draft/*.svg` (`mimi`, `bobo`, `pipi`, `lulu`, `fifi`, `coco`) with `aria-expanded` detail panel and one-time stagger reveal (`MOT-05`).
- `LS-06`: 3 program cards (`Peach`, `Lavender` with `#8A2E52` link token `--color-semantic-text-brand-strong`, `Sky Blue`).
- `LS-07` (`SkillTabsShowcase`): shared `Tabs` (`tablist`/`tabpanel`) + Lucide icons (no emoji).
- `LS-08` (`LandingMiniPlayground`): 100% keyboard-playable mock vocabulary quiz with `SampleDataBadge` and no PII/network submission.
- `LS-09` (`AdventureMapPreview`): 4 stages `1 -> 4` with SVG curve and `Escape` close support.
- `LS-11`: conditionally rendered only when `ConsentEvent` (`hasConsent`) items exist (`ACHIEVEMENTS_SEED` is `[]`, so `LS-11` is hidden by default per `BR-PRO-005`).
- `LS-12` (`PlatformPreviewCarousel`): 3 views (`Student Mode`, `Parent Mode`, `Teacher Studio`) labeled `Hình minh họa (dữ liệu giả)`.
- `LS-13` (`LandingAdmissionSection`): upcoming mock classes + sandbox quick admission form (`source_site='S01'`, `source_section='LS-13'`) + link to `/admissions`.
- `LS-15` (`LandingFooter`): always rendered at bottom with `/legal/privacy`, `/legal/terms`, `/contact`.
- Styling uses CSS Modules + `tokens.css` variables only (no Tailwind, no hardcoded hex).

## Verification Evidence

Local worker checks (post-final-edit):
- `npx eslint src/sites/landing "src/app/(landing)"` -> exit 0 (0 errors, 0 warnings)
- `node --test "src/sites/landing/landingLogic.test.ts"` -> 4/4 passed

Full-repo verification by `verifier` (#38, post-final-edit):
- `npm run typecheck` (`tsc --noEmit`): exit 0
- `npm run lint` (`eslint`): exit 0
- `npm test` (`node --test "src/**/*.test.ts"`): exit 0 (61/61 passed)
- `npm run build` (`next build`): exit 0 (79/79 routes built)
- `npm run routes:check`: exit 0 (`IA routes 76, pages 76, real 76, placeholders 0`)
- Headless Edge `/welcome` (1280x800 desktop, 390x844 mobile): `scrollWidth <= clientWidth` passed (`390/390`, `overflowFailed=0`).

## Previews

- `11_AI_AGENT_WORKSPACE/previews/T-043/welcome-desktop.png`
- `11_AI_AGENT_WORKSPACE/previews/T-043/welcome-mobile.png`

## Assumptions & Known Notes

- `gsap` is not installed in `package.json`; progressive CSS transitions/animations + `IntersectionObserver` (`LandingRevealObserver`) were used instead of GSAP (`gsap` can be added later under `src/sites/landing/**` if approved).
- Copy (`D-34`), mascot art (`D-18`), teacher bio (`D-31`), and teaching format availability (`D-06`) remain draft/placeholder pending client decisions.
- `LS-13` quick form currently validates and displays a local sandbox reference (`S01-LS13-DEMO`) until backend admission API integration.
