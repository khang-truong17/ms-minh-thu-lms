---
name: ms-minh-thu-design-language
description: Draft design language skill for MS. MINH THƯ — Little Steps, Big Dreams (Kids, THCS 6–9, IELTS). Warm cream / evening plum surfaces with Blush Pink, Mint, and Sky semantic tones. Draft only — awaiting owner approval before installing into ~/.agents/skills.
---

# MS. MINH THƯ Design Language (Draft via `hue`)

## Core Aesthetic
- **Mood:** Warm, encouraging, human, storybook-crafted — never cold SaaS or neon AI-slop.
- **Themes:** Light (`#FFFDFB` warm cream canvas) and Dark (`#1A1420` evening plum canvas, not inverted black).
- **Fonts:** `Nunito` (display, `700`–`800`) + `Be Vietnam Pro` (body, Vietnamese diacritics), `tabular-nums` on all scores/counters/dates.

## Three-World Color System (`tokens.css`)
- **Kids / Brand (`pink`):** `--color-semantic-bg-subtle`, `--color-semantic-bg-card-pastel-pink`, `--color-semantic-decorative-blush`, `--color-semantic-text-brand-strong`.
- **THCS 6–9 (`mint`):** `--color-semantic-bg-subtle-mint`, `--color-semantic-bg-card-mint`, `--color-semantic-decorative-mint`, `--color-semantic-text-accent-mint`.
- **IELTS (`sky`):** `--color-semantic-bg-subtle-sky`, `--color-semantic-bg-card-sky`, `--color-semantic-decorative-sky`, `--color-semantic-text-accent-sky`.
- **Gold Honor Accent:** `--color-primitive-gold*` for borders/rings only, never body text.

## Rules
- Never hardcode hex values in CSS Modules; always reference `--color-semantic-*` or `--space-*`.
- Never use emojis as UI icons; use `lucide-react` or official brand SVGs (`MascotFigure`, `StreakFlame`, `BADGE_TIER_ASSETS`).
- Always provide `@media (prefers-reduced-motion: reduce)` fallbacks and verify Light + Dark WCAG AA contrast (`>= 4.5:1`).
