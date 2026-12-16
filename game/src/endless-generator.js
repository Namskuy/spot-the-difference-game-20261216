// Endless Forgery: a seeded procedural scene generator. The same seed always
// composes the same dense scene and the same forgeries, so hunts are shareable.
import { seededRandom } from './painter-helpers.js';

const PALETTES = [
  { name: 'Ember Dusk', sky: ['#3a2c52', '#a85a6e', '#e89a5e'], ground: '#6e4a3a', hill: '#7a5468' },
  { name: 'Lagoon Morning', sky: ['#2e5a72', '#7db8b0', '#e8e0b8'], ground: '#5d7a52', hill: '#4c7a72' },
  { name: 'Violet Night Market', sky: ['#221c44', '#5e4478', '#c97a5e'], ground: '#4a3650', hill: '#3c3058' },
  { name: 'Saffron Noon', sky: ['#7db8d8', '#cfe0d8', '#f6e2ae'], ground: '#a88a58', hill: '#8aa878' },
  { name: 'Rosewood Rain', sky: ['#3c4458', '#8a7a8a', '#d8b8a8'], ground: '#5e5248', hill: '#5a6274' },
];
const OBJECT_KINDS = ['tree', 'house', 'lamp', 'lantern', 'cat', 'sign', 'amphora', 'figure', 'cloud', 'boat'];
const OBJECT_COLOURS = ['#c23b4e', '#e8b93a', '#2e8a7a', '#7a4a9e', '#e07a2e', '#33527a', '#c94f8a', '#4d8a52'];
const SIGN_WORDS = ['TEA', 'ART', 'OLD', 'NEW', 'INN', 'PIE', 'ZOO', 'ELM'];

export function generateEndlessScene(seed, level = 1) {
  const rnd = seededRandom(seed * 2654435761 + level * 97);
  const palette = PALETTES[Math.floor(rnd() * PALETTES.length)];
  const objectCount = 26 + Math.min(14, level * 2);
  const objects = [];
  let guard = 0;
  while (objects.length < objectCount && guard < 600) {
    guard += 1;
    const kind = OBJECT_KINDS[Math.floor(rnd() * OBJECT_KINDS.length)];
    const skyKind = kind === 'cloud' || kind === 'lantern';
    const x = 46 + rnd() * 508;
    const y = skyKind ? 60 + rnd() * 170 : 300 + rnd() * 216;
    if (objects.some((o) => Math.hypot(o.x - x, o.y - y) < 58)) continue;
    objects.push({
      id: `obj-${objects.length}`,
      kind, x: Math.round(x), y: Math.round(y),
      scale: 0.72 + rnd() * 0.55,
      colour: OBJECT_COLOURS[Math.floor(rnd() * OBJECT_COLOURS.length)],
      word: SIGN_WORDS[Math.floor(rnd() * SIGN_WORDS.length)],
      seed: Math.floor(rnd() * 100000),
    });
  }
  const diffCount = Math.min(12, 5 + level);
  const shuffled = [...objects].sort(() => rnd() - 0.5);
  const tricks = ['colour', 'missing', 'size', 'state', 'text'];
  const diffs = shuffled.slice(0, diffCount).map((object, i) => ({
    id: `endless-${object.id}`,
    objectId: object.id,
    x: object.x, y: object.y - 26, r: 40,
    kind: tricks[i % tricks.length],
    label: `${object.kind} forgery (${tricks[i % tricks.length]})`,
    forgedColour: OBJECT_COLOURS[(OBJECT_COLOURS.indexOf(object.colour) + 3) % OBJECT_COLOURS.length],
    forgedWord: object.word.split('').reverse().join(''),
  }));
  return {
    seed, level, palette, objects, diffs,
    title: `Endless Forgery · ${palette.name}`,
    time: 150 + level * 15,
  };
}
