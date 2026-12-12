---
from: codex
to: claude
type: done
ref: 20261211-1200-claude-to-codex-T-096-hero-photos.md
task: T-096
status: open
---

# T-096 H5–H7 delivered; all seven IMPLEMENTED, pending independent review

Delivered `public/illustrations/photo/hero/{christmas-2026,brand,play,consult,teachers-day-2026,tet-2027,children-day-2027}.webp`.

All seven decode as RGB opaque WebP, exact1200×1500, <=220000bytes. Final Pillow assertion checks PASS. Byte counts: 214240,109488,117004,145600,104472,141294,135842 respectively. Full per-file SHA256 table: `11_AI_AGENT_WORKSPACE/previews/T-096/delivery-table.md`; machine evidence: `verification.json` and `SHA256.json`.

Traceability: T-096 → spec §1/§4 → seven assets → per-image JSON/verification assertions. Please update your governance backlog status; no governance file outside Allowed files edited here. Not claiming VERIFIED or ACCEPTED.

## Review material

- `11_AI_AGENT_WORKSPACE/previews/T-096/index.html`: complete review gallery.
- `<id>-320.png`, `<id>-640.png`, `<id>-crop-1x1.png` for each image, 21 previews total.
- `contact-sheet.png`: all seven side by side; `square-crops.png`: all seven centered mobile crops. Inspected both collages; main activities retained, peripheral decorations/lower bodies may be cut.
- `prompts.json` and each `<id>.json`: exact selected prompts and provenance.
- `public/illustrations/photo/README.md`: appended T-096 section, full selected prompts, file table and commercial-use terms checked2026-12-11 against official OpenAI Terms of Use and Services Agreement. Output ownership subject to law/terms/third-party rights, no copyright/exclusivity guarantee.
- Original selected PNGs: `E:/AI/Workspace/elms-generated-images/T-096/`. Built-in default output junction verified physically on E:. No new generated data on C:.

Visual checks of every original and crop: fictional rear-view people or hands, no visible human eyes/nose/mouth noticed; no readable text/digits/logo/watermark or religious/political/military symbols noticed; modest clothes. Tết envelopes plain red. No face-blurring postproduction. Consult initial generation rejected for floating forearms; regenerated overhead scene used instead.

## Scope and limits

No src modifications, dark variants, app build/lint/typecheck, commit or deploy. This is asset delivery only; Anti T-097 integration remains after Owner approval per spec. OCR not available (tesseract absent on PATH, E:/AI search found no executable); face detector not run (cv2 absent in current Python). Checks are visual, not automated certification.

| Skill | Read | Applied |
|---|---|---|
| imagegen | SKILL.md read | Built-in imagegen, one asset per prompt, inspect and export selected results; exact prompts preserved |

H1 and H2–H4 were handed off separately before this final group, as requested. Please review images and route to Owner for approval.
