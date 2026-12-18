# Unslop Check — T-108 (`/programs/[program]`)

- **No AI-slop filler**: Zero invented copy, zero decorative emoji, zero unrequested badges/overlays. All existing Vietnamese copy preserved verbatim; only short structural kickers/nav labels added and translated in `src/shared/i18n/en/homepageSubpages.ts`.
- **No empty-state clutter**: Chapter 4 hides the gallery block when a program has 0 photos (`secondary`, `ielts`) and hides the quote block when a program has 0 quotes (`kids`, `secondary`).
- **No duplicate logic**: Single `programTone(slug)` helper in `programModel.ts` drives hero, sticky nav, chapter surfaces, stepper, and cards via `data-tone` on `.detailPageWrap`.
- **Known copy note**: IELTS detail page (`ProgramDetailsBody` / `ProgramBottomSections`) uses `"Theo dõi tiến bộ"` with existing subtitle `"Mỗi phụ huynh có chế độ Phụ huynh riêng..."` (preserved without editing `mock.ts` or copy, flagged to Claude in `done`).
