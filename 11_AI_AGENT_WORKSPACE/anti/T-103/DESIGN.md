# Design System Specification — MS. MINH THƯ LMS (`DESIGN.md`)

> Extracted by `stitch::extract-design-md` from `src/app/globals.css`, `src/shared/design-system/tokens.css`, `docs/03-brand/tokens.json`, `src/sites/homepage/HomeSections.module.css`, and reviewed with `taste-design`.

## 1. Visual Theme & Atmosphere
- **Brand:** *MS. MINH THƯ — Little Steps, Big Dreams* (Kids, Lower Secondary 6–9, and IELTS English classes).
- **Character:** Warm, encouraging, storybook-crafted, calm and legible; avoids generic cold SaaS templates and avoids neon/purple AI-slop gradients.
- **Light & Dark Mode:** Light is warm cream (`#FFFDFB`) with tinted rose, mint, and sky surfaces; Dark is an evening plum-tinted counterpart (`#1A1420` page, `#2A2030` card) preserving hue relationships rather than inverting colors.

## 2. Color Palette & Semantic Roles

### Neutrals & Surfaces
| Role | Light Token & Hex | Dark Token & Hex | Usage |
|---|---|---|---|
| Page canvas | `--color-semantic-bg-page` (`#FFFDFB`) | `#1A1420` | Main background |
| Subtle surface | `--color-semantic-bg-subtle` (`#FFF2F6`) | `#241B2B` | Section wash / track background |
| Card surface | `--color-semantic-bg-card` (`#FFFFFF`) | `#2A2030` | Elevated cards |
| Primary ink | `--color-semantic-text-primary` (`#493244`) | `#F5EAF1` | Headings, body text |
| Secondary ink | `--color-semantic-text-secondary` (`#6D5267`) | `#CDB8C7` | Subtitles, metadata, units |
| Default border | `--color-semantic-border-default` (`#947489`) | `#937A8D` | Hairlines, dividers |

### Brand & 3-Program Tones (`cycleThreeTones`)
| Tone | Surface (Soft) | Card / Pill | Decorative Border | Accent Text |
|---|---|---|---|---|
| **Pink (Kids / Brand)** | `--color-semantic-bg-subtle` (`#FFF2F6`) | `--color-semantic-bg-card-pastel-pink` (`#F9DCE7`) | `--color-semantic-decorative-blush` (`#F6C5D7`) | `--color-semantic-text-brand-strong` (`#8A2E52` / `#F7BCD2`) |
| **Mint (THCS 6–9)** | `--color-semantic-bg-subtle-mint` (`#EEF8F2`) | `--color-semantic-bg-card-mint` (`#D2EBDD`) | `--color-semantic-decorative-mint` (`#A8DCC1`) | `--color-semantic-text-accent-mint` (`#1F6B47` / `#8FD8B0`) |
| **Sky (IELTS)** | `--color-semantic-bg-subtle-sky` (`#EEF6FD`) | `--color-semantic-bg-card-sky` (`#D7EBFA`) | `--color-semantic-decorative-sky` (`#A9D0F0`) | `--color-semantic-text-accent-sky` (`#1F5C8F`) |

### Honor Gold & Status Tokens
- **Gold highlight (border / decorative ring ONLY — never body text):** `--color-primitive-gold-light` (`#FFEDB3`), `--color-primitive-gold` (`#F2BD2C`), `--color-primitive-gold-deep` (`#8F6200`).
- **Warning / Stale:** `--color-status-warning-bg` (`#FFF3E0`), `--color-status-warning-border` (`#B25E09`), `--color-status-warning-text` (`#7A3E00`).

## 3. Typography & Scale
- **Display:** `--font-display` (`'Nunito', 'Be Vietnam Pro', system-ui, sans-serif`), weights `700`–`800`.
- **Body:** `--font-body` (`'Be Vietnam Pro', system-ui, sans-serif`), `1rem` (`--text-base-size`), relaxed leading.
- **Tabular numbers:** `font-variant-numeric: tabular-nums` required on all scores, counters, timestamps, and `+N` overflow counts.

## 4. Layout, Spacing & Elevation
- **Scale:** `--space-1` (`4px`) through `--space-20` (`80px`), 4px grid. Note: `--space-7`, `--space-9`, `--space-11` are not defined in `tokens.css`.
- **Radii:** Cards `--radius-xl` (`1.5rem`) / `--radius-2xl` (`2rem`), pills `--radius-pill` (`9999px`).
- **Shadows:** `--shadow-sm`, `--shadow-md` (offset + soft blur, never zero-offset neon glow).
- **Responsive Grid (T-103):** 3 columns at `>= 1100px`, 2 columns at `>= 700px`, 1 column on mobile.

## 5. Motion Philosophy
- **Scroll reveal:** Longhand transitions (`opacity`, `transform`) matching `Reveal` in `HomeSections.module.css` (`--duration-slow` `400ms`, `--ease-standard` `cubic-bezier(0.22, 1, 0.36, 1)`), staggered once on enter.
- **Numbers:** `CountUp` one-shot eased count-up on intersection.
- **Score rise highlight:** One-shot subtle background pulse (`~800ms`) when a student's score increases between snapshots.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables all transitions, animations, and count-up interpolation; renders final state immediately.

## 6. `taste-design` Review Notes (Places Where Project Differs from Generic Taste Defaults)
1. **Palette & Accents:** `taste-design` recommends a single accent on Zinc/Slate neutrals, whereas MS. MINH THƯ intentionally uses a **3-tone pastel system** (Blush Pink, Mint, Sky) on Warm Cream (`#FFFDFB`) / Plum Dark (`#1A1420`) to distinguish Kids, THCS, and IELTS. **Project rule wins** — do NOT alter `tokens.css` or `tokens.json`.
2. **Typography:** Project uses `Nunito` + `Be Vietnam Pro` for Vietnamese diacritic clarity and warm educational tone (instead of `Geist`/`Satoshi`). **Project rule wins.**
3. **Kicker/Eyebrow:** `impeccable` `craft-floor.md` warns against generic kickers, whereas `HomeSections.tsx` explicitly uses `<Kicker>Vinh danh mỗi tuần</Kicker>` and T-103 v2 spec requires it. **Brief wins.**
4. **Proposal for Claude (no token edits made):** `tokens.css` has `--color-primitive-gold*` primitives, which work well for light mode borders; if future dark-mode gold borders need softer contrast, a semantic `--color-semantic-decorative-gold` token could be added to `tokens.json` in a future token pass (not needed for T-103).

## 7. Stitch Sync (`design-md`)
- **Status:** Bỏ qua: không có Stitch MCP server được kết nối trong phiên làm việc này (`design-md` và `stitch-generate-design` / `stitch-manage-design-system` / `stitch-loop` không thể gọi từ xa).
