// Hand-painted far-flung galleries: New York rooftop, Sahara, Arctic station.
import {
  paintSky, glowDisc, softCloud, birdFlock, starField, windowGrid, lampPost,
  standingFigure, sittingCat, paintedSign, clockFace, varnishTexture, shade,
  seededRandom, leafyTree,
} from './painter-helpers.js';

const alt = (forged) => (original, forgery) => (forged ? forgery : original);

export function paintNewYorkRooftop(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#232c52'], [0.5, '#5e5a86'], [0.78, '#c97a5e'], [1, '#7a5a52']]);
  starField(ctx, 301, 90);
  glowDisc(ctx, A(540, 498), 70, 23, '#f6ecd2', 'rgba(246,236,210,0.42)');
  softCloud(ctx, 180, 84, 1.0, 'rgba(90,84,130,0.75)');
  // skyline layers
  const skyline = (base, colour, seed, litRatio) => {
    const rnd = seededRandom(seed);
    let x = -10;
    while (x < 610) {
      const w = 44 + rnd() * 52, h = 120 + rnd() * 190;
      ctx.fillStyle = colour; ctx.fillRect(x, base - h, w, h);
      windowGrid(ctx, x + 7, base - h + 12, Math.max(1, Math.floor(w / 20)),
        Math.max(2, Math.floor(h / 34)), 9, 13, 10, 20, '#ffd98a', 'rgba(40,44,70,0.9)',
        seed + Math.floor(x), litRatio);
      x += w + 6;
    }
  };
  skyline(470, '#3c4468', 302, 0.4);
  skyline(500, '#2e3450', 303, 0.55);
  // clock tower and HOTEL sign
  ctx.fillStyle = '#4c4460'; ctx.fillRect(56, 120, 56, 330);
  ctx.fillStyle = '#33304a';
  ctx.beginPath(); ctx.moveTo(50, 124); ctx.lineTo(84, 74); ctx.lineTo(118, 124); ctx.closePath(); ctx.fill();
  clockFace(ctx, 84, 158, 24, A(8, 9));
  ctx.fillStyle = '#3a3450'; ctx.fillRect(378, 96, 104, 330);
  windowGrid(ctx, 392, 210, 3, 6, 16, 24, 14, 24, '#ffd98a', '#2c3048', 304, 0.6);
  paintedSign(ctx, 376, 122, 108, 56, '#2e2440', '#ff9a5e', A('HOTEL', 'HOTE'), 30);
  // one window the forger darkens
  ctx.fillStyle = A('#ffdf96', '#232840'); ctx.fillRect(511, 316, 18, 28);
  ctx.strokeStyle = 'rgba(20,22,40,0.7)'; ctx.lineWidth = 2; ctx.strokeRect(511, 316, 18, 28);
  ctx.fillStyle = '#38324e'; ctx.fillRect(492, 250, 108, 200);
  ctx.fillStyle = A('#ffdf96', '#232840'); ctx.fillRect(511, 316, 18, 28);
  windowGrid(ctx, 504, 268, 3, 2, 16, 24, 16, 24, '#ffd98a', '#2c3048', 305, 0.7);
  // antenna, crossbar removed
  ctx.strokeStyle = '#1e2238'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(356, 210); ctx.lineTo(356, 66); ctx.stroke();
  ctx.lineWidth = 3;
  for (const [y, half] of [[86, 26], [112, 20], [140, 15]]) {
    if (forged && y === 86) continue;
    ctx.beginPath(); ctx.moveTo(356 - half, y); ctx.lineTo(356 + half, y); ctx.stroke();
  }
  glowDisc(ctx, 356, 62, 5, '#ff6a5e', 'rgba(255,90,80,0.5)');
  // foreground rooftop
  ctx.fillStyle = '#5e4a44'; ctx.fillRect(0, 452, 600, 108);
  ctx.fillStyle = '#6e584e'; ctx.fillRect(0, 452, 600, 12);
  ctx.strokeStyle = 'rgba(40,30,28,0.45)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(i * 96, 464); ctx.lineTo(i * 96 - 26, 560); ctx.stroke(); }
  // water tower, recoloured silver
  ctx.strokeStyle = '#3a2e2a'; ctx.lineWidth = 6;
  for (const [x0, x1] of [[84, 96], [156, 144]]) {
    ctx.beginPath(); ctx.moveTo(x0, 452); ctx.lineTo(x1, 300); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(88, 390); ctx.lineTo(152, 340); ctx.moveTo(152, 390); ctx.lineTo(88, 340); ctx.stroke();
  const tank = ctx.createLinearGradient(72, 0, 168, 0);
  tank.addColorStop(0, shade(A('#8a5f42', '#aab4bc'), -30));
  tank.addColorStop(0.5, A('#a3744e', '#d4dce2'));
  tank.addColorStop(1, shade(A('#8a5f42', '#aab4bc'), -36));
  ctx.fillStyle = tank; ctx.fillRect(72, 196, 96, 108);
  ctx.strokeStyle = 'rgba(50,36,26,0.55)'; ctx.lineWidth = 2.4;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(72 + i * 16, 196); ctx.lineTo(72 + i * 16, 304); ctx.stroke(); }
  ctx.fillStyle = shade(A('#8a5f42', '#aab4bc'), -44);
  ctx.beginPath(); ctx.moveTo(64, 198); ctx.lineTo(120, 152); ctx.lineTo(176, 198); ctx.closePath(); ctx.fill();
  // laundry line, sheet recoloured
  ctx.strokeStyle = 'rgba(240,235,225,0.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(150, 300); ctx.quadraticCurveTo(260, 336, 378, 302); ctx.stroke();
  const sheet = (x, y, w, h, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y + 10, x + w, y);
    ctx.lineTo(x + w - 4, y + h); ctx.quadraticCurveTo(x + w / 2, y + h - 8, x + 4, y + h);
    ctx.closePath(); ctx.fill();
  };
  sheet(176, 312, 52, 62, '#e8e2d2');
  sheet(238, 320, 58, 70, A('#f4f0e6', '#e8c93a'));
  sheet(306, 314, 44, 54, '#b8c8d8');
  // planter with tomatoes (painted out)
  if (!forged) {
    ctx.fillStyle = '#7a4a34'; ctx.fillRect(388, 458, 64, 30);
    leafyTree(ctx, 420, 462, 0.52, ['#4d8a52', '#68a866', '#3a6e40'], 306);
    ctx.fillStyle = '#c23b2e';
    for (const [x, y] of [[402, 424], [428, 414], [444, 434]]) {
      ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
    }
  }
  // pigeons on the ledge
  const pigeon = (x, y) => {
    ctx.fillStyle = '#8a93a8';
    ctx.beginPath(); ctx.ellipse(x, y, 14, 9, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 12, y - 8, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5d8a7a';
    ctx.beginPath(); ctx.ellipse(x + 6, y - 4, 7, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c96a5e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 2, y + 8); ctx.lineTo(x - 2, y + 14); ctx.moveTo(x + 4, y + 8); ctx.lineTo(x + 4, y + 14); ctx.stroke();
  };
  pigeon(268, 486); pigeon(332, 492);
  if (forged) pigeon(300, 478);
  sittingCat(ctx, 96, 526, 1.0, '#2e2a30');
  standingFigure(ctx, 520, 536, 1.05, '#7a3b4a', '#e8b48c', '#2e3450');
  lampPost(ctx, 206, 540, 0.9, true);
  // street below with the recoloured taxi
  ctx.fillStyle = '#2c2c38'; ctx.fillRect(0, 536, 600, 24);
  ctx.fillStyle = A('#e8b93a', '#2e9a9e');
  ctx.fillRect(448, 506, 76, 20);
  ctx.beginPath(); ctx.moveTo(462, 506); ctx.lineTo(474, 492); ctx.lineTo(504, 492); ctx.lineTo(514, 506); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#cfe4ee'; ctx.fillRect(476, 495, 26, 10);
  ctx.fillStyle = '#1c1c24';
  for (const cx of [464, 508]) { ctx.beginPath(); ctx.arc(cx, 528, 8, 0, Math.PI * 2); ctx.fill(); }
  varnishTexture(ctx, 106);
}

export function paintSaharaCaravan(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#3a3260'], [0.42, '#a85a6e'], [0.68, '#e89a5e'], [1, '#d8a868']]);
  starField(ctx, 401, 70);
  if (forged) { ctx.fillStyle = '#fff6d6'; ctx.beginPath(); ctx.arc(420, 90, 4.4, 0, Math.PI * 2); ctx.fill(); }
  glowDisc(ctx, 96, 96, A(38, 24), '#ffb45e', 'rgba(255,170,90,0.6)');
  softCloud(ctx, 330, 84, 1.1, 'rgba(240,190,170,0.55)');
  if (!forged) birdFlock(ctx, 402, 1, '#3a2c44', 2);
  if (!forged) {
    ctx.strokeStyle = '#3a2c44'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(288, 150); ctx.quadraticCurveTo(294, 142, 300, 149);
    ctx.quadraticCurveTo(306, 142, 313, 150); ctx.stroke();
  }
  birdFlock(ctx, 403, 6, 'rgba(58,44,68,0.75)', 70);
  // dune layers, one crest shifted
  const dune = (base, amp, colour, phase) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, 560); ctx.lineTo(0, base);
    for (let x = 0; x <= 600; x += 30) ctx.lineTo(x, base - Math.sin((x / 600) * Math.PI * 1.6 + phase) * amp);
    ctx.lineTo(600, 560); ctx.closePath(); ctx.fill();
  };
  dune(330, 52, '#c98a58', 0.4);
  dune(408, 44, '#d89e62', 1.7);
  dune(A(500, 500), A(36, 36), '#e8b878', A(3.1, 3.85));
  const rnd = seededRandom(404);
  ctx.strokeStyle = 'rgba(160,105,55,0.4)'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 600, y = 380 + rnd() * 170;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 26, y - 6, x + 54, y); ctx.stroke();
  }
  // tent with a stripe removed
  ctx.fillStyle = '#8a4a3e';
  ctx.beginPath(); ctx.moveTo(52, 440); ctx.lineTo(130, 330); ctx.lineTo(208, 440); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a85f4a';
  ctx.beginPath(); ctx.moveTo(130, 330); ctx.lineTo(208, 440); ctx.lineTo(130, 440); ctx.closePath(); ctx.fill();
  if (!forged) {
    ctx.strokeStyle = '#f0d8a8'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(88, 392); ctx.lineTo(172, 392); ctx.stroke();
  }
  ctx.fillStyle = '#3a2620';
  ctx.beginPath(); ctx.moveTo(112, 440); ctx.lineTo(130, 386); ctx.lineTo(148, 440); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5e3f2a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(130, 330); ctx.lineTo(130, 306); ctx.stroke();
  // oasis palms, one frond missing
  const palm = (x, y, scale, fronds) => {
    ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 8 * scale; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 14 * scale, y - 80 * scale, x + 30 * scale, y - 138 * scale); ctx.stroke();
    ctx.strokeStyle = '#4d8a52'; ctx.lineWidth = 5 * scale;
    for (let i = 0; i < fronds; i++) {
      const a = -Math.PI * 0.92 + (i / Math.max(1, fronds - 1)) * Math.PI * 0.95;
      ctx.beginPath(); ctx.moveTo(x + 30 * scale, y - 138 * scale);
      ctx.quadraticCurveTo(x + 30 * scale + Math.cos(a) * 56 * scale, y - 138 * scale + Math.sin(a) * 40 * scale - 18 * scale,
        x + 30 * scale + Math.cos(a) * 88 * scale, y - 138 * scale + Math.sin(a) * 52 * scale + 26 * scale);
      ctx.stroke();
    }
    ctx.fillStyle = '#c98a3a';
    for (const dx of [-8, 6]) { ctx.beginPath(); ctx.arc(x + 30 * scale + dx * scale, y - 128 * scale, 6 * scale, 0, Math.PI * 2); ctx.fill(); }
  };
  palm(470, 452, 1.05, forged ? 6 : 7);
  palm(548, 470, 0.8, 7);
  palm(404, 478, 0.66, 6);
  // oasis pool, shrunk
  const poolR = A(74, 44);
  const pool = ctx.createRadialGradient(500, 500, 6, 500, 500, poolR);
  pool.addColorStop(0, '#7fc4c8'); pool.addColorStop(1, '#3d7a8c');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(500, 508, poolR, poolR * 0.34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(240,252,252,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(500, 508, poolR * 0.66, poolR * 0.2, 0, 0, Math.PI); ctx.stroke();
  // camels
  const camel = (x, y, scale, saddle) => {
    ctx.fillStyle = '#c99a62';
    ctx.beginPath(); ctx.ellipse(x, y - 52 * scale, 52 * scale, 26 * scale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x - 8 * scale, y - 80 * scale, 20 * scale, 15 * scale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c99a62'; ctx.lineWidth = 13 * scale; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + 42 * scale, y - 62 * scale);
    ctx.quadraticCurveTo(x + 66 * scale, y - 96 * scale, x + 74 * scale, y - 118 * scale); ctx.stroke();
    ctx.fillStyle = '#c99a62';
    ctx.beginPath(); ctx.ellipse(x + 82 * scale, y - 120 * scale, 15 * scale, 9 * scale, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b88952'; ctx.lineWidth = 8 * scale;
    for (const [lx, bend] of [[-36, 6], [-16, -5], [24, 5], [42, -6]]) {
      ctx.beginPath(); ctx.moveTo(x + lx * scale, y - 34 * scale);
      ctx.lineTo(x + (lx + bend) * scale, y - 14 * scale);
      ctx.lineTo(x + lx * scale, y); ctx.stroke();
    }
    ctx.fillStyle = saddle;
    ctx.fillRect(x - 26 * scale, y - 98 * scale, 40 * scale, 22 * scale);
    ctx.strokeStyle = '#f0d8a8'; ctx.lineWidth = 2.4 * scale;
    ctx.strokeRect(x - 26 * scale, y - 98 * scale, 40 * scale, 22 * scale);
    ctx.fillStyle = '#3a2620';
    ctx.beginPath(); ctx.arc(x + 86 * scale, y - 124 * scale, 2.4 * scale, 0, Math.PI * 2); ctx.fill();
  };
  camel(196, 486, 0.82, '#7a4a6e');
  camel(300, 500, 1.0, A('#c23b4e', '#33527a'));
  // guide in recoloured robe, caravan flag
  standingFigure(ctx, 356, 452, 1.15, A('#f0e6d2', '#3f7a4a'), '#8a5a3a', '#f0e6d2');
  ctx.strokeStyle = '#5e3f2a'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(520, 470); ctx.lineTo(520, 398); ctx.stroke();
  ctx.fillStyle = A('#c23b4e', '#26221f');
  ctx.beginPath(); ctx.moveTo(520, 398); ctx.lineTo(554, 408); ctx.lineTo(520, 420); ctx.closePath(); ctx.fill();
  if (!forged) {
    ctx.fillStyle = '#a85f3d';
    ctx.beginPath(); ctx.ellipse(430, 506, 15, 19, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(424, 478, 12, 14);
    ctx.strokeStyle = '#7a4226'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(416, 500); ctx.quadraticCurveTo(430, 492, 444, 500); ctx.stroke();
  }
  standingFigure(ctx, 96, 512, 0.95, '#6e3a5e', '#8a5a3a', '#f0e6d2');
  varnishTexture(ctx, 107);
}

export function paintArcticStation(ctx, forged) {
  const A = alt(forged);
  paintSky(ctx, [[0, '#101c3e'], [0.55, '#2c4470'], [1, '#7d9ab8']]);
  starField(ctx, 501, 150);
  glowDisc(ctx, A(84, 128), 84, 24, '#f6ecd2', 'rgba(246,236,210,0.45)');
  // aurora ribbons, one band recoloured
  const aurora = (baseY, colour, phase) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.moveTo(0, baseY);
    for (let x = 0; x <= 600; x += 24) ctx.lineTo(x, baseY - Math.sin(x / 95 + phase) * 34);
    for (let x = 600; x >= 0; x -= 24) ctx.lineTo(x, baseY + 58 - Math.sin(x / 95 + phase) * 34);
    ctx.closePath(); ctx.fill();
  };
  aurora(96, A('rgba(90,230,170,0.34)', 'rgba(190,120,255,0.38)'), 0.6);
  aurora(150, 'rgba(90,190,230,0.26)', 2.2);
  aurora(58, 'rgba(140,255,205,0.2)', 4.0);
  // distant ice mountains
  ctx.fillStyle = '#a8c4dc';
  ctx.beginPath(); ctx.moveTo(0, 380); ctx.lineTo(120, 250); ctx.lineTo(240, 380); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96b4d0';
  ctx.beginPath(); ctx.moveTo(330, 390); ctx.lineTo(470, 240); ctx.lineTo(600, 390); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#eef6fc';
  ctx.beginPath(); ctx.moveTo(96, 282); ctx.lineTo(120, 250); ctx.lineTo(146, 284); ctx.lineTo(128, 276); ctx.lineTo(112, 288); ctx.closePath(); ctx.fill();
  // iceberg, grown by the forger
  const berg = A(1, 1.45);
  ctx.save(); ctx.translate(520, 452); ctx.scale(berg, berg);
  ctx.fillStyle = '#cfe6f4';
  ctx.beginPath(); ctx.moveTo(-52, 26); ctx.lineTo(-30, -34); ctx.lineTo(6, -52); ctx.lineTo(38, -18); ctx.lineTo(54, 26); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a8cfe8';
  ctx.beginPath(); ctx.moveTo(6, -52); ctx.lineTo(38, -18); ctx.lineTo(54, 26); ctx.lineTo(6, 26); ctx.closePath(); ctx.fill();
  ctx.restore();
  // snowfield
  const snow = ctx.createLinearGradient(0, 400, 0, 560);
  snow.addColorStop(0, '#e8f2fa'); snow.addColorStop(1, '#bcd4e8');
  ctx.fillStyle = snow; ctx.fillRect(0, 404, 600, 156);
  const rnd = seededRandom(502);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 160; i++) ctx.fillRect(rnd() * 600, rnd() * 560, 2.2, 2.2);
  // research station on stilts
  ctx.strokeStyle = '#5e4632'; ctx.lineWidth = 7;
  for (const x of [216, 268, 340, 392]) { ctx.beginPath(); ctx.moveTo(x, 452); ctx.lineTo(x, 398); ctx.stroke(); }
  ctx.fillStyle = '#c2543a'; ctx.fillRect(196, 300, 216, 102);
  ctx.fillStyle = shade('#c2543a', -26); ctx.fillRect(196, 300, 216, 14);
  ctx.fillStyle = '#eef6fc';
  ctx.beginPath(); ctx.moveTo(186, 304); ctx.lineTo(304, 262); ctx.lineTo(422, 304); ctx.closePath(); ctx.fill();
  windowGrid(ctx, 216, 330, 2, 1, 34, 42, 20, 0, '#ffd98a', '#4a5a6e', 503, 0.9);
  ctx.fillStyle = A('#ffdf96', '#3c4a5c'); ctx.fillRect(283, 319, 34, 42);
  ctx.strokeStyle = 'rgba(70,40,26,0.65)'; ctx.lineWidth = 2.4; ctx.strokeRect(283, 319, 34, 42);
  ctx.fillStyle = '#5e3428'; ctx.fillRect(352, 326, 40, 76);
  glowDisc(ctx, 372, 340, 4, '#f0c96a', 'rgba(240,201,106,0.4)');
  // porch lamp
  lampPost(ctx, 470, 438, 1.0, !forged);
  // dish antenna (removed)
  if (!forged) {
    ctx.strokeStyle = '#d8e4ee'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(500, 300); ctx.lineTo(500, 238); ctx.stroke();
    ctx.fillStyle = '#e8f0f6';
    ctx.beginPath(); ctx.ellipse(500, 218, 36, 20, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#9ab4c8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(500, 218); ctx.lineTo(524, 196); ctx.stroke();
  }
  // flag with flipped letter
  ctx.strokeStyle = '#8a94a0'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(120, 452); ctx.lineTo(120, 268); ctx.stroke();
  ctx.fillStyle = '#2e6da4'; ctx.fillRect(120, 268, 58, 38);
  ctx.fillStyle = '#ffffff'; ctx.font = '700 26px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(A('N', 'И'), 149, 297);
  // thermometer sign
  paintedSign(ctx, 172, 396, 76, 48, '#eef2f4', '#2c4470', A('-37°', '-31°'), 24);
  ctx.strokeStyle = '#5e4632'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(210, 444); ctx.lineTo(210, 478); ctx.stroke();
  // researcher in recoloured coat
  standingFigure(ctx, 380, 486, 1.2, A('#c23b4e', '#e07a2e'), '#e8b48c', '#f0e6d2');
  standingFigure(ctx, 150, 496, 1.05, '#33527a', '#c98a5e', '#e8b93a');
  // sled with dogs (one missing)
  ctx.strokeStyle = '#7a4a2c'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(392, 512); ctx.lineTo(512, 512);
  ctx.quadraticCurveTo(534, 512, 530, 496); ctx.stroke();
  ctx.fillStyle = '#9a6a42'; ctx.fillRect(404, 484, 84, 24);
  ctx.fillStyle = '#c2543a'; ctx.fillRect(420, 464, 48, 22);
  const dog = (x, y, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.ellipse(x, y, 19, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 19, y - 9, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 13, y - 15); ctx.lineTo(x + 17, y - 24); ctx.lineTo(x + 21, y - 15); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = colour; ctx.lineWidth = 5;
    for (const lx of [-12, -4, 9, 16]) { ctx.beginPath(); ctx.moveTo(x + lx, y + 7); ctx.lineTo(x + lx, y + 20); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x - 18, y - 4); ctx.quadraticCurveTo(x - 28, y - 14, x - 24, y - 22); ctx.stroke();
  };
  dog(548, 486, '#e8e2d2'); dog(500, 462, '#8a7a68');
  if (!forged) dog(440, 470, '#4a4238');
  // penguins (extra one)
  const penguin = (x, y, scale) => {
    ctx.fillStyle = '#2c3444';
    ctx.beginPath(); ctx.ellipse(x, y - 20 * scale, 13 * scale, 21 * scale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4f8fc';
    ctx.beginPath(); ctx.ellipse(x, y - 16 * scale, 8 * scale, 15 * scale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e89a3a';
    ctx.beginPath(); ctx.moveTo(x - 4 * scale, y - 36 * scale); ctx.lineTo(x + 5 * scale, y - 36 * scale); ctx.lineTo(x, y - 31 * scale); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x - 7 * scale, y, 6 * scale, 2.6 * scale, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 7 * scale, y, 6 * scale, 2.6 * scale, 0, 0, Math.PI * 2); ctx.fill();
  };
  penguin(64, 520, 1.0); penguin(128, 534, 0.82);
  if (forged) penguin(96, 490, 0.9);
  // supply crates (one missing)
  const crate = (x, y) => {
    ctx.fillStyle = '#9a7448'; ctx.fillRect(x, y, 46, 36);
    ctx.strokeStyle = '#6d4f30'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 46, 36);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 46, y + 36); ctx.moveTo(x + 46, y); ctx.lineTo(x, y + 36); ctx.stroke();
  };
  crate(142, 502); crate(196, 510);
  if (!forged) crate(170, 468);
  varnishTexture(ctx, 108);
}
