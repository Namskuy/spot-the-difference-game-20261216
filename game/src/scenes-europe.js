// Hand-painted European galleries: Amsterdam, Paris, Victorian Greenhouse.
// Each painter draws the original; forged=true applies that scene's forgeries.
import {
  paintSky, glowDisc, softCloud, birdFlock, starField, gabledHouse, windowGrid,
  leafyTree, lampPost, standingFigure, sittingCat, paintedSign, stripedAwning,
  clockFace, hangingLantern, varnishTexture, shade, seededRandom,
} from './painter-helpers.js';

const alt = (forged) => (original, forgery) => (forged ? forgery : original);

export function paintAmsterdamCanal(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#2e4a72'], [0.42, '#7d9bb8'], [0.68, '#e8b98a'], [1, '#5d7d8c']]);
  glowDisc(ctx, 512, 74, 24, '#ffe3ae', 'rgba(255,205,130,0.55)');
  softCloud(ctx, 120, 70, 1.1, 'rgba(250,230,215,0.75)');
  softCloud(ctx, 420, 52, 0.9, 'rgba(245,225,210,0.65)');
  birdFlock(ctx, 41, 7, 'rgba(35,45,65,0.8)', 90);
  // clock tower behind the gables
  ctx.fillStyle = '#6d4a3a'; ctx.fillRect(272, 60, 56, 300);
  ctx.fillStyle = '#3f5a52';
  ctx.beginPath(); ctx.moveTo(264, 66); ctx.lineTo(300, 18); ctx.lineTo(336, 66); ctx.closePath(); ctx.fill();
  clockFace(ctx, 300, 96, 25, A(7, 8));
  windowGrid(ctx, 288, 150, 1, 4, 22, 30, 0, 26, '#ffd98a', '#33414f', 7);
  // canal houses, left to right
  gabledHouse(ctx, 8, 190, 86, 220, '#8a4f3d', '#46322c', 11);
  gabledHouse(ctx, 100, 168, 80, 242, '#c08a4e', '#54402e', 12);
  gabledHouse(ctx, 186, 196, 78, 214, '#5d6e7e', '#38434e', 13);
  gabledHouse(ctx, 336, 182, 82, 228, '#a35d43', '#4c352c', 14);
  gabledHouse(ctx, 424, 164, 84, 246, '#7a5a72', '#463644', 15);
  gabledHouse(ctx, 514, 192, 80, 218, '#96684a', '#513c2a', 16);
  // the one gable window the forger darkens
  ctx.fillStyle = A('#ffdf96', '#2c3644');
  ctx.fillRect(443, 164, 18, 28);
  ctx.strokeStyle = 'rgba(40,26,18,0.6)'; ctx.lineWidth = 2; ctx.strokeRect(443, 164, 18, 28);
  paintedSign(ctx, 40, 282, 104, 36, '#f3e2bc', '#6d3b22', A('BAKKERIJ', 'BAKERIJ'), 19);
  leafyTree(ctx, 268, 428, 0.92, ['#4d7a45', '#63914f', '#3c6338', '#7fae5e'], 21);
  leafyTree(ctx, 556, 432, 0.8, ['#557f47', '#6f9a55', '#40663a'], 22);
  lampPost(ctx, 206, 436, 0.92, true);
  lampPost(ctx, 470, 438, 0.92, true);
  // quay and canal water with reflections
  ctx.fillStyle = '#6b5a4c'; ctx.fillRect(0, 410, 600, 34);
  ctx.fillStyle = '#7d6a58'; ctx.fillRect(0, 410, 600, 6);
  const water = ctx.createLinearGradient(0, 444, 0, 560);
  water.addColorStop(0, '#4e7484'); water.addColorStop(1, '#2c4a5c');
  ctx.fillStyle = water; ctx.fillRect(0, 444, 600, 116);
  const rnd = seededRandom(31);
  for (let i = 0; i < 130; i++) {
    ctx.strokeStyle = `rgba(${210 + rnd() * 40},${170 + rnd() * 40},120,${0.12 + rnd() * 0.3})`;
    ctx.lineWidth = 2;
    const x = rnd() * 600, y = 450 + rnd() * 104, len = 8 + rnd() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  // houseboat with the flag the forger recolours
  ctx.fillStyle = '#3c2e28';
  ctx.beginPath(); ctx.moveTo(38, 492); ctx.lineTo(196, 492); ctx.lineTo(178, 520); ctx.lineTo(56, 520); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a4f38'; ctx.fillRect(66, 458, 104, 34);
  windowGrid(ctx, 76, 466, 4, 1, 16, 18, 8, 0, '#ffd98a', '#33414f', 17);
  ctx.strokeStyle = '#2c211c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(118, 458); ctx.lineTo(118, 428); ctx.stroke();
  ctx.fillStyle = A('#2e6da4', '#c0392b');
  ctx.beginPath(); ctx.moveTo(118, 428); ctx.lineTo(146, 436); ctx.lineTo(118, 446); ctx.closePath(); ctx.fill();
  // ducks (three, or four in the forgery)
  const duck = (x, y) => {
    ctx.fillStyle = '#e8e2d2';
    ctx.beginPath(); ctx.ellipse(x, y, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 12, y - 8, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e08a2e';
    ctx.beginPath(); ctx.moveTo(x + 17, y - 9); ctx.lineTo(x + 25, y - 6); ctx.lineTo(x + 17, y - 4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(220,235,240,0.5)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(x, y + 6, 20, 5, 0, 0, Math.PI); ctx.stroke();
  };
  duck(214, 512); duck(252, 522); duck(282, 506);
  if (forged) duck(238, 492);
  // bicycle against the rail (painted out by the forger)
  if (!forged) {
    ctx.strokeStyle = '#26303a'; ctx.lineWidth = 3.4;
    for (const cx of [500, 542]) { ctx.beginPath(); ctx.arc(cx, 500, 15, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath();
    ctx.moveTo(500, 500); ctx.lineTo(518, 472); ctx.lineTo(542, 500); ctx.lineTo(512, 500);
    ctx.lineTo(528, 470); ctx.moveTo(512, 466); ctx.lineTo(524, 466);
    ctx.moveTo(528, 470); ctx.lineTo(538, 460); ctx.stroke();
  }
  standingFigure(ctx, 330, 438, 0.95, '#7a3b4a', '#e8b48c', '#33414f');
  standingFigure(ctx, 356, 440, 0.9, '#3d5a73');
  varnishTexture(ctx, 101);
}

export function paintParisCafe(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#2b3358'], [0.45, '#7a5a78'], [0.72, '#e09a6a'], [1, '#8a5f52']]);
  starField(ctx, 55, 60);
  glowDisc(ctx, 84, 66, 19, '#f6ecd2', 'rgba(246,236,210,0.4)');
  if (forged) { ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.arc(492, 84, 4.2, 0, Math.PI * 2); ctx.fill(); }
  birdFlock(ctx, 56, 5, 'rgba(30,28,52,0.85)', 70);
  // Haussmann facades
  for (const [x, w, wall, seed] of [[0, 150, '#cbb59a', 61], [150, 170, '#d8c2a4', 62], [320, 150, '#c4ab8e', 63], [470, 130, '#d2bda0', 64]]) {
    ctx.fillStyle = wall; ctx.fillRect(x, 120, w, 300);
    ctx.fillStyle = '#4a4a5e';
    ctx.beginPath(); ctx.moveTo(x - 4, 122); ctx.lineTo(x + w * 0.2, 84); ctx.lineTo(x + w * 0.8, 84); ctx.lineTo(x + w + 4, 122); ctx.closePath(); ctx.fill();
    windowGrid(ctx, x + 16, 142, Math.floor(w / 42), 4, 20, 34, 20, 26, '#ffd98a', '#3a4258', seed, 0.62);
    ctx.strokeStyle = 'rgba(60,50,40,0.5)'; ctx.lineWidth = 2;
    for (let f = 0; f < 4; f++) { ctx.beginPath(); ctx.moveTo(x + 6, 196 + f * 60); ctx.lineTo(x + w - 6, 196 + f * 60); ctx.stroke(); }
  }
  paintedSign(ctx, 52, 98, 132, 40, '#3d2c46', '#f0c96a', A('CAFÉ LUMIÈRE', 'CAFE LUMIÉRE'), 19);
  // café storefront and awning
  ctx.fillStyle = '#5e3a34'; ctx.fillRect(150, 300, 330, 150);
  windowGrid(ctx, 172, 330, 4, 1, 52, 84, 18, 0, '#ffca7a', '#5a4632', 65, 0.9);
  stripedAwning(ctx, 140, 252, 350, 52, '#a63d40', '#f2e3c8', forged);
  lanternStringGlow(ctx);
  // terrace floor
  ctx.fillStyle = '#7d6a5e'; ctx.fillRect(0, 450, 600, 110);
  ctx.strokeStyle = 'rgba(50,40,34,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * 86 - 40, 560); ctx.lineTo(i * 86 + 30, 450); ctx.stroke(); }
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 478 + i * 30); ctx.lineTo(600, 478 + i * 30); ctx.stroke(); }
  // round marble tables with cups and chairs
  const table = (x, y, withCup) => {
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(x, y + 34, 44, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2e2a30'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
    ctx.fillStyle = '#f4ead8';
    ctx.beginPath(); ctx.ellipse(x, y, 46, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b09a7a'; ctx.lineWidth = 2; ctx.stroke();
    if (withCup) {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 9, y - 14, 18, 12);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x + 13, y - 8, 5, -1.2, 1.2); ctx.stroke();
      ctx.fillStyle = '#4a2c1a'; ctx.fillRect(x - 9, y - 14, 18, 4);
    }
    ctx.strokeStyle = '#8a6a48'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x - 62, y + 30); ctx.lineTo(x - 62, y - 16); ctx.lineTo(x - 40, y - 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 62, y + 30); ctx.lineTo(x + 62, y - 16); ctx.lineTo(x + 40, y - 16); ctx.stroke();
  };
  table(150, 478, true);
  table(452, 432, !forged);
  table(540, 492, true);
  // menu board with the altered price
  ctx.fillStyle = '#2e3436'; ctx.fillRect(168, 376, 56, 64);
  ctx.strokeStyle = '#c9a45c'; ctx.lineWidth = 3; ctx.strokeRect(168, 376, 56, 64);
  ctx.fillStyle = '#f2e8d2'; ctx.font = '700 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('MENU', 196, 396);
  ctx.font = '15px Georgia, serif';
  ctx.fillText(A('plat 12', 'plat 17'), 196, 420);
  // waiter with the recoloured bow tie
  standingFigure(ctx, 356, 452, 1.25, '#f0ead8', '#d99a6c', null);
  ctx.fillStyle = '#2e2a30'; ctx.fillRect(342, 452 - 62, 28, 62);
  ctx.fillStyle = A('#a63d40', '#3f7a4a');
  ctx.beginPath(); ctx.moveTo(356, 348); ctx.lineTo(342, 340); ctx.lineTo(342, 356); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(356, 348); ctx.lineTo(370, 340); ctx.lineTo(370, 356); ctx.closePath(); ctx.fill();
  standingFigure(ctx, 262, 500, 1.05, '#5e4a7a', '#e8b48c', '#a63d40');
  standingFigure(ctx, 96, 452, 1.0, '#3d5a73');
  if (!forged) sittingCat(ctx, 86, 510, 1.05, '#3a3438');
  lampPost(ctx, 536, 408, 1.12, !forged);
  lampPost(ctx, 44, 440, 1.0, true);
  varnishTexture(ctx, 102);
}

function lanternStringGlow(ctx) {
  for (const x of [196, 262, 328, 394, 452]) hangingLantern(ctx, x, 322, 0.62, '#c96a3a');
}

export function paintVictorianGreenhouse(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#bfe0d8'], [0.5, '#e6efd8'], [1, '#cfe0bc']]);
  glowDisc(ctx, 96, 70, 26, '#fff2c0', 'rgba(255,240,180,0.55)');
  softCloud(ctx, 430, 64, 1.0, 'rgba(255,255,250,0.8)');
  // glasshouse shell: arched ribs and panes
  ctx.fillStyle = 'rgba(190,224,214,0.55)';
  ctx.beginPath(); ctx.moveTo(30, 560); ctx.lineTo(30, 250);
  ctx.quadraticCurveTo(300, -60, 570, 250); ctx.lineTo(570, 560); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,96,84,0.85)'; ctx.lineWidth = 5;
  for (const t of [0, 0.18, 0.36, 0.5, 0.64, 0.82, 1]) {
    const x = 30 + t * 540;
    ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x, 250 - Math.sin(t * Math.PI) * 128); ctx.stroke();
  }
  for (const [y, inset] of [[250, 0], [196, 52], [150, 116]]) {
    ctx.beginPath(); ctx.moveTo(30 + inset, y + 60);
    ctx.quadraticCurveTo(300, y - 90, 570 - inset, y + 60); ctx.stroke();
  }
  // the pane the forger frosts over
  ctx.fillStyle = A('rgba(255,255,255,0.14)', 'rgba(238,244,238,0.92)');
  ctx.fillRect(132, 176, 76, 68);
  ctx.strokeStyle = 'rgba(70,96,84,0.8)'; ctx.lineWidth = 3; ctx.strokeRect(132, 176, 76, 68);
  paintedSign(ctx, 218, 88, 164, 44, '#33523f', '#f0e2b8', A('FERN HOUSE', 'FER HOUSE'), 21);
  clockFace(ctx, 500, 110, 27, A(4, 5));
  // finches on the beam (one extra in the forgery)
  const finch = (x, y, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.ellipse(x, y, 13, 9, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 11, y - 7, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 11, y + 2); ctx.lineTo(x - 24, y + 10); ctx.lineTo(x - 8, y + 8); ctx.closePath(); ctx.fill();
  };
  finch(226, 168, '#c96a3a'); finch(282, 158, '#5d7fa8');
  if (forged) finch(250, 146, '#a63d6a');
  if (!forged) {
    // butterfly the forger paints out
    ctx.fillStyle = '#e08ab0';
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.ellipse(430 + s * 13, 172, 14, 9, s * 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(430 + s * 10, 188, 10, 7, -s * 0.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#4a3620'; ctx.fillRect(428, 164, 4, 30);
  }
  // floor: stone slabs and planting beds
  ctx.fillStyle = '#a89a7e'; ctx.fillRect(0, 470, 600, 90);
  ctx.strokeStyle = 'rgba(80,70,52,0.45)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(i * 100, 470); ctx.lineTo(i * 100 - 30, 560); ctx.stroke(); }
  ctx.fillStyle = '#5d4a34'; ctx.fillRect(24, 430, 210, 48); ctx.fillRect(380, 430, 196, 48);
  // dense foliage decoys
  leafyTree(ctx, 66, 452, 1.15, ['#3f7a4a', '#57995c', '#2f6138', '#74b06a'], 71);
  leafyTree(ctx, 556, 456, 1.05, ['#477f4e', '#5da362', '#356b3e'], 72);
  leafyTree(ctx, 300, 448, 0.9, ['#4d8a52', '#68a866', '#3a6e40'], 73);
  // orchid whose blooms change colour
  ctx.strokeStyle = '#3f7a4a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(110, 428); ctx.quadraticCurveTo(96, 386, 110, 348); ctx.stroke();
  for (const [dx, dy] of [[0, 0], [-16, 16], [15, 20], [-8, 36], [10, 42]]) {
    ctx.fillStyle = A('#c94f8a', '#f6f0e6');
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.ellipse(110 + dx + Math.cos(a) * 8, 352 + dy + Math.sin(a) * 8, 8, 5, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f0c96a';
    ctx.beginPath(); ctx.arc(110 + dx, 352 + dy, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  // climbing rose arch
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(420, 470); ctx.quadraticCurveTo(470, 300, 524, 470); ctx.stroke();
  const rnd = seededRandom(74);
  for (let i = 0; i < 30; i++) {
    const t = rnd(), x = 420 + t * 104 + (rnd() - 0.5) * 26;
    const y = 470 - Math.sin(t * Math.PI) * 150 + (rnd() - 0.5) * 22;
    ctx.fillStyle = ['#4d8a52', '#68a866', '#3a6e40'][i % 3];
    ctx.beginPath(); ctx.arc(x, y, 9 + rnd() * 8, 0, Math.PI * 2); ctx.fill();
  }
  for (const [x, y] of [[452, 356], [470, 330], [492, 352], [436, 392], [508, 396]]) {
    ctx.fillStyle = A('#c23b4e', '#e8b93a');
    ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = shade(A('#c23b4e', '#e8b93a'), -36);
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
  }
  hangingLantern(ctx, 540, 260, 0.95, '#8a5a2e', !forged);
  hangingLantern(ctx, 64, 250, 0.85, '#5d7a5a', true);
  // fern with a missing frond
  const fronds = forged ? 7 : 8;
  ctx.strokeStyle = '#3f8a52'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  for (let i = 0; i < fronds; i++) {
    const a = -Math.PI / 2 + (i - (fronds - 1) / 2) * 0.34;
    ctx.beginPath(); ctx.moveTo(340, 470);
    ctx.quadraticCurveTo(340 + Math.cos(a) * 52, 470 + Math.sin(a) * 62,
      340 + Math.cos(a) * 86, 470 + Math.sin(a) * 74 + 26); ctx.stroke();
  }
  ctx.fillStyle = '#a85f3d';
  ctx.beginPath(); ctx.moveTo(316, 470); ctx.lineTo(364, 470); ctx.lineTo(356, 508); ctx.lineTo(324, 508); ctx.closePath(); ctx.fill();
  // watering can (shrunk by the forger)
  const canScale = A(1, 0.62);
  ctx.save(); ctx.translate(210, 492); ctx.scale(canScale, canScale);
  ctx.fillStyle = '#5d7fa8'; ctx.fillRect(-24, -26, 48, 36);
  ctx.strokeStyle = '#5d7fa8'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-24, -8); ctx.lineTo(-52, -30); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -28, 18, Math.PI, 0); ctx.stroke();
  ctx.restore();
  // banded terracotta pot
  ctx.fillStyle = '#b06844';
  ctx.beginPath(); ctx.moveTo(492, 462); ctx.lineTo(548, 462); ctx.lineTo(540, 520); ctx.lineTo(500, 520); ctx.closePath(); ctx.fill();
  if (!forged) { ctx.fillStyle = '#f0e2b8'; ctx.fillRect(496, 482, 48, 9); }
  leafyTree(ctx, 520, 466, 0.55, ['#57995c', '#74b06a', '#3f7a4a'], 75);
  if (!forged) sittingCat(ctx, 86, 528, 1.0, '#8a6a4a');
  // bench (shifted by the forger)
  const benchX = A(360, 322);
  ctx.fillStyle = '#6d4f34';
  ctx.fillRect(benchX - 62, 496, 124, 10); ctx.fillRect(benchX - 62, 474, 124, 9);
  ctx.fillRect(benchX - 56, 506, 9, 30); ctx.fillRect(benchX + 47, 506, 9, 30);
  ctx.fillRect(benchX - 56, 474, 8, 32); ctx.fillRect(benchX + 48, 474, 8, 32);
  varnishTexture(ctx, 103);
}
