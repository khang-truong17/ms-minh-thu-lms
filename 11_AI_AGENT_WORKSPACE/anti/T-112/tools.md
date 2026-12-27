# T-112 — Tools, Skills & MCPs Log

## Part 1: HonorBoard Mobile Frame (`@honor-board`)

### MCPs (requested in task spec)
- `curated-design`: **Unavailable** as an MCP tool in this agent session (no `call_mcp_tool` / `curated-design` server exposed in tool declarations).
- `21st`: **Unavailable** as an MCP tool in this agent session. Used local WAI-ARIA Tabs + CSS Modules structure directly without adding any dependencies.
- `originkit`: **Unavailable** as an MCP tool in this agent session. Implemented equivalent ~200ms panel crossfade + 220ms sliding underline indicator in pure CSS (`HonorBoard.module.css`) respecting `prefers-reduced-motion: reduce`.

### Skills Consulted (local `SKILL.md` / reference files read)
- `impeccable` (`C:\Users\ADMIN\.agents\skills\impeccable\SKILL.md`) + `reference/craft-floor.md`:
  - Applied contrast, spacing, tabular numerals (`font-variant-numeric: tabular-nums`), single-elevation card discipline, no gradient text, no emoji icons, visible `:focus-visible` outlines.
- `better-accessibility` (`C:\Users\ADMIN\.agents\skills\better-accessibility\SKILL.md`):
  - Implemented WAI-ARIA Tabs APG pattern (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`, `aria-controls`, `aria-labelledby`), roving `tabIndex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, single-pointer alternatives (`‹ ›` buttons + tabs) alongside horizontal swipe (WCAG 2.5.7), `min-height: 44px` tab targets, `prefers-reduced-motion: reduce` guards.
- `apeks-ui-icon-motion-auto` (`C:\Users\ADMIN\.agents\skills\apeks-ui-icon-motion-auto\SKILL.md`):
  - Used `lucide-react` icons only (`ChevronLeft`, `ChevronRight`, existing category icons, `Crown`, `Sparkles`), `aria-hidden="true"` on decorative icons, descriptive `aria-label` on icon-only nav buttons, explicit transition properties (no `transition: all`), compositor-friendly `transform`/`opacity`.
- `hallmark` (`C:\Users\ADMIN\.agents\skills\hallmark\SKILL.md`):
  - Preserved project tokens/colors/fonts (`var(--color-semantic-*)`, `var(--space-*)`, `var(--radius-*)`), zero mid-render hex improvisation, responsive mobile layout discipline (`minmax(0, 1fr)`, `overflow-wrap: anywhere`).
- `unslop` (`C:\Users\ADMIN\.agents\skills\unslop\SKILL.md`):
  - Kept chrome quiet, aligned icons/labels/scores cleanly, 4px spacing grid, `tabular-nums`, no looping/bouncy motion.
- `design-review` (`C:\Users\ADMIN\.agents\skills\design-review\SKILL.md`):
  - Reviewed hierarchy, target sizes, dark mode (`[data-theme="dark"]` AND `@media (prefers-color-scheme: dark)`), and fixed `min-height` panel to prevent tab-switch layout jump.
- `ui-ux-pro-max` (`C:\Users\ADMIN\.agents\skills\ui-ux-pro-max\SKILL.md`):
  - Noted existing project design system takes precedence (copy, fonts, palette, assets unchanged).

### Environment Notes
- Dev server on port 3000 was not running and `playwright` was not resolvable from repo root during Part 1 authoring; BEFORE screenshots were therefore deferred for `@verifier` to capture `after` screenshots during full verification.

### Reference Links
- WAI-ARIA APG Tabs Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
- Existing project HonorBoard spec: `src/sites/homepage/honorBoard.ts` (D-70 lead/tie, D-71 bento).

---

## Part 2: `/welcome` Mobile Header (`@mobile-hero`)

### MCPs (requested in task spec)
- `curated-design`, `21st`, `originkit`: **Unavailable** as MCP tools in this worker session.

### Skills Consulted
- `better-accessibility` (`C:\Users\ADMIN\.agents\skills\better-accessibility\SKILL.md`):
  - Applied `role="dialog"`, `aria-modal="true"`, `aria-expanded`, `aria-controls`, focus-to-close on open, `Escape` closes + returns focus to trigger, `44×44px` icon-button hit target, `:focus-visible` token ring, `prefers-reduced-motion` opt-in motion, sticky header clearance (`padding-top: 76px`, `scroll-margin-top: 76px`).
- `apeks-ui-icon-motion-auto` (`C:\Users\ADMIN\.agents\skills\apeks-ui-icon-motion-auto\SKILL.md`):
  - Used Lucide `Menu` and `X` outline icons with `aria-hidden="true"`, no emoji, compositor-only (`transform`, `opacity`) drawer animation wrapped in `@media (prefers-reduced-motion: no-preference)`.

### Repo Pattern Reference
- `src/sites/homepage/HomepageHeader.tsx`: reused `☰` drawer structure, labels (`"Mở menu điều hướng"`, `"Menu điều hướng"`), and keyboard/focus handling.
