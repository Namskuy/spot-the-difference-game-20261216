// Pure hunt rules: scoring, combo, hints, penalties, stars, unlocks, modes.
// No DOM here, so the node test-suite exercises the exact shipped logic.
export const WRONG_CLICK_SECONDS = 5;
export const HINT_COST = 150;
export const HINTS_PER_LEVEL = 3;
export const TIME_ATTACK_START = 90;
export const TIME_ATTACK_BONUS = 8;

export function createRun({ diffs, timeLimit, mode = 'campaign' }) {
  return {
    mode,
    diffs,
    foundIds: [],
    score: 0,
    combo: 0,
    bestCombo: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintTargetId: null,
    wrongClicks: 0,
    timeLeft: mode === 'time-attack' ? TIME_ATTACK_START : timeLimit,
    timeLimit: mode === 'time-attack' ? TIME_ATTACK_START : timeLimit,
    status: 'playing', // playing | won | lost | paused
    lastEvent: null,
  };
}

export function remainingCount(run) {
  return run.diffs.length - run.foundIds.length;
}

export function forgeryPercent(run) {
  return Math.round((run.foundIds.length / run.diffs.length) * 100);
}

export function clickAt(run, x, y) {
  if (run.status !== 'playing') return { type: 'ignored' };
  const hit = run.diffs.find((diff) => Math.hypot(diff.x - x, diff.y - y) <= diff.r);
  if (hit && run.foundIds.includes(hit.id)) {
    run.lastEvent = { type: 'already', diff: hit };
    return run.lastEvent;
  }
  if (hit) {
    run.foundIds.push(hit.id);
    run.combo += 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    const points = 100 * Math.min(5, run.combo);
    run.score += points;
    if (run.hintTargetId === hit.id) run.hintTargetId = null;
    let bonusSeconds = 0;
    if (run.mode === 'time-attack') {
      bonusSeconds = TIME_ATTACK_BONUS;
      run.timeLeft += bonusSeconds;
    }
    if (remainingCount(run) === 0) {
      run.status = 'won';
      run.score += Math.max(0, Math.floor(run.timeLeft)) * 10;
    }
    run.lastEvent = { type: 'found', diff: hit, points, bonusSeconds, combo: run.combo };
    return run.lastEvent;
  }
  run.combo = 0;
  run.wrongClicks += 1;
  run.score = Math.max(0, run.score - 40);
  if (run.mode !== 'zen') run.timeLeft = Math.max(0, run.timeLeft - WRONG_CLICK_SECONDS);
  if (run.timeLeft <= 0 && run.mode !== 'zen') run.status = 'lost';
  run.lastEvent = { type: 'wrong', x, y };
  return run.lastEvent;
}

export function useHint(run) {
  if (run.status !== 'playing' || run.hintsLeft <= 0) return null;
  const target = run.diffs.find((diff) => !run.foundIds.includes(diff.id));
  if (!target) return null;
  run.hintsLeft -= 1;
  run.score = Math.max(0, run.score - HINT_COST);
  run.combo = 0;
  run.hintTargetId = target.id;
  run.lastEvent = { type: 'hint', diff: target };
  return target;
}

export function quadrantName(diff) {
  const vertical = diff.y < 280 ? 'upper' : 'lower';
  const horizontal = diff.x < 200 ? 'left' : diff.x > 400 ? 'right' : 'centre';
  return `${vertical} ${horizontal}`;
}

export function tickRun(run, seconds) {
  if (run.status !== 'playing' || run.mode === 'zen') return run.status;
  run.timeLeft = Math.max(0, run.timeLeft - seconds);
  if (run.timeLeft <= 0) run.status = 'lost';
  return run.status;
}

export function togglePause(run) {
  if (run.status === 'playing') run.status = 'paused';
  else if (run.status === 'paused') run.status = 'playing';
  return run.status;
}

export function starsForRun(run) {
  if (run.status !== 'won') return 0;
  const timeRatio = run.timeLimit > 0 ? run.timeLeft / run.timeLimit : 0;
  if (run.wrongClicks === 0 && run.hintsLeft === HINTS_PER_LEVEL && timeRatio > 0.25) return 3;
  if (run.wrongClicks <= 3 && timeRatio > 0.1) return 2;
  return 1;
}

export function isGalleryUnlocked(index, album) {
  if (index === 0) return true;
  const previous = album[index - 1];
  return Boolean(previous && previous.stars > 0);
}

export function recordWin(album, index, stars, score) {
  const next = album.map((entry) => ({ ...entry }));
  const current = next[index] || { stars: 0, bestScore: 0 };
  next[index] = {
    stars: Math.max(current.stars, stars),
    bestScore: Math.max(current.bestScore, score),
  };
  return next;
}
