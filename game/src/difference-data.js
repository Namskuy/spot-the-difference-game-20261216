// Gallery catalogue: eight hand-painted scenes, 77 differences in all.
// Coordinates live in panel space (600 x 560). kind names the forgery trick used.
export const PANEL_W = 600;
export const PANEL_H = 560;

const d = (id, x, y, r, kind, label) => ({ id, x, y, r, kind, label });

export const GALLERIES = [
  { id: 'amsterdam', title: 'Amsterdam Canal', artist: 'attrib. Vermeer-school, 1672', time: 150, diffs: [
    d('ams-boat-flag', 118, 452, 34, 'colour', 'houseboat flag turns crimson'),
    d('ams-window', 452, 178, 30, 'state', 'one gable window goes dark'),
    d('ams-bike', 520, 486, 36, 'missing', 'bicycle vanishes from the rail'),
    d('ams-clock', 300, 96, 34, 'number', 'tower clock gains an hour'),
    d('ams-ducks', 238, 512, 38, 'count', 'a fourth duck joins the canal'),
    d('ams-sign', 92, 300, 36, 'text', 'bakery sign loses a letter'),
  ]},
  { id: 'kyoto', title: 'Kyoto Tea Garden', artist: 'ink & mineral colour, c. 1890', time: 165, diffs: [
    d('kyo-lantern', 96, 392, 34, 'state', 'stone lantern flame dies'),
    d('kyo-koi', 420, 486, 38, 'count', 'an extra koi surfaces'),
    d('kyo-blossom', 486, 128, 40, 'colour', 'cherry branch turns white'),
    d('kyo-umbrella', 300, 330, 38, 'colour', 'paper umbrella turns indigo'),
    d('kyo-stones', 180, 516, 36, 'count', 'stepping stone is removed'),
    d('kyo-curtain', 372, 238, 34, 'pattern', 'noren curtain stripe flips'),
    d('kyo-moon', 528, 72, 32, 'size', 'moon shrinks behind cloud'),
  ]},
  { id: 'paris', title: 'Paris Café Terrace', artist: 'oil on canvas, 1888', time: 180, diffs: [
    d('par-awning', 300, 176, 44, 'pattern', 'awning stripes reverse'),
    d('par-sign', 118, 118, 40, 'text', 'CAFÉ sign reads CAFE with accent moved'),
    d('par-cup', 452, 420, 32, 'missing', 'espresso cup disappears'),
    d('par-cat', 86, 492, 36, 'missing', 'cat leaves its chair'),
    d('par-lamp', 536, 300, 34, 'state', 'street lamp goes out'),
    d('par-hat', 356, 348, 34, 'colour', 'waiter bow tie turns green'),
    d('par-menu', 196, 404, 34, 'number', 'menu price changes 12 to 17'),
    d('par-star', 492, 84, 30, 'count', 'a star is added over the roof'),
  ]},
  { id: 'istanbul', title: 'Istanbul Bazaar', artist: 'gouache, Grand Bazaar school', time: 210, diffs: [
    d('ist-lantern', 96, 150, 36, 'colour', 'hanging lantern turns turquoise'),
    d('ist-carpet', 300, 470, 48, 'pattern', 'carpet medallion loses its diamond'),
    d('ist-spice', 486, 388, 38, 'colour', 'saffron mound becomes paprika red'),
    d('ist-cat', 524, 500, 34, 'missing', 'bazaar cat is painted out'),
    d('ist-sign', 300, 92, 42, 'text', 'arch sign number 1453 becomes 1458'),
    d('ist-teapot', 168, 372, 34, 'size', 'brass teapot grows taller'),
    d('ist-arch', 492, 196, 38, 'count', 'an arch window is bricked up'),
    d('ist-scarf', 356, 378, 34, 'colour', 'merchant scarf turns violet'),
    d('ist-jars', 84, 470, 38, 'count', 'one amphora is missing'),
    d('ist-bird', 520, 96, 30, 'missing', 'swallow leaves the dome'),
  ]},
  { id: 'newyork', title: 'New York Rooftop', artist: 'tempera, Ashcan revival', time: 210, diffs: [
    d('ny-water', 120, 210, 40, 'colour', 'water tower turns silver'),
    d('ny-sign', 430, 150, 44, 'text', 'HOTEL sign loses its L'),
    d('ny-pigeon', 300, 486, 36, 'count', 'a pigeon joins the ledge'),
    d('ny-window', 520, 330, 32, 'state', 'one lit window goes dark'),
    d('ny-antenna', 356, 92, 34, 'missing', 'antenna crossbar removed'),
    d('ny-laundry', 210, 330, 40, 'colour', 'laundry sheet turns yellow'),
    d('ny-taxi', 486, 516, 38, 'colour', 'taxi below turns teal'),
    d('ny-clock', 84, 158, 34, 'number', 'clock tower reads 9 not 8'),
    d('ny-planter', 420, 452, 34, 'missing', 'tomato planter vanishes'),
    d('ny-moon', 540, 70, 30, 'position', 'moon shifts left'),
  ]},
  { id: 'sahara', title: 'Sahara Caravan', artist: 'sand pigment on board', time: 225, diffs: [
    d('sah-camel', 300, 420, 44, 'colour', 'lead camel saddle turns blue'),
    d('sah-sun', 96, 96, 40, 'size', 'sun disc shrinks'),
    d('sah-palm', 500, 300, 40, 'count', 'a palm frond is missing'),
    d('sah-tent', 130, 380, 42, 'pattern', 'tent stripe disappears'),
    d('sah-jug', 430, 500, 34, 'missing', 'water jug painted out'),
    d('sah-stars', 420, 90, 36, 'count', 'extra star appears'),
    d('sah-dune', 210, 520, 44, 'position', 'dune crest shifts'),
    d('sah-flag', 520, 420, 32, 'colour', 'caravan flag turns black'),
    d('sah-bird', 300, 150, 30, 'missing', 'desert lark removed'),
    d('sah-robe', 356, 360, 34, 'colour', 'guide robe turns green'),
    d('sah-oasis', 500, 500, 40, 'size', 'oasis pool shrinks'),
  ]},
  { id: 'arctic', title: 'Arctic Research Station', artist: 'acrylic, polar residency', time: 240, diffs: [
    d('arc-aurora', 300, 110, 52, 'colour', 'aurora band turns violet'),
    d('arc-flag', 120, 300, 34, 'text', 'station flag letter flips'),
    d('arc-sled', 440, 470, 42, 'count', 'a sled dog is missing'),
    d('arc-window', 300, 340, 34, 'state', 'lab window light dies'),
    d('arc-antenna', 500, 210, 36, 'missing', 'dish antenna removed'),
    d('arc-penguin', 96, 490, 34, 'count', 'extra penguin appears'),
    d('arc-sign', 210, 420, 36, 'number', 'thermometer reads -31 not -37'),
    d('arc-coat', 380, 400, 34, 'colour', 'researcher coat turns orange'),
    d('arc-iceberg', 520, 400, 42, 'size', 'iceberg grows'),
    d('arc-moon', 84, 84, 32, 'position', 'moon moves right'),
    d('arc-crates', 170, 520, 38, 'count', 'supply crate missing'),
    d('arc-lamp', 470, 330, 32, 'state', 'porch lamp goes out'),
  ]},
  { id: 'greenhouse', title: 'Victorian Greenhouse', artist: 'botanical oil, Kew circle', time: 270, diffs: [
    d('grn-orchid', 110, 360, 36, 'colour', 'orchid blooms turn white'),
    d('grn-butterfly', 430, 180, 32, 'missing', 'butterfly painted out'),
    d('grn-pot', 520, 490, 36, 'pattern', 'terracotta pot loses its band'),
    d('grn-sign', 300, 110, 42, 'text', 'FERN HOUSE sign loses the N'),
    d('grn-water', 210, 470, 38, 'size', 'watering can shrinks'),
    d('grn-clock', 500, 110, 34, 'number', 'glasshouse clock gains an hour'),
    d('grn-fern', 340, 420, 42, 'count', 'a fern frond is removed'),
    d('grn-cat', 86, 510, 34, 'missing', 'glasshouse cat vanishes'),
    d('grn-pane', 170, 210, 38, 'state', 'one roof pane turns opaque'),
    d('grn-rose', 470, 330, 36, 'colour', 'climbing rose turns yellow'),
    d('grn-bird', 250, 160, 30, 'count', 'extra finch on the beam'),
    d('grn-bench', 360, 510, 42, 'position', 'bench shifts left'),
    d('grn-lamp', 540, 260, 32, 'state', 'oil lamp flame dies'),
  ]},
];

export const TOTAL_DIFFERENCES = GALLERIES.reduce((sum, g) => sum + g.diffs.length, 0);

export function galleryById(id) {
  return GALLERIES.find((g) => g.id === id) || GALLERIES[0];
}
