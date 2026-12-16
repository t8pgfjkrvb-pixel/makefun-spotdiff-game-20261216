// art.js — tiny procedural painting kit shared by every postcard scene.
// No images, no fonts, no network: every picture is drawn with canvas paths,
// and both twins come from the same painter so they differ only where marked.

/** Deterministic PRNG so scatter (stars, flowers, snow) is identical in both twins. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const TAU = Math.PI * 2;

export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function rect(c, x, y, w, h, fill) {
  if (fill) c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}
export function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function line(c, x1, y1, x2, y2, stroke, w = 3, cap = 'round') {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = cap; c.stroke();
}
export function skyGrad(c, stops, w = 600, h = 600) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 46 * s, 20 * s, fill);
  ell(c, x - 34 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ell(c, x + 36 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ell(c, x + 2 * s, y - 13 * s, 28 * s, 17 * s, fill);
}
export function bird(c, x, y, s, col = '#33415c') {
  c.beginPath();
  c.moveTo(x - 14 * s, y);
  c.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 14 * s, y);
  c.strokeStyle = col; c.lineWidth = 3 * s; c.lineCap = 'round'; c.stroke();
}
export function pine(c, x, y, s, dark = '#1d5c3f', light = '#2e7d52') {
  rect(c, x - 4 * s, y - 16 * s, 8 * s, 18 * s, '#6b4632');
  tri(c, x - 30 * s, y - 12 * s, x + 30 * s, y - 12 * s, x, y - 62 * s, dark);
  tri(c, x - 24 * s, y - 42 * s, x + 24 * s, y - 42 * s, x, y - 88 * s, light);
  tri(c, x - 17 * s, y - 68 * s, x + 17 * s, y - 68 * s, x, y - 108 * s, dark);
}
export function roundTree(c, x, y, s, cols = ['#3f9142', '#57ab4e', '#2e7d3a']) {
  rect(c, x - 5 * s, y - 34 * s, 10 * s, 36 * s, '#7a5236');
  circ(c, x, y - 62 * s, 36 * s, cols[0]);
  circ(c, x - 28 * s, y - 44 * s, 24 * s, cols[1]);
  circ(c, x + 28 * s, y - 44 * s, 24 * s, cols[2]);
  circ(c, x + 4 * s, y - 84 * s, 24 * s, cols[1]);
}
export function house(c, x, y, w, h, wall, roof, winCol = '#ffe9a3') {
  rect(c, x, y - h, w, h, wall);
  tri(c, x - 8, y - h, x + w + 8, y - h, x + w / 2, y - h - w * 0.42, roof);
  rect(c, x + w / 2 - 9, y - 34, 18, 34, '#6b4632');
  rect(c, x + 10, y - h + 14, 16, 16, winCol);
  rect(c, x + w - 26, y - h + 14, 16, 16, winCol);
  line(c, x + 18, y - h + 14, x + 18, y - h + 30, '#8a6a45', 2);
  line(c, x + w - 18, y - h + 14, x + w - 18, y - h + 30, '#8a6a45', 2);
}
export function flower(c, x, y, s, petal) {
  line(c, x, y, x, y - 12 * s, '#2e7d3a', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    circ(c, x + Math.cos(a) * 6 * s, y - 16 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circ(c, x, y - 16 * s, 4 * s, '#ffd94d');
}
export function star4(c, x, y, r, fill) {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}
export function lampPost(c, x, y, s, lit = true) {
  line(c, x, y, x, y - 78 * s, '#2b2f3a', 5 * s);
  if (lit) {
    const g = c.createRadialGradient(x, y - 88 * s, 2, x, y - 88 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,214,120,.85)'); g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y - 88 * s, 34 * s, 0, TAU); c.fill();
  }
  circ(c, x, y - 88 * s, 11 * s, lit ? '#ffe6a3' : '#9aa3b2');
  tri(c, x - 15 * s, y - 96 * s, x + 15 * s, y - 96 * s, x, y - 112 * s, '#2b2f3a');
}
export function bunting(c, x1, y1, x2, y2, sag, cols, n = 9) {
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(40,30,20,.55)'; c.lineWidth = 2.5; c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    tri(c, px - 11, py, px + 11, py, px, py + 26, cols[i % cols.length]);
  }
}
export function fish(c, x, y, s, body, fin, flip = 1) {
  ell(c, x, y, 26 * s, 13 * s, body);
  tri(c, x - 24 * s * flip, y, x - 42 * s * flip, y - 14 * s, x - 42 * s * flip, y + 14 * s, fin);
  tri(c, x - 2 * s, y - 10 * s, x + 12 * s, y - 10 * s, x + 4 * s, y - 22 * s, fin);
  circ(c, x + 14 * s * flip, y - 3 * s, 3.4 * s, '#14202e');
  c.beginPath(); c.arc(x + 6 * s * flip, y, 10 * s, -1.1, 1.1);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2.4 * s; c.stroke();
}
export function balloon(c, x, y, s, col) {
  ell(c, x, y, 20 * s, 25 * s, col);
  ell(c, x - 7 * s, y - 9 * s, 6 * s, 10 * s, 'rgba(255,255,255,.45)');
  tri(c, x - 4 * s, y + 24 * s, x + 4 * s, y + 24 * s, x, y + 31 * s, col);
  c.beginPath(); c.moveTo(x, y + 31 * s);
  c.quadraticCurveTo(x + 8 * s, y + 52 * s, x - 2 * s, y + 74 * s);
  c.strokeStyle = 'rgba(60,40,30,.6)'; c.lineWidth = 1.8; c.stroke();
}
