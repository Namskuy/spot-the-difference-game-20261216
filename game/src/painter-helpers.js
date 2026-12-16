// Shared painting kit: gradients, light, texture and small reusable motifs.
// Every motif is seeded, so the original and the forgery share identical decoys.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function verticalGradient(ctx, stops, height = 560) {
  const g = ctx.createLinearGradient(0, 0, 0, height);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

export function paintSky(ctx, stops) {
  ctx.fillStyle = verticalGradient(ctx, stops);
  ctx.fillRect(0, 0, 600, 560);
}

export function glowDisc(ctx, x, y, radius, core, halo) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, radius * 3.2);
  g.addColorStop(0, halo); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, radius * 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = core;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
}

export function softCloud(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 7, 21], [-12, -10, 18], [16, -8, 16]]) {
    ctx.beginPath(); ctx.ellipse(x + dx * scale, y + dy * scale, r * scale, r * 0.55 * scale, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function birdFlock(ctx, seed, count, colour, top = 120) {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = colour; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = 40 + rnd() * 520, y = 30 + rnd() * top, s = 5 + rnd() * 6;
    ctx.beginPath();
    ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y);
    ctx.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y);
    ctx.stroke();
  }
}

export function starField(ctx, seed, count, colour = 'rgba(255,246,214,0.9)') {
  const rnd = seededRandom(seed);
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    const x = rnd() * 600, y = rnd() * 230, r = 0.8 + rnd() * 1.9;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
}

export function windowGrid(ctx, x, y, cols, rows, w, h, gapX, gapY, litColour, darkColour, seed, litRatio = 0.55) {
  const rnd = seededRandom(seed);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = x + c * (w + gapX), wy = y + r * (h + gapY);
    ctx.fillStyle = rnd() < litRatio ? litColour : darkColour;
    ctx.fillRect(wx, wy, w, h);
    ctx.strokeStyle = 'rgba(40,26,18,0.55)'; ctx.lineWidth = 1.4;
    ctx.strokeRect(wx, wy, w, h);
    ctx.beginPath(); ctx.moveTo(wx + w / 2, wy); ctx.lineTo(wx + w / 2, wy + h); ctx.stroke();
  }
}

export function gabledHouse(ctx, x, y, w, h, wall, roof, seed, lit = '#ffd98a') {
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(x + 5, y + 8, w, h);
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, wall); g.addColorStop(1, shade(wall, -28));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 4, y + 4); ctx.lineTo(x + w * 0.22, y - h * 0.16); ctx.lineTo(x + w * 0.38, y - h * 0.16);
  ctx.lineTo(x + w * 0.5, y - h * 0.3); ctx.lineTo(x + w * 0.62, y - h * 0.16); ctx.lineTo(x + w * 0.78, y - h * 0.16);
  ctx.lineTo(x + w + 4, y + 4); ctx.closePath(); ctx.fill();
  windowGrid(ctx, x + 10, y + 18, Math.max(2, Math.floor(w / 30)), Math.max(2, Math.floor(h / 52)),
    15, 24, 13, 24, lit, '#33414f', seed);
  ctx.fillStyle = shade(wall, -55);
  ctx.fillRect(x + w / 2 - 10, y + h - 42, 20, 42);
}

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp((n >> 16) + amount), g = clamp(((n >> 8) & 255) + amount), b = clamp((n & 255) + amount);
  return `rgb(${r},${g},${b})`;
}

export function leafyTree(ctx, x, y, scale, greens, seed) {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = '#5a3d26'; ctx.lineWidth = 7 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * scale, y - 44 * scale, x - 2 * scale, y - 78 * scale); ctx.stroke();
  ctx.lineWidth = 4 * scale;
  for (const dx of [-30, 26, -8]) {
    ctx.beginPath(); ctx.moveTo(x, y - 52 * scale);
    ctx.quadraticCurveTo(x + dx * scale, y - 80 * scale, x + dx * 1.5 * scale, y - 104 * scale); ctx.stroke();
  }
  for (let i = 0; i < 46; i++) {
    const ang = rnd() * Math.PI * 2, rad = rnd() * 52 * scale;
    const cx = x + Math.cos(ang) * rad, cy = y - 112 * scale + Math.sin(ang) * rad * 0.72;
    ctx.fillStyle = greens[Math.floor(rnd() * greens.length)];
    ctx.beginPath(); ctx.arc(cx, cy, (10 + rnd() * 15) * scale, 0, Math.PI * 2); ctx.fill();
  }
}

export function lampPost(ctx, x, y, scale, lit) {
  ctx.strokeStyle = '#26303a'; ctx.lineWidth = 5 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 96 * scale); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 14 * scale, y); ctx.lineTo(x + 14 * scale, y); ctx.stroke();
  if (lit) glowDisc(ctx, x, y - 108 * scale, 11 * scale, '#ffe9a8', 'rgba(255,214,110,0.5)');
  else { ctx.fillStyle = '#7d8a94'; ctx.beginPath(); ctx.arc(x, y - 108 * scale, 11 * scale, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = '#26303a'; ctx.lineWidth = 3 * scale;
  ctx.beginPath(); ctx.moveTo(x - 13 * scale, y - 118 * scale); ctx.lineTo(x, y - 132 * scale); ctx.lineTo(x + 13 * scale, y - 118 * scale); ctx.stroke();
}

export function standingFigure(ctx, x, y, scale, coat, skin = '#e8b48c', hat = null) {
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(x, y + 3, 16 * scale, 5 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(x - 11 * scale, y); ctx.lineTo(x - 8 * scale, y - 52 * scale);
  ctx.quadraticCurveTo(x, y - 62 * scale, x + 8 * scale, y - 52 * scale);
  ctx.lineTo(x + 11 * scale, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.arc(x, y - 68 * scale, 10 * scale, 0, Math.PI * 2); ctx.fill();
  if (hat) {
    ctx.fillStyle = hat;
    ctx.fillRect(x - 15 * scale, y - 76 * scale, 30 * scale, 4 * scale);
    ctx.fillRect(x - 9 * scale, y - 90 * scale, 18 * scale, 15 * scale);
  }
}

export function sittingCat(ctx, x, y, scale, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(x, y - 12 * scale, 13 * scale, 15 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 3 * scale, y - 32 * scale, 9 * scale, 0, Math.PI * 2); ctx.fill();
  for (const dx of [-4, 9]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * scale, y - 38 * scale); ctx.lineTo(x + (dx + 3) * scale, y - 50 * scale);
    ctx.lineTo(x + (dx + 7) * scale, y - 38 * scale); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = colour; ctx.lineWidth = 5 * scale; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 11 * scale, y - 4 * scale);
  ctx.quadraticCurveTo(x - 26 * scale, y - 2 * scale, x - 24 * scale, y - 22 * scale); ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(x, y - 33 * scale, 1.8 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 7 * scale, y - 33 * scale, 1.8 * scale, 0, Math.PI * 2); ctx.fill();
}

export function paintedSign(ctx, x, y, w, h, board, ink, text, fontPx = 22) {
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 4, y + 5, w, h);
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, board); g.addColorStop(1, shade(board, -30));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
  ctx.fillStyle = ink;
  ctx.font = `700 ${fontPx}px Georgia, serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function stripedAwning(ctx, x, y, w, h, colourA, colourB, flip = false) {
  const stripes = 10, sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = (i % 2 === 0) !== flip ? colourA : colourB;
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y); ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 8, y + h); ctx.lineTo(x + i * sw + 8, y + h);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(x + i * sw + sw / 2 + 8, y + h, sw / 2, 0, Math.PI); ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(x + 8, y + h + 4, w, 10);
}

export function clockFace(ctx, x, y, radius, hour) {
  glowDisc(ctx, x, y, radius, '#fdf3d8', 'rgba(255,240,200,0.35)');
  ctx.strokeStyle = '#4a3620'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#4a3620';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.sin(a) * radius * 0.82, y - Math.cos(a) * radius * 0.82, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  const ha = ((hour % 12) / 12) * Math.PI * 2, ma = Math.PI * 0.32;
  ctx.lineCap = 'round'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ha) * radius * 0.55, y - Math.cos(ha) * radius * 0.55); ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ma) * radius * 0.78, y - Math.cos(ma) * radius * 0.78); ctx.stroke();
}

export function hangingLantern(ctx, x, y, scale, colour, lit = true) {
  ctx.strokeStyle = 'rgba(30,22,16,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 46 * scale); ctx.lineTo(x, y - 16 * scale); ctx.stroke();
  if (lit) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, 52 * scale);
    g.addColorStop(0, 'rgba(255,220,140,0.55)'); g.addColorStop(1, 'rgba(255,220,140,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 52 * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y - 16 * scale); ctx.lineTo(x + 13 * scale, y - 16 * scale);
  ctx.lineTo(x + 17 * scale, y + 4 * scale); ctx.lineTo(x + 9 * scale, y + 22 * scale);
  ctx.lineTo(x - 9 * scale, y + 22 * scale); ctx.lineTo(x - 17 * scale, y + 4 * scale);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,38,10,0.75)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = lit ? '#fff3c4' : '#8a8f8a';
  ctx.beginPath(); ctx.ellipse(x, y + 3 * scale, 7 * scale, 11 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b8862e'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y + 22 * scale); ctx.lineTo(x, y + 36 * scale); ctx.stroke();
}

export function lanternString(ctx, x0, y0, x1, y1, count, colours, seed) {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = 'rgba(25,18,12,0.75)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + 46, x1, y1); ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + 46) + t * t * y1;
    hangingLantern(ctx, x, y + 30, 0.72 + rnd() * 0.25, colours[i % colours.length]);
  }
}

export function amphora(ctx, x, y, scale, colour) {
  const g = ctx.createLinearGradient(x - 16 * scale, y, x + 16 * scale, y);
  g.addColorStop(0, shade(colour, -34)); g.addColorStop(0.45, colour); g.addColorStop(1, shade(colour, -40));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 8 * scale, y - 46 * scale); ctx.lineTo(x + 8 * scale, y - 46 * scale);
  ctx.quadraticCurveTo(x + 20 * scale, y - 26 * scale, x + 15 * scale, y - 8 * scale);
  ctx.quadraticCurveTo(x + 8 * scale, y + 2 * scale, x, y + 2 * scale);
  ctx.quadraticCurveTo(x - 8 * scale, y + 2 * scale, x - 15 * scale, y - 8 * scale);
  ctx.quadraticCurveTo(x - 20 * scale, y - 26 * scale, x - 8 * scale, y - 46 * scale);
  ctx.fill();
  ctx.strokeStyle = shade(colour, -55); ctx.lineWidth = 2.4 * scale;
  ctx.beginPath(); ctx.moveTo(x - 15 * scale, y - 22 * scale); ctx.quadraticCurveTo(x, y - 16 * scale, x + 15 * scale, y - 22 * scale); ctx.stroke();
}

export function spiceMound(ctx, x, y, radius, colour) {
  ctx.fillStyle = shade(colour, -30);
  ctx.beginPath(); ctx.ellipse(x, y, radius, radius * 0.34, 0, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createLinearGradient(x - radius, y, x + radius, y);
  g.addColorStop(0, shade(colour, -26)); g.addColorStop(0.5, colour); g.addColorStop(1, shade(colour, -36));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - radius, y); ctx.quadraticCurveTo(x, y - radius * 1.25, x + radius, y);
  ctx.closePath(); ctx.fill();
}

export function varnishTexture(ctx, seed) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = 'rgba(255,248,225,0.05)';
  for (let i = 0; i < 900; i++) ctx.fillRect(rnd() * 600, rnd() * 560, 1.6, 1.6);
  ctx.strokeStyle = 'rgba(70,48,24,0.10)'; ctx.lineWidth = 0.8;
  for (let i = 0; i < 60; i++) {
    let x = rnd() * 600, y = rnd() * 560;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) { x += (rnd() - 0.5) * 44; y += (rnd() - 0.5) * 44; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  const v = ctx.createRadialGradient(300, 270, 240, 300, 280, 470);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(24,12,4,0.34)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, 600, 560);
}
