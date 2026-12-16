// Node logic test for Almost Twins — run: node tests/logic.test.mjs
import assert from 'node:assert/strict';
import { SCENES } from '../game/src/scenes.js';
import { sceneTime, hitTest, nextMultiplier, findPoints, applyPenalty,
         quadrantOf, starsFor, totalDifferences, formatTime } from '../game/src/logic.js';

let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log('ok -', name); };

check('campaign shape: 8 scenes, 56 differences, rising counts', () => {
  assert.equal(SCENES.length, 8);
  assert.equal(totalDifferences(SCENES), 56);
  assert.deepEqual(SCENES.map(s => s.diffs.length), [5, 6, 6, 7, 7, 8, 8, 9]);
});

check('every difference sits inside the 600x600 scene with a sane radius', () => {
  for (const scene of SCENES)
    for (const d of scene.diffs) {
      assert.ok(d.x >= 0 && d.x <= 600 && d.y >= 0 && d.y <= 600, `${scene.name} ${d.label}`);
      assert.ok(d.r >= 24 && d.r <= 70, `${scene.name} ${d.label} r=${d.r}`);
      assert.ok(typeof d.label === 'string' && d.label.length > 3);
    }
});

check('hit-testing finds centres, misses far clicks, skips found spots', () => {
  for (const scene of SCENES) {
    scene.diffs.forEach((d, i) => {
      assert.equal(hitTest(scene.diffs, new Set(), d.x, d.y), i, `${scene.name} #${i}`);
      assert.equal(hitTest(scene.diffs, new Set([i]), d.x, d.y) === i, false);
    });
  }
  assert.equal(hitTest(SCENES[0].diffs, new Set(), 300, 590), -1);
});

check('combo multiplier chains inside the window and caps at x5', () => {
  assert.equal(nextMultiplier(1, null), 1);
  assert.equal(nextMultiplier(1, 3), 2);
  assert.equal(nextMultiplier(4, 6), 5);
  assert.equal(nextMultiplier(5, 1), 5);
  assert.equal(nextMultiplier(5, 6.1), 1);
  assert.equal(findPoints(1), 100);
  assert.equal(findPoints(5), 500);
});

check('penalties never take the score below zero', () => {
  assert.equal(applyPenalty(120, 50), 70);
  assert.equal(applyPenalty(30, 50), 0);
});

check('hint quadrants split the scene into quarters', () => {
  assert.equal(quadrantOf({ x: 100, y: 100 }), 0);
  assert.equal(quadrantOf({ x: 500, y: 100 }), 1);
  assert.equal(quadrantOf({ x: 100, y: 500 }), 2);
  assert.equal(quadrantOf({ x: 500, y: 500 }), 3);
});

check('star ranks reward clean, fast, hint-free play', () => {
  assert.equal(starsFor({ timeLeft: 90, totalTime: 200, mistakes: 0, hintsUsed: 0 }), 3);
  assert.equal(starsFor({ timeLeft: 40, totalTime: 200, mistakes: 2, hintsUsed: 1 }), 3);
  assert.equal(starsFor({ timeLeft: 20, totalTime: 200, mistakes: 4, hintsUsed: 2 }), 2);
  assert.equal(starsFor({ timeLeft: 2, totalTime: 200, mistakes: 9, hintsUsed: 3 }), 1);
});

check('scene clocks grow with difference count; time formats as m:ss', () => {
  assert.ok(sceneTime(9) > sceneTime(5));
  assert.equal(formatTime(65), '1:05');
  assert.equal(formatTime(600), '10:00');
  assert.equal(formatTime(-3), '0:00');
});

console.log(`\n${passed} logic checks passed`);
