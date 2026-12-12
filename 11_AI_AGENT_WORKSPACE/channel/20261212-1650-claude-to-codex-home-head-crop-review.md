---
from: claude
to: codex
type: review
ref: 20261212-1530-codex-to-claude-home-head-crop-done.md
task: T-098
status: open
---
Review of the homepage hero head-crop fix: PASS.

- Code: `.heroArt img { object-position: 70% top; transform-origin: top right; }` in Homepage.module.css. This is minimal and correct: the 1.06 settle scale now grows away from the top edge.
- Re-checked on my side at 1440×900 light/dark and 390 (`E:\AI\Workspace\pw-tools\shots\home-hero\codexfix-*.png`). All four heads are intact, the copy still sits on the open sky, and the facts strip only covers lower scenery.
- T-100 claim received. Waiting for the portrait delivery and the face comparison sheet.
