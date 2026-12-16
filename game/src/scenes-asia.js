// Hand-painted Asian galleries: Kyoto Tea Garden and Istanbul Bazaar (cover).
import {
  paintSky, glowDisc, softCloud, birdFlock, leafyTree, standingFigure, sittingCat,
  paintedSign, hangingLantern, lanternString, amphora, spiceMound, varnishTexture,
  shade, seededRandom, windowGrid,
} from './painter-helpers.js';

const alt = (forged) => (original, forgery) => (forged ? forgery : original);

export function paintKyotoTeaGarden(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#3a4a6e'], [0.45, '#9a8aa8'], [0.72, '#e8c4a0'], [1, '#7d8a6e']]);
  glowDisc(ctx, A(528, 528), 72, A(26, 16), '#f6ecd2', 'rgba(246,236,210,0.45)');
  softCloud(ctx, 150, 76, 1.0, 'rgba(250,235,225,0.7)');
  softCloud(ctx, 380, 52, 0.8, 'rgba(245,228,218,0.6)');
  birdFlock(ctx, 81, 6, 'rgba(40,44,70,0.8)', 80);
  // layered mountains and pagoda silhouette
  ctx.fillStyle = '#5d6e86';
  ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(130, 170); ctx.lineTo(270, 300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4c5e74';
  ctx.beginPath(); ctx.moveTo(210, 310); ctx.lineTo(380, 160); ctx.lineTo(540, 310); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3c4c60';
  ctx.fillRect(452, 210, 34, 110);
  for (let i = 0; i < 3; i++) {
    const w = 76 - i * 16, y = 214 - i * 34;
    ctx.beginPath(); ctx.moveTo(469 - w / 2, y); ctx.lineTo(469, y - 20); ctx.lineTo(469 + w / 2, y); ctx.closePath(); ctx.fill();
  }
  // tea house with noren curtain
  ctx.fillStyle = '#e8dcc4'; ctx.fillRect(268, 250, 208, 150);
  ctx.fillStyle = '#4a3a30';
  ctx.beginPath(); ctx.moveTo(248, 254); ctx.lineTo(372, 196); ctx.lineTo(496, 254); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6d5340'; ctx.fillRect(268, 392, 208, 12);
  windowGrid(ctx, 288, 282, 3, 1, 34, 56, 14, 0, '#ffca7a', '#7a6a52', 82, 0.85);
  const norenColours = A(['#33527a', '#f0e6d2', '#33527a'], ['#f0e6d2', '#33527a', '#f0e6d2']);
  norenColours.forEach((colour, i) => {
    ctx.fillStyle = colour; ctx.fillRect(348 + i * 17, 276, 16, 58);
  });
  ctx.fillStyle = '#c23b4e';
  ctx.beginPath(); ctx.arc(372, 296, 7, 0, Math.PI * 2); ctx.fill();
  // cherry tree, one branch recoloured
  leafyTree(ctx, 120, 430, 1.25, ['#e8a8bc', '#f2c4d2', '#d98aa6', '#f6d8e0'], 83);
  const rnd = seededRandom(84);
  for (let i = 0; i < 26; i++) {
    const x = 486 + (rnd() - 0.5) * 110, y = 128 + (rnd() - 0.5) * 76;
    ctx.fillStyle = A('#e8a8bc', '#fbf6ee');
    ctx.beginPath(); ctx.arc(x, y, 12 + rnd() * 13, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#5a3d2c'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(540, 330); ctx.quadraticCurveTo(516, 230, 492, 150); ctx.stroke();
  // falling petals
  ctx.fillStyle = 'rgba(246,205,218,0.85)';
  const petalRnd = seededRandom(85);
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    ctx.ellipse(petalRnd() * 600, 120 + petalRnd() * 330, 4.4, 2.6, petalRnd() * 3, 0, Math.PI * 2); ctx.fill();
  }
  // garden ground, pond and stepping stones
  ctx.fillStyle = '#6e8a58'; ctx.fillRect(0, 404, 600, 156);
  ctx.fillStyle = '#7d9a62';
  for (let i = 0; i < 26; i++) { const r = seededRandom(90 + i); ctx.beginPath(); ctx.ellipse(r() * 600, 420 + r() * 130, 34, 10, 0, 0, Math.PI * 2); ctx.fill(); }
  const pond = ctx.createLinearGradient(0, 452, 0, 560);
  pond.addColorStop(0, '#5d8aa0'); pond.addColorStop(1, '#33566e');
  ctx.fillStyle = pond;
  ctx.beginPath(); ctx.ellipse(400, 512, 196, 52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(230,244,246,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const r = seededRandom(120 + i);
    ctx.beginPath(); ctx.ellipse(260 + r() * 280, 482 + r() * 56, 16 + r() * 22, 4, 0, 0, Math.PI); ctx.stroke();
  }
  const koi = (x, y, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.ellipse(x, y, 19, 7.5, 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 17, y - 4); ctx.lineTo(x - 29, y - 12); ctx.lineTo(x - 27, y + 3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fdf6ea';
    ctx.beginPath(); ctx.ellipse(x + 4, y - 2, 7, 4, 0.35, 0, Math.PI * 2); ctx.fill();
  };
  koi(330, 500, '#e07a2e'); koi(470, 524, '#f2ead8'); koi(392, 534, '#c23b4e');
  if (forged) koi(420, 486, '#e8b93a');
  const stones = [[120, 516], [180, 516], [240, 524], [96, 478], [160, 472]];
  stones.forEach(([x, y], i) => {
    if (forged && i === 1) return;
    ctx.fillStyle = '#9aa0a0';
    ctx.beginPath(); ctx.ellipse(x, y, 27, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b8bdbc';
    ctx.beginPath(); ctx.ellipse(x - 4, y - 3, 19, 8, 0, 0, Math.PI * 2); ctx.fill();
  });
  // stone lantern, flame on or off
  ctx.fillStyle = '#8a9094';
  ctx.fillRect(84, 424, 24, 52); ctx.fillRect(72, 416, 48, 10);
  ctx.beginPath(); ctx.moveTo(66, 392); ctx.lineTo(96, 366); ctx.lineTo(126, 392); ctx.closePath(); ctx.fill();
  ctx.fillRect(76, 392, 40, 26);
  if (!forged) glowDisc(ctx, 96, 405, 9, '#ffdf96', 'rgba(255,205,110,0.6)');
  else { ctx.fillStyle = '#4c545a'; ctx.fillRect(86, 396, 20, 18); }
  hangingLantern(ctx, 232, 330, 0.9, '#c23b4e');
  hangingLantern(ctx, 512, 356, 0.9, '#e8b93a');
  // figure with paper umbrella
  standingFigure(ctx, 300, 452, 1.15, '#7a4a6e', '#e8b48c', null);
  ctx.fillStyle = A('#c23b4e', '#33527a');
  ctx.beginPath(); ctx.moveTo(238, 352); ctx.quadraticCurveTo(300, 292, 362, 352);
  ctx.quadraticCurveTo(330, 338, 300, 352); ctx.quadraticCurveTo(270, 338, 238, 352); ctx.fill();
  ctx.strokeStyle = 'rgba(60,36,24,0.7)'; ctx.lineWidth = 2;
  for (const dx of [-44, -22, 0, 22, 44]) {
    ctx.beginPath(); ctx.moveTo(300, 316); ctx.lineTo(300 + dx * 1.35, 350); ctx.stroke();
  }
  ctx.strokeStyle = '#5a3d2c'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(300, 316); ctx.lineTo(306, 396); ctx.stroke();
  varnishTexture(ctx, 104);
}

export function paintIstanbulBazaar(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#4a2e3e'], [0.5, '#8a5638'], [1, '#5e3a2c']]);
  // vaulted bazaar interior: receding arches
  for (let i = 0; i < 4; i++) {
    const inset = i * 46, top = 26 + i * 30;
    ctx.strokeStyle = ['#c99a5e', '#b8864e', '#a3743f', '#8f6535'][i];
    ctx.lineWidth = 15 - i * 2;
    ctx.beginPath();
    ctx.moveTo(inset + 8, 560); ctx.lineTo(inset + 8, 250);
    ctx.quadraticCurveTo(300, top - 90, 592 - inset, 250);
    ctx.lineTo(592 - inset, 560); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,214,150,0.10)'; ctx.fillRect(0, 0, 600, 560);
  // dome window with the swallow
  glowDisc(ctx, 520, 96, 30, '#ffe9bc', 'rgba(255,220,150,0.4)');
  ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(520, 96, 32, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(488, 96); ctx.lineTo(552, 96); ctx.moveTo(520, 64); ctx.lineTo(520, 128); ctx.stroke();
  if (!forged) birdFlock(ctx, 201, 1, '#3a2c34', 4);
  if (!forged) {
    ctx.strokeStyle = '#3a2c34'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(508, 96); ctx.quadraticCurveTo(514, 88, 520, 95);
    ctx.quadraticCurveTo(526, 88, 533, 96); ctx.stroke();
  }
  paintedSign(ctx, 216, 66, 168, 52, '#33524e', '#f0c96a', A('EST · 1453', 'EST · 1458'), 26);
  // arch windows, one bricked up
  for (const [x, bricked] of [[150, false], [404, false], [470, forged]]) {
    ctx.fillStyle = bricked ? '#8a5f42' : '#ffca7a';
    ctx.beginPath();
    ctx.moveTo(x, 238); ctx.lineTo(x, 196); ctx.quadraticCurveTo(x + 22, 158, x + 44, 196);
    ctx.lineTo(x + 44, 238); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6d4a2c'; ctx.lineWidth = 3.4; ctx.stroke();
    if (bricked) {
      ctx.strokeStyle = 'rgba(70,44,26,0.7)'; ctx.lineWidth = 2;
      for (let r = 0; r < 4; r++) { ctx.beginPath(); ctx.moveTo(x + 3, 198 + r * 11); ctx.lineTo(x + 41, 198 + r * 11); ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.moveTo(x + 22, 172); ctx.lineTo(x + 22, 238); ctx.stroke();
    }
  }
  // tiled back wall, shelves of bottles and hanging fabric bolts (dense decoys)
  ctx.fillStyle = 'rgba(232,196,122,0.13)';
  for (let row = 0; row < 7; row++) for (let col = 0; col < 12; col++) {
    if ((row + col) % 2 === 0) ctx.fillRect(132 + col * 29, 238 + row * 27, 15, 15);
  }
  for (const shelfX of [128, 372]) {
    ctx.fillStyle = '#5e3f2a'; ctx.fillRect(shelfX, 344, 104, 9);
    const bottleColours = ['#2e8a7a', '#c96a3a', '#7a4a9e', '#e8b93a', '#33527a', '#c23b4e'];
    bottleColours.forEach((colour, i) => amphora(ctx, shelfX + 12 + i * 17, 344, 0.52, colour));
  }
  for (const [x, colour] of [[206, '#8a2e3e'], [238, '#2e6e6a'], [330, '#7a4a9e'], [362, '#c96a2e']]) {
    ctx.fillStyle = colour; ctx.fillRect(x, 238, 24, 96);
    ctx.fillStyle = 'rgba(240,216,168,0.75)';
    for (let i = 0; i < 4; i++) ctx.fillRect(x + 3, 252 + i * 22, 18, 4);
    ctx.strokeStyle = 'rgba(40,26,16,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(x, 238, 24, 96);
  }
  lanternString(ctx, 30, 128, 300, 104, 5, ['#c0392b', '#e8b93a', '#2e8a7a', '#c96a3a', '#7a4a9e'], 202);
  lanternString(ctx, 300, 104, 574, 132, 5, ['#e8b93a', '#2e8a7a', '#c0392b', '#7a4a9e', '#c96a3a'], 203);
  hangingLantern(ctx, 96, 150, 1.25, A('#c0392b', '#2e9a9e'));
  hangingLantern(ctx, 540, 226, 1.0, '#e8b93a');
  // hanging carpets on both walls
  const hangingCarpet = (x, y, w, h, base, accent) => {
    ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
    ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);
    ctx.fillStyle = accent;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(Math.PI / 4);
    ctx.fillRect(-w * 0.2, -w * 0.2, w * 0.4, w * 0.4); ctx.restore();
    ctx.strokeStyle = accent; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) {
      ctx.beginPath(); ctx.moveTo(x + 6 + i * (w - 12) / 8, y + h);
      ctx.lineTo(x + 6 + i * (w - 12) / 8, y + h + 12); ctx.stroke();
    }
  };
  hangingCarpet(26, 252, 92, 140, '#8a2e3e', '#e8c47a');
  hangingCarpet(482, 252, 92, 140, '#33527a', '#e8c47a');
  // floor
  ctx.fillStyle = '#7d5f46'; ctx.fillRect(0, 452, 600, 108);
  ctx.strokeStyle = 'rgba(60,42,28,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * 88 - 30, 560); ctx.lineTo(i * 88 + 36, 452); ctx.stroke(); }
  // great floor carpet with medallion (diamond removed by forger)
  ctx.fillStyle = '#93384a';
  ctx.beginPath(); ctx.moveTo(196, 560); ctx.lineTo(232, 452); ctx.lineTo(392, 452); ctx.lineTo(428, 560); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e8c47a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(212, 552); ctx.lineTo(244, 462); ctx.lineTo(380, 462); ctx.lineTo(412, 552); ctx.closePath(); ctx.stroke();
  if (!forged) {
    ctx.fillStyle = '#e8c47a';
    ctx.save(); ctx.translate(300, 500); ctx.rotate(Math.PI / 4); ctx.scale(1, 0.62);
    ctx.fillRect(-34, -34, 68, 68); ctx.restore();
    ctx.fillStyle = '#33527a';
    ctx.save(); ctx.translate(300, 500); ctx.rotate(Math.PI / 4); ctx.scale(1, 0.62);
    ctx.fillRect(-19, -19, 38, 38); ctx.restore();
  }
  // spice stall right, brass stall left
  ctx.fillStyle = '#5e3f2a'; ctx.fillRect(402, 404, 150, 16); ctx.fillRect(414, 420, 12, 52); ctx.fillRect(528, 420, 12, 52);
  spiceMound(ctx, 436, 404, 30, '#c96a2e');
  spiceMound(ctx, 486, 404, 34, A('#e8b93a', '#b03a2e'));
  spiceMound(ctx, 532, 404, 26, '#7a9a4a');
  ctx.fillStyle = '#5e3f2a'; ctx.fillRect(52, 404, 140, 16); ctx.fillRect(62, 420, 12, 52); ctx.fillRect(168, 420, 12, 52);
  for (const [x, s, c] of [[84, 0.8, '#b8862e'], [122, 1.0, '#c99a3e'], [158, 0.72, '#a3742e']]) amphora(ctx, x, 404, s, c);
  // brass teapot, taller in the forgery
  const potScale = A(1, 1.38);
  ctx.save(); ctx.translate(168, 378); ctx.scale(0.78, 0.78 * potScale);
  const brass = ctx.createLinearGradient(-26, 0, 26, 0);
  brass.addColorStop(0, '#8f6535'); brass.addColorStop(0.5, '#e8c47a'); brass.addColorStop(1, '#8f6535');
  ctx.fillStyle = brass;
  ctx.beginPath(); ctx.ellipse(0, 0, 27, 21, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-24, -4); ctx.quadraticCurveTo(-46, -16, -50, -30);
  ctx.lineTo(-38, -32); ctx.quadraticCurveTo(-32, -16, -18, -12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8f6535'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(30, -4, 13, -1.1, 1.1); ctx.stroke();
  ctx.fillStyle = '#6d4a2c'; ctx.fillRect(-7, -30, 14, 10);
  ctx.restore();
  ctx.fillStyle = '#5e3f2a'; ctx.fillRect(128, 394, 82, 10);
  // amphora row bottom-left (one missing)
  const jars = forged ? [52, 116] : [52, 84, 116];
  jars.forEach((x, i) => amphora(ctx, x, 516, 1.05 - i * 0.12, ['#a85f3d', '#8a6a9e', '#3f7a7a'][i % 3]));
  amphora(ctx, 556, 440, 0.9, '#a85f3d');
  // merchant with recoloured scarf
  standingFigure(ctx, 356, 452, 1.5, '#6e3a5e', '#c98a5e', '#f0e2b8');
  ctx.fillStyle = A('#e8b93a', '#7a4a9e');
  ctx.beginPath(); ctx.moveTo(341, 360); ctx.lineTo(371, 360); ctx.lineTo(364, 410); ctx.lineTo(348, 410); ctx.closePath(); ctx.fill();
  standingFigure(ctx, 262, 456, 1.34, '#33524e', '#e8b48c', '#c0392b');
  standingFigure(ctx, 452, 458, 1.24, '#8a5638', '#c98a5e', null);
  if (!forged) sittingCat(ctx, 524, 526, 1.05, '#4a3a30');
  // stacked crates and sacks as decoys
  ctx.fillStyle = '#9a7448'; ctx.fillRect(196, 500, 52, 40); ctx.fillRect(206, 466, 44, 36);
  ctx.strokeStyle = '#6d4f30'; ctx.lineWidth = 3;
  ctx.strokeRect(196, 500, 52, 40); ctx.strokeRect(206, 466, 44, 36);
  ctx.fillStyle = '#c9b088';
  ctx.beginPath(); ctx.ellipse(452, 522, 30, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(486, 530, 24, 19, 0, 0, Math.PI * 2); ctx.fill();
  varnishTexture(ctx, 105);
}
