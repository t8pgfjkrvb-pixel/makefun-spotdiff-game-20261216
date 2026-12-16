// logic.js — pure rules for Almost Twins. No canvas, no DOM: node tests import
// this file directly, and main.js uses the same functions in the browser.

export const SCENE_W = 600;
export const SCENE_H = 600;
export const HINTS_PER_SCENE = 3;
export const WRONG_TIME_PENALTY = 5;   // seconds off the clock
export const WRONG_POINT_PENALTY = 50;
export const HINT_POINT_PENALTY = 30;
export const COMBO_WINDOW = 6;         // seconds to keep a chain alive
export const MAX_MULTIPLIER = 5;

/** Seconds on the clock for a scene with `diffCount` differences. */
export function sceneTime(diffCount) {
  return 120 + diffCount * 18;
}

/**
 * Which unfound difference (if any) a click at scene coords (x, y) hits.
 * `diffs` is the scene's difference list, `found` a Set of found indexes.
 * Returns the index of the nearest hit, or -1 for a miss.
 */
export function hitTest(diffs, found, x, y) {
  let best = -1, bestDist = Infinity;
  for (let i = 0; i < diffs.length; i++) {
    if (found.has(i)) continue;
    const d = diffs[i];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  }
  return best;
}

/** Multiplier for the next find: chains inside COMBO_WINDOW seconds grow it. */
export function nextMultiplier(prevMultiplier, secondsSinceLastFind) {
  if (secondsSinceLastFind === null || secondsSinceLastFind > COMBO_WINDOW) return 1;
  return Math.min(MAX_MULTIPLIER, prevMultiplier + 1);
}

/** Points for a find at the given multiplier. */
export function findPoints(multiplier) {
  return 100 * multiplier;
}

/** Score after a penalty, never below zero. */
export function applyPenalty(score, penalty) {
  return Math.max(0, score - penalty);
}

/** Quadrant index 0..3 (TL, TR, BL, BR) a difference sits in — the hint glow. */
export function quadrantOf(d) {
  return (d.y >= SCENE_H / 2 ? 2 : 0) + (d.x >= SCENE_W / 2 ? 1 : 0);
}

/** Star rank 1..3 for a finished scene. */
export function starsFor({ timeLeft, totalTime, mistakes, hintsUsed }) {
  const frac = totalTime > 0 ? timeLeft / totalTime : 0;
  if (mistakes === 0 && hintsUsed === 0 && frac >= 0.35) return 3;
  if (mistakes <= 2 && hintsUsed <= 1 && frac >= 0.15) return 3;
  if (mistakes <= 5 && frac >= 0.05) return 2;
  return 1;
}

/** Total differences across the campaign, from the scene definitions. */
export function totalDifferences(scenes) {
  return scenes.reduce((sum, s) => sum + s.diffs.length, 0);
}

/** mm:ss for the HUD clock. */
export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
