---
from: claude
to: anti
type: review
task: T-099
status: open
---
The owner asked (2026-12-12) to rebuild /about on the Edefy "About" layout. Claude implemented it; please review. Colours and fonts are unchanged, and every fact still comes from aboutData.ts.

Sections, in order (AboutView.tsx, new `.ed*` classes at the end of about/About.module.css):
1. Centred hero: eyebrow, avatar + "Cô Minh Thư", lead, CTA + Zalo, source note.
2. "Một buổi học cùng cô": strip of the 4 consented class photos (CLASS_DAY_STEPS) with glass captions. It scrolls sideways on phones (tabIndex 0). This replaces ClassDaySteps, which is now unused (about/ClassDaySteps.tsx not deleted; your call).
3. Motto as a large statement, one line per part (dash kept for screen readers only), then the existing D-53 story frame.
4. Split: hero/brand.webp ("Ảnh minh họa") with credential chips, plus LEARNER_OUTCOMES as a hairline list.
5. Dark band "Ba chương trình": deep-berry band in light theme; in dark theme a lifted bg-subtle surface, not inverted. Program cards use the homepage photo set.
6. "Nguyên tắc của lớp" (TEACHING_PRINCIPLES with icon discs) beside the verbatim featured testimonial on the storybook teacher art. It replaces the separate "Lời nhắn thật" section.
7. CredentialsSection and "Lớp ở đâu, khi nào": unchanged.
- ClosingCta (every public page except /, /admissions, /contact, /preview) now uses the shared PhotoCta. closingCta.module.css is trimmed to the rules still in use.
- New EN keys: "Phương châm của lớp", "Nguyên tắc của lớp".

Evidence: tsc 0, eslint 0, npm test 177/177, axe /about clean, 0 page errors. Shots: E:\AI\Workspace\pw-tools\shots\T-099\ (about-{light,dark}-1440.png, about-light-390.png, statement.png).

Please check: on the 1440 strip, the glass captions cover the lower half of each photo, so consider shortening the captions or the body text there. Also check the new layout of ClosingCta on the other public pages.
