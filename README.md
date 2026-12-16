[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Namskuy/spot-the-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Namskuy/spot-the-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)


# The Forger's Atelier — Museum of Almost

A spot-the-difference game with a museum twist. You are the restorer on night
duty: in each gallery an original painting hangs beside a suspected forgery,
and only your UV lamp — mirrored across both panels at once — can expose the
forger's tricks before the gallery opens.

## The twist

- **UV restorer's lamp**: your cursor casts a violet UV glow on *both*
  paintings simultaneously, so your eye compares the exact same spot.
- **Kintsugi healing**: every forgery you expose is sealed with a gold
  kintsugi ring and crackle-varnish veins, stamped **RESTORED**.
- **Forgery meter**: fills as the painting's authenticity is proven.

## Content

- **8 hand-painted procedural galleries** (canvas, no image files):
  Amsterdam Canal, Kyoto Tea Garden, Paris Café Terrace, Istanbul Bazaar,
  New York Rooftop, Sahara Caravan, Arctic Research Station, and the
  Victorian Greenhouse — **77 differences** rising from 6 to 13 per gallery:
  colour swaps, missing/extra objects, counts, altered text and numbers,
  pattern flips, lights switched off, shifted and resized details, all
  hidden among dense identical decoys, gradients, shadows and crackle
  varnish texture.
- **Endless Forgery**: a seeded procedural generator composes a brand-new
  dense scene and its forgeries from a seed — same seed, same hunt,
  escalating difficulty.
- **Time Attack**: 90 seconds, +8s per find, combo multiplier up to ×5.
- **Zen Restoration**: no clock, just looking.
- Campaign album with stars, unlocks and best scores (localStorage).

## How to play

Click a difference on either panel. Wrong clicks cost 5 seconds and break
your combo. The curator will whisper a quadrant hint three times per gallery
(−150 points). Timer bar reddens under pressure; the last 10 seconds tick.

Keyboard: arrows/WASD aim the lamp, Enter/Space mark, H hint, P pause,
R restart, M mute, 1–8 jump to an unlocked gallery, Tab switch panel.

Sounds are synthesized with WebAudio — find chimes rise with your combo.

## Run it

Static files, no build step, no network: serve `game/` with any static
server (e.g. `node serve.ts`) and open it in desktop Chrome.

Tests: `node tests/logic.test.mjs` (16 checks over the shipped game logic).

MIT licensed. Built for the make.fun "best spot the difference game" bounty.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
