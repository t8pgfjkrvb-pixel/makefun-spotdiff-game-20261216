// audio.js — every sound is synthesized with WebAudio; no audio files.
// The context is created lazily on the first user gesture (browser policy).

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure(); if (!ac || muted) return;
  const osc = ac.createOscillator(), g = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type; osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(start); osc.stop(start + dur + 0.05);
}

/** Rising chime; higher combo, higher pitch. */
export function sfxFind(multiplier = 1) {
  const base = 660 * Math.pow(1.12, multiplier - 1);
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
}
export function sfxWrong() {
  tone(180, 0, 0.22, 'square', 0.07);
  tone(138, 0.09, 0.3, 'square', 0.07);
}
export function sfxHint() {
  tone(1046, 0, 0.18, 'triangle', 0.12);
  tone(1568, 0.1, 0.28, 'triangle', 0.1);
}
export function sfxClick() { tone(520, 0, 0.08, 'triangle', 0.08); }
export function sfxTick() { tone(1180, 0, 0.07, 'sine', 0.07); }
export function sfxWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.15));
}
export function sfxTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.4, 'triangle', 0.13));
}
