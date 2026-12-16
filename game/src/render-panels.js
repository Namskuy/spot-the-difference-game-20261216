// Panel rendering: scene dispatch, the UV restorer's lamp, kintsugi markers.
import { paintAmsterdamCanal, paintParisCafe, paintVictorianGreenhouse } from './scenes-europe.js';
import { paintKyotoTeaGarden, paintIstanbulBazaar } from './scenes-asia.js';
import { paintNewYorkRooftop, paintSaharaCaravan, paintArcticStation } from './scenes-wild.js';
import {
  paintSky, glowDisc, softCloud, leafyTree, gabledHouse, lampPost, hangingLantern,
  sittingCat, paintedSign, amphora, standingFigure, varnishTexture, shade,
} from './painter-helpers.js';

const PAINTERS = {
  amsterdam: paintAmsterdamCanal,
  kyoto: paintKyotoTeaGarden,
  paris: paintParisCafe,
  istanbul: paintIstanbulBazaar,
  newyork: paintNewYorkRooftop,
  sahara: paintSaharaCaravan,
  arctic: paintArcticStation,
  greenhouse: paintVictorianGreenhouse,
};

export function paintGalleryPanel(ctx, galleryId, forged) {
  PAINTERS[galleryId](ctx, forged);
}

export function paintEndlessPanel(ctx, scene, forged) {
  paintSky(ctx, [[0, scene.palette.sky[0]], [0.55, scene.palette.sky[1]], [1, scene.palette.sky[2]]]);
  glowDisc(ctx, 512, 78, 26, '#ffe9bc', 'rgba(255,220,150,0.45)');
  ctx.fillStyle = scene.palette.hill;
  ctx.beginPath(); ctx.moveTo(0, 380);
  ctx.quadraticCurveTo(160, 250, 320, 360);
  ctx.quadraticCurveTo(470, 450, 600, 330);
  ctx.lineTo(600, 560); ctx.lineTo(0, 560); ctx.closePath(); ctx.fill();
  ctx.fillStyle = scene.palette.ground;
  ctx.fillRect(0, 440, 600, 120);
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 462 + i * 18); ctx.lineTo(600, 462 + i * 18); ctx.stroke(); }
  const diffByObject = new Map(scene.diffs.map((diff) => [diff.objectId, diff]));
  const sorted = [...scene.objects].sort((a, b) => a.y - b.y);
  for (const object of sorted) {
    const diff = forged ? diffByObject.get(object.id) : null;
    if (diff && diff.kind === 'missing') continue;
    const colour = diff && diff.kind === 'colour' ? diff.forgedColour : object.colour;
    const scale = object.scale * (diff && diff.kind === 'size' ? 0.58 : 1);
    const lit = !(diff && diff.kind === 'state');
    const word = diff && diff.kind === 'text' ? diff.forgedWord : object.word;
    paintEndlessObject(ctx, object, colour, scale, lit, word);
  }
  varnishTexture(ctx, scene.seed * 7 + scene.level);
}

function paintEndlessObject(ctx, object, colour, scale, lit, word) {
  const { x, y } = object;
  switch (object.kind) {
    case 'tree': leafyTree(ctx, x, y, scale, [colour, shade(colour, 26), shade(colour, -26)], object.seed); break;
    case 'house': gabledHouse(ctx, x - 36 * scale, y - 108 * scale, 72 * scale, 108 * scale, colour, shade(colour, -52), object.seed); break;
    case 'lamp': lampPost(ctx, x, y, scale, lit); break;
    case 'lantern': hangingLantern(ctx, x, y, scale, colour, lit); break;
    case 'cat': sittingCat(ctx, x, y, scale * 1.15, colour); break;
    case 'sign': paintedSign(ctx, x - 38 * scale, y - 62 * scale, 76 * scale, 40 * scale, colour, '#fdf3d8', word, 22 * scale); break;
    case 'amphora': amphora(ctx, x, y, scale * 1.25, colour); break;
    case 'figure': standingFigure(ctx, x, y, scale * 1.15, colour, '#e8b48c', shade(colour, -40)); break;
    case 'cloud': softCloud(ctx, x, y, scale, lit ? 'rgba(252,244,230,0.85)' : 'rgba(120,118,140,0.85)'); break;
    case 'boat': {
      ctx.fillStyle = shade(colour, -30);
      ctx.beginPath(); ctx.moveTo(x - 44 * scale, y); ctx.lineTo(x + 44 * scale, y);
      ctx.lineTo(x + 30 * scale, y + 18 * scale); ctx.lineTo(x - 30 * scale, y + 18 * scale); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4a3620'; ctx.lineWidth = 3 * scale;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 62 * scale); ctx.stroke();
      ctx.fillStyle = colour;
      ctx.beginPath(); ctx.moveTo(x, y - 62 * scale); ctx.lineTo(x + 34 * scale, y - 8 * scale); ctx.lineTo(x, y - 8 * scale); ctx.closePath(); ctx.fill();
      break;
    }
    default: break;
  }
}

// The twist: a UV lamp glow mirrored on both panels at the same coordinates.
export function paintUvLamp(ctx, x, y, strength = 1) {
  const radius = 138;
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, `rgba(190,150,255,${0.46 * strength})`);
  g.addColorStop(0.55, `rgba(140,110,255,${0.22 * strength})`);
  g.addColorStop(1, 'rgba(120,90,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = `rgba(220,195,255,${0.75 * strength})`;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = `rgba(255,240,255,${0.9 * strength})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y);
  ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14);
  ctx.stroke();
}

// A found forgery "heals": gold kintsugi ring, crackle veins, RESTORED stamp.
export function paintKintsugiMarker(ctx, diff, ageMs = 9999) {
  const pop = Math.min(1, ageMs / 320);
  const radius = diff.r * (0.72 + 0.28 * pop);
  ctx.save();
  ctx.strokeStyle = 'rgba(60,38,8,0.55)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2); ctx.stroke();
  const gold = ctx.createLinearGradient(diff.x - radius, diff.y - radius, diff.x + radius, diff.y + radius);
  gold.addColorStop(0, '#f6d878'); gold.addColorStop(0.5, '#d8a83a'); gold.addColorStop(1, '#f2e2a0');
  ctx.strokeStyle = gold;
  ctx.lineWidth = 4.6;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(246,216,120,0.85)';
  ctx.lineWidth = 1.8;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + diff.x * 0.01;
    ctx.beginPath();
    ctx.moveTo(diff.x + Math.cos(a) * radius, diff.y + Math.sin(a) * radius);
    ctx.lineTo(diff.x + Math.cos(a + 0.22) * radius * 1.34, diff.y + Math.sin(a + 0.22) * radius * 1.34);
    ctx.lineTo(diff.x + Math.cos(a + 0.1) * radius * 1.58, diff.y + Math.sin(a + 0.1) * radius * 1.58);
    ctx.stroke();
  }
  ctx.translate(diff.x, diff.y + radius + 13);
  ctx.rotate(-0.06);
  ctx.font = '800 13px Georgia, serif';
  ctx.textAlign = 'center';
  const label = 'RESTORED';
  const w = ctx.measureText(label).width + 14;
  ctx.fillStyle = 'rgba(46,32,10,0.82)';
  ctx.fillRect(-w / 2, -11, w, 20);
  ctx.strokeStyle = '#d8a83a'; ctx.lineWidth = 1.6; ctx.strokeRect(-w / 2, -11, w, 20);
  ctx.fillStyle = '#f6d878';
  ctx.fillText(label, 0, 3);
  ctx.restore();
}

export function paintHintPulse(ctx, diff, nowMs) {
  const phase = (nowMs % 1100) / 1100;
  ctx.strokeStyle = `rgba(255,240,180,${0.95 - phase * 0.75})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(diff.x, diff.y, 26 + phase * 58, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,180,0.9)';
  ctx.setLineDash([6, 7]);
  ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r + 8, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}

export function paintWrongMark(ctx, x, y, ageMs) {
  const alpha = Math.max(0, 1 - ageMs / 650);
  ctx.strokeStyle = `rgba(230,60,50,${alpha})`;
  ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 16); ctx.lineTo(x + 16, y + 16);
  ctx.moveTo(x + 16, y - 16); ctx.lineTo(x - 16, y + 16);
  ctx.stroke();
}

export function paintUnfoundReveal(ctx, diff, nowMs) {
  const pulse = 0.65 + 0.35 * Math.sin(nowMs / 240);
  ctx.strokeStyle = `rgba(255,90,80,${pulse})`;
  ctx.lineWidth = 4;
  ctx.setLineDash([9, 7]);
  ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
}
