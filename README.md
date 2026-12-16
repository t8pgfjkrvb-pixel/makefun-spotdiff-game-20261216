# Almost Twins — 8 postcards, 56 differences, combo scoring, 3 hints, magnifier cursor, star ranks
[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/t8pgfjkrvb-pixel/makefun-spotdiff-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/t8pgfjkrvb-pixel/makefun-spotdiff-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Two postcards hang side by side. They look identical — they are not. A
cable car has vanished, the octopus changed colour, the pumpkin lost its
face, and the planet dropped its ring. Travel through 8 handcrafted
postcards and spot all **56 differences** before the clock runs out.

Every picture is painted procedurally on canvas — no image files, no
libraries, no network requests. Both twins come from one seeded painter,
so they differ *only* at the marked spots.

## How to play

| Action | Input |
| --- | --- |
| Mark a difference | Click or tap **either** picture |
| Move the magnifier, mark | Arrows / WASD, then Enter or Space |
| Hint (glowing quadrant) | H or the Hint button (3 per scene) |
| Pause / restart scene | P or Esc / R |
| Sound on/off | M or the Sound button |
| Choose a scene | Click a postcard, or keys 1–8 |

Found differences get a gold ring and tick on **both** pictures, and the
giant counter in the header always shows how many are left. A wrong click
costs 5 seconds and 50 points and breaks your combo; finds chained within
6 seconds raise the multiplier up to ×5. Finishing a postcard earns 1–3
stars (clean, fast, hint-free play earns three), banks a time bonus, and
unlocks the next scene. Clear all 8 for the campaign finale.

## The campaign

| # | Postcard | Differences |
| --- | --- | --- |
| 1 | Harbor Dawn — lighthouse, sailboats, gulls | 5 |
| 2 | Alpine Village — peaks, church, cable car | 6 |
| 3 | Desert Oasis — palms, camel, pond | 6 |
| 4 | Rainforest Falls — waterfall, toucan, monkey | 7 |
| 5 | Winter Market — tree, stalls, snowman | 7 |
| 6 | Coral Reef — turtle, octopus, treasure | 8 |
| 7 | Night Observatory — dome, telescope, owl | 8 |
| 8 | Autumn Fair — ferris wheel, carousel, tents | 9 |

Features: mirrored magnifier cursor on both twins, combo multiplier,
countdown clock with wrong-click penalties, 3 quadrant hints per scene,
scene select with unlock progression and saved stars (localStorage),
pause/restart, synthesized WebAudio sounds with mute, full touch support,
and a campaign-complete finale. Deterministic screenshot scenes live at
`?shot=cover|play|hint|win` (see `shots.json`).

## Run it

```sh
node serve.ts        # then open http://localhost:8080
node tests/logic.test.mjs   # pure-logic test suite
```

Or just open `game/index.html` in a desktop browser — it plays offline.

## Source layout

- `game/src/scenes.js` — the 8 postcard painters and their 56 marked differences
- `game/src/art.js` — shared procedural painting kit (seeded scatter, primitives)
- `game/src/logic.js` — pure rules: hit-testing, combo, hints, stars (node-tested)
- `game/src/main.js` — game state, rendering, HUD, input, screens, shot modes
- `game/src/audio.js` — WebAudio-synthesized sound effects
- `main.ts` / `serve.ts` / `vendor/makefun-game.ts` — entry packaging and local server

MIT licensed — see `LICENSE`.
