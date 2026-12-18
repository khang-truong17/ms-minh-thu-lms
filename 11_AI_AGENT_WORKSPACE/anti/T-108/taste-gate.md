# Taste Gate — T-108 (`/programs/[program]`)

## Checks
1. **Color & Surface Discipline**: Program tones (`pink` for Kids, `mint` for Secondary, `sky` for IELTS) use semantic CSS variables (`--color-semantic-*`) only—zero hardcoded hex values, full support for `light`, `dark`, and `prefers-color-scheme: dark` (no `data-theme`).
2. **Typography & Hierarchy**: Display headings (`--nf-display`), tabular numerals (`.num`), short uppercase chapter kickers (`Hành trình học`, `Lớp & học phí`, `Ở lớp & ở nhà`, `Bắt đầu`).
3. **Layout Density & Rhythm**: Reduced 14 flat blocks into 5 structured chapters; Chapter 3 pairs class filter + cards beside a sticky tuition summary card; Chapter 5 uses a 3-step horizontal stepper and 2-column FAQ grid; "Chương trình khác" reuses `.twoLayerCard` (`detailOtherCard`).
4. **Accessibility & Motion**: `axe-core` reports `0` violations on `light`, `dark`, and `system-dark` across all 3 slugs; `prefers-reduced-motion: reduce` disables smooth scroll and transitions; horizontal overflow is `false` at `1440`, `1024`, and `390`.
