# Bundle 2 — Asset Generation Prompts

*In Moses's Sandals: Staffs of Light* — every asset the game needs, with
detailed AI-image-generation prompts. The game runs today with Bundle 1
sprites as placeholders; swap these in as you generate. Filenames in
backticks must match exactly so the code finds them.

---

## Global style guide (paste at the END of EVERY prompt)

> Children's Bible storybook illustration style, warm golden-hour palette,
> soft painterly shading, thick clean outlines, friendly non-scary faces,
> flat 2D game-sprite look, **transparent background (PNG)**, centered
> subject, no text, no watermark, premium kids' mobile game quality (think
> Sago Mini / Toca Boca) with an ancient-Egypt biblical theme.
> Square 1024×1024 unless noted.

---

## 1. MOSES (player)
Have front/back/left/right from Bundle 1. Optional additions:

| Filename | Prompt |
|---|---|
| `moses hero staff raised.png` | Young adult Moses, brown robe, holding a glowing golden shepherd's staff raised triumphantly overhead, confident kind smile, facing viewer. For the win screen. |
| `moses walk 1.png` / `moses walk 2.png` | Two-frame front-facing walk cycle holding staff at side, for a bobbing walk animation. |

## 2. MAGICIANS (enemies) — 4-direction sets
Currently tinted guard sprites. Dedicated art is the biggest visual upgrade.

| Filename | Prompt |
|---|---|
| `magician red front/back/left/right.png` | Egyptian court magician, shaved head, leopard-skin sash over white linen, holding a **red glowing serpent-staff**, mischievous but not scary, 4 directions. Red accents. |
| `magician blue …` | Same design, **blue** staff + accents. |
| `magician purple …` | Same design, **purple** staff + accents. |
| `magician chief front/back/left/right.png` | The **chief/high-priest boss**: taller, ornate golden headdress, jeweled collar, **golden glowing staff**, commanding but kid-friendly. Golden accents. Level-3 boss. |

*Generate one magician, then request recolors so they're identical except color.*

## 3. STAFFS — the customization system (HIGH PRIORITY)
Kids pick staff color + upgrades. Each needs a **top-down token** (~256×256)
and a **menu icon** (~512×512, more detailed). 6 colors:

| Filename | Prompt |
|---|---|
| `staff gold.png` | Magical shepherd's staff at slight top-down 3/4 angle, warm **gold** wood, glowing amber gem at the crook, light rays, game-item style. |
| `staff emerald.png` | Same, **emerald green** gem. |
| `staff sapphire.png` | Same, **sapphire blue** gem, silver wood. |
| `staff ruby.png` | Same, **ruby red** gem. |
| `staff amethyst.png` | Same, **purple amethyst** gem. |
| `staff pearl.png` | Same, **white/pearl** iridescent gem, ivory wood. |

Upgrade badge icons (256×256, gem-framed, glowing):
`upgrade acceleration.png` (lightning bolt) · `upgrade swerve.png` (curved
turn arrow) · `upgrade bounce.png` (spring/ball) · `upgrade flip.png`
(circular reverse arrows) · `upgrade trail.png` (sparkle trail).

## 4. PICKUPS (~256×256 top-down tokens)
| Filename | Prompt |
|---|---|
| `pickup burning bush.png` | Small bush wreathed in warm golden flames that do not consume it, holy glow. |
| `pickup manna.png` | Cluster of round golden bread-flakes/honey wafers with soft glow ("bread from heaven"). |
| `pickup golden idol.png` | Ornate golden Egyptian chalice with sparkles (a "treasure/score" pickup). |
| `pickup truth scroll.png` | Rolled parchment scroll, golden ribbon, faint glowing letters. |
| `pickup water jar.png` | Blue-green clay amphora with a water-droplet sparkle. |
| `pickup straw bundle.png` | Tied bundle of golden straw with a soft glow. |

## 5. ENVIRONMENT (Pharaoh's court)
| Filename | Prompt |
|---|---|
| `court floor tile.png` | Seamless tileable Egyptian polished sandstone floor, warm tan with subtle geometric border, top-down, 512×512, edges tile seamlessly. |
| `court wall pillar.png` | Seamless tileable Egyptian stone wall block with subtle hieroglyph carving, darker brown-gold, 512×512, tileable. |
| `court torch.png` | Wall torch with warm flame on a bronze bracket, top-down, 256×256. |
| `court throne.png` | Ornate golden Egyptian throne (empty), front-facing backdrop, 512×512. |
| `speed tile.png` | Glowing golden forward-arrow floor rune, top-down, 256×256. |
| `tunnel arch.png` | Dark stone archway head-on for maze wraparound tunnels, 256×256. |

## 6. PHARAOH (throne backdrop) — have `pharaoh front.png`
`pharaoh neutral.png` (calm, seated, golden nemes headdress, 768×1024) ·
`pharaoh frown.png` (displeased) · `pharaoh angry.png` (hardened heart, still
not frightening).

## 7. ISRAELITE WORKERS (brick-wall panel)
| Filename | Prompt |
|---|---|
| `worker standing.png` | Hebrew brick-maker standing upright at a work table, simple tunic, hopeful expression, forming a mud brick, side-on, 256×256. Dignified and hopeful — NOT oppressed-looking. |
| `worker cheer.png` | Same worker, arms raised in a small cheer. |
| `worker aaron.png` | Aaron (Moses's brother), older, gentle beard, priestly sash, helping the workers, 256×256. |
| `brick wall tile.png` | Single mud brick with straw flecks, warm brown, 128×128, tileable horizontally. |

## 8. CINEMATIC / VERSE PANELS (16:9 full scenes)
| Filename | Prompt |
|---|---|
| `b2-cin-1-calling.png` | Moses kneeling before the burning bush on a mountainside at golden hour, holy light, awe. |
| `b2-cin-2-reunion.png` | Moses and Aaron meeting at the foot of a mountain, brotherly reunion, desert dawn. |
| `b2-cin-3-throne.png` | Moses and Aaron before Pharaoh's grand throne, Aaron casting down his glowing staff, magicians watching, torch-lit hall. |
| `b2-cin-4-swallow.png` | Aaron's golden staff swallowing the magicians' colored staffs in a burst of light, Pharaoh gripping his throne. |
| `b2-cin-5-hardheart.png` | Pharaoh turning away hard-faced, Israelites carrying bricks behind, storm clouds gathering (sets up the plagues). |

Future chapters: `b2-ch2-hand.png` (Moses's hand drawn from cloak, GENTLE
white glow — not disease) · `b2-ch3-water.png` (water poured turning red by
the Nile, dramatic not gory) · `b2-ch4-finale.png` (wide court, Moses + Aaron
before the vast throne).

## 9. UI / ICONS (~128×128, flat modern game-UI, subtle gold rim)
`ui pause.png` · `ui sound on.png` / `ui sound off.png` · `ui replay.png` ·
`ui home.png` · `ui star filled.png` / `ui star empty.png` · `ui dpad
arrow.png` (one arrow, rotated in code) · `ui straw button.png`.

**App icon** (needed for Play Store): `app icon 512.png` and
`app icon 1024.png` — Moses holding a glowing golden staff against a warm
Egyptian sunburst, bold and readable small, FULL square (no transparency).

## 10. SPLASH
`b2-cover-bg.png` — dramatic torch-lit Pharaoh's-court hall with pillars
receding to a distant throne, warm and inviting, 1080×1920 portrait.

---

## Priority order
1. Staffs (§3 — unlocks customization/replayability)
2. Magicians (§2 — biggest core-gameplay visual upgrade)
3. Pickups (§4)
4. UI icons + app icon (§9)
5. Environment tiles (§5)
6. Cinematic panels (§8)
7. Workers + Pharaoh moods (§7, §6)
8. Moses hero pose (§1)

Everything runs today with placeholders. Swap PNGs in as you generate — no
code changes needed as long as filenames match.

— *For Bundle 2. Update as design evolves.*
