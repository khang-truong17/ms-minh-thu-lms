# Hallmark Audit — T-108 (`/programs/[program]`)

## Reference Benchmark Alignment
- Split hero + 4-fact glance bar (`Độ tuổi | Nhịp học | Hình thức | Khai giảng gần nhất`) replaces the stacked plain hero + isolated fact grid, bringing primary CTAs and program illustration above the fold.
- Sticky in-page section nav (`Học gì · Lớp & học phí · Ở lớp · Hỏi đáp`) anchors scanning across the 5 chapters with `IntersectionObserver` active state and `prefers-reduced-motion: reduce` support.
- Alternating surface cadence (`paper` vs program tone `pink` / `mint` / `sky`) creates clear chapter boundaries without repetitive cards.

## Visual Inspection (`1440-light`, `1440-dark`, `390-light`)
- `kids-1440-light.png`: 5 chapters read cleanly top-to-bottom (`4559px`, down from `4662px` baseline). Mosaic gallery (1 lead + 2 stacked) fills Chapter 4 cleanly.
- `kids-390.png`: Mobile stacks cleanly with `overflow=false`; tuition summary card appears above the class list for immediate pricing visibility.
- `secondary-1440-light.png`: Mint tone (`--color-semantic-bg-subtle-mint`) differentiates THCS clearly; empty gallery/quotes are omitted without dead space (`4026px`).
- `ielts-1440-dark.png`: Sky tone (`--color-semantic-bg-subtle-sky`) maintains high contrast across dark surfaces (`axe=0`, `4330px`).
