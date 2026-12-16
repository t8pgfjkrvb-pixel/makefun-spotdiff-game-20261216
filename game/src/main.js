// main.js — Almost Twins: game state, rendering, input, HUD and screens.
// The twin postcards fill almost the whole frame; the header stays thin so
// the pictures (and the giant "N LEFT" counter) read at thumbnail size.

import { SCENES } from './scenes.js';
import { circ, ell, rect, rrect, tri, line, star4, TAU } from './art.js';
import { HINTS_PER_SCENE, WRONG_TIME_PENALTY, WRONG_POINT_PENALTY, HINT_POINT_PENALTY,
         COMBO_WINDOW, sceneTime, hitTest, nextMultiplier, findPoints, applyPenalty,
         quadrantOf, starsFor, totalDifferences, formatTime } from './logic.js';
import { setMuted, isMuted, sfxFind, sfxWrong, sfxHint, sfxClick, sfxTick, sfxWin, sfxTimeUp } from './audio.js';

const W = 1280, H = 720;
const PANELS = [{ x: 12, y: 86, w: 620, h: 620 }, { x: 648, y: 86, w: 620, h: 620 }];
const SCALE = PANELS[0].w / 600;
const FONT = '"Avenir Next", "Segoe UI", system-ui, sans-serif';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot');

const game = {
  mode: 'title',            // title | play | pause | win | timeup | finale
  sceneIndex: 0,
  found: new Set(),
  foundAt: new Map(),
  score: 0, totalScore: 0,
  timeLeft: 0, totalTime: 0,
  mistakes: 0, hintsLeft: HINTS_PER_SCENE, hintsUsed: 0,
  multiplier: 1, lastFindAt: null, elapsed: 0,
  hint: null,               // { quadrant, until }
  marks: [],                // wrong-click X markers
  floats: [],               // floating score text
  shakeUntil: 0, pendingWinAt: 0,
  cursor: { x: 300, y: 300 }, cursorVisible: false, hover: null,
  unlocked: 1, stars: Array(SCENES.length).fill(0), best: Array(SCENES.length).fill(0),
  earnedStars: 0, lastTickSecond: -1,
};
let buttons = [];
let view = { scale: 1, ox: 0, oy: 0 };
let startStamp = performance.now();

function announce(text) { statusEl.textContent = text; }
function now() { return SHOT ? 2.4 : (performance.now() - startStamp) / 1000; }

function save() {
  try {
    localStorage.setItem('almost-twins', JSON.stringify(
      { unlocked: game.unlocked, stars: game.stars, best: game.best, muted: isMuted() }));
  } catch { /* private mode: progress simply does not persist */ }
}
function load() {
  try {
    const raw = localStorage.getItem('almost-twins');
    if (!raw) return;
    const data = JSON.parse(raw);
    game.unlocked = Math.min(SCENES.length, Math.max(1, data.unlocked || 1));
    if (Array.isArray(data.stars)) game.stars = data.stars.slice(0, SCENES.length);
    if (Array.isArray(data.best)) game.best = data.best.slice(0, SCENES.length);
    setMuted(!!data.muted);
  } catch { /* ignore corrupt saves */ }
}

function startScene(index) {
  const scene = SCENES[index];
  game.sceneIndex = index;
  game.mode = 'play';
  game.found = new Set(); game.foundAt = new Map();
  game.score = 0; game.mistakes = 0;
  game.hintsLeft = HINTS_PER_SCENE; game.hintsUsed = 0;
  game.totalTime = sceneTime(scene.diffs.length);
  game.timeLeft = game.totalTime;
  game.multiplier = 1; game.lastFindAt = null; game.elapsed = 0;
  game.hint = null; game.marks = []; game.floats = [];
  game.pendingWinAt = 0; game.lastTickSecond = -1;
  announce(`${scene.name}: find ${scene.diffs.length} differences.`);
}

function finishScene() {
  const scene = SCENES[game.sceneIndex];
  game.earnedStars = starsFor({ timeLeft: game.timeLeft, totalTime: game.totalTime,
                                mistakes: game.mistakes, hintsUsed: game.hintsUsed });
  game.score += Math.round(game.timeLeft) * 5;    // time bonus
  game.totalScore += game.score;
  game.stars[game.sceneIndex] = Math.max(game.stars[game.sceneIndex], game.earnedStars);
  game.best[game.sceneIndex] = Math.max(game.best[game.sceneIndex], game.score);
  game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length, game.sceneIndex + 2));
  game.mode = 'win';
  save(); sfxWin();
  announce(`${scene.name} complete. ${game.earnedStars} stars, score ${game.score}.`);
}

function mark(side, x, y) {
  if (game.mode !== 'play' || game.pendingWinAt) return;
  const scene = SCENES[game.sceneIndex];
  const hit = hitTest(scene.diffs, game.found, x, y);
  if (hit >= 0) {
    game.found.add(hit);
    game.foundAt.set(hit, now());
    game.multiplier = nextMultiplier(game.multiplier,
      game.lastFindAt === null ? null : game.elapsed - game.lastFindAt);
    game.lastFindAt = game.elapsed;
    const points = findPoints(game.multiplier);
    game.score += points;
    game.floats.push({ x, y: y - 34, side, text: `+${points}`, until: now() + 1.1, col: '#ffd94d' });
    if (game.hint && quadrantOf(scene.diffs[hit]) === game.hint.quadrant) game.hint = null;
    sfxFind(game.multiplier);
    const left = scene.diffs.length - game.found.size;
    announce(`Found: ${scene.diffs[hit].label}. ${left} left.`);
    if (left === 0) game.pendingWinAt = now() + 0.75;
  } else {
    game.mistakes++;
    game.multiplier = 1; game.lastFindAt = null;
    game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
    game.score = applyPenalty(game.score, WRONG_POINT_PENALTY);
    game.marks.push({ x, y, side, until: now() + 0.9 });
    game.floats.push({ x, y: y - 30, side, text: `-${WRONG_TIME_PENALTY}s`, until: now() + 1.0, col: '#ff6b6b' });
    game.shakeUntil = now() + 0.32;
    sfxWrong();
    announce(`Not a difference. Minus ${WRONG_TIME_PENALTY} seconds.`);
    if (game.timeLeft <= 0) { game.mode = 'timeup'; sfxTimeUp(); }
  }
}

function useHint() {
  if (game.mode !== 'play' || game.hintsLeft <= 0 || game.pendingWinAt) return;
  const scene = SCENES[game.sceneIndex];
  const unfound = scene.diffs.map((d, i) => i).filter(i => !game.found.has(i));
  if (!unfound.length) return;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft--; game.hintsUsed++;
  game.score = applyPenalty(game.score, HINT_POINT_PENALTY);
  game.hint = { quadrant: quadrantOf(scene.diffs[pick]), until: now() + 2.8 };
  sfxHint();
  announce('Hint: a difference glows in one quarter of the pictures.');
}

// ------------------------------------------------------------------ drawing
function text(str, x, y, size, col = '#fff', weight = 700, align = 'left') {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = col; ctx.fillText(str, x, y);
}
function button(x, y, w, h, label, action, opts = {}) {
  const col = opts.col || '#ffd94d';
  rrect(ctx, x, y, w, h, h / 2, opts.fill || 'rgba(255,255,255,.10)');
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2);
  ctx.strokeStyle = opts.ring || 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.stroke();
  text(label, x + w / 2, y + h / 2 + 1, opts.size || 19, opts.textCol || '#fff', 800, 'center');
  if (opts.dot !== undefined) circ(ctx, x + w - 14, y + 12, 5, col);
  buttons.push({ x, y, w, h, action });
}
function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241b38'); g.addColorStop(1, '#171126');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

function drawPanel(side, t) {
  const p = PANELS[side], scene = SCENES[game.sceneIndex];
  const shake = now() < game.shakeUntil ? Math.sin(now() * 90) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  // frame + postcard paper edge
  rrect(ctx, p.x - 4, p.y - 4, p.w + 8, p.h + 8, 18, '#f6efe3');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 14); ctx.clip();
  ctx.translate(p.x, p.y); ctx.scale(SCALE, SCALE);
  scene.paint(ctx, side, t);
  // hint quadrant glow
  if (game.hint && now() < game.hint.until) {
    const qx = (game.hint.quadrant % 2) * 300, qy = Math.floor(game.hint.quadrant / 2) * 300;
    const pulse = 0.20 + 0.10 * Math.sin(now() * 7);
    ctx.fillStyle = `rgba(255,217,77,${pulse})`;
    ctx.fillRect(qx, qy, 300, 300);
    ctx.setLineDash([16, 10]); ctx.lineWidth = 6; ctx.strokeStyle = '#ffd94d';
    ctx.strokeRect(qx + 5, qy + 5, 290, 290); ctx.setLineDash([]);
  }
  // found rings on BOTH twins
  for (const i of game.found) {
    const d = scene.diffs[i];
    const age = Math.min(1, (now() - (game.foundAt.get(i) ?? 0)) / 0.28);
    const r = Math.max(25, Math.min(46, d.r * 0.74)) * (0.6 + 0.4 * age);
    ctx.beginPath(); ctx.arc(d.x, d.y, r + 5, 0, TAU);
    ctx.strokeStyle = 'rgba(30,20,10,.55)'; ctx.lineWidth = 9; ctx.stroke();
    ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, TAU);
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 7; ctx.stroke();
    circ(ctx, d.x + r * 0.72, d.y - r * 0.72, 15, '#ffd94d');
    ctx.beginPath();
    ctx.moveTo(d.x + r * 0.72 - 7, d.y - r * 0.72);
    ctx.lineTo(d.x + r * 0.72 - 2, d.y - r * 0.72 + 6);
    ctx.lineTo(d.x + r * 0.72 + 8, d.y - r * 0.72 - 6);
    ctx.strokeStyle = '#5b3a00'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.stroke();
  }
  // wrong-click X
  for (const m of game.marks) {
    if (m.side !== side || now() > m.until) continue;
    ctx.strokeStyle = '#ff4757'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    line(ctx, m.x - 17, m.y - 17, m.x + 17, m.y + 17, '#ff4757', 8);
    line(ctx, m.x + 17, m.y - 17, m.x - 17, m.y + 17, '#ff4757', 8);
  }
  // magnifier cursor, mirrored on the twin
  const cur = game.hover || (game.cursorVisible ? game.cursor : null);
  if (cur && game.mode === 'play') {
    ctx.beginPath(); ctx.arc(cur.x, cur.y, 30, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.arc(cur.x, cur.y, 34, 0, TAU);
    ctx.strokeStyle = 'rgba(20,16,40,.5)'; ctx.lineWidth = 2; ctx.stroke();
    circ(ctx, cur.x, cur.y, 3.5, '#ffffff');
  }
  ctx.restore();
  // A / B chip
  rrect(ctx, p.x + 12, p.y + 12, 40, 34, 10, 'rgba(20,14,36,.72)');
  text(side === 0 ? 'A' : 'B', p.x + 32, p.y + 30, 22, '#ffd94d', 900, 'center');
  ctx.restore();
}

function drawHeader() {
  const scene = SCENES[game.sceneIndex];
  const left = scene.diffs.length - game.found.size;
  text(`${game.sceneIndex + 1}. ${scene.name}`, 16, 28, 27, '#ffffff', 900);
  const timeCol = game.timeLeft <= 15 && game.mode === 'play' ? '#ff6b6b' : '#cfc6ea';
  text(`SCORE ${game.score}    TIME ${formatTime(game.timeLeft)}`, 16, 60, 20, timeCol, 700);
  // giant remaining counter — the thumbnail hook
  const label = left === 1 ? '1 LEFT' : `${left} LEFT`;
  ctx.font = `900 54px ${FONT}`;
  const tw = ctx.measureText(label).width;
  rrect(ctx, W / 2 - tw / 2 - 30, 4, tw + 60, 60, 20, '#ffd94d');
  text(label, W / 2, 35, 54, '#3a2703', 900, 'center');
  // progress dots under the counter
  const n = scene.diffs.length, gap = 22, x0 = W / 2 - ((n - 1) * gap) / 2;
  for (let i = 0; i < n; i++)
    circ(ctx, x0 + i * gap, 74, 5.5, game.found.has(i) ? '#ffd94d' : 'rgba(255,255,255,.28)');
  if (game.multiplier > 1 && game.mode === 'play' &&
      game.lastFindAt !== null && game.elapsed - game.lastFindAt < COMBO_WINDOW)
    text(`COMBO x${game.multiplier}`, 306, 60, 21, '#ff9f1c', 900);
  button(886, 16, 118, 48, `HINT ${game.hintsLeft}`, useHint,
    { fill: game.hintsLeft ? 'rgba(255,217,77,.18)' : 'rgba(255,255,255,.05)',
      textCol: game.hintsLeft ? '#ffd94d' : '#8d84a8', ring: 'rgba(255,217,77,.6)' });
  button(1012, 16, 56, 48, game.mode === 'pause' ? '▶' : '❚❚', togglePause, { size: 20 });
  button(1076, 16, 92, 48, isMuted() ? 'MUTED' : 'SOUND', toggleMute, { size: 17 });
  button(1176, 16, 88, 48, 'MENU', () => { game.mode = 'title'; sfxClick(); }, { size: 18 });
}

function drawFloats() {
  for (const f of game.floats) {
    if (now() > f.until) continue;
    const p = PANELS[f.side];
    const rise = (1.1 - (f.until - now())) * 44;
    const x = p.x + f.x * SCALE, y = p.y + f.y * SCALE - rise;
    ctx.font = `900 34px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(25,18,40,.85)';
    ctx.strokeText(f.text, x, y);
    ctx.fillStyle = f.col; ctx.fillText(f.text, x, y);
  }
}

function drawTitle(t) {
  text('ALMOST TWINS', W / 2, 56, 62, '#ffffff', 900, 'center');
  text(`8 postcards · ${totalDifferences(SCENES)} differences · click either picture where they differ`,
    W / 2, 104, 24, '#cfc6ea', 600, 'center');
  const totalStars = game.stars.reduce((a, b) => a + b, 0);
  if (totalStars > 0)
    text(`★ ${totalStars} / ${SCENES.length * 3}`, W - 90, 56, 28, '#ffd94d', 900, 'center');
  const cw = 288, ch = 238, gap = 16, x0 = 40, y0 = 136;
  SCENES.forEach((scene, i) => {
    const x = x0 + (i % 4) * (cw + gap), y = y0 + Math.floor(i / 4) * (ch + 18);
    const locked = i >= game.unlocked;
    rrect(ctx, x, y, cw, ch, 16, '#2c2145');
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x + 8, y + 8, cw - 16, 158, 12); ctx.clip();
    ctx.translate(x + 8, y + 8 - 52); ctx.scale((cw - 16) / 600, (cw - 16) / 600);
    scene.paint(ctx, 0, t);
    ctx.restore();
    if (locked) {
      rrect(ctx, x + 8, y + 8, cw - 16, 158, 12, 'rgba(18,12,32,.66)');
      text('LOCKED', x + cw / 2, y + 87, 30, '#cfc6ea', 900, 'center');
    }
    text(`${i + 1}. ${scene.name}`, x + 16, y + 190, 24, '#ffffff', 800);
    text(`${scene.diffs.length} differences`, x + 16, y + 218, 19, '#a99cc9', 600);
    for (let s = 0; s < 3; s++)
      star4(ctx, x + cw - 84 + s * 30, y + 204, 13, s < game.stars[i] ? '#ffd94d' : 'rgba(255,255,255,.22)');
    if (!locked) buttons.push({ x, y, w: cw, h: ch, action: () => { sfxClick(); startScene(i); } });
  });
  text('Arrows/WASD magnifier · Enter mark · H hint · P pause · R restart · M sound',
    W / 2, H - 26, 20, '#8d84a8', 600, 'center');
}

function overlayCard(title, titleCol = '#ffffff') {
  ctx.fillStyle = 'rgba(14,10,26,.62)'; ctx.fillRect(0, 0, W, H);
  rrect(ctx, W / 2 - 300, 168, 600, 384, 26, '#2c2145');
  ctx.beginPath(); ctx.roundRect(W / 2 - 300, 168, 600, 384, 26);
  ctx.strokeStyle = 'rgba(255,217,77,.55)'; ctx.lineWidth = 3; ctx.stroke();
  text(title, W / 2, 228, 46, titleCol, 900, 'center');
}

function drawWin() {
  const scene = SCENES[game.sceneIndex];
  overlayCard('POSTCARD COMPLETE', '#ffd94d');
  for (let s = 0; s < 3; s++)
    star4(ctx, W / 2 - 84 + s * 84, 308, 40, s < game.earnedStars ? '#ffd94d' : 'rgba(255,255,255,.20)');
  text(`${scene.name} — all ${scene.diffs.length} differences found`, W / 2, 372, 25, '#ffffff', 700, 'center');
  text(`Score ${game.score}   ·   Time left ${formatTime(game.timeLeft)}   ·   Mistakes ${game.mistakes}   ·   Hints ${game.hintsUsed}`,
    W / 2, 412, 22, '#cfc6ea', 600, 'center');
  const last = game.sceneIndex === SCENES.length - 1;
  button(W / 2 - 262, 452, 168, 58, 'REPLAY', () => startScene(game.sceneIndex), { size: 22 });
  button(W / 2 - 84, 452, 168, 58, 'MENU', () => { game.mode = 'title'; }, { size: 22 });
  button(W / 2 + 94, 452, 168, 58, last ? 'FINALE' : 'NEXT ▶',
    () => { if (last) game.mode = 'finale'; else startScene(game.sceneIndex + 1); },
    { size: 22, fill: '#ffd94d', textCol: '#3a2703', ring: '#ffd94d' });
}

function drawPause() {
  overlayCard('PAUSED');
  text(SCENES[game.sceneIndex].name, W / 2, 300, 28, '#cfc6ea', 700, 'center');
  button(W / 2 - 262, 380, 168, 58, 'RESUME', togglePause, { size: 22, fill: '#ffd94d', textCol: '#3a2703' });
  button(W / 2 - 84, 380, 168, 58, 'RESTART', () => startScene(game.sceneIndex), { size: 22 });
  button(W / 2 + 94, 380, 168, 58, 'MENU', () => { game.mode = 'title'; }, { size: 22 });
}

function drawTimeUp() {
  const scene = SCENES[game.sceneIndex];
  overlayCard("TIME'S UP", '#ff6b6b');
  text(`You found ${game.found.size} of ${scene.diffs.length} in ${scene.name}.`,
    W / 2, 316, 27, '#ffffff', 700, 'center');
  text('Wrong clicks cost 5 seconds — hunt carefully, chain finds for combos.',
    W / 2, 356, 21, '#cfc6ea', 600, 'center');
  button(W / 2 - 176, 420, 168, 58, 'RETRY', () => startScene(game.sceneIndex),
    { size: 22, fill: '#ffd94d', textCol: '#3a2703' });
  button(W / 2 + 8, 420, 168, 58, 'MENU', () => { game.mode = 'title'; }, { size: 22 });
}

function drawFinale(t) {
  const totalStars = game.stars.reduce((a, b) => a + b, 0);
  overlayCard('CAMPAIGN COMPLETE', '#ffd94d');
  for (let s = 0; s < 3; s++) star4(ctx, W / 2 - 84 + s * 84, 300, 40, '#ffd94d');
  text(`All 8 postcards · ${totalDifferences(SCENES)} differences spotted`, W / 2, 372, 27, '#ffffff', 800, 'center');
  text(`Stars ${totalStars} / ${SCENES.length * 3}   ·   Campaign score ${game.totalScore}`,
    W / 2, 414, 24, '#cfc6ea', 700, 'center');
  // confetti
  const cols = ['#ef476f', '#ffd166', '#06d6a0', '#4cc9f0', '#c77dff'];
  for (let i = 0; i < 70; i++) {
    const x = (i * 173 + t * (40 + (i % 5) * 22)) % W;
    const y = (i * 97 + t * (70 + (i % 7) * 18)) % H;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i);
    rect(ctx, -6, -3, 12, 6, cols[i % 5]); ctx.restore();
  }
  button(W / 2 - 176, 452, 168, 58, 'PLAY AGAIN', () => { game.totalScore = 0; startScene(0); },
    { size: 21, fill: '#ffd94d', textCol: '#3a2703' });
  button(W / 2 + 8, 452, 168, 58, 'MENU', () => { game.mode = 'title'; }, { size: 22 });
}

function togglePause() {
  if (game.mode === 'play') game.mode = 'pause';
  else if (game.mode === 'pause') game.mode = 'play';
  sfxClick();
}
function toggleMute() { setMuted(!isMuted()); save(); if (!isMuted()) sfxClick(); }

function render() {
  const t = now();
  buttons = [];
  ctx.setTransform(view.scale, 0, 0, view.scale, view.ox, view.oy);
  drawBackground();
  if (game.mode === 'title') {
    drawTitle(t);
  } else {
    drawPanel(0, t); drawPanel(1, t);
    drawHeader(); drawFloats();
    if (game.mode === 'win') drawWin();
    else if (game.mode === 'pause') drawPause();
    else if (game.mode === 'timeup') drawTimeUp();
    else if (game.mode === 'finale') drawFinale(t);
  }
  if (SHOT) window.__shotReady = true;
}

// -------------------------------------------------------------------- input
function toLogical(event) {
  const r = canvas.getBoundingClientRect();
  return { x: (event.clientX - r.left - view.ox) / view.scale,
           y: (event.clientY - r.top - view.oy) / view.scale };
}
function panelAt(x, y) {
  for (let side = 0; side < 2; side++) {
    const p = PANELS[side];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h)
      return { side, sx: (x - p.x) / SCALE, sy: (y - p.y) / SCALE };
  }
  return null;
}
canvas.addEventListener('pointerdown', event => {
  const { x, y } = toLogical(event);
  for (const b of buttons)
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { b.action(); return; }
  const hit = panelAt(x, y);
  if (hit) { game.cursor = { x: hit.sx, y: hit.sy }; mark(hit.side, hit.sx, hit.sy); }
});
canvas.addEventListener('pointermove', event => {
  const { x, y } = toLogical(event);
  const hit = panelAt(x, y);
  game.hover = hit ? { x: hit.sx, y: hit.sy } : null;
  if (hit) game.cursor = { x: hit.sx, y: hit.sy };
});
canvas.addEventListener('pointerleave', () => { game.hover = null; });

window.addEventListener('keydown', event => {
  const k = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 15;
  const moves = { arrowleft: [-step, 0], a: [-step, 0], arrowright: [step, 0], d: [step, 0],
                  arrowup: [0, -step], w: [0, -step], arrowdown: [0, step], s: [0, step] };
  if (moves[k] && game.mode === 'play') {
    event.preventDefault();
    game.cursorVisible = true; game.hover = null;
    game.cursor.x = Math.max(0, Math.min(600, game.cursor.x + moves[k][0]));
    game.cursor.y = Math.max(0, Math.min(600, game.cursor.y + moves[k][1]));
  } else if ((k === 'enter' || k === ' ') && game.mode === 'play') {
    event.preventDefault(); mark(0, game.cursor.x, game.cursor.y);
  } else if (k === 'h') useHint();
  else if (k === 'p' || k === 'escape') togglePause();
  else if (k === 'r' && game.mode !== 'title') startScene(game.sceneIndex);
  else if (k === 'm') toggleMute();
  else if (k >= '1' && k <= '8') {
    const i = Number(k) - 1;
    if (i < game.unlocked) startScene(i);
  } else if (k === 'n' && game.mode === 'win') {
    if (game.sceneIndex === SCENES.length - 1) game.mode = 'finale';
    else startScene(game.sceneIndex + 1);
  }
});

function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  view.scale = Math.min(canvas.width / W, canvas.height / H);
  view.ox = (canvas.width - W * view.scale) / 2;
  view.oy = (canvas.height - H * view.scale) / 2;
}
window.addEventListener('resize', resize);

// ---------------------------------------------------------------- shot modes
function setupShot() {
  game.unlocked = SCENES.length;
  if (SHOT === 'cover') {
    startScene(7);
    [0, 3, 6].forEach(i => { game.found.add(i); game.foundAt.set(i, 0); });
    game.score = 1250; game.timeLeft = 164; game.multiplier = 3;
    game.elapsed = 40; game.lastFindAt = 39;
  } else if (SHOT === 'play') {
    startScene(0);
    [2, 3].forEach(i => { game.found.add(i); game.foundAt.set(i, 0); });
    game.score = 640; game.timeLeft = 138; game.elapsed = 32;
  } else if (SHOT === 'hint') {
    startScene(3);
    game.found.add(2); game.foundAt.set(2, 0);
    game.score = 410; game.timeLeft = 172; game.hintsLeft = 2; game.hintsUsed = 1;
    game.hint = { quadrant: quadrantOf(SCENES[3].diffs[0]), until: 999 };
  } else if (SHOT === 'win') {
    startScene(4);
    SCENES[4].diffs.forEach((_, i) => { game.found.add(i); game.foundAt.set(i, 0); });
    game.score = 1180; game.timeLeft = 96; game.mistakes = 1;
    game.earnedStars = 3; game.mode = 'win';
  }
}

// --------------------------------------------------------------------- loop
load();
resize();
if (SHOT) setupShot();
let lastFrame = performance.now();
function frame(stamp) {
  const dt = Math.min(0.05, (stamp - lastFrame) / 1000);
  lastFrame = stamp;
  if (game.mode === 'play' && !SHOT) {
    game.elapsed += dt;
    if (!game.pendingWinAt) {
      game.timeLeft -= dt;
      const sec = Math.ceil(game.timeLeft);
      if (sec <= 10 && sec > 0 && sec !== game.lastTickSecond) {
        game.lastTickSecond = sec; sfxTick();
      }
      if (game.timeLeft <= 0) {
        game.timeLeft = 0; game.mode = 'timeup'; sfxTimeUp();
        announce("Time's up.");
      }
    } else if (now() >= game.pendingWinAt) {
      game.pendingWinAt = 0; finishScene();
    }
  }
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hooks for the automated smoke test (read-only state + the same mark path).
window.__game = game;
window.__actions = { mark, startScene, useHint };
