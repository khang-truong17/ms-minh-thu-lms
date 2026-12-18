# Unslop Audit — T-103 (`HonorBoard`)

> Audited against `unslop/references/signs.md` in **Polish mode** (preserving MS. MINH THƯ brand, 3-tone pastel palette, and T-103 v2 spec).

## Direction (5 lines)
- **Product:** Weekly class honour board for MS. MINH THƯ's English classes (Kids, THCS 6–9, IELTS), celebrating top efforts across skills without rank competition.
- **Character:** Warm, encouraging, calm, and legible.
- **World:** Storybook classroom bulletin board — warm cream paper (`#FFFDFB`) / evening plum (`#1A1420`) with soft rose, mint, and sky accents.
- **Moments:** The category grid rotating across 3 pastel tones and subtle gold highlight ring for non-tied #1 students.
- **Signature:** Circular initials/avatar rows paired with program pills and `tabular-nums` score units.

## Audit Findings (Before -> After)
| Check (`signs.md`) | Status Before | Action / Status After |
|---|---|---|
| **Scroll reveal default visibility** | `.card` started at `opacity: 0` with `IntersectionObserver` threshold `0.08`, which left cards hidden if scrolled past quickly | **Fixed:** `.card` defaults to `opacity: 1` and animates via `@keyframes honorCardIn` when `[data-visible="true"]`; reduced motion sets `animation: none` |
| **Neon / purple AI gradients** | None used | Pass — uses semantic `--color-semantic-bg-card` and `--cat-bg` tints only |
| **Emoji standing in for icons** | None used | Pass — all icons from `lucide-react` + `StreakFlame` + `BADGE_TIER_ASSETS` |
| **Tabular alignment on numbers** | `tabular-nums` applied on timestamps, stat tiles, scores, and `+N` | Pass — verified in desktop & mobile captures |
| **Spacing rhythm (4px grid)** | Uses `--space-*` tokens (`4px`–`32px`) | Pass — consistent `16px–20px` card padding, `8px` row gap |
| **No slop / fake claims** | Sample data labeled `(mẫu)` + `SampleDataBadge` | Pass — zero invented promises or unverified claims |
| **D-70 Spotlight ("Dẫn đầu" / "Đồng dẫn đầu")** | Top-1 only had thin gold border; tied #1s had no spotlight | **Fixed:** Dedicated spotlight card with 64px avatar + `Crown` (`lucide-react`), `lg` semibold name, `2xl` display score, warm `gold-light` / evening dark-amber surface (`--color-semantic-text-primary` text), one-shot `800ms` CSS sheen (`originkit`-inspired), and 2–3 col side-by-side co-leaders on desktop |
| **D-71 Asymmetric Bento & Stepped Header** | Uniform 3×3 grid, tall empty `Mini Games` box, wrapped `"Bạn giữ chuỗi tuần"` stat label | **Fixed:** `layoutSlots()` 12-col desktop / 6-col tablet / 1-col mobile with zero holes and DOM=visual order (`7+5`, `6+6`, `4+4+4`, `9+3`), `96px` feature avatar, compact 1-line `mini` bar, stepped header tiles, `"Giữ chuỗi"` single-line label |
