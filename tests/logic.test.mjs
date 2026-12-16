// Logic tests for The Forger's Atelier — run: node tests/logic.test.mjs
import assert from 'node:assert/strict';
import { GALLERIES, TOTAL_DIFFERENCES, PANEL_W, PANEL_H } from '../game/src/difference-data.js';
import {
  createRun, clickAt, useHint, tickRun, starsForRun, isGalleryUnlocked,
  recordWin, remainingCount, forgeryPercent, WRONG_CLICK_SECONDS,
} from '../game/src/game-state.js';
import { generateEndlessScene } from '../game/src/endless-generator.js';

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

check('eight galleries, diffs rise 6 to 13, 77 total', () => {
  assert.equal(GALLERIES.length, 8);
  assert.deepEqual(GALLERIES.map((g) => g.diffs.length), [6, 7, 8, 10, 10, 11, 12, 13]);
  assert.equal(TOTAL_DIFFERENCES, 77);
});

check('every difference sits inside the panel with a fair radius', () => {
  for (const gallery of GALLERIES) for (const diff of gallery.diffs) {
    assert.ok(diff.x > 0 && diff.x < PANEL_W, diff.id);
    assert.ok(diff.y > 0 && diff.y < PANEL_H, diff.id);
    assert.ok(diff.r >= 28 && diff.r <= 54, diff.id);
    assert.ok(diff.label.length > 8, diff.id);
  }
});

check('differences never crowd each other', () => {
  for (const gallery of GALLERIES) {
    for (let i = 0; i < gallery.diffs.length; i++) {
      for (let j = i + 1; j < gallery.diffs.length; j++) {
        const a = gallery.diffs[i], b = gallery.diffs[j];
        assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 52, `${a.id} vs ${b.id}`);
      }
    }
  }
});

check('forgery kinds are varied across the museum', () => {
  const kinds = new Set(GALLERIES.flatMap((g) => g.diffs.map((d) => d.kind)));
  for (const kind of ['colour', 'missing', 'count', 'text', 'number', 'pattern', 'state', 'position', 'size']) {
    assert.ok(kinds.has(kind), kind);
  }
});

const gallery = GALLERIES[3];
check('clicking a difference finds it and builds combo score', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time });
  const first = clickAt(run, gallery.diffs[0].x, gallery.diffs[0].y);
  assert.equal(first.type, 'found');
  assert.equal(first.points, 100);
  const second = clickAt(run, gallery.diffs[1].x, gallery.diffs[1].y);
  assert.equal(second.points, 200);
  assert.equal(remainingCount(run), gallery.diffs.length - 2);
  assert.equal(forgeryPercent(run), 20);
});

check('re-clicking a restored difference is harmless', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time });
  clickAt(run, gallery.diffs[0].x, gallery.diffs[0].y);
  const again = clickAt(run, gallery.diffs[0].x, gallery.diffs[0].y);
  assert.equal(again.type, 'already');
  assert.equal(run.wrongClicks, 0);
  assert.equal(run.timeLeft, gallery.time);
});

check('wrong click costs five seconds and breaks combo', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time });
  clickAt(run, gallery.diffs[0].x, gallery.diffs[0].y);
  const wrong = clickAt(run, 300, 540);
  assert.equal(wrong.type, 'wrong');
  assert.equal(run.timeLeft, gallery.time - WRONG_CLICK_SECONDS);
  assert.equal(run.combo, 0);
});

check('hint targets an unfound difference, costs 150, three per level', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time });
  run.score = 1000;
  const target = useHint(run);
  assert.ok(target && !run.foundIds.includes(target.id));
  assert.equal(run.score, 850);
  useHint(run); useHint(run);
  assert.equal(useHint(run), null);
  assert.equal(run.hintsLeft, 0);
});

check('finding everything wins, banks time bonus, earns stars', () => {
  const run = createRun({ diffs: GALLERIES[0].diffs, timeLimit: GALLERIES[0].time });
  for (const diff of GALLERIES[0].diffs) clickAt(run, diff.x, diff.y);
  assert.equal(run.status, 'won');
  assert.equal(remainingCount(run), 0);
  assert.equal(starsForRun(run), 3);
});

check('timer running out loses the hunt', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: 10 });
  tickRun(run, 11);
  assert.equal(run.status, 'lost');
  assert.equal(starsForRun(run), 0);
});

check('zen mode has no clock and no time penalty', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: 10, mode: 'zen' });
  tickRun(run, 9999);
  clickAt(run, 300, 540);
  assert.equal(run.status, 'playing');
  assert.equal(run.timeLeft, 10);
});

check('time attack starts at 90 and pays +8s per find', () => {
  const run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time, mode: 'time-attack' });
  assert.equal(run.timeLeft, 90);
  const event = clickAt(run, gallery.diffs[0].x, gallery.diffs[0].y);
  assert.equal(event.bonusSeconds, 8);
  assert.equal(run.timeLeft, 98);
});

check('album unlocks sequentially and keeps best results', () => {
  let album = GALLERIES.map(() => ({ stars: 0, bestScore: 0 }));
  assert.equal(isGalleryUnlocked(0, album), true);
  assert.equal(isGalleryUnlocked(1, album), false);
  album = recordWin(album, 0, 2, 1500);
  assert.equal(isGalleryUnlocked(1, album), true);
  album = recordWin(album, 0, 1, 900);
  assert.deepEqual(album[0], { stars: 2, bestScore: 1500 });
});

check('endless generator is deterministic per seed', () => {
  const a = generateEndlessScene(4213, 3);
  const b = generateEndlessScene(4213, 3);
  assert.deepEqual(a.diffs, b.diffs);
  assert.deepEqual(a.objects, b.objects);
  const c = generateEndlessScene(4214, 3);
  assert.notDeepEqual(a.diffs.map((d) => d.id + d.x), c.diffs.map((d) => d.id + d.x));
});

check('endless scenes are dense and diffs escalate with level', () => {
  const low = generateEndlessScene(99, 1);
  const high = generateEndlessScene(99, 6);
  assert.ok(low.objects.length >= 24);
  assert.equal(low.diffs.length, 6);
  assert.equal(high.diffs.length, 11);
  for (const diff of high.diffs) {
    assert.ok(diff.x >= 0 && diff.x <= PANEL_W && diff.y >= 0 && diff.y <= PANEL_H);
    assert.ok(high.objects.some((o) => o.id === diff.objectId));
  }
});

check('endless hunt is winnable through the same rules', () => {
  const scene = generateEndlessScene(7, 2);
  const run = createRun({ diffs: scene.diffs, timeLimit: scene.time });
  for (const diff of scene.diffs) clickAt(run, diff.x, diff.y);
  assert.equal(run.status, 'won');
});

console.log(`\n${passed} tests passed`);
