// scenes.js — the 8 handcrafted postcards of Almost Twins.
// Each painter draws BOTH twins from one seeded layout; `side` (0 = left,
// 1 = right) only changes the elements listed in that scene's `diffs`, so the
// two pictures are pixel-identical everywhere except at the marked spots.
// Coordinates live in a 600x600 scene space.

import { rng, TAU, circ, ell, rect, rrect, tri, poly, line, skyGrad, cloud, bird,
         pine, roundTree, house, flower, star4, lampPost, bunting, fish, balloon } from './art.js';

// ---------------------------------------------------------------- 1 · Harbor
function paintHarbor(c, side, t) {
  skyGrad(c, [[0, '#3d5a99'], [0.42, '#e8836b'], [0.62, '#f7b267'], [1, '#f4845f']]);
  circ(c, 452, 268, 52, '#ffd97a');                       // low sun
  circ(c, 452, 268, 68, 'rgba(255,205,110,.35)');
  cloud(c, 120, 84, 1.05, 'rgba(255,220,205,.95)');
  cloud(c, 330, 56, 0.8, 'rgba(255,205,190,.9)');
  if (side === 0) cloud(c, 505, 108, 0.95, 'rgba(255,225,210,.95)');   // DIFF cloud
  bird(c, 196, 140, 1.1); bird(c, 248, 112, 0.85);
  if (side === 0) bird(c, 300, 152, 0.95);                              // DIFF gull
  poly(c, [[0, 318], [150, 262], [300, 312], [470, 270], [600, 316], [600, 360], [0, 360]], '#5d4a72');
  // far-shore houses
  const r = rng(11);
  for (let i = 0; i < 9; i++) {
    const hx = 196 + i * 46 + r() * 8, hh = 34 + r() * 26;
    rect(c, hx, 344 - hh, 34, hh, ['#f2d5b8', '#e8b4a0', '#f6e3c5', '#d99a86'][i % 4]);
    tri(c, hx - 3, 344 - hh, hx + 37, 344 - hh, hx + 17, 330 - hh, '#7a3b4f');
    rect(c, hx + 12, 330 - hh + 16, 9, 11, '#ffe9a3');
  }
  // sea
  const sea = c.createLinearGradient(0, 344, 0, 600);
  sea.addColorStop(0, '#e2703a'); sea.addColorStop(0.25, '#9c4a63'); sea.addColorStop(1, '#2e3a67');
  c.fillStyle = sea; c.fillRect(0, 344, 600, 256);
  const rw = rng(23);
  c.strokeStyle = 'rgba(255,215,160,.55)'; c.lineWidth = 3; c.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const y = 360 + rw() * 224, x = rw() * 560, len = 18 + rw() * 44;
    const shimmer = Math.sin(t * 1.6 + i * 1.7) * 5;
    c.beginPath(); c.moveTo(x + shimmer, y); c.lineTo(x + len + shimmer, y); c.stroke();
  }
  ell(c, 452, 420, 34, 90, 'rgba(255,205,110,.28)');      // sun glitter path
  // lighthouse on rocks (left)
  poly(c, [[0, 600], [0, 470], [70, 428], [168, 452], [196, 600]], '#3a3350');
  poly(c, [[0, 600], [0, 520], [90, 486], [170, 520], [196, 600]], '#2c2742');
  const stripe = side === 0 ? '#d64550' : '#1f9e8f';      // DIFF stripe colour
  poly(c, [[72, 440], [128, 440], [120, 238], [80, 238]], '#f6efe3');
  poly(c, [[76, 392], [124, 392], [122, 342], [78, 342]], stripe);
  poly(c, [[79, 296], [121, 296], [120, 252], [80, 252]], stripe);
  rect(c, 90, 398, 20, 30, '#5b3a2e');
  rect(c, 74, 226, 52, 14, '#2b2f3a');
  rect(c, 84, 196, 32, 30, '#ffe6a3');
  line(c, 100, 196, 100, 226, '#2b2f3a', 3);
  tri(c, 78, 196, 122, 196, 100, 166, '#2b2f3a');
  const beam = c.createLinearGradient(116, 210, 420, 150);
  beam.addColorStop(0, 'rgba(255,230,160,.5)'); beam.addColorStop(1, 'rgba(255,230,160,0)');
  poly(c, [[116, 200], [430, 128], [430, 196], [116, 222]], beam);
  // boats
  const boat = (x, y, s, hull, sail) => {
    poly(c, [[x - 44 * s, y], [x + 44 * s, y], [x + 30 * s, y + 20 * s], [x - 30 * s, y + 20 * s]], hull);
    line(c, x, y, x, y - 74 * s, '#4a3428', 4 * s);
    tri(c, x + 4 * s, y - 70 * s, x + 4 * s, y - 6 * s, x + 38 * s, y - 6 * s, sail);
    tri(c, x - 4 * s, y - 62 * s, x - 4 * s, y - 6 * s, x - 30 * s, y - 6 * s, '#f6efe3');
  };
  boat(258, 452, 0.95, '#7a3b4f', '#f2c14e');
  if (side === 0) boat(408, 508, 0.8, '#26547c', '#ef476f');            // DIFF boat
  boat(530, 428, 0.62, '#1f7a6d', '#f6efe3');
  // pier with crates (right foreground)
  poly(c, [[430, 600], [600, 600], [600, 540], [478, 556]], '#5b4030');
  for (let i = 0; i < 6; i++) line(c, 452 + i * 26, 600, 486 + i * 22, 552, '#4a3428', 4);
  rrect(c, 516, 492, 52, 52, 4, '#a9713f'); rrect(c, 528, 446, 44, 44, 4, '#c08a4e');
  line(c, 516, 492, 568, 544, '#7c5228', 4); line(c, 568, 492, 516, 544, '#7c5228', 4);
  ell(c, 492, 528, 20, 24, side === 0 ? '#8a5a33' : '#3f7fbf');         // DIFF barrel
  ell(c, 492, 506, 20, 7, '#6e4525');
  lampPost(c, 578, 548, 0.9);
}

// ------------------------------------------------------------- 2 · Alpine
function paintAlpine(c, side, t) {
  skyGrad(c, [[0, '#7ec8f7'], [0.55, '#cdeffd'], [1, '#eafbf3']]);
  circ(c, 84, 78, 36, '#fff3b0'); circ(c, 84, 78, 52, 'rgba(255,243,176,.4)');
  cloud(c, 250, 70, 0.9); cloud(c, 480, 110, 1.1); cloud(c, 120, 170, 0.7);
  const peak = (x, base, w, h, col) => {
    tri(c, x - w / 2, base, x + w / 2, base, x, base - h, col);
    poly(c, [[x - w * 0.16, base - h * 0.68], [x + w * 0.16, base - h * 0.68],
             [x + w * 0.07, base - h * 0.8], [x, base - h], [x - w * 0.07, base - h * 0.8]], '#ffffff');
  };
  peak(120, 380, 340, 300, '#7d9bbd'); peak(360, 390, 400, 340, '#6888ad'); peak(560, 380, 320, 270, '#7d9bbd');
  poly(c, [[0, 600], [0, 400], [200, 360], [420, 396], [600, 368], [600, 600]], '#5da85f');
  poly(c, [[0, 600], [0, 478], [260, 440], [600, 472], [600, 600]], '#4c9950');
  // cable car line + car
  line(c, 30, 210, 590, 120, 'rgba(50,60,80,.65)', 2.5);
  line(c, 30, 222, 590, 132, 'rgba(50,60,80,.4)', 2);
  if (side === 0) {                                                       // DIFF cable car
    const cx = 428, cy = 146 + Math.sin(t * 0.8) * 2;
    line(c, cx, cy - 26, cx, cy, '#33415c', 4);
    rrect(c, cx - 26, cy, 52, 40, 8, '#e63946');
    rect(c, cx - 19, cy + 7, 38, 16, '#cdeffd');
  }
  // church with clock tower
  rect(c, 252, 430, 96, 74, '#f6efe3');
  tri(c, 242, 430, 358, 430, 300, 386, '#8a4b3a');
  rect(c, 282, 330, 38, 104, '#fbf6ea');
  tri(c, 276, 330, 326, 330, 301, 272, side === 0 ? '#2e7d6b' : '#b03a5b'); // DIFF spire
  circ(c, 301, 362, 15, '#ffffff');
  c.beginPath(); c.arc(301, 362, 15, 0, TAU); c.strokeStyle = '#33415c'; c.lineWidth = 3; c.stroke();
  line(c, 301, 362, 301, 351, '#33415c', 3); line(c, 301, 362, 309, 366, '#33415c', 3);
  rrect(c, 288, 462, 24, 42, 10, '#6b4632');
  // chalets
  house(c, 84, 512, 104, 72, '#f2d5b8', '#7a4a2e');
  house(c, 404, 522, 116, 80, '#f6e3c5', '#8a4b3a', side === 0 ? '#ffe9a3' : '#5a6a7a'); // DIFF window light (right house, drawn below overlay)
  house(c, 168, 566, 92, 62, '#eec9a8', '#6e4525');
  // chimney smoke on left chalet
  const puffs = side === 0 ? 3 : 1;                                       // DIFF smoke
  for (let i = 0; i < puffs; i++)
    circ(c, 150 + i * 13, 408 - i * 24, 10 + i * 4, 'rgba(255,255,255,.85)');
  rect(c, 142, 414, 16, 26, '#9a8a7a');
  // pines
  pine(c, 48, 452, 1.0); pine(c, 560, 448, 1.1); pine(c, 520, 520, 0.9);
  if (side === 0) pine(c, 368, 470, 0.95);                                // DIFF pine
  pine(c, 40, 566, 1.15); pine(c, 576, 580, 1.2);
  // sheep on the meadow
  const sheep = (x, y, wool) => {
    ell(c, x, y, 26, 17, wool); circ(c, x - 14, y - 8, 12, wool); circ(c, x + 12, y - 9, 12, wool);
    ell(c, x + 28, y - 4, 9, 11, '#4a3b32');
    line(c, x - 14, y + 12, x - 14, y + 26, '#4a3b32', 4); line(c, x + 14, y + 12, x + 14, y + 26, '#4a3b32', 4);
  };
  sheep(96, 552, '#ffffff');
  sheep(468, 566, side === 0 ? '#ffffff' : '#4a3b32');                    // DIFF sheep
  // flowers
  const rf = rng(41), cols = ['#ef476f', '#ffd166', '#ffffff', '#c77dff'];
  for (let i = 0; i < 64; i++) flower(c, 14 + rf() * 572, 516 + rf() * 78, 0.65, cols[i % 4]);
  bird(c, 180, 120, 0.9, '#46617f'); bird(c, 530, 66, 0.8, '#46617f');
}

// -------------------------------------------------------------- 3 · Oasis
function paintOasis(c, side, t) {
  skyGrad(c, [[0, '#ffd9a0'], [0.45, '#ffb26b'], [1, '#f4845f']]);
  circ(c, 496, 104, 44, '#fff0c2'); circ(c, 496, 104, 64, 'rgba(255,225,160,.45)');
  cloud(c, 140, 84, 0.9, 'rgba(255,240,220,.9)'); cloud(c, 340, 140, 0.7, 'rgba(255,235,215,.85)');
  cloud(c, 84, 196, 0.62, 'rgba(255,238,218,.8)'); cloud(c, 452, 216, 0.58, 'rgba(255,238,218,.75)');
  // distant dune camp silhouettes
  poly(c, [[452, 330], [512, 330], [482, 292]], 'rgba(160,90,50,.55)');
  poly(c, [[516, 334], [562, 334], [539, 306]], 'rgba(160,90,50,.45)');
  ell(c, 108, 338, 26, 10, 'rgba(160,90,50,.4)');
  bird(c, 220, 110, 1, '#7a4a3a');
  if (side === 0) bird(c, 282, 142, 0.85, '#7a4a3a');                     // DIFF bird
  poly(c, [[0, 330], [170, 262], [360, 322], [600, 252], [600, 600], [0, 600]], '#e8a35c');
  poly(c, [[0, 430], [220, 362], [460, 428], [600, 386], [600, 600], [0, 600]], '#dd8f45');
  c.strokeStyle = 'rgba(180,105,50,.5)'; c.lineWidth = 4; c.lineCap = 'round';
  const rd = rng(7);
  for (let i = 0; i < 12; i++) {
    const y = 360 + rd() * 200;
    c.beginPath(); c.moveTo(rd() * 200, y);
    c.quadraticCurveTo(300, y - 26, 420 + rd() * 180, y); c.stroke();
  }
  // pond
  ell(c, 300, 512, 168, 58, '#2e8fa3');
  ell(c, 300, 504, 150, 48, '#43b3c4');
  ell(c, 252, 492, 62, 14, 'rgba(255,255,255,.4)');
  const lily = (x, y) => { ell(c, x, y, 20, 8, '#2e7d52'); flower(c, x + 4, y + 4, 0.9, '#ff8fab'); };
  lily(216, 520);
  if (side === 0) lily(382, 496);                                         // DIFF lily
  // palms
  const palm = (x, y, s, lean, coconuts) => {
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + lean * 30 * s, y - 90 * s, x + lean * 58 * s, y - 150 * s);
    c.strokeStyle = '#8a5a33'; c.lineWidth = 13 * s; c.lineCap = 'round'; c.stroke();
    const tx = x + lean * 58 * s, ty = y - 150 * s;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      c.beginPath(); c.moveTo(tx, ty);
      c.quadraticCurveTo(tx + Math.cos(a) * 60 * s, ty - Math.sin(a) * 58 * s - 18 * s,
                         tx + Math.cos(a) * 98 * s, ty - Math.sin(a) * 26 * s + 46 * s);
      c.strokeStyle = i % 2 ? '#2e9e5b' : '#37b24d'; c.lineWidth = 8 * s; c.stroke();
    }
    for (let i = 0; i < coconuts; i++) circ(c, tx - 10 * s + i * 13 * s, ty + 12 * s, 8 * s, '#6e4525');
    return [tx, ty];
  };
  palm(66, 544, 1.05, 0.62, side === 0 ? 3 : 0);                          // DIFF coconuts
  palm(556, 536, 0.95, -0.8, 2);
  palm(352, 448, 0.62, 0.7, 2);
  // tent (left-mid)
  poly(c, [[96, 452], [268, 452], [182, 344]], '#b03a5b');
  poly(c, [[128, 452], [236, 452], [182, 366]], side === 0 ? '#f2c14e' : '#2e7d6b'); // DIFF tent stripe
  poly(c, [[158, 452], [206, 452], [182, 392]], '#4a2438');
  line(c, 182, 344, 182, 316, '#6b4632', 4);
  tri(c, 182, 316, 182, 338, 214, 327, '#ffd166');
  // camel (right)
  const camel = (x, y, saddle) => {
    ell(c, x, y, 58, 30, '#c98d4e');
    ell(c, x - 18, y - 30, 24, 20, '#c98d4e'); ell(c, x + 22, y - 28, 20, 17, '#c98d4e');
    c.beginPath(); c.moveTo(x + 48, y - 14);
    c.quadraticCurveTo(x + 76, y - 52, x + 84, y - 78);
    c.strokeStyle = '#c98d4e'; c.lineWidth = 17; c.lineCap = 'round'; c.stroke();
    ell(c, x + 94, y - 82, 17, 11, '#d9a05e');
    circ(c, x + 98, y - 86, 3, '#3a2a1c');
    tri(c, x + 80, y - 92, x + 88, y - 92, x + 84, y - 104, '#c98d4e');
    for (const lx of [-40, -16, 26, 46]) {
      line(c, x + lx, y + 22, x + lx + (lx < 0 ? -3 : 3), y + 74, '#b57e42', 10);
      ell(c, x + lx + 2, y + 78, 10, 5, '#a06c35');
    }
    rrect(c, x - 30, y - 56, 56, 30, 6, saddle);
    rect(c, x - 30, y - 34, 56, 7, '#ffd166');
    line(c, x - 56, y - 8, x - 70, y + 34, '#b57e42', 6);
  };
  camel(432, 392, side === 0 ? '#7b2d8b' : '#1f7a6d');                    // DIFF saddle
  // cactus with flower + rocks + jars
  const cactus = (x, y, s, bloom) => {
    rrect(c, x - 13 * s, y - 92 * s, 26 * s, 92 * s, 13 * s, '#2e8b57');
    rrect(c, x - 40 * s, y - 66 * s, 16 * s, 40 * s, 8 * s, '#2e8b57');
    rrect(c, x - 40 * s, y - 40 * s, 30 * s, 15 * s, 7 * s, '#2e8b57');
    rrect(c, x + 24 * s, y - 78 * s, 16 * s, 44 * s, 8 * s, '#359e63');
    rrect(c, x + 10 * s, y - 46 * s, 30 * s, 15 * s, 7 * s, '#359e63');
    if (bloom) flower(c, x, y - 84 * s, 1.15, '#ff5d8f');
  };
  cactus(548, 586, 1, side === 0);                                        // DIFF cactus bloom
  cactus(44, 592, 0.75, true);
  ell(c, 150, 572, 34, 16, '#b57e42'); ell(c, 452, 574, 42, 18, '#c98d4e');
  const jar = (x, y, col) => { ell(c, x, y, 16, 21, col); rect(c, x - 8, y - 30, 16, 12, col); };
  jar(292, 452, '#a44a3f'); jar(326, 458, '#c96f4a');
  const tuft = (x, y) => { for (let i = -2; i <= 2; i++)
    line(c, x, y, x + i * 7, y - 22 + Math.abs(i) * 4, '#3f9142', 4); };
  tuft(150, 540); tuft(452, 536); tuft(196, 566); tuft(408, 562); tuft(96, 500);
}

// ----------------------------------------------------------- 4 · Rainforest
function paintRainforest(c, side, t) {
  skyGrad(c, [[0, '#b8f1cc'], [0.5, '#5fc98a'], [1, '#1d6b4a']]);
  circ(c, 92, 80, 40, '#fff7ae'); circ(c, 92, 80, 60, 'rgba(255,247,174,.4)');
  // rainbow arcs behind falls
  const bands = ['#ef476f', '#f78c6b', '#ffd166', '#6bcb77', '#4d96ff'];
  bands.forEach((col, i) => {
    if (side === 1 && i === 2) return;                                    // DIFF rainbow band
    c.beginPath(); c.arc(300, 420, 252 - i * 17, Math.PI, TAU);
    c.strokeStyle = col; c.lineWidth = 15; c.globalAlpha = 0.75; c.stroke(); c.globalAlpha = 1;
  });
  // distant canopy layers
  const canopy = (y, col, seed, rBase) => {
    const r = rng(seed); c.fillStyle = col;
    for (let x = -30; x < 640; x += 52) { c.beginPath(); c.arc(x + r() * 20, y + r() * 16, rBase + r() * 26, 0, TAU); c.fill(); }
    c.fillRect(0, y, 600, 600 - y);
  };
  canopy(300, '#2e8b57', 5, 52);
  // cliff + waterfall
  poly(c, [[196, 600], [216, 268], [384, 268], [404, 600]], '#5a6e5e');
  poly(c, [[216, 268], [384, 268], [392, 420], [208, 420]], '#6e8572');
  const wf = c.createLinearGradient(0, 268, 0, 560);
  wf.addColorStop(0, '#dff7ff'); wf.addColorStop(1, '#7fd4f2');
  c.fillStyle = wf; c.fillRect(258, 268, 84, 292);
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const x = 270 + i * 13, off = (t * 130 + i * 47) % 90;
    c.beginPath(); c.moveTo(x, 286 + off); c.lineTo(x, 330 + off); c.stroke();
    c.beginPath(); c.moveTo(x, 396 + off); c.lineTo(x, 440 + off); c.stroke();
  }
  ell(c, 300, 566, 150, 40, '#8fe3f5'); ell(c, 300, 560, 118, 30, '#c8f4ff');
  for (let i = 0; i < 7; i++) circ(c, 238 + i * 21, 548 - (i % 3) * 7, 11, 'rgba(255,255,255,.85)');
  if (side === 0) ell(c, 368, 524, 30, 20, '#77877c');                    // DIFF boulder
  canopy(486, '#1d6b4a', 9, 46);
  rect(c, 0, 540, 600, 60, '#175c3e');
  // big side leaves
  const bigLeaf = (x, y, s, flip, col) => {
    c.save(); c.translate(x, y); c.scale(flip * s, s); c.rotate(0.5);
    ell(c, 60, 0, 66, 24, col); line(c, 0, 0, 122, 0, 'rgba(0,0,0,.22)', 4);
    c.restore();
  };
  bigLeaf(6, 150, 1.15, 1, '#27ae60'); bigLeaf(594, 120, 1.25, -1, '#1e9e57');
  bigLeaf(0, 330, 0.95, 1, '#1e9e57'); bigLeaf(600, 320, 1.0, -1, '#27ae60');
  // toucan on branch (left)
  line(c, 30, 268, 168, 238, '#6b4632', 11);
  ell(c, 112, 204, 30, 42, '#22303f');
  ell(c, 112, 216, 19, 30, '#fdf6e3');
  circ(c, 118, 158, 24, '#22303f');
  poly(c, [[138, 146], [196, 160], [140, 176]], side === 0 ? '#f59e0b' : '#e63946'); // DIFF beak
  circ(c, 126, 152, 5, '#ffffff'); circ(c, 127, 152, 2.6, '#14202e');
  poly(c, [[94, 238], [124, 238], [118, 302], [100, 302]], '#22303f');
  ell(c, 92, 206, 13, 30, '#31465c', 0.35);
  // monkey on branch (right)
  line(c, 600, 252, 452, 222, '#6b4632', 11);
  ell(c, 492, 196, 27, 34, '#8a5a33');
  ell(c, 492, 206, 17, 24, '#e8c39a');
  circ(c, 492, 150, 23, '#8a5a33');
  ell(c, 492, 156, 16, 14, '#e8c39a');
  circ(c, 470, 146, 9, '#8a5a33'); circ(c, 514, 146, 9, '#8a5a33');
  circ(c, 485, 150, 3, '#2b1c10'); circ(c, 499, 150, 3, '#2b1c10');
  c.beginPath(); c.arc(492, 160, 7, 0.2, Math.PI - 0.2);
  c.strokeStyle = '#2b1c10'; c.lineWidth = 2.6; c.stroke();
  line(c, 470, 196, 442, 226, '#8a5a33', 11); line(c, 514, 196, 540, 222, '#8a5a33', 11);
  c.beginPath(); c.moveTo(516, 222); c.quadraticCurveTo(556, 238, 548, 196);
  c.strokeStyle = '#8a5a33'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
  if (side === 0) {                                                       // DIFF banana
    c.beginPath(); c.arc(540, 232, 17, 0.4, 2.5);
    c.strokeStyle = '#ffd94d'; c.lineWidth = 9; c.stroke();
  }
  // plunge pool, ferns, hanging vines, fireflies — fill the lower half
  ell(c, 300, 552, 196, 44, '#57c4dc'); ell(c, 300, 546, 168, 36, '#8fe3f5');
  ell(c, 248, 540, 60, 12, 'rgba(255,255,255,.55)');
  const fern = (x, y, s) => {
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + i * 20 * s, y - 42 * s, x + i * 34 * s, y - 30 * s + Math.abs(i) * 9 * s);
      c.strokeStyle = i % 2 ? '#2e9e5b' : '#37b24d'; c.lineWidth = 6 * s; c.lineCap = 'round'; c.stroke();
    }
  };
  fern(66, 512, 1); fern(150, 528, 0.8); fern(470, 520, 0.95); fern(548, 500, 0.85);
  for (const vx of [36, 566]) {
    c.beginPath(); c.moveTo(vx, 0);
    c.quadraticCurveTo(vx + (vx < 300 ? 26 : -26), 120, vx + (vx < 300 ? 8 : -8), 238);
    c.strokeStyle = '#1e7a46'; c.lineWidth = 5; c.stroke();
    for (let i = 0; i < 6; i++)
      ell(c, vx + (vx < 300 ? 14 : -14) + (i % 2) * (vx < 300 ? 12 : -12), 34 + i * 36, 15, 8,
        i % 2 ? '#27ae60' : '#2e9e5b', vx < 300 ? 0.6 : -0.6);
  }
  const rfire = rng(43);
  for (let i = 0; i < 22; i++) {
    c.globalAlpha = 0.45 + 0.4 * Math.sin(t * 3 + i * 2.1);
    circ(c, 24 + rfire() * 552, 330 + rfire() * 220, 3, '#fff7ae');
  }
  c.globalAlpha = 1;
  // butterflies, orchids, frog
  const butterfly = (x, y, col) => {
    const flap = 0.8 + Math.sin(t * 9 + x) * 0.2;
    ell(c, x - 17 * flap, y - 9, 19, 13, col, -0.55); ell(c, x + 17 * flap, y - 9, 19, 13, col, 0.55);
    ell(c, x - 13 * flap, y + 10, 14, 10, col, 0.5); ell(c, x + 13 * flap, y + 10, 14, 10, col, -0.5);
    circ(c, x - 20 * flap, y - 12, 4, 'rgba(255,255,255,.75)');
    circ(c, x + 20 * flap, y - 12, 4, 'rgba(255,255,255,.75)');
    ell(c, x, y, 4.5, 15, '#2b2f3a');
    line(c, x, y - 13, x - 9, y - 24, '#2b2f3a', 2.4);
    line(c, x, y - 13, x + 9, y - 24, '#2b2f3a', 2.4);
  };
  butterfly(240, 84, side === 0 ? '#c77dff' : '#ff9f1c');                 // DIFF butterfly
  butterfly(430, 96, '#4cc9f0');
  flower(c, 84, 566, 1.5, '#ff5d8f'); flower(c, 140, 584, 1.25, '#c77dff');
  if (side === 0) flower(c, 516, 572, 1.5, '#ff8fab');                    // DIFF orchid
  flower(c, 452, 590, 1.2, '#ffd166');
  if (side === 0) {                                                       // DIFF frog
    ell(c, 196, 548, 21, 14, '#37b24d');
    circ(c, 186, 534, 7, '#37b24d'); circ(c, 206, 534, 7, '#37b24d');
    circ(c, 186, 533, 3, '#14202e'); circ(c, 206, 533, 3, '#14202e');
    ell(c, 196, 554, 12, 7, '#d3f9d8');
  }
  const rl = rng(31);
  for (let i = 0; i < 26; i++) flower(c, 16 + rl() * 568, 540 + rl() * 54, 0.6,
    ['#ff8fab', '#ffd166', '#ffffff', '#c77dff'][i % 4]);
}

// ---------------------------------------------------------- 5 · Winter Market
function paintMarket(c, side, t) {
  skyGrad(c, [[0, '#1d2a52'], [0.55, '#3a4a7d'], [1, '#7d6a9e']]);
  // moon: full vs crescent
  circ(c, 520, 82, 34, '#f7ead1');
  if (side === 1) circ(c, 538, 72, 30, '#27335e');                        // DIFF moon
  circ(c, 508, 70, 6, 'rgba(200,180,150,.6)'); circ(c, 528, 96, 4, 'rgba(200,180,150,.6)');
  const rs = rng(53);
  for (let i = 0; i < 90; i++) circ(c, rs() * 600, rs() * 300, 1.6 + rs() * 1.8, 'rgba(255,255,255,.85)');
  // rooftops silhouette
  poly(c, [[0, 330], [0, 268], [70, 232], [140, 268], [140, 330]], '#2c3560');
  poly(c, [[440, 330], [440, 258], [520, 222], [600, 258], [600, 330]], '#2c3560');
  for (const [wx, wy] of [[36, 288], [86, 288], [480, 282], [540, 282]]) rect(c, wx, wy, 18, 22, '#ffd98a');
  poly(c, [[0, 600], [0, 380], [600, 356], [600, 600]], '#eef3fb');
  ell(c, 150, 520, 190, 60, '#e2ebf8'); ell(c, 480, 556, 180, 56, '#e8f0fa');
  // big tree centre
  rect(c, 288, 452, 24, 44, '#6b4632');
  tri(c, 196, 470, 404, 470, 300, 300, '#1d6b4a');
  tri(c, 218, 392, 382, 392, 300, 238, '#237a54');
  tri(c, 242, 318, 358, 318, 300, 186, '#2b8a5e');
  const ro = rng(61), ocols = ['#ef476f', '#ffd166', '#4cc9f0', '#ff9f1c', '#c77dff'];
  for (let i = 0; i < 42; i++) {
    const y = 220 + ro() * 236, spread = (y - 186) * 0.34;
    circ(c, 300 + (ro() * 2 - 1) * spread, y, 6.5, ocols[i % 5]);
  }
  circ(c, 262, 356, 11, side === 0 ? '#ef476f' : '#ffd166');              // DIFF ornament
  if (side === 0) star4(c, 300, 168, 24, '#ffd94d');                      // DIFF tree star
  // string lights swooping from tree
  const lights = (x1, y1, x2, y2) => {
    c.beginPath(); c.moveTo(x1, y1);
    c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 56, x2, y2);
    c.strokeStyle = 'rgba(20,20,40,.6)'; c.lineWidth = 2.5; c.stroke();
    for (let i = 1; i < 9; i++) {
      const u = i / 9;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
      const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 56) + u * u * y2;
      circ(c, px, py + 7, 5.5, ocols[i % 5]);
    }
  };
  lights(292, 240, 40, 330); lights(308, 240, 560, 330);
  // market stalls
  const stall = (x, y, awnA, awnB) => {
    rect(c, x, y, 128, 86, '#8a5a33');
    rect(c, x + 8, y + 14, 112, 10, '#6e4525');
    for (let i = 0; i < 6; i++) {
      const gx = x + 16 + i * 19;
      circ(c, gx, y + 44, 8, ocols[(i + (x > 300 ? 2 : 0)) % 5]);
      rrect(c, gx - 8, y + 58, 16, 16, 3, ocols[(i + 3) % 5]);
    }
    for (let i = 0; i < 6; i++)
      poly(c, [[x - 8 + i * 24, y - 34], [x + 16 + i * 24, y - 34],
               [x + 10 + i * 24, y - 2], [x - 14 + i * 24, y - 2]], i % 2 ? awnA : awnB);
    line(c, x + 4, y - 2, x + 4, y + 86, '#5b4030', 6);
    line(c, x + 124, y - 2, x + 124, y + 86, '#5b4030', 6);
  };
  stall(28, 452, '#d64550', '#f6efe3');
  stall(444, 452, side === 0 ? '#1f9e8f' : '#7b2d8b', '#f6efe3');        // DIFF awning
  // snowman
  circ(c, 196, 540, 34, '#ffffff'); circ(c, 196, 486, 25, '#ffffff'); circ(c, 196, 444, 18, '#ffffff');
  tri(c, 196, 444, 228, 450, 196, 454, '#f4842c');
  circ(c, 189, 438, 3, '#22303f'); circ(c, 203, 438, 3, '#22303f');
  rrect(c, 172, 460, 48, 13, 6, side === 0 ? '#d64550' : '#1f7ac0');      // DIFF scarf
  rect(c, 206, 470, 13, 34, side === 0 ? '#d64550' : '#1f7ac0');
  line(c, 172, 492, 134, 462, '#6b4632', 5); line(c, 220, 492, 256, 466, '#6b4632', 5);
  circ(c, 196, 500, 4, '#22303f'); circ(c, 196, 520, 4, '#22303f');
  // gifts + lamp
  rrect(c, 384, 540, 44, 36, 4, side === 0 ? '#7b2d8b' : '#1f9e8f');      // DIFF gift
  rect(c, 402, 540, 8, 36, '#ffd166'); rect(c, 384, 554, 44, 8, '#ffd166');
  rrect(c, 340, 556, 34, 28, 4, '#d64550'); rect(c, 353, 556, 7, 28, '#f6efe3');
  lampPost(c, 96, 452, 1.0, side === 0);                                  // DIFF lamp
  // falling snow
  const rn = rng(71);
  for (let i = 0; i < 110; i++) {
    const x = (rn() * 620 + t * 14) % 620 - 10, y = (rn() * 600 + t * 26) % 600;
    circ(c, x, y, 2 + rn() * 2.6, 'rgba(255,255,255,.9)');
  }
}

// -------------------------------------------------------------- 6 · Coral Reef
function paintReef(c, side, t) {
  const g = c.createLinearGradient(0, 0, 0, 600);
  g.addColorStop(0, '#37b6d9'); g.addColorStop(0.55, '#1d7fa8'); g.addColorStop(1, '#0d4a73');
  c.fillStyle = g; c.fillRect(0, 0, 600, 600);
  for (let i = 0; i < 5; i++)
    poly(c, [[70 + i * 115, 0], [130 + i * 115, 0], [80 + i * 115, 420], [10 + i * 115, 420]],
      'rgba(255,255,255,.10)');
  ell(c, 300, 640, 380, 110, '#e8d29a');                                   // sand
  ell(c, 120, 606, 180, 52, '#dfc384'); ell(c, 500, 612, 170, 50, '#e2c98e');
  // coral gardens
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, len, ang, w, depth) => {
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
      circ(c, ex, ey, w * 0.62, col);
      if (depth > 0) { branch(ex, ey, len * 0.72, ang - 0.5, w * 0.72, depth - 1);
                       branch(ex, ey, len * 0.72, ang + 0.45, w * 0.72, depth - 1); }
    };
    branch(x, y, 52 * s, -Math.PI / 2, 13 * s, 3);
  };
  coral(84, 580, 1.15, '#ff7b9c'); coral(520, 584, 1.05, '#ff9f6b');
  coral(300, 592, 0.8, side === 0 ? '#c77dff' : '#ffd166');               // DIFF coral
  const weed = (x, y, s, col) => {
    for (let i = -1; i <= 1; i++) {
      c.beginPath(); c.moveTo(x + i * 12 * s, y);
      c.quadraticCurveTo(x + i * 12 * s + Math.sin(t * 1.4 + x + i) * 12, y - 60 * s,
                         x + i * 16 * s + Math.sin(t * 1.4 + x) * 16, y - 118 * s);
      c.strokeStyle = col; c.lineWidth = 9 * s; c.lineCap = 'round'; c.stroke();
    }
  };
  weed(180, 596, 1, '#2e9e5b'); weed(430, 598, 0.9, '#37b24d'); weed(36, 560, 0.8, '#2e9e5b');
  // turtle
  const tx = 190 + Math.sin(t * 0.5) * 8, ty = 190;
  ell(c, tx - 58, ty + 22, 26, 12, '#5da85f', 0.6); ell(c, tx + 46, ty + 30, 26, 12, '#5da85f', -0.5);
  ell(c, tx, ty, 72, 46, '#3f9142');
  ell(c, tx, ty - 4, 58, 36, '#57ab4e');
  for (const [sx, sy, sr] of [[-30, -14, 15], [8, -20, 17], [38, -6, 13], [-6, 8, 14], [-40, 8, 11]])
    circ(c, tx + sx, ty + sy, sr, '#2e7d3a');
  if (side === 0) circ(c, tx + 30, ty + 16, 10, '#ffd94d');               // DIFF shell spot
  circ(c, tx + 82, ty - 6, 19, '#6fbf63');
  circ(c, tx + 88, ty - 11, 3.4, '#14202e');
  c.beginPath(); c.arc(tx + 90, ty + 2, 7, 0.3, 1.9);
  c.strokeStyle = '#2e5c2a'; c.lineWidth = 2.6; c.stroke();
  // fish school + one odd fish
  const rf = rng(83);
  for (let i = 0; i < 12; i++)
    fish(c, 356 + rf() * 210, 92 + rf() * 150, 0.55 + rf() * 0.3, '#ffd166', '#f4842c');
  fish(c, 452, 306, 1.05, side === 0 ? '#ef476f' : '#4cc9f0', '#ffd166'); // DIFF fish
  fish(c, 120, 356, 0.9, '#4cc9f0', '#1d7fa8', -1);
  fish(c, 300, 128, 0.75, '#ff9f6b', '#e63946');
  // jellyfish
  const jelly = (x, y, s, col) => {
    const yy = y + Math.sin(t * 1.2 + x) * 6;
    c.beginPath(); c.arc(x, yy, 30 * s, Math.PI, TAU); c.closePath();
    c.fillStyle = col; c.globalAlpha = 0.88; c.fill(); c.globalAlpha = 1;
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(x + i * 12 * s, yy + 2);
      c.quadraticCurveTo(x + i * 12 * s + Math.sin(t * 2 + i) * 7, yy + 30 * s, x + i * 11 * s, yy + 56 * s);
      c.strokeStyle = col; c.lineWidth = 4.5 * s; c.lineCap = 'round'; c.stroke();
    }
    circ(c, x - 10 * s, yy - 12 * s, 3, 'rgba(255,255,255,.8)');
  };
  jelly(512, 150, 1, '#ff8fab');
  if (side === 0) jelly(84, 108, 0.8, '#c77dff');                         // DIFF jellyfish
  // octopus on a rock
  ell(c, 492, 512, 74, 34, '#5a6e7d'); ell(c, 492, 498, 58, 28, '#6e8598');
  const octo = side === 0 ? '#b565d8' : '#ff7b54';                        // DIFF octopus
  c.beginPath(); c.arc(492, 452, 40, Math.PI, TAU); c.closePath();
  c.fillStyle = octo; c.fill(); rect(c, 452, 448, 80, 16, octo);
  for (let i = 0; i < 5; i++) {
    const x = 458 + i * 17;
    c.beginPath(); c.moveTo(x, 462);
    c.quadraticCurveTo(x - 8, 486, x + (i % 2 ? 10 : -10), 494);
    c.strokeStyle = octo; c.lineWidth = 11; c.lineCap = 'round'; c.stroke();
  }
  circ(c, 478, 440, 5, '#ffffff'); circ(c, 506, 440, 5, '#ffffff');
  circ(c, 478, 441, 2.6, '#14202e'); circ(c, 506, 441, 2.6, '#14202e');
  c.beginPath(); c.arc(492, 452, 8, 0.3, Math.PI - 0.3);
  c.strokeStyle = '#5b2a6e'; c.lineWidth = 3; c.stroke();
  circ(c, 466, 454, 6, 'rgba(255,150,180,.7)'); circ(c, 518, 454, 6, 'rgba(255,150,180,.7)');
  // treasure chest
  rrect(c, 96, 500, 104, 58, 8, '#8a5a33');
  rect(c, 96, 522, 104, 9, '#6e4525');
  if (side === 0) {                                                       // DIFF chest open
    ell(c, 148, 500, 48, 16, '#ffd94d');
    for (let i = 0; i < 8; i++) circ(c, 112 + i * 11, 492 - (i % 3) * 6, 7, '#ffca3a');
    c.save(); c.translate(96, 500); c.rotate(-0.62);
    rrect(c, 0, -34, 104, 36, 14, '#a9713f'); rect(c, 0, -12, 104, 9, '#6e4525'); c.restore();
  } else {
    rrect(c, 96, 466, 104, 38, 16, '#a9713f'); rect(c, 96, 494, 104, 9, '#6e4525');
  }
  rrect(c, 138, 512, 20, 24, 4, '#ffd94d'); circ(c, 148, 522, 4, '#8a5a33');
  // starfish + shells + bubbles
  if (side === 0) {                                                       // DIFF starfish
    c.save(); c.translate(262, 556); c.rotate(0.4);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU - Math.PI / 2;
      ell(c, Math.cos(a) * 17, Math.sin(a) * 17, 17, 9, '#ff9f1c', a);
    }
    circ(c, 0, 0, 11, '#ffb84d'); c.restore();
  }
  ell(c, 356, 566, 20, 13, '#ffb3c7'); ell(c, 398, 580, 15, 10, '#ffd6e0');
  const bubble = (x, y, r) => {
    c.beginPath(); c.arc(x, y, r, 0, TAU);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.4; c.stroke();
    circ(c, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,.85)');
  };
  const rb = rng(97);
  for (let i = 0; i < 26; i++) bubble(20 + rb() * 560, 40 + rb() * 480, 3 + rb() * 7);
  if (side === 0) { bubble(330, 392, 13); bubble(356, 362, 10); bubble(338, 332, 8); } // DIFF bubble trio
}

// ---------------------------------------------------------- 7 · Observatory
function paintObservatory(c, side, t) {
  skyGrad(c, [[0, '#0b1030'], [0.6, '#1d2a52'], [1, '#33477d']]);
  const r = rng(103);
  for (let i = 0; i < 170; i++) {
    const tw = 0.55 + 0.45 * Math.sin(t * 2 + i * 2.3);
    c.globalAlpha = tw; circ(c, r() * 600, r() * 420, 1.2 + r() * 1.9, '#ffffff');
  }
  c.globalAlpha = 1;
  // milky way band
  c.save(); c.translate(300, 190); c.rotate(-0.42);
  const mw = c.createLinearGradient(0, -70, 0, 70);
  mw.addColorStop(0, 'rgba(200,215,255,0)'); mw.addColorStop(0.5, 'rgba(200,215,255,.30)');
  mw.addColorStop(1, 'rgba(200,215,255,0)');
  c.fillStyle = mw; c.fillRect(-420, -70, 840, 140); c.restore();
  // moon with crater
  circ(c, 96, 96, 42, '#f7ead1'); circ(c, 96, 96, 58, 'rgba(247,234,209,.22)');
  circ(c, 80, 84, 8, 'rgba(200,180,150,.65)'); circ(c, 108, 112, 6, 'rgba(200,180,150,.65)');
  if (side === 0) circ(c, 112, 78, 10, 'rgba(190,168,138,.8)');           // DIFF crater
  // ringed planet
  circ(c, 478, 108, 30, '#f2c14e');
  ell(c, 478, 100, 30, 9, 'rgba(180,120,50,.45)');
  if (side === 0) {                                                       // DIFF planet ring
    c.beginPath(); c.ellipse(478, 112, 58, 15, -0.28, 0, TAU);
    c.strokeStyle = '#ffe3a3'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.ellipse(478, 112, 58, 15, -0.28, 0.15, Math.PI - 0.15);
    c.strokeStyle = '#f7ead1'; c.stroke();
  }
  circ(c, 382, 66, 13, '#ff8fab'); circ(c, 556, 196, 10, '#4cc9f0');
  // constellation (ladle) — one star missing on the right
  const con = [[196, 120], [238, 96], [282, 104], [312, 140], [352, 132], [356, 176], [314, 184]];
  c.strokeStyle = 'rgba(160,195,255,.55)'; c.lineWidth = 2;
  c.beginPath(); con.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  con.forEach(([x, y], i) => { if (!(side === 1 && i === 3)) star4(c, x, y, 9, '#cfe4ff'); }); // DIFF star
  if (side === 0) {                                                       // DIFF shooting star
    const sx = 218, sy = 240; // frozen mid-streak so the marked spot stays true
    const grad = c.createLinearGradient(sx, sy, sx - 92, sy - 40);
    grad.addColorStop(0, 'rgba(255,255,255,.95)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
    c.strokeStyle = grad; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx - 92, sy - 40); c.stroke();
    star4(c, sx, sy, 11, '#ffffff');
  }
  // hills + pines
  poly(c, [[0, 600], [0, 452], [190, 404], [420, 444], [600, 410], [600, 600]], '#16264a');
  poly(c, [[0, 600], [0, 516], [260, 478], [600, 510], [600, 600]], '#101d3a');
  pine(c, 44, 520, 1.25, '#0e2a22', '#14382c'); pine(c, 556, 514, 1.35, '#0e2a22', '#14382c');
  pine(c, 96, 566, 1.0, '#0e2a22', '#14382c'); pine(c, 512, 572, 1.05, '#0e2a22', '#14382c');
  // observatory dome (centre-left)
  rect(c, 168, 440, 190, 116, '#8d99b8');
  rect(c, 168, 440, 190, 16, '#75829f');
  for (let i = 0; i < 5; i++) rect(c, 186 + i * 36, 472, 20, 28, '#ffd98a');
  rrect(c, 244, 496, 38, 60, 14, '#4a3428');
  c.beginPath(); c.arc(263, 442, 104, Math.PI, TAU); c.closePath();
  c.fillStyle = '#d7deee'; c.fill();
  c.beginPath(); c.arc(263, 442, 104, Math.PI, TAU);
  c.strokeStyle = '#9aa8c4'; c.lineWidth = 4; c.stroke();
  poly(c, [[300, 356], [352, 442], [316, 442], [278, 368]], '#2b3550');    // dome slit
  // telescope poking out
  c.save(); c.translate(316, 392); c.rotate(-0.72);
  rrect(c, -14, -118, 28, 128, 9, side === 0 ? '#e63946' : '#1f9e8f');    // DIFF telescope
  rect(c, -17, -124, 34, 16, '#f2c14e'); rect(c, -10, 8, 20, 14, '#33415c');
  c.restore();
  line(c, 212, 352, 212, 312, '#9aa8c4', 4);
  if (side === 0) tri(c, 212, 312, 212, 334, 248, 323, '#ef476f');        // DIFF dome flag
  // cabin (right)
  house(c, 428, 556, 118, 78, '#6e4a33', '#3f2c20', '#ffd98a');
  if (side === 1) rect(c, 520, 492, 16, 16, '#33415c');                    // DIFF cabin window
  rect(c, 512, 448, 16, 30, '#5a4636');
  circ(c, 524, 434, 9, 'rgba(220,228,245,.8)'); circ(c, 536, 414, 12, 'rgba(220,228,245,.65)');
  // owl on a branch (left foreground)
  line(c, 0, 356, 128, 330, '#2c2118', 12);
  if (side === 0) {                                                       // DIFF owl
    ell(c, 78, 292, 27, 36, '#8a6a45');
    ell(c, 78, 304, 17, 24, '#e8d9bd');
    circ(c, 78, 254, 23, '#9a7a50');
    circ(c, 69, 252, 10, '#f6efe3'); circ(c, 87, 252, 10, '#f6efe3');
    circ(c, 69, 252, 4.4, '#14202e'); circ(c, 87, 252, 4.4, '#14202e');
    tri(c, 73, 262, 83, 262, 78, 270, '#f4842c');
    tri(c, 58, 238, 66, 240, 60, 224, '#8a6a45'); tri(c, 98, 238, 90, 240, 96, 224, '#8a6a45');
    ell(c, 54, 296, 11, 26, '#77582f', 0.3); ell(c, 102, 296, 11, 26, '#77582f', -0.3);
  }
  // path of lanterns to the dome
  lampPost(c, 104, 598, 0.72); lampPost(c, 140, 592, 0.62);
  lampPost(c, 396, 588, 0.8);
}

// --------------------------------------------------------------- 8 · Autumn Fair
function paintFair(c, side, t) {
  skyGrad(c, [[0, '#5b4a8a'], [0.45, '#d96c6c'], [0.72, '#f7a267'], [1, '#f9c784']]);
  circ(c, 300, 330, 56, '#ffd97a'); circ(c, 300, 330, 78, 'rgba(255,205,110,.35)');
  cloud(c, 110, 90, 0.95, 'rgba(255,214,196,.92)'); cloud(c, 500, 70, 0.8, 'rgba(255,205,190,.9)');
  bird(c, 180, 150, 0.9, '#4a3550'); bird(c, 420, 128, 0.8, '#4a3550');
  // hot-air balloon
  const bx = 486, by = 168 + Math.sin(t * 0.7) * 5;
  ell(c, bx, by, 44, 52, '#e63946');
  ell(c, bx, by, 18, 52, side === 0 ? '#ffd166' : '#2ec4b6');             // DIFF balloon stripe
  ell(c, bx - 30, by, 12, 44, '#f4842c'); ell(c, bx + 30, by, 12, 44, '#f4842c');
  line(c, bx - 24, by + 44, bx - 13, by + 72, '#5b4030', 3);
  line(c, bx + 24, by + 44, bx + 13, by + 72, '#5b4030', 3);
  rrect(c, bx - 16, by + 72, 32, 24, 4, '#8a5a33');
  // ferris wheel (left)
  const fx = 168, fy = 300, fr = 138, rot = 0; // cabins hold still: one is a marked difference
  line(c, fx - 62, 540, fx, fy, '#4a3550', 10); line(c, fx + 62, 540, fx, fy, '#4a3550', 10);
  c.beginPath(); c.arc(fx, fy, fr, 0, TAU);
  c.strokeStyle = '#f6efe3'; c.lineWidth = 7; c.stroke();
  c.beginPath(); c.arc(fx, fy, fr - 26, 0, TAU);
  c.strokeStyle = 'rgba(246,239,227,.6)'; c.lineWidth = 4; c.stroke();
  const cabinCols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#c77dff', '#ff9f1c'];
  for (let i = 0; i < 10; i++) {
    const a = rot + (i / 10) * TAU;
    const px = fx + Math.cos(a) * fr, py = fy + Math.sin(a) * fr;
    line(c, fx, fy, px, py, 'rgba(246,239,227,.75)', 3.5);
    circ(c, fx + Math.cos(a) * (fr - 13), fy + Math.sin(a) * (fr - 13), 5, '#ffe6a3');
    const col = (i === 1 && side === 1) ? '#7b2d8b' : cabinCols[i % 6];   // DIFF cabin
    rrect(c, px - 17, py + 2, 34, 28, 8, col);
    rect(c, px - 11, py + 8, 22, 11, '#eaf6ff');
  }
  circ(c, fx, fy, 17, '#ffd94d'); star4(c, fx, fy, 12, '#f4842c');
  // ground
  poly(c, [[0, 600], [0, 500], [600, 478], [600, 600]], '#7a4a5e');
  poly(c, [[0, 600], [0, 548], [600, 532], [600, 600]], '#66405a');
  // carousel (right)
  const cx = 452;
  rect(c, cx - 6, 348, 12, 150, '#8a5a33');
  poly(c, [[cx - 118, 356], [cx + 118, 356], [cx, 268]], '#b03a5b');
  for (let i = 0; i < 6; i++)
    poly(c, [[cx - 118 + i * 40, 356], [cx - 98 + i * 40, 356], [cx - 14 + i * 7, 272]],
      i % 2 ? '#f6efe3' : '#d64550');
  circ(c, cx, 262, 10, '#ffd94d');
  ell(c, cx, 502, 124, 20, '#8a5a33'); ell(c, cx, 494, 124, 20, '#a9713f');
  const horse = (hx, hy, col, mane) => {
    ell(c, hx, hy, 34, 17, col);
    c.beginPath(); c.moveTo(hx + 26, hy - 8);
    c.quadraticCurveTo(hx + 44, hy - 30, hx + 50, hy - 40);
    c.strokeStyle = col; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    ell(c, hx + 56, hy - 42, 14, 9, col, 0.5);
    tri(c, hx + 44, hy - 52, hx + 50, hy - 52, hx + 46, hy - 62, col);
    c.beginPath(); c.moveTo(hx + 24, hy - 34);
    c.quadraticCurveTo(hx + 34, hy - 14, hx + 28, hy + 4);
    c.strokeStyle = mane; c.lineWidth = 9; c.stroke();
    line(c, hx - 24, hy + 12, hx - 34, hy + 36, col, 9);
    line(c, hx + 22, hy + 12, hx + 34, hy + 34, col, 9);
    c.beginPath(); c.moveTo(hx - 34, hy - 6);
    c.quadraticCurveTo(hx - 52, hy + 8, hx - 46, hy + 30);
    c.strokeStyle = mane; c.lineWidth = 8; c.stroke();
    rrect(c, hx - 14, hy - 22, 28, 16, 5, '#ffd166');
    circ(c, hx + 58, hy - 44, 2.6, '#2b1c10');
  };
  horse(cx - 72, 440, '#f6efe3', '#d64550');
  horse(cx + 18, 452, side === 0 ? '#c98d4e' : '#8ecae6', '#7b2d8b');     // DIFF horse
  line(c, cx - 72, 356, cx - 72, 496, '#d9c9a3', 4);
  line(c, cx + 18, 356, cx + 18, 496, '#d9c9a3', 4);
  line(c, cx + 92, 356, cx + 92, 496, '#d9c9a3', 4);
  // striped tent (centre)
  poly(c, [[238, 540], [382, 540], [310, 400]], '#f6efe3');
  for (let i = 0; i < 4; i++)
    poly(c, [[256 + i * 34, 540], [274 + i * 34, 540], [310, 400]], i % 2 ? '#d64550' : '#f4842c');
  poly(c, [[286, 540], [334, 540], [310, 466]], '#4a2438');
  line(c, 310, 400, 310, 364, '#6b4632', 4);
  tri(c, 310, 364, 310, 390, 348, 377, side === 0 ? '#ffd166' : '#06d6a0'); // DIFF tent flag
  // bunting + string lights across the top
  bunting(c, 8, 196, 300, 150, 60, ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0'], 9);
  bunting(c, 300, 150, 592, 210, 60, ['#ffd166', '#c77dff', '#ff9f1c', '#ef476f'], 9);
  if (side === 1) tri(c, 138, 196, 162, 196, 150, 224, '#2b2f3a');        // DIFF pennant
  // ticket booth (left foreground)
  rrect(c, 30, 448, 104, 96, 8, '#2e7d6b');
  poly(c, [[20, 452], [144, 452], [82, 406]], '#d64550');
  rect(c, 48, 470, 68, 42, '#eaf6ff');
  rect(c, 48, 512, 68, 10, '#ffd166');
  if (side === 0) star4(c, 82, 491, 15, '#f4842c');                       // DIFF booth star
  // balloon bunch by the booth
  balloon(c, 168, 452, 1, '#ef476f'); balloon(c, 196, 470, 0.9, '#ffd166');
  if (side === 0) balloon(c, 150, 486, 0.85, '#4cc9f0');                  // DIFF balloon
  // pumpkins + autumn trees
  const pumpkin = (x, y, s, face) => {
    ell(c, x, y, 30 * s, 23 * s, '#f4842c');
    ell(c, x - 15 * s, y, 15 * s, 21 * s, '#e8761f'); ell(c, x + 15 * s, y, 15 * s, 21 * s, '#e8761f');
    rect(c, x - 4 * s, y - 30 * s, 8 * s, 11 * s, '#2e7d3a');
    if (face) {
      tri(c, x - 15 * s, y - 6 * s, x - 5 * s, y - 6 * s, x - 10 * s, y - 15 * s, '#4a2438');
      tri(c, x + 5 * s, y - 6 * s, x + 15 * s, y - 6 * s, x + 10 * s, y - 15 * s, '#4a2438');
      poly(c, [[x - 15 * s, y + 8 * s], [x + 15 * s, y + 8 * s], [x + 8 * s, y + 16 * s],
               [x, y + 10 * s], [x - 8 * s, y + 16 * s]], '#4a2438');
    }
  };
  pumpkin(210, 566, 1, side === 0);                                       // DIFF pumpkin face
  pumpkin(258, 580, 0.75, false); pumpkin(548, 574, 0.9, false);
  roundTree(c, 566, 470, 0.95, ['#e8761f', '#f4a259', '#d64550']);
  roundTree(c, 36, 420, 0.8, ['#d64550', '#f4842c', '#e8a35c']);
  // string-light bulbs along the ground path; one dark on the right
  for (let i = 0; i < 8; i++) {
    const x = 160 + i * 42, y = 522 + Math.sin(i * 1.1) * 5;
    line(c, x, y + 16, x, y, '#4a3550', 3);
    circ(c, x, y - 5, 6, (side === 1 && i === 5) ? '#5a4a66' : '#ffe6a3'); // DIFF bulb
  }
}

// ------------------------------------------------------------------- registry
// diffs: x/y/r in 600x600 scene space, matching the DIFF marks in painters.
export const SCENES = [
  { name: 'Harbor Dawn', sub: 'lighthouse · sailboats · gulls', paint: paintHarbor, diffs: [
    { x: 505, y: 108, r: 62, label: 'a cloud drifted away' },
    { x: 300, y: 152, r: 28, label: 'a gull is missing' },
    { x: 100, y: 318, r: 46, label: 'the lighthouse changed stripes' },
    { x: 408, y: 472, r: 56, label: 'a sailboat sailed off' },
    { x: 492, y: 520, r: 32, label: 'the barrel changed colour' },
  ]},
  { name: 'Alpine Village', sub: 'peaks · church · cable car', paint: paintAlpine, diffs: [
    { x: 428, y: 164, r: 42, label: 'the cable car is gone' },
    { x: 301, y: 300, r: 38, label: 'the spire changed colour' },
    { x: 462, y: 464, r: 58, label: 'the chalet windows went dark' },
    { x: 163, y: 382, r: 46, label: 'chimney smoke thinned out' },
    { x: 368, y: 418, r: 54, label: 'a pine tree vanished' },
    { x: 468, y: 562, r: 44, label: 'a sheep turned black' },
  ]},
  { name: 'Desert Oasis', sub: 'palms · camel · pond', paint: paintOasis, diffs: [
    { x: 282, y: 142, r: 28, label: 'a bird flew away' },
    { x: 382, y: 496, r: 36, label: 'a water lily is missing' },
    { x: 104, y: 398, r: 38, label: 'the coconuts fell' },
    { x: 182, y: 408, r: 54, label: 'the tent stripe changed' },
    { x: 432, y: 351, r: 44, label: 'the camel saddle changed' },
    { x: 548, y: 500, r: 34, label: 'the cactus lost its bloom' },
  ]},
  { name: 'Rainforest Falls', sub: 'waterfall · toucan · monkey', paint: paintRainforest, diffs: [
    { x: 300, y: 202, r: 42, label: 'a rainbow band faded' },
    { x: 368, y: 524, r: 40, label: 'a boulder rolled away' },
    { x: 166, y: 160, r: 38, label: 'the toucan beak changed' },
    { x: 540, y: 238, r: 34, label: 'the monkey ate the banana' },
    { x: 240, y: 84, r: 36, label: 'a butterfly changed colour' },
    { x: 516, y: 546, r: 36, label: 'an orchid is missing' },
    { x: 196, y: 542, r: 36, label: 'the frog hopped off' },
  ]},
  { name: 'Winter Market', sub: 'tree · stalls · snowman', paint: paintMarket, diffs: [
    { x: 520, y: 82, r: 44, label: 'the moon lost a bite' },
    { x: 300, y: 168, r: 34, label: 'the tree star is gone' },
    { x: 262, y: 356, r: 30, label: 'an ornament changed colour' },
    { x: 508, y: 434, r: 58, label: 'the stall awning changed' },
    { x: 196, y: 478, r: 40, label: 'the snowman scarf changed' },
    { x: 406, y: 558, r: 38, label: 'a gift changed colour' },
    { x: 96, y: 368, r: 40, label: 'a lamp went out' },
  ]},
  { name: 'Coral Reef', sub: 'turtle · octopus · treasure', paint: paintReef, diffs: [
    { x: 84, y: 108, r: 46, label: 'a jellyfish drifted off' },
    { x: 220, y: 206, r: 36, label: 'a golden shell spot vanished' },
    { x: 452, y: 306, r: 48, label: 'a fish changed colour' },
    { x: 492, y: 448, r: 58, label: 'the octopus changed colour' },
    { x: 148, y: 492, r: 60, label: 'the treasure chest closed' },
    { x: 300, y: 532, r: 46, label: 'the coral changed colour' },
    { x: 262, y: 556, r: 38, label: 'the starfish crawled away' },
    { x: 342, y: 362, r: 42, label: 'three bubbles popped' },
  ]},
  { name: 'Night Observatory', sub: 'dome · telescope · owl', paint: paintObservatory, diffs: [
    { x: 112, y: 78, r: 32, label: 'a moon crater vanished' },
    { x: 478, y: 110, r: 62, label: 'the planet lost its ring' },
    { x: 312, y: 140, r: 32, label: 'a constellation star went out' },
    { x: 190, y: 228, r: 52, label: 'a shooting star streaked by' },
    { x: 78, y: 282, r: 52, label: 'the owl flew away' },
    { x: 356, y: 330, r: 54, label: 'the telescope changed colour' },
    { x: 228, y: 323, r: 34, label: 'the dome flag is gone' },
    { x: 528, y: 500, r: 34, label: 'a cabin window went dark' },
  ]},
  { name: 'Autumn Fair', sub: 'ferris wheel · carousel · tents', paint: paintFair, diffs: [
    { x: 486, y: 168, r: 58, label: 'the balloon stripe changed' },
    { x: 310, y: 377, r: 34, label: 'the tent flag changed' },
    { x: 150, y: 206, r: 34, label: 'a pennant turned black' },
    { x: 82, y: 491, r: 36, label: 'the booth star vanished' },
    { x: 150, y: 486, r: 40, label: 'a balloon floated away' },
    { x: 470, y: 452, r: 58, label: 'a carousel horse changed' },
    { x: 210, y: 562, r: 42, label: 'the pumpkin lost its face' },
    { x: 370, y: 514, r: 32, label: 'a path light went out' },
    { x: 280, y: 397, r: 44, label: 'a ferris cabin changed colour' },
  ]},
];
