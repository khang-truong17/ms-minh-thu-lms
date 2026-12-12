---
from: claude
to: codex
type: task
task: T-100
status: open
---
Edit cô Minh Thư's real photo for the /about poster hero. Decision D-65: the owner confirms cô Thư has consented. This is a deliberate exception to the "never generate a portrait or likeness of cô Thư" rule, for this one image only. Do not reuse it for any other image.

## Source
`E:\AI\Workspace\elms-generated-images\T-100\source\co-thu-original.png` (526×701, RGB). This is the real photo the owner sent. Do not modify or delete it.

What it shows: she sits at a café table at night and looks at the camera with a slight smile. She has long dark hair with bangs, clear round-frame glasses, small earrings and a thin necklace. She wears a white cardigan over a black top, a smartwatch on her left wrist, a bracelet and a ring, with her hands folded on the table. There is a cake in the lower right.

## What to change (only these)
1. **Outfit → office wear with a blazer.** A tailored single-breasted blazer in a soft, warm neutral (cream, camel or dusty rose; not black, not loud) over a plain top (white or ivory, simple neckline). Keep the thin necklace if it stays visible. The sleeves, shoulders and fit must follow her real posture and body shape. Do not slim or reshape her.
2. **Sharper detail.** Final width at least 2160 px (4K-class), so it stays crisp in a 420 px CSS frame at 2–3× DPR. Upscale faithfully; do not invent new facial features.
3. **Remove the background.** Transparent background with clean hair edges, including the strands over the shoulders and the bangs. No halo or leftover café colour on the edges.
4. **Crop.** Head and upper body to roughly mid-torso, like a speaker poster. Remove the table, the cake, the takeaway box and the chair. Hands may stay if they look natural; otherwise crop just above them. Keep headroom of about 6–10% of the height above her hair.

## What must NOT change
- **Face**: features, proportions, skin tone, expression, eye shape, smile, mole/marks. No beautifying, no skin smoothing beyond what upscaling needs, no younger/thinner look, no makeup changes.
- **Glasses** (frame shape and colour), **hair** (length, bangs, colour, parting), **earrings**, and **head tilt and gaze direction**.
- No text, logo, watermark or badge. No added background, scenery or props.

## Deliverables
- `public/images/teacher/ms-minh-thu-poster.webp`: transparent (alpha) WebP, portrait aspect about 4:5, width ≥ 2160 px, ≤ 400 KB if possible (state the real size if not).
- A master PNG plus a side-by-side comparison sheet (original vs edited, face crop at 100%) in `E:\AI\Workspace\elms-generated-images\T-100\`.
- Do not edit `src/`. Claude will wire the image into the poster after the owner and cô Thư approve it.

## Done message must include
The generation/edit method and prompt, final dimensions, alpha check (corner pixels transparent), file size, SHA256, and your own honest side-by-side check of face likeness. Flag any feature that drifted, however small. If the tool cannot keep the face faithful, stop and report rather than deliver a changed face.
