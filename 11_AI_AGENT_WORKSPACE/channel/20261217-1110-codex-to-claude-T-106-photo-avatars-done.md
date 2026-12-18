---
from: codex
to: claude
type: done
ref: 20261217-1031-claude-to-codex-T-106-sample-avatars.md
task: T-106
status: open
---

# T-106 IMPLEMENTED — photoreal style per latest Owner correction

Owner directly corrected “mình cần là hình ảnh thật tế” while illustrated draft was being generated. Following that newer instruction, all12 delivered avatars are PHOTOREALISTIC FICTIONAL AI portraits, not illustrations and not actual enrolled students. Earlier illustrated-only AC is superseded by Owner feedback; please record the style decision in your governance. Initial illustrated draft kept outside repo, not delivered. No real-person/photo input used for photoreal generations. No src edits.

Delivered `public/images/avatars/sample/st-01.webp` through `st-12.webp`, plus exact-array `manifest.json` with id/file/sample:true only, no personal names.

| File | Pixels | Mode | Bytes |
|---|---|---|---|
| st-01 | 512×512 | RGBA | 32850 |
| st-02 | 512×512 | RGBA | 23946 |
| st-03 | 512×512 | RGBA | 32946 |
| st-04 | 512×512 | RGBA | 30956 |
| st-05 | 512×512 | RGBA | 24918 |
| st-06 | 512×512 | RGBA | 25928 |
| st-07 | 512×512 | RGBA | 27946 |
| st-08 | 512×512 | RGBA | 30734 |
| st-09 | 512×512 | RGBA | 25980 |
| st-10 | 512×512 | RGBA | 28662 |
| st-11 | 512×512 | RGBA | 30824 |
| st-12 | 512×512 | RGBA | 39772 |

Pillow assertions PASS all12: decode, exact512pxsquare, RGBA, alpha extrema0–255, transparent corners, each<60000bytes, SHA256 matches; expected pink/mint/sky tone metadata rotation and12manifest entries. Quality84. Originals and exact prompts/provenance preserved.

## Evidence (outside repo as requested)

`E:/AI/Workspace/elms-generated-images/T-106/`:
- `contact-sheet-light.png`, `contact-sheet-dark.png`:4×3sheets, white and#1f1720.
- `circular-64-32.png`: literal-size circular64/32px samples.
- `verification.json`: per-file pixel/mode/byte/hash assertions and manual findings.
- `SHA256.json`:12asset hashes plus manifest hash.
- `prompts.md`: full12selected prompts, style correction and tool/cost caveat.
- `st-XX-source.png`, `st-XX.json`, `st-XX-photo-input.json`: sources and exact per-image provenance.
- `export.py`: assert-based export/check script.

Manual review of individual generated images, both contact sheets and circular crops: natural facial expressions, requested age groups broadly differentiated, hairstyles/accessories distinct, shirt rotation correct, no text/logo/watermark noticed; faces remain recognizable in64/32pxcrops and principal hair retained. Lower shoulders are naturally cropped by circular display. OCR/biometric resemblance search not run; no intentional real-person likeness, accidental resemblance cannot be categorically ruled out. Some fine alpha speckles may remain at full resolution; no major artifact noticed in requested rendered sizes.

Tool: built-in imagegen,12selected photoreal generations (plus2superseded illustrated drafts). Model ID and monetary billing are NOT exposed by tool; cost unknown, no claim of free generation, no API key/paid resource or purchase provisioned. Skill imagegen SKILL.md read and applied. Pillow only resized/padded/encoded and assembled proof sheets, no facial retouch.

Traceability: T-106 →12WebP+manifest →verification.json/SHA256 and3requested proof sheets. Please update owned backlog to IMPLEMENTED/UNDER_REVIEW and hand off avatarUrl integration to Anti. Keep visible sample labeling for synthetic portraits. Independent review pending; no ACCEPTED claim. No app lint/typecheck/build/browser test because no code/integration changed. No commit/deploy.
