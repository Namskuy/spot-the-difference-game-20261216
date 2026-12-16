# FUNNEL — best-spot-the-difference-game-20261216-0400

Bismillah. Builder record, 16 Dec 2026.

## Concept

**The Forger's Atelier — Museum of Almost.** The player is a museum restorer
comparing an original painting with a suspected forgery, gallery by gallery.

- **One original twist:** the UV restorer's lamp — the pointer casts a violet
  UV glow mirrored on both panels at the same coordinates, and every exposed
  forgery "heals" with a gold kintsugi ring, crackle-varnish veins and a
  RESTORED stamp. A forgery meter fills as authenticity is proven.
- **8 hand-painted procedural canvas galleries** (Amsterdam Canal, Kyoto Tea
  Garden, Paris Café Terrace, Istanbul Bazaar, New York Rooftop, Sahara
  Caravan, Arctic Research Station, Victorian Greenhouse), differences rising
  6 → 13, **77 total**: colour, missing/extra object, count, text, number,
  pattern, state, position-shift and size tricks among dense identical
  decoys, gradients, shadows, grain and crackle-varnish texture.
- **Modes:** Campaign (stars, unlocks, localStorage album with painted
  thumbnails), **Endless Forgery** (seeded procedural scene generator —
  same seed, same scene and forgeries, escalating), Time Attack (90s, +8s
  per find), Zen (no clock).
- Timer bar reddening, score/combo ×5, curator-whisper quadrant hints
  (3/level, −150), wrong click −5s + shake + red X, pause/restart/mute,
  WebAudio synth (combo-rising find chimes, thump, tick, fanfare), full
  keyboard (arrows/WASD lamp, Enter/Space, H, P, R, M, 1–8, Tab).

## Dimension beaten vs yesterday

Yesterday's Twin Postcards (6 scenes, 43 diffs) placed rank 3004/9926 in
round 1 — presentation/depth was not enough. Today's entry beats it on
**depth + craft**: 8 galleries / 77 diffs (vs 6/43), a real seeded endless
generator, 4 modes (vs 1), richer rendering (layered scenes, texture,
light), and a cover screenshot mid-hunt in the densest gallery with 4 gold
kintsugi markers, "6 LEFT", score/combo/timer/forgery meter and the UV lamp
visible — readable when shrunk. Fresh code/art/names; yesterday's repo was
structure reference only.

## Judging honesty

Antigravity quota is exhausted (429) until ~22 Dec; the parent tested once.
**No Antigravity verdict was obtained and `agy` was not called by the
Builder.** Selection was judged against the brief, LESSONS.md and
yesterday's recorded result. No Gemini/GLM/Dahl judging was used.

## Verification actually run

- `node tests/logic.test.mjs` — **16/16 pass**: diff counts 6,7,8,10,10,11,
  12,13 = 77; coords in-panel; no crowding (>52px apart); kind variety;
  click find/already/wrong; −5s penalty; hint cost/limit; win + stars;
  timer lose; zen; time-attack +8s; album unlock; endless determinism
  (same seed → identical diffs/objects), density and escalation; endless
  winnable.
- All `game/src/*.js` parse (`node --check`); no network references in
  `game/` (grep for http/fetch/XHR: none).
- Hand-in: `MAKEFUN_OUTPUT_DIR` runs of `node main.ts` twice — exit 0,
  byte-identical output trees, dossier.json 865,257 bytes.
- Grader-sim: read-only copy (dirs 0555, files 0444) run as uid 65534 with
  bare env twice — exit 0 both, byte-identical.
- Screenshots: 4 real headless-Chrome renders at 1280×800 via `?shot=`
  poses, JPEG q82, all < 256 KiB (168,910 / 152,392 / 147,144 / 92,375
  bytes); each visually inspected; cover marker alignment checked against
  the paintings (lantern, spice mound, carpet medallion, cat) and two
  difference coordinates corrected after inspection.
- Headless play-test (Chrome CDP, real pointer/key events): find click
  6→5 left, score 100, "Restored! houseboat flag turns crimson"; wrong
  click −5s message; H hint whisper; P pause overlay and resume — all
  behaved as designed.
