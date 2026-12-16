// DOM HUD: counter, timer bar, forgery meter, album and verdict cards.
import { GALLERIES } from './difference-data.js';
import { remainingCount, forgeryPercent, isGalleryUnlocked } from './game-state.js';
import { paintGalleryPanel } from './render-panels.js';

export function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function buildHud(root, handlers) {
  root.innerHTML = `
    <header id="topbar">
      <div id="brand">
        <div id="game-title">The Forger's Atelier</div>
        <div id="game-subtitle">MUSEUM OF ALMOST · SPOT THE FORGERY</div>
      </div>
      <div id="left-counter"><span id="left-number">6</span><span id="left-word">LEFT</span></div>
      <div id="stats">
        <div class="stat"><label>SCORE</label><strong id="score-value">0</strong></div>
        <div class="stat"><label>COMBO</label><strong id="combo-value">×1</strong></div>
        <div class="stat"><label>TIME</label><strong id="time-value">2:30</strong></div>
      </div>
    </header>
    <section id="subbar">
      <div id="gallery-name">Gallery I · Amsterdam Canal</div>
      <div id="forgery-wrap"><label>FORGERY METER</label>
        <div id="forgery-meter"><div id="forgery-fill"></div></div>
        <strong id="forgery-percent">0%</strong>
      </div>
      <div id="timer-wrap"><div id="timer-bar"></div></div>
      <nav id="controls">
        <button id="btn-hint" type="button">Curator Hint (H)</button>
        <button id="btn-pause" type="button">Pause (P)</button>
        <button id="btn-restart" type="button">Restart (R)</button>
        <button id="btn-album" type="button">Album</button>
        <button id="btn-mute" type="button">Sound (M)</button>
      </nav>
    </section>
    <main id="panels">
      <figure class="frame"><figcaption>✦ ORIGINAL ✦</figcaption>
        <canvas id="panel-original" width="600" height="560" tabindex="0"></canvas></figure>
      <figure class="frame forgery"><figcaption>✦ SUSPECTED FORGERY ✦</figcaption>
        <canvas id="panel-forgery" width="600" height="560" tabindex="0"></canvas></figure>
    </main>
    <footer id="message-bar">
      <span id="message">Move the UV lamp across both paintings — click every forgery you spot.</span>
      <span id="keys-help">Arrows/WASD aim · Enter mark · H hint · 1–8 gallery · Tab panel</span>
    </footer>
    <div id="overlay" hidden></div>`;
  root.querySelector('#btn-hint').addEventListener('click', handlers.onHint);
  root.querySelector('#btn-pause').addEventListener('click', handlers.onPause);
  root.querySelector('#btn-restart').addEventListener('click', handlers.onRestart);
  root.querySelector('#btn-album').addEventListener('click', handlers.onAlbum);
  root.querySelector('#btn-mute').addEventListener('click', handlers.onMute);
  return {
    leftNumber: root.querySelector('#left-number'),
    score: root.querySelector('#score-value'),
    combo: root.querySelector('#combo-value'),
    time: root.querySelector('#time-value'),
    galleryName: root.querySelector('#gallery-name'),
    forgeryFill: root.querySelector('#forgery-fill'),
    forgeryPercent: root.querySelector('#forgery-percent'),
    timerBar: root.querySelector('#timer-bar'),
    message: root.querySelector('#message'),
    hintButton: root.querySelector('#btn-hint'),
    pauseButton: root.querySelector('#btn-pause'),
    muteButton: root.querySelector('#btn-mute'),
    overlay: root.querySelector('#overlay'),
    panels: [root.querySelector('#panel-original'), root.querySelector('#panel-forgery')],
  };
}

export function updateHud(refs, run, titleLine) {
  refs.leftNumber.textContent = String(remainingCount(run));
  refs.score.textContent = String(run.score);
  refs.combo.textContent = `×${Math.max(1, Math.min(5, run.combo))}`;
  refs.time.textContent = run.mode === 'zen' ? '∞' : formatClock(run.timeLeft);
  refs.time.classList.toggle('danger', run.mode !== 'zen' && run.timeLeft <= 30 && run.status === 'playing');
  refs.galleryName.textContent = titleLine;
  const percent = forgeryPercent(run);
  refs.forgeryFill.style.width = `${percent}%`;
  refs.forgeryPercent.textContent = `${percent}%`;
  const ratio = run.mode === 'zen' ? 1 : Math.max(0, Math.min(1, run.timeLeft / run.timeLimit));
  refs.timerBar.style.width = `${ratio * 100}%`;
  refs.timerBar.classList.toggle('danger', ratio < 0.22);
  refs.hintButton.textContent = `Curator Hint ×${run.hintsLeft} (H)`;
  refs.pauseButton.textContent = run.status === 'paused' ? 'Resume (P)' : 'Pause (P)';
}

export function showMessage(refs, text) { refs.message.textContent = text; }

export function hideOverlay(refs) {
  refs.overlay.hidden = true;
  refs.overlay.innerHTML = '';
}

export function showAlbum(refs, album, handlers) {
  const cards = GALLERIES.map((gallery, index) => {
    const unlocked = isGalleryUnlocked(index, album);
    const stars = album[index] ? album[index].stars : 0;
    return `<button class="gallery-card" type="button" data-gallery="${index}" ${unlocked ? '' : 'disabled'}>
      <canvas width="300" height="200" data-thumb="${gallery.id}"></canvas>
      <strong>${index + 1}. ${gallery.title}</strong>
      <span>${gallery.diffs.length} forgeries · ${formatClock(gallery.time)}</span>
      <span class="stars">${unlocked ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '🔒 restore the previous gallery'}</span>
    </button>`;
  }).join('');
  refs.overlay.innerHTML = `<div class="card album-card">
    <h2>The Restorer's Album</h2>
    <p>Eight galleries, 77 forgeries. Clear one to unlock the next — or take a side commission:</p>
    <div class="gallery-grid">${cards}</div>
    <div class="mode-row">
      <button type="button" data-mode="endless">∞ Endless Forgery<br><small>seeded new scene every hunt</small></button>
      <button type="button" data-mode="time-attack">⏱ Time Attack<br><small>90s · +8s per find</small></button>
      <button type="button" data-mode="zen">☾ Zen Restoration<br><small>no clock, just looking</small></button>
      <button type="button" data-mode="close">Back to the hunt</button>
    </div></div>`;
  refs.overlay.hidden = false;
  refs.overlay.querySelectorAll('canvas[data-thumb]').forEach((canvas) => {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(0.5, 200 / 560);
    paintGalleryPanel(ctx, canvas.dataset.thumb, false);
    ctx.restore();
  });
  refs.overlay.querySelectorAll('[data-gallery]').forEach((button) => {
    button.addEventListener('click', () => handlers.onPickGallery(Number(button.dataset.gallery)));
  });
  refs.overlay.querySelectorAll('[data-mode]').forEach((button) => {
    button.addEventListener('click', () => handlers.onPickMode(button.dataset.mode));
  });
}

export function showVerdict(refs, { won, title, stars, score, found, total, handlers, nextLabel }) {
  refs.overlay.innerHTML = `<div class="card verdict-card">
    <div class="verdict-seal">${won ? 'AUTHENTIC' : 'FORGERY WINS'}</div>
    <h2>${won ? 'Painting Restored' : 'The Forger Slips Away'}</h2>
    <p class="verdict-title">${title}</p>
    <div class="verdict-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <p>${found} of ${total} forgeries exposed · score <strong>${score}</strong></p>
    <div class="mode-row">
      ${nextLabel ? `<button type="button" data-action="next">${nextLabel}</button>` : ''}
      <button type="button" data-action="retry">Restore again</button>
      <button type="button" data-action="album">Album</button>
    </div></div>`;
  refs.overlay.hidden = false;
  refs.overlay.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', () => handlers.onVerdict(button.dataset.action));
  });
}

export function showPaused(refs) {
  refs.overlay.innerHTML = `<div class="card verdict-card">
    <h2>Lamp Dimmed</h2><p>The gallery holds its breath. Press P to resume.</p></div>`;
  refs.overlay.hidden = false;
}
