# Image assets — Parable of the Sower pack
Each art **slot** in `sower-craft-pack.html` currently shows a vector stand-in. Generate the images
below and drop them in (CSS `background-image` on the matching `.art` slot, or hand them to me and
I'll wire them). **Generate the COLOR version first, then re-run with the line-art variant** so the
`color` and `bw` editions match. Naming maps 1:1 to the slot's `data-slug`.

---
## 🎨 HOUSE STYLE TOKEN — paste in FRONT of every colour prompt (keep identical shop-wide)
> Modern flat children's-book vector illustration, wholesome and reverent, in the style of a
> premium Sunday-school printable. Soft rounded shapes, bold clean navy outlines, gentle cel
> shading. Warm cheerful palette: sky blue (#CDEEFB), sunny gold (#FFD23F), warm terracotta
> (#E5573A), leaf green (#7DB648), cream (#FBF6EC). Friendly diverse cartoon people with simple
> dot eyes and rosy cheeks, biblically-accurate ancient Middle-Eastern robes, sashes and head
> coverings. NO text, no words, no letters. Crisp, high detail, 300 DPI, print-ready.

## ✏️ LINE-ART VARIANT — paste to get the matching B&W (`_bw`) file
> Clean coloring-book line art of the SAME image: bold uniform pure-black outlines, solid white
> fill, absolutely NO colour, NO grey, NO shading. Thick smooth lines a 4-year-old can colour
> inside. Pure white background. High contrast. No text.

**Output rules:** full pages → 300 DPI, ~3300 px on the long edge. Puppets & cut-out pieces →
**transparent PNG**, generous white margin for cutting. Bookmarks → tall 2:6 ratio.

---
## Page art slots (filename → prompt)

**`sower_cover_color.png` / `_bw.png`  (cover hero — wide landscape scene)**
`[STYLE]` A kind Bible farmer in a blue robe and head covering walking through his field, swinging
his arm to scatter a handful of golden seeds that arc through the air. The ground reads left→right
as four zones: a hard dirt path with two little birds, pale rocky ground, a patch of thorny weeds,
and rich green ground with tall golden wheat. Smiling sun, soft clouds, distant hills. Cheerful,
inviting, room along the top for a title banner.

**`sower_stage_color.png` / `_bw.png`  (stick-puppet STAGE — same field, but EMPTY of the farmer)**
`[STYLE]` The same four-zone field background — path with a couple of birds, rocky ground, thorny
patch, lush wheat on the right — but **no farmer** (kids move the sower puppet across it). Wide,
open foreground, clear separation between the four grounds.

**`sower_coloring_color.png` / `_bw.png`  (story coloring page)**
Same as the cover scene. (You can reuse the cover art here.)

**`sower_maze_color.png` / `_bw.png`  (bonus maze — optional to illustrate)**
`[LINE-ART]` A simple kid's maze on a square field; a single golden seed at the top-left entrance
and a healthy green wheat plant at the bottom-right exit. Clear thick maze walls, solvable path.

## Stick-puppet cut-outs — transparent PNG, COLOR + line-art
- **`puppet_sower_color.png`** `[STYLE]` full-body friendly Bible farmer, blue robe, seed pouch at
  his sash, one arm raised scattering seed, front-facing, standing. Transparent background.
- **`puppet_birds_color.png`** `[STYLE]` two cheerful little birds pecking. Transparent background.
- **`puppet_seedbag_color.png`** `[STYLE]` a brown drawstring seed pouch spilling a few golden
  seeds. Transparent background.
- **`puppet_wheat_color.png`** `[STYLE]` two or three tall golden wheat stalks with green leaves.
  Transparent background.

## Bookmarks — transparent or cream, tall 2×6
- **`bookmark_wheat_color.png`** `[STYLE]` vertical arrangement of golden wheat and scattered seeds.
- **`bookmark_sower_color.png`** `[STYLE]` the little farmer above a heart.
- **`bookmark_sun_color.png`** `[STYLE]` a smiling sun above a growing green plant.

---
## 📸 Etsy LISTING-PHOTO mockups (these are your thumbnails — they sell the listing)
Recreate the look of your Baby-Moses listing photo. Generate 4–6:
1. `[PHOTO]` Top-down photo of the printed **colored stage** on a kraft-paper table, a child's hand
   holding the **sower stick-puppet** on a popsicle stick above it, bright and clean, a blue title
   banner reading room at top. Warm natural light, professional Etsy craft flat-lay.
2. `[PHOTO]` The **black-&-white** stage half-coloured by a child with crayons scattered around —
   shows the "kids colour it themselves" angle for VBS.
3. `[PHOTO]` A neat flat-lay of **all pages** fanned out (coloring, badges, bookmark, verse craft)
   with scissors, glue and crayons — shows the pack's value.
4. `[PHOTO]` Close-up of the finished **bookmarks** and **reward badges** in a child's hands.
5. A plain **info graphic** slide: "✓ Color + B&W  ✓ A4 + Letter  ✓ 12 pages  ✓ Instant download".

> Reuse the STYLE TOKEN for every future parable — swap only the subject line
> (e.g. "a shepherd carrying one lost sheep", "a father hugging his returning son").
