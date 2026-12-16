// The Forger's Atelier — main loop and mode orchestration.
// You are the museum restorer: an original painting hangs beside a suspected
// forgery, and your UV lamp (mirrored on both panels) hunts the differences.
import { GALLERIES } from './difference-data.js';
import {
  createRun, clickAt, useHint, tickRun, togglePause, starsForRun,
  recordWin, remainingCount, quadrantName, isGalleryUnlocked,
} from './game-state.js';
import { generateEndlessScene } from './endless-generator.js';
import {
  paintGalleryPanel, paintEndlessPanel, paintUvLamp, paintKintsugiMarker,
  paintHintPulse, paintWrongMark, paintUnfoundReveal,
} from './render-panels.js';
import { buildHud, updateHud, showMessage, showAlbum, showVerdict, showPaused, hideOverlay } from './hud.js';
import { bindInput } from './input.js';
import {
  playFindChime, playWrongThump, playHintWhisper, playTick,
  playWinFanfare, playLoseTone, playClick, setMuted, isMuted,
} from './audio.js';
import { applyShotPose } from './shots.js';

const ALBUM_KEY = 'forgers-atelier-album-v1';
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const state = {
  galleryIndex: 0,
  mode: 'campaign',
  endlessLevel: 1,
  endlessSeed: 7,
  endlessScene: null,
  run: null,
  album: loadAlbum(),
  lamp: { x: 300, y: 300, panel: 1 },
  foundAt: new Map(),
  wrongMarks: [],
  basePanels: [null, null],
  lastTickSecond: null,
  overlayOpen: false,
};

function loadAlbum() {
  try {
    const saved = JSON.parse(localStorage.getItem(ALBUM_KEY) || '[]');
    return GALLERIES.map((_, i) => saved[i] || { stars: 0, bestScore: 0 });
  } catch {
    return GALLERIES.map(() => ({ stars: 0, bestScore: 0 }));
  }
}

function saveAlbum() {
  try { localStorage.setItem(ALBUM_KEY, JSON.stringify(state.album)); } catch { /* private mode */ }
}

const refs = buildHud(document.querySelector('#app'), {
  onHint: () => requestHint(),
  onPause: () => requestPause(),
  onRestart: () => startHunt(state.mode),
  onAlbum: () => openAlbum(),
  onMute: () => toggleMute(),
});

function currentTitleLine() {
  if (state.mode === 'endless') return `Endless Forgery · seed ${state.endlessSeed} · hunt ${state.endlessLevel}`;
  const gallery = GALLERIES[state.galleryIndex];
  const modeLabel = state.mode === 'time-attack' ? 'Time Attack · ' : state.mode === 'zen' ? 'Zen · ' : '';
  return `${modeLabel}Gallery ${ROMAN[state.galleryIndex]} · ${gallery.title} — ${gallery.artist}`;
}

function renderBasePanels() {
  state.basePanels = [false, true].map((forged) => {
    const canvas = document.createElement('canvas');
    canvas.width = 600; canvas.height = 560;
    const ctx = canvas.getContext('2d');
    if (state.mode === 'endless') paintEndlessPanel(ctx, state.endlessScene, forged);
    else paintGalleryPanel(ctx, GALLERIES[state.galleryIndex].id, forged);
    return canvas;
  });
}

export function startHunt(mode) {
  state.mode = mode;
  state.foundAt.clear();
  state.wrongMarks = [];
  state.overlayOpen = false;
  hideOverlay(refs);
  if (mode === 'endless') {
    state.endlessScene = generateEndlessScene(state.endlessSeed, state.endlessLevel);
    state.run = createRun({ diffs: state.endlessScene.diffs, timeLimit: state.endlessScene.time, mode: 'campaign' });
  } else {
    const gallery = GALLERIES[state.galleryIndex];
    state.run = createRun({ diffs: gallery.diffs, timeLimit: gallery.time, mode });
  }
  renderBasePanels();
  showMessage(refs, mode === 'endless'
    ? 'A fresh forgery, composed from seed ' + state.endlessSeed + '. Expose every trick.'
    : 'Move the UV lamp across both paintings — click every forgery you spot.');
  updateHud(refs, state.run, currentTitleLine());
}

function finishHunt() {
  const run = state.run;
  const won = run.status === 'won';
  const stars = starsForRun(run);
  if (won && state.mode === 'campaign') {
    state.album = recordWin(state.album, state.galleryIndex, stars, run.score);
    saveAlbum();
  }
  if (won) playWinFanfare(); else playLoseTone();
  const title = state.mode === 'endless'
    ? state.endlessScene.title
    : GALLERIES[state.galleryIndex].title;
  let nextLabel = null;
  if (won && state.mode === 'endless') nextLabel = 'Next endless hunt →';
  else if (won && state.galleryIndex < GALLERIES.length - 1) nextLabel = 'Next gallery →';
  state.overlayOpen = true;
  showVerdict(refs, {
    won, title, stars, score: run.score,
    found: run.foundIds.length, total: run.diffs.length, nextLabel,
    handlers: {
      onVerdict: (action) => {
        playClick();
        if (action === 'next') {
          if (state.mode === 'endless') { state.endlessLevel += 1; state.endlessSeed += 1; }
          else state.galleryIndex += 1;
          startHunt(state.mode);
        } else if (action === 'retry') startHunt(state.mode);
        else openAlbum();
      },
    },
  });
}

function markAt(x, y) {
  if (state.overlayOpen || !state.run) return;
  const event = clickAt(state.run, x, y);
  if (event.type === 'found') {
    state.foundAt.set(event.diff.id, performance.now());
    playFindChime(event.combo);
    const bonus = event.bonusSeconds ? ` +${event.bonusSeconds}s` : '';
    showMessage(refs, `Restored! ${event.diff.label}. +${event.points}${bonus} · ${remainingCount(state.run)} left.`);
    if (state.run.status === 'won') finishHunt();
  } else if (event.type === 'wrong') {
    state.wrongMarks.push({ x, y, at: performance.now() });
    playWrongThump();
    document.querySelector('#panels').classList.remove('shake');
    void document.querySelector('#panels').offsetWidth;
    document.querySelector('#panels').classList.add('shake');
    showMessage(refs, state.run.mode === 'zen'
      ? 'That detail is honest. Look again, slowly.'
      : 'Honest paint! −5 seconds. The forger smiles somewhere.');
    if (state.run.status === 'lost') finishHunt();
  } else if (event.type === 'already') {
    showMessage(refs, 'Already restored — that gold seam is yours.');
  }
  updateHud(refs, state.run, currentTitleLine());
}

function requestHint() {
  if (state.overlayOpen || !state.run) return;
  const target = useHint(state.run);
  if (target) {
    playHintWhisper();
    showMessage(refs, `The curator whispers: “Check the ${quadrantName(target)} of the canvas…” (−150)`);
  } else {
    showMessage(refs, 'No whispers left in this gallery.');
  }
  updateHud(refs, state.run, currentTitleLine());
}

function requestPause() {
  if (!state.run || state.overlayOpen) return;
  const status = togglePause(state.run);
  if (status === 'paused') { state.overlayOpen = true; showPaused(refs); }
  updateHud(refs, state.run, currentTitleLine());
}

function resumeFromPause() {
  if (state.run && state.run.status === 'paused') {
    togglePause(state.run);
    state.overlayOpen = false;
    hideOverlay(refs);
    updateHud(refs, state.run, currentTitleLine());
  }
}

function toggleMute() {
  setMuted(!isMuted());
  refs.muteButton.textContent = isMuted() ? 'Muted (M)' : 'Sound (M)';
  if (!isMuted()) playClick();
}

function openAlbum() {
  state.overlayOpen = true;
  showAlbum(refs, state.album, {
    onPickGallery: (index) => { playClick(); state.galleryIndex = index; startHunt('campaign'); },
    onPickMode: (mode) => {
      playClick();
      if (mode === 'close') { state.overlayOpen = false; hideOverlay(refs); return; }
      if (mode === 'endless') { state.endlessLevel = 1; state.endlessSeed = 1000 + Math.floor(Math.random() * 9000); }
      startHunt(mode);
    },
  });
}

bindInput(refs.panels, {
  onAim: (point, panel) => { state.lamp = { x: point.x, y: point.y, panel }; },
  onMark: (point, panel) => { state.lamp = { x: point.x, y: point.y, panel }; markAt(point.x, point.y); },
  onNudge: (dx, dy) => {
    state.lamp.x = Math.max(8, Math.min(592, state.lamp.x + dx));
    state.lamp.y = Math.max(8, Math.min(552, state.lamp.y + dy));
  },
  onMarkKeyboard: () => markAt(state.lamp.x, state.lamp.y),
  onHint: () => requestHint(),
  onPause: () => (state.run && state.run.status === 'paused' ? resumeFromPause() : requestPause()),
  onRestart: () => { if (!state.overlayOpen) startHunt(state.mode); },
  onMute: () => toggleMute(),
  onSwitchPanel: () => { state.lamp.panel = 1 - state.lamp.panel; refs.panels[state.lamp.panel].focus(); },
  onGalleryKey: (index) => {
    if (isGalleryUnlocked(index, state.album)) { state.galleryIndex = index; startHunt('campaign'); }
    else showMessage(refs, 'That gallery is still locked — restore the previous painting first.');
  },
});

function drawFrame(nowMs) {
  refs.panels.forEach((canvas, panelIndex) => {
    const ctx = canvas.getContext('2d');
    ctx.drawImage(state.basePanels[panelIndex], 0, 0);
    const run = state.run;
    if (run) {
      for (const diff of run.diffs) {
        if (run.foundIds.includes(diff.id)) {
          paintKintsugiMarker(ctx, diff, nowMs - (state.foundAt.get(diff.id) || 0));
        } else if (run.status === 'lost') {
          paintUnfoundReveal(ctx, diff, nowMs);
        }
      }
      if (run.hintTargetId && run.status === 'playing') {
        const target = run.diffs.find((diff) => diff.id === run.hintTargetId);
        if (target) paintHintPulse(ctx, target, nowMs);
      }
    }
    state.wrongMarks = state.wrongMarks.filter((mark) => nowMs - mark.at < 650);
    for (const mark of state.wrongMarks) paintWrongMark(ctx, mark.x, mark.y, nowMs - mark.at);
    paintUvLamp(ctx, state.lamp.x, state.lamp.y, panelIndex === state.lamp.panel ? 1 : 0.72);
  });
}

let previousMs = performance.now();
function loop(nowMs) {
  const elapsed = Math.min(0.1, (nowMs - previousMs) / 1000);
  previousMs = nowMs;
  if (state.run && state.run.status === 'playing' && !state.overlayOpen) {
    const before = Math.ceil(state.run.timeLeft);
    tickRun(state.run, elapsed);
    const after = Math.ceil(state.run.timeLeft);
    if (after !== before && after <= 10 && after > 0) playTick();
    if (state.run.status === 'lost') finishHunt();
    updateHud(refs, state.run, currentTitleLine());
  }
  drawFrame(nowMs);
  requestAnimationFrame(loop);
}

startHunt('campaign');
applyShotPose(new URLSearchParams(location.search).get('shot'), {
  state, refs, startHunt, openAlbum, finishHunt, updateHud, currentTitleLine, showMessage,
});
requestAnimationFrame(loop);
