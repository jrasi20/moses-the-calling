# Bible Explorer Kids — Master Plan (Sunday-School Craft Line)
**Read this first.** This is the single source of truth for the demand-driven printable line.
It captures everything decided so far so any agent (including one that can open the rendered PDFs
on the owner's home computer) can continue the work **consistently**.

Companion files:
- `STRATEGY.md` — market positioning, roadmap, pricing, SEO (summarised below)
- `parable-of-the-sower/SOWER_PACK_SPEC.md` — the flagship pack spec
- `parable-of-the-sower/ASSET_PROMPTS_sower.md` — image-generation prompts + aspect ratios
- `parable-of-the-sower/sower-craft-pack.html` — the actual product source (one file → 4 PDFs)

---
## 0. How another agent should work with this
1. `git pull` the branch `claude/sunday-school-crafts-09yk1e`.
2. Open the 4 PDFs in `parable-of-the-sower/` to see the current state
   (`Sower_CraftPack_{COLOR,BW}_{A4,LETTER}.pdf`).
3. The HTML is the source; **never hand-edit the PDFs**. Edit `sower-craft-pack.html`, then
   re-render (see §6). Keep the **house style** (§5) identical so every pack matches.
4. When adding a new parable, **copy the Sower pack** and swap art + text (§7), don't reinvent layout.

---
## 1. Product vision — for BOTH teachers AND kids
Each product is **one printable pack per Bible story** that is a complete lesson **and** a set of
kid crafts. It must serve two people at once:

**For the TEACHER (plan & lead):**
- Lesson curriculum (timed 5-step plan) · big-idea takeaway · real-life application · short prayer
- Ready-to-arrange activities (stage + puppets, sorting, cut-outs)
- Questions to ask the class · reflections to present · discussion prompts
- Age guidance on every activity so mixed-age rooms are easy to run
- Answer keys (crossword, trivia, unscramble)

**For the KIDS (do & learn):**
- A **picture lesson** that explains the parable simply (few words, lots of images)
- Hands-on **craft** (colour, cut, stick-puppets, paste)
- **Activities** (maze, crossword, word search, spot-the-difference, I-Spy, unscramble)
- **Take-home** faith items (bookmark, scripture cards, plant-a-seed, badges/stickers)
- A personal **reflection** ("which soil is my heart?") + memory verse

Sell as **Colour + B&W**, **A4 + Letter** = **4 PDFs**, each edition fully colour **or** fully B&W
(never mixed — VBS prints B&W to save ink; homeschool prints colour).

---
## 2. Dual-audience page map (flagship Sower pack — 24 pages)
| # | Page | Audience |
|---|---|---|
| 1 | Cover | both |
| 2 | Grown-up guide (what's inside, 4 soils, steps, "ask the class") | teacher |
| 3 | **What Jesus Teaches Us** — picture lesson (seed = Word, 4 hearts) | **kids** |
| 4 | Stick-puppet **stage** (field to colour) | kids |
| 5 | Cut-out **puppets** — **Farmer (Sower)**, birds, seed bag, wheat | kids |
| 6 | Story **coloring** page (line-art in BOTH editions) | kids |
| 7 | Cut-&-glue four-soils **sorting mat** | kids |
| 8 | Cut-&-glue **pieces** | kids |
| 9 | Make-your-own **bookmarks** ×3 | kids / take-home |
| 10 | **Memory-verse** build-a-stalk craft | kids |
| 11 | Reward **badges + sticker sheet** | both |
| 12 | **Maze** | kids |
| 13 | **Crossword** (+ answer key) | kids / teacher key |
| 14 | **Word search** | kids |
| 15 | **Spot-the-difference** | kids |
| 16 | **I-Spy** count & find | kids |
| 17 | **Teacher lesson curriculum** (plan · takeaway · apply · prayer) | teacher |
| 18 | **You Are a Sower!** plant-a-real-seed take-home | kids / take-home |
| 19 | **My Heart-Soil Check-Up** reflection | kids |
| 20 | **Age-tiered trivia** (from the passage, verse refs) | both |
| 21 | **Good Seeds or Weeds?** cut-&-sort (good vs bad + sticker legend) | kids |
| 22 | **Unscramble the Words** (+ word bank) | kids |
| 23 | **Scripture Cards to Keep** (positive verses, take-home) | kids / take-home |
| 24 | Thank-you + terms of use | both |

> Order may be re-sequenced later (teacher pages front, kid pages middle, take-home last).

---
## 3. Sticker / emoji system (kids stamp as they learn)
- 💚 **heart** = a good seed / good choice
- 👎 **thumbs-down** = a weed to pull out
- 😊 **smiley** = one thing I'll do this week
- ⭐ **star** / badges = reward for finishing
Used on the sort page and reflection; sticker sheet (p.11) can be printed on sticker paper.

---
## 4. Market research (why this line)
Owner's Etsy marketplace-insights (search "christian kids activity"):
| Term | Competition (results) | Conversion |
|---|---|---|
| **parable of the sower craft** | **3.3k** (tiny) | **Very high** ⭐ start here |
| christian coloring pages | 41.9k | Very high |
| bible crafts for kids | 177k (crowded) | Very high |
| sunday school crafts | 65.9k | High |
| kids bible study | 44.9k | High |
Winners on Etsy ship **B&W + colour**, and kids respond to **colour, stickers, cutting, and a
moving/reveal part** (stick-puppets, folding booklets, sequencing, pull-tabs).

---
## 5. House style — KEEP IDENTICAL ACROSS THE WHOLE SHOP
**Palette:** sky `#CDEEFB` · sun `#FFD23F` · terracotta/scarf `#E5573A` · leaf/frame green `#6EA63E`
· wheat gold `#F0C659` · cream page `#FFFDF6` · ink `#22303A` · accent blue `#2F7FB5` · title brown `#5A4126`.
**Fonts (embedded, offline):** **Baloo 2** (chunky, for titles/banners/labels) + **Nunito** (body).
Built by `build-fonts.mjs` → `fonts.css` (base64, no network at print time).
**Components (in the HTML):** `.band1`/`.band2` rounded banners · decorative green double `.frame` with
corner wheat `.sprig`s · `.pagetag` + `.agetag` chips · kraft `.tagline` · `.ribbon` labels ·
`.htitle` (brown title + green subtitle) · warm cream page + auto **grass strip** along the bottom.
**Editions via one source:** open `?ed=color|bw&sz=letter|a4`; `.ed-color` sets colour CSS vars,
B&W leaves them unset (white/none) and strips colour emoji for true ink-saving.
**Naming:** `Sower_CraftPack_{COLOR|BW}_{A4|LETTER}.pdf`; art slots use `data-slug` like
`puppet_farmer_color.png`. Matches the owner's existing `TOPIC_Activity_BW/COLOR_SIZE.pdf` model.

---
## 6. Build & render (toolchain)
Requires Node + Playwright (bundled Chromium). From `parable-of-the-sower/`:
```
node build-fonts.mjs      # (re)build fonts.css   — only if fonts change
node build-puzzles.mjs    # (re)build puzzles.js  — crossword/word-search/maze/grass data
node render.mjs           # -> the 4 PDFs (color/bw × A4/Letter)
```
Puzzles are **generated** (valid grids guaranteed); vary them by editing the word/clue lists in
`build-puzzles.mjs`. The crossword auto-numbers and prints a teacher answer key.

---
## 7. Art pipeline (owner generates AI art; agent wires it in)
- Illustrated **scenes/characters** = image **slots** (`.art[data-slug]`) with vector stand-ins until
  the PNG is dropped into `parable-of-the-sower/art/`.
- Craft **machinery** (banners, frames, cut-lines, badges, bookmark, verse craft, puzzle grids,
  sticker icons) = native vector — stays crisp and keeps B&W/colour aligned.
- **Every image uses the same STYLE TOKEN** (see `ASSET_PROMPTS_sower.md`) so the shop looks like
  one brand. Generate COLOUR first, then the LINE-ART variant for the `_bw` file.
- **Aspect ratios are specified per asset** in `ASSET_PROMPTS_sower.md` (4:3 scenes, 1:1 transparent
  puppets/pieces, 1:3 bookmarks, 8.5×11 full-page background).
- **Farmer figure:** the "Sower" puppet **is the farmer** — the generated art must clearly read as a
  friendly farmer (`puppet_farmer_[ED].png`). Confirm with owner: **biblical robe** vs **modern
  overalls** look for the whole series.
- **Full-page background:** owner has an opaque decoration image; generate `page_bg_{color,bw}.png`
  (faint, clear centre) and it will sit behind every page (a vector cream+grass fallback is in place now).

---
## 8. Roadmap & business
**Build order:** Sower ✅ → Parables series (Good Samaritan, Lost Sheep/Good Shepherd, Prodigal Son,
Mustard Seed, Wise & Foolish Builders, Pearl of Great Price, Lost Coin, Talents) → Miracles series
(Feeding 5000, Calms the Storm, Walks on Water, 10 Lepers, Blind Bartimaeus, Man through Roof, Water
into Wine, Lazarus) → Evergreen (Armor of God, Fruit of the Spirit, Noah, David & Goliath, Creation)
→ Seasonal (Nativity for Q4, Easter in Jan). Then **series mega-bundles**.
**Pricing:** single pack **$4.50–$5.50**; series mega-bundle **$12–$18**; optional $2 B&W-lite funnel.
**Flagship SEO title:** `Parable of the Sower Craft | Sunday School Craft & Coloring | Bible Crafts
for Kids | Cut and Paste Activity | Christian Printable | Kids Bible Study`
**13 tags:** parable of sower · sunday school craft · bible crafts kids · christian coloring · kids
bible study · cut and paste bible · parables of jesus · kids bible craft · homeschool bible · bible
activity · sunday school · christian kids · bible craft

---
## 9. Reference gallery (for a reviewing agent)
**⭐ QUALITY BENCHMARK — the owner's latest finished product (match this):**
- `../moses-adventure-journal/Moses_Adventure_Journal_COLOR_A4.pdf` (37 pages) + its
  `LISTING.md` (ready Etsy listing) and `DESIGN_NOTES.md` (the exact visual system to copy:
  gold frame, colour-coded verse/power/mission/reflection cards, rich storybook illustrations,
  slab-serif + script fonts, journey map, trading card, badges, certificate, grown-ups guide).
  The Sower pack must be elevated to this bar before listing.

**Owner's own material (Google Drive — files not machine-readable, ask owner for screenshots/PNGs):**
- Moses worksheet bundle: https://drive.google.com/drive/folders/1RiXXeG8zl1_ByWlaxG77acmVbGEUVXwq
- Colour activities: https://drive.google.com/drive/folders/1pZp-leBN6NeLiH56NmTobpW7TKsRk4g6
- Owner's brand: **Bible Explorer Kids** (logo: `../assets/images/logo 1.png` in this repo).

**Visual targets the owner shared (screenshots — recreate this look):**
- *Baby Moses Bible Craft* — colored background scene + separate cut-out (baby in basket) on a
  popsicle stick; blue title banner top, green "Fun & Easy Sunday School Activity" banner bottom.
- *BerryPops "The Sower" set* — B&W + Colour versions; 4 soil panels with ribbon labels; green
  double-line border, corner leaf sprigs, "PAGE X" tag, brown hand-drawn title, kraft tagline
  ("God's Word grows in a listening heart 💚"); reflection template; "What's Included" summary.
- *Wheat & Weeds* — two-column "Good Wheat Choices / Weedy Choices" sorting mat with labeled tokens;
  and a colour cut/sequence/paste story-scene page.
- *Light Mode Designs* — pocket craft where kids drop **real seeds** into a pocket (Luke 8:11).

**Competitor Etsy listings (format/pricing reference):**
- https://www.etsy.com/listing/1523900466/parable-of-the-sower-craft-bible-lesson (folding booklet, B&W+colour)
- https://www.etsy.com/listing/4507077885/parable-of-the-sower-bible-sequencing (cut/sequence/paste)
- https://www.etsy.com/listing/4336105889/parable-of-the-sower-craft-printable
- https://www.etsy.com/market/parable_of_the_sower_kids

**Kids' lesson content sources:**
- https://ministry-to-children.com/childrens-bible-lessons-on-the-parables-of-jesus-9-part-series/
- https://www.dltk-kids.com/bible/guides/parables.htm

**Key verses (kid-friendly, positive, take-home):** Luke 8:11, Luke 8:15, Matthew 13:12, 13:16, 13:23,
Galatians 6:9.

---
## 10. Outstanding inputs needed from owner
1. **Screenshots/PNGs** of the Drive activities to match exactly: spot-the-difference, a coloring
   page, the maze, and the **opaque background decoration** image (or the PNG itself).
2. **Art direction confirm:** farmer look — biblical robe vs modern overalls — for the whole series.
3. Then: owner batch-generates the art from `ASSET_PROMPTS_sower.md`; agent wires it in and re-renders.

## 11. Status / changelog
- **v1** vector proof-of-concept (single mixed PDF) — replaced.
- **v2** 4-edition template, Baby-Moses stick-puppet format, badges/bookmark/verse craft.
- **v3 "epic"** 20 pages: pro fonts, decorative frames, teacher curriculum, 5 puzzles, unique reflection, trivia.
- **v4** 24 pages: bigger fun-font puzzles, scripture-based trivia, good-vs-weeds sort, unscramble,
  scripture cards, coloring line-art both editions, **kids' picture lesson**, **farmer** puppet,
  age labels, warm background + grass, maze fixed.
- **Next:** match Drive look + wire owner's background image + art; make lesson plan more gripping;
  richer Heart-Soil Check-Up; age labels on remaining pages; then start the Parables series.
