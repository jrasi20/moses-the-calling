# Parable of the Sower — Craft Pack (spec)

## Deliverables (4 PDFs — never mix color & B&W in one file)
| File | Edition | Size | Use |
|---|---|---|---|
| `Sower_CraftPack_COLOR_LETTER.pdf` | full color | US Letter | homeschool / color printers |
| `Sower_CraftPack_COLOR_A4.pdf` | full color | A4 | homeschool (int'l) |
| `Sower_CraftPack_BW_LETTER.pdf` | line art | US Letter | VBS / Sunday school (ink-saver) |
| `Sower_CraftPack_BW_A4.pdf` | line art | A4 | VBS (int'l) |

All four render from one source, `sower-craft-pack.html`, via `render.mjs`
(`?ed=color|bw & sz=letter|a4`). Re-render any time: `node render.mjs` in this folder.

## Pages (12)
1. Cover (hero + banners)
2. Grown-up guide (Luke 8, four soils, steps)
3. **Stick-puppet stage** — the field to color
4. **Stick-puppet cut-outs** — sower / birds / seed bag / wheat, each with a stick tab
5. Story **coloring** page
6. **Cut-&-glue** four-soils sorting mat
7. Cut-&-glue **pieces**
8. **Bookmarks** ×3 (color, cut, punch, add yarn)
9. **Memory-verse craft** — cut seed-words, glue up the stalk in order (Luke 8:15)
10. **Reward badges + sticker sheet** (print on sticker paper)
11. Bonus **"Seed to Soil" maze**
12. Thank-you + terms of use

## Art model
- **Craft machinery** (banners, cut-lines, stick tabs, badges, bookmark frames, verse-word cards,
  sorting mat, maze) = native vector → crisp in both editions, B&W/color always aligned.
- **Illustrated scenes/characters** = image slots (`.art[data-slug]`) filled with the generated
  art in `../ASSET_PROMPTS_sower.md`. Vector stand-ins ship until the art is dropped in.

## Etsy listing kit
**Title:** `Parable of the Sower Craft | Sunday School Craft & Coloring | Bible Crafts for Kids | Cut and Paste Activity | Christian Printable | Kids Bible Study`
**Tags (13):** parable of sower · sunday school craft · bible crafts kids · christian coloring ·
kids bible study · cut and paste bible · parables of jesus · kids bible craft · homeschool bible ·
bible activity · sunday school · christian kids · bible craft
**Price:** $4.50–$5.50 single. Optional $2 B&W-lite funnel.

---

## Parables bundle (next)
Same template, swap art + verse + soils-logic per story. Build order by teaching frequency:
1. Sower ✅ (this pack)
2. Good Samaritan · 3. Lost Sheep / Good Shepherd · 4. Prodigal Son · 5. Mustard Seed ·
6. Wise & Foolish Builders · 7. Pearl of Great Price · 8. Lost Coin · 9. The Talents

Then a **"Parables of Jesus MEGA BUNDLE"** listing (all packs, one zip) at $12–$18 — the value
anchor that drives bigger carts and cross-sells the singles.
