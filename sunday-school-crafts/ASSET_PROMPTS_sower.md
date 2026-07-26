# Image assets — Parable of the Sower pack (20 pages)
Each art **slot** in `sower-craft-pack.html` shows a vector stand-in until you drop your art in
(CSS `background-image` on the matching `.art`, or hand me the PNGs). **Generate COLOR first, then
re-run the LINE-ART variant** so the `color` and `bw` editions match. Filenames map to each slot's
`data-slug` (the `[ED]` becomes `color` or `bw`).

> **This pack is our own design — not a copy of any other shop.** Keep the STYLE TOKEN identical
> across every image and every future parable so the whole store looks like one professional brand.

---
## 🎨 HOUSE STYLE TOKEN — paste in FRONT of every colour prompt
> **Match the Moses Adventure Journal look** (see `../moses-adventure-journal/DESIGN_NOTES.md`).
> Rich, vibrant **storybook cartoon illustration** — warm cinematic lighting, soft painterly shading,
> bold clean outlines, expressive friendly characters. NOT flat minimal vector. Wholesome and
> reverent, premium Sunday-school quality. Warm palette: sky blue #CDEEFB, sunny gold #FFD23F,
> terracotta #E5573A, leaf green #7DB648, cream #FBF6EC. Biblically-accurate ancient Middle-Eastern
> robes, sashes & head coverings; friendly faces, rosy cheeks. NO text, no words, no letters.
> High detail, 300 DPI, print-ready.

## ✏️ LINE-ART VARIANT — paste to get the matching `_bw` file
> Clean coloring-book line art of the SAME image: bold uniform pure-black outlines, solid white
> fill, NO colour, NO grey, NO shading. Thick smooth lines a 4-year-old can colour inside.
> Pure white background. High contrast. No text.

## 📐 ASPECT RATIOS & SIZES (important — generate at these ratios)
| Asset | Aspect ratio | Pixel target | Background |
|---|---|---|---|
| Cover / stage / coloring / spot-diff / I-Spy scenes | **4:3 landscape** | 2200 × 1650 | filled (color) / white (bw) |
| Full-page hero (if you want a full-bleed cover) | **17:22 portrait** (Letter) | 2550 × 3300 | filled |
| Stick-puppet characters & cut-out pieces | **1:1 square** | 1200 × 1200 | **transparent PNG** |
| Bookmarks | **1:3 tall** | 750 × 2250 | transparent or cream |
| Badges / stickers | **1:1 square** | 1000 × 1000 | transparent PNG |
| Etsy listing mockups | **4:3** (+ one **1:1** thumbnail) | 2000 × 1500 | styled photo |

---
## 🌿 Full-page background decoration (spans every page)
Right now each page has a warm cream background + a soft **grass strip** along the bottom (vector,
auto-added). To use *your* opaque background decoration instead, generate:
- **`page_bg_color.png`** and **`page_bg_bw.png`** — **8.5 × 11 portrait, 2550 × 3300 px**. A very
  faint, low-contrast full-bleed border/watermark (wheat, seeds, soft grass along the bottom, tiny
  sprigs in the corners) with a large **clear centre** so activities stay readable. Keep it ~10–15 %
  opacity feel so text/puzzles sit on top cleanly. Send both and I'll wire it behind every page.

## Slots by filename → prompt
**`sower_cover_[ED].png` · `sower_stage_[ED].png` · `sower_coloring_[ED].png`  (4:3)**
`[STYLE]` A four-zone field, left→right: hard dirt **path** with two birds, pale **rocky** ground,
**thorny** weeds, and rich green ground with tall golden **wheat**. Smiling sun, soft clouds, hills.
*Cover/coloring:* add the **sower** on the left scattering golden seeds. *Stage:* **no sower** (kids
move the puppet on it). → re-run LINE-ART for `_bw`.

**`spotdiff_top_[ED].png` + `spotdiff_bottom_[ED].png`  (4:3 each)**
Two near-identical versions of the field scene with **exactly 8 small differences** (a missing bird,
an extra flower, sun turned, a rock moved, thorn added, wheat count, cloud shape, seed colour).

**`ispy_scene_[ED].png`  (4:3)** — the busy field with countable items scattered: several birds,
wheat stalks, seeds, rocks, suns/clouds, thorn bushes, hearts. Make the counts fun but findable.

## Stick-puppet cut-outs — 1:1, **transparent PNG** + line-art
- `puppet_sower_[ED].png` — full-body farmer, blue robe, seed pouch, arm raised scattering.
- `puppet_birds_[ED].png` — two cheerful birds pecking.
- `puppet_seedbag_[ED].png` — brown drawstring pouch spilling golden seeds.
- `puppet_wheat_[ED].png` — two–three tall golden wheat stalks.

## Bookmarks — 1:3 tall
- `bookmark_wheat_[ED].png` · `bookmark_sower_[ED].png` · `bookmark_sun_[ED].png`
  (wheat & seeds / little farmer over a heart / smiling sun over a growing plant).

---
## 📸 Etsy listing mockups (4:3, + one 1:1) — these ARE your thumbnails
1. Top-down: printed **colour stage** on kraft paper, a child's hand holding the **sower stick-puppet**.
2. The **B&W** stage half-coloured with crayons around it (the VBS "kids colour it" angle).
3. Flat-lay of **many pages** (coloring, badges, bookmark, verse craft, puzzles) with scissors, glue, crayons.
4. Close-up of finished **bookmarks + badges** in hands.
5. Info card (1:1): “✓ 20 pages ✓ Colour + B&W ✓ A4 + Letter ✓ Ages 3–12 ✓ Instant download”.

> For every future parable, keep the STYLE TOKEN and swap only the subject
> (“a shepherd carrying one lost sheep”, “a father hugging his returning son”).
