// WebAudio synth: no audio files, every sound is generated in code.
let context = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, startOffset, duration, type = 'sine', volume = 0.16) {
  if (muted) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = ctx.currentTime + startOffset;
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

export function playFindChime(combo) {
  const base = 523.25 * Math.pow(2, Math.min(7, combo - 1) / 12);
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.25, 0.07, 0.34, 'sine', 0.16);
  tone(base * 1.5, 0.14, 0.42, 'triangle', 0.16);
  tone(base * 2, 0.21, 0.5, 'sine', 0.12);
}

export function playWrongThump() {
  tone(110, 0, 0.24, 'triangle', 0.24);
  tone(82, 0.02, 0.3, 'sine', 0.22);
}

export function playHintWhisper() {
  tone(880, 0, 0.5, 'sine', 0.07);
  tone(1174.66, 0.12, 0.55, 'sine', 0.06);
}

export function playTick() { tone(1046.5, 0, 0.07, 'square', 0.045); }

export function playWinFanfare() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.17));
}

export function playLoseTone() {
  [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.5, 'triangle', 0.15));
}

export function playClick() { tone(660, 0, 0.08, 'triangle', 0.08); }
