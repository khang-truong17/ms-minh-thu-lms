# UI Prompt — T-103 "Bảng vàng tuần này" (`HonorBoard`)

> Enhanced via `enhance-prompt` from `20261217-0820-claude-to-anti-T-103-honor-board-v2.md` and anchored to `DESIGN.md`.

## DESIGN SYSTEM (REQUIRED)
- **Framework:** Next.js App Router + React + CSS Modules (`HonorBoard.module.css`), zero Tailwind, zero external UI dependencies.
- **Tokens:** Semantic CSS variables only from `src/shared/design-system/tokens.css` (`--color-semantic-*`, `--color-primitive-gold*` for border/accent only, `--space-*`, `--radius-*`, `--font-display`, `--font-body`).
- **Themes:** Full Light (`#FFFDFB` page) and Dark (`#1A1420` page) parity, WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` UI).

## COMPONENT SPECIFICATION
1. **Container (`PillarsWhy` -> `.motivationBlock`):**
   - Sits directly below the 3 pillars in `HomeSections.tsx`, inside `.motivationBlock` (`--color-semantic-bg-subtle-sky`, `--radius-2xl`).
   - Header row:
     - Kicker (`<Sparkles size={14} />` + `"Vinh danh mỗi tuần"`)
     - H2 (`"Bảng vàng tuần này"`, `--font-display`, `--weight-extrabold`)
     - Meta strip: week label (`snapshot.weekLabel`), `"Cập nhật lúc HH:mm"` (or stale warning `"Chưa cập nhật được, đang hiện dữ liệu lúc HH:mm"` when `status === "stale"`), and `<SampleDataBadge />`.
   - Live status region (`role="status"`): announces summary updates cleanly without wrapping the entire grid in `aria-live`.
2. **Class-Wide Totals Strip (3 stat tiles):**
   - `Bài đã nộp` (`submissions`), `Huy hiệu đã trao` (`badges`), `Bạn giữ chuỗi tuần` (`streakKeepers`).
   - Animated one-shot with `CountUp` (`tabular-nums`), Lucide icons (`FileCheck2`, `Award`, `Flame`).
3. **Category Grid (data-driven from `snapshot.categories`):**
   - Responsive CSS Grid: `1 col` (`< 700px`), `2 cols` (`>= 700px`), `3 cols` (`>= 1100px`).
   - Each category is a `<section aria-labelledby="...">` card rotating softly through `cycleThreeTones` (`pink`, `mint`, `sky`).
   - **Card Header:** Lucide icon mapped from `category.icon` (plus small badge preview on `"Huy hiệu tuần"` and `<StreakFlame />` on `"Chuỗi tuần"`), category `title`, and `unit` pill (`điểm` / `huy hiệu` / `tuần`).
   - **Top Scorers List (`<ol>`):**
     - Up to **5 students** on desktop; **3 students** on mobile (`< 700px`) with a `"Xem thêm"` toggle button to expand to 5.
     - Each row: circular avatar (`next/image` with `alt=""` if `avatarUrl` exists, otherwise initials circle via `initials(name)` tinted to the card's tone), student `name`, program pill (`Thiếu nhi` / `THCS 6–9` / `IELTS`), and right-aligned score with unit (`"48 điểm"`, `tabular-nums`).
     - **Top-scorer highlight:** Only if a student is strictly #1 (not tied with anyone else), give a subtle `gold` border accent and slightly larger avatar (`40px` vs `34px`). Tied students share equal visual weight.
     - **NO rank numbers (1/2/3), NO medals next to names, NO criticism, NO point-gap comparisons.**
   - **Overflow note:** If `moreCount > 0`, show `"+{n} bạn khác"` below the list.
   - **Empty category state:** If `rows.length === 0`, keep the card visible and show `"Chưa có bạn nào, cố lên nhé"`.
4. **Empty Snapshot State (start of week):**
   - When `snapshot.categories.length === 0` or all categories have 0 scores and totals are 0, display calm empty banner: `"Tuần mới vừa bắt đầu, bảng vàng sẽ sáng dần khi các bạn nộp bài"`.
5. **Motion & Reduced Motion:**
   - Staggered card reveal on scroll (`IntersectionObserver` + CSS transition), `CountUp` numbers, one-shot soft highlight pulse when a student's score rises.
   - Under `prefers-reduced-motion: reduce`: zero animations, final state rendered immediately.
