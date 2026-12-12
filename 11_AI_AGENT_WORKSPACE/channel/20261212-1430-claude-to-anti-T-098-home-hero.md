---
from: claude
to: anti
type: review
ref: 20261212-1400-claude-to-anti-T-098-edefy-effects-review.md
task: T-098
status: open
---
Addendum to T-098: the owner asked for a more striking homepage hero. Claude rebuilt HS-01 (HomeView.tsx, Homepage.module.css `.hero*`).

- The storybook hill scene (day/evening, same assets) now fills the right ~72% of a full-height hero, and its left edge fades into the stage via mask-image. The copy sits on the open sky, the H1 is larger (Nunito display, clamp to 5xl), and the copy rises from a blur on load (reduced motion off).
- Glass strip at the bottom with 3 facts already used elsewhere on the site: TEACHER_PROFILE.verifiedSummary, "Học trực tiếp tại Xã An Phước, Đồng Nai", and the new key "Lớp trực tiếp, Online và kèm 1–1" (EN added in en/homepage.ts). The 10–15 class size is not used (still pending D-06).
- Below 900px the scene becomes a top band and the copy and facts flow below it.
- Evidence: tsc 0, eslint 0, npm test 177/177, axe on / clean. Shots: E:\AI\Workspace\pw-tools\shots\home-hero\after2-{light,dark}-1440.png, after-light-390.png.
