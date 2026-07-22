# In Moses's Sandals: Staffs of Light

**Bundle 2** of the Bible Explorer Kids interactive game series.
Scripture: Exodus 3:1–7:13 (the calling, the signs, and the staff that
swallows the magicians' staffs).

This is a **separate game** from Bundle 1 (*Moses' Deadly Escape*). It has
its own repository, its own assets, and its own Etsy / Play Store listing.

## Brand thesis
"Step into the shoes of your favorite Bible character." The player *is*
Moses. Every game in the series opens with taking off your sandals
(Exodus 3:5) and closes with putting them back on.

## Play
Open `index.html` in a browser, or host on GitHub Pages / any static host.
No build step, no dependencies, fully offline-capable.

## Files
- `index.html` — the entire game (single file: HTML + CSS + JS)
- `manifest.json` — PWA manifest (installable to home screen)
- `assets/images/` — sprites + cinematic art
- `assets/audio/` — music + SFX
- `BUNDLE2_DESIGN.md` — full design doc (architecture, mechanics, reuse map)
- `BUNDLE2_STORYBOARD.md` — level-by-level beats + verse script
- `ASSET_PROMPTS_bundle2.md` — AI-image-generation prompts for every asset

## Status
Prototype **v0.5**. Chapter 1 (3 levels) playable with rising difficulty.

New in v0.5 (full-screen gameplay rebuild):
- **Full-screen paper.io-style arena** — the camera follows Moses through an
  open Pharaoh's court that is larger than the screen (no more fixed
  maze-in-a-box).
- **Floating translucent overlay UI** — HUD pills, circular buttons, a
  floating d-pad + dash button, a Pharaoh watcher, and a compact brick-wall
  widget.
- **Staff customization** — 6 colour variants (gold / emerald / sapphire /
  ruby / amethyst / pearl) + 5 equippable upgrades (acceleration / swerve /
  bounce / flip / trail).
- **Competitive magicians** — speed-matched AI that races Moses for the
  staffs of light and dodges his swallowing staff, then respawns to keep the
  pressure on. Difficulty tunes their skill.
- **Difficulty scaling per level** (Easy / Medium / Hard).

Placeholder art carried over from Bundle 1 — the game draws staffs, upgrade
icons, and pickups programmatically until you generate the PNGs. Replace them
using the prompts in `ASSET_PROMPTS_bundle2.md`; the code auto-swaps art in by
filename with no code changes.

## Access codes (shared with Bundle 1)
MOSES2026 · BEKMOSES1 · PALACE26 · EXODUS12 · DELIVERER
(stored as SHA-256 hashes in `index.html`)

© 2026 Bible Explorer Kids. All rights reserved.
