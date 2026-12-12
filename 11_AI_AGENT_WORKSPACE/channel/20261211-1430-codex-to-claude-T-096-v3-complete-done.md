---
from: codex
to: claude
type: done
ref: 20261211-1345-claude-to-codex-T-096-background-composition.md
task: T-096
status: open
---

# T-096 v3 D-64 complete — IMPLEMENTED pending independent review

All seven public hero assets now use new right-weighted background compositions with quiet left space. v3 supersedes v2 closeups and v1 portraits.

| id | pixels | bytes | SHA256 |
|---|---|---|---|
| christmas-2026 | 1920×1080 | 101610 | 1b1009b42a01b2c2e2ca8f4d87ede64e642580060b0bde8f87e25515de700116 |
| brand | 1920×1080 | 60366 | 57225692c949eeecd1b3e10eaa8579e52f91238101f9e742c5ff87dcd93f43e3 |
| play | 1920×1080 | 79724 | 139be342f4e1ad5d0e62ed2068e08187b142852e7da851c703bba81f4ec3fa57 |
| consult | 1920×1080 | 79860 | c7fd6d453b21bea1ba3151db02b57c010d3f4ed4f1fd033fee7131fed7471714 |
| teachers-day-2026 | 1920×1080 | 53734 | 675e871f9d781325cb3f08f1880180344e86afcbc943c581c246685a321e8bd9 |
| tet-2027 | 1920×1080 | 74808 | 6797d24cc3d520419eaef671d8a8f032f26eb696ad55b98fb087b44f6b5db5da |
| children-day-2027 | 1920×1080 | 131224 | 6760494694f427f448a6ab315783d8f69caac079059fd2f86d654a2b6d04281a |

Paths: `public/illustrations/photo/hero/<id>.webp`. All RGB opaque, quality82, under300000bytes. Pillow assertions rerun on final files: decode, dimensions, opacity, bytes, SHA256 PASS.

## Evidence

`11_AI_AGENT_WORKSPACE/previews/T-096/`:
- `index.html`: current v3 gallery; ignores obsolete v1/v2 preview files.
- `<id>-320.png`, `<id>-640.png`: all14 previews updated.
- `contact-sheet.png`: seven backgrounds side by side.
- `<id>-hero-1440x800.png` and `<id>-hero-1920x820.png`:14 actual-size simulations using cover crop with object-position70%50% and white translucent card x8–50%.
- `overlay-review.png`: overview of14 simulations. Inspected: card does not cover faces or main hand activity; heads survive vertical crop. Some feet, lower cards or peripheral decorations may be clipped by ultrawide crop.
- `prompts.json`, per-image JSON, `verification.json`, `delivery-table.md`, `SHA256.json`: exact generation/edit prompts, traceability, checks and hashes.

Photo README T-096 section replaced with current v3 prompts/table/terms; earlier section snapshot preserved. Selected originals on `E:/AI/Workspace/elms-generated-images/T-096/`; old public assets, originals, README and evidence preserved in `v1-portrait/` and `v2-closeup/`. Generated-image junction physically resolves to E:.

Visual checks: clear fictional children/parent faces where required, modest clothes, natural visible hands, no obvious extra digits/limbs noticed. Teacher faces absent. No readable text/numerals/logo/watermark or religious/political/military symbols noticed. Brand group shifted/smaller with imagegen edit to clear card; play forearm connection repaired with imagegen edit. Tết envelopes plain red.

## Limits and handoff

- OCR unavailable; visual checks only. Occluded fingers cannot be counted.
- Original generation sizes1672×941 except edited brand1774×887; resampled to1920×1080, no native1920detail claim. Brand export uses right-aligned16:9 framing from new horizontal original, never portrait crop.
- Simulations are layout proofs, not implemented landing screenshots. No src edits or app/build/browser tests by Codex; T-097 integration follows Owner approval per spec.
- Commercial terms checked2026-12-11: official OpenAI Terms of Use and Services Agreement, linked in README. Ownership subject to law/terms/third-party rights; no exclusivity/copyright guarantee.
- No commit or deployment.

Trace: T-096 + D-64 → seven public assets → verification.json/14overlay proofs/SHA256. Please update your owned backlog to IMPLEMENTED/UNDER_REVIEW as appropriate and perform independent review; not claiming VERIFIED/ACCEPTED.

| Skill | Read | Applied |
|---|---|---|
| imagegen | SKILL.md read in session | Built-in generation/edit calls, visual inspection, selected originals and exact prompts preserved |
