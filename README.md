# Twin Tide Harbor — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sgj-king/twin-tide-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sgj-king/twin-tide-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two harbors that look exactly alike — except the twin is hiding **seven
differences**. A sun that drifted while nobody was looking. A red buoy that
quietly vanished. A lighthouse lamp gone dark, a flag repainted, an extra
gull, an extra crate, a hull stripe in the wrong colour. Your job is to ring
every one of them before the tide turns.

Twin Tide Harbor is a complete, original spot-the-difference game in a single
self-contained HTML file: inline CSS, inline JavaScript, hand-drawn SVG
scenery, and WebAudio bleeps. No network, no external assets, no build step —
open `game/index.html` in a desktop browser and play, online or off.

## How to play

1. Compare the **Original harbor** (left) with the **Twin harbor** (right).
2. Click a difference in **either** picture. A gold ring marks it on both
   panels at once, the big counter drops ("4 remaining"), and a progress pip
   fills in. Each find is worth **150 points**.
3. A misclick costs **25 points and adds 3 seconds** to the clock, with a red
   ✕ and a shake so you know exactly where you went wrong.
4. Stuck? The **Hint** button (3 per round) circles one hiding spot in purple
   for a moment, for 50 points.
5. Find all seven to clear the harbor and bank a time bonus, then sail on to
   the next round. Clear all three rounds for the final score.

## Scenes & differences design

Both pictures are drawn from one scene description in code; the twin flips
exactly seven named details, so the two panels can never drift apart by
accident. The seven tricks stay the same across rounds — what changes is the
light:

| Round | Scene | Mood |
| --- | --- | --- |
| 1 | Dawn Harbor | Pale morning sky, teal sea, red roofs |
| 2 | Dusk Market Pier | Orange sunset, plum hills, market-pier colours |
| 3 | Moonlit Regatta | Deep-blue night, a crescent moon, lamplit windows |

The differences are chosen to be fair but sneaky: each one is a whole object
or a bold colour change (a missing buoy, a repainted stripe), never a single
pixel. They are spread across sky, shore and water so your eyes have to sweep
the whole picture, and the click targets are generous circles around each
detail — near misses still count, wild guesses still cost you. Because the
palettes change every round, a flag that was red-versus-teal at dawn becomes
yellow-versus-blue at dusk: you cannot win by memorising colours, only by
actually comparing the twins.

## Controls

- **Mouse / touch:** click either picture to mark a difference.
- **Arrow keys:** move the white spyglass crosshair (hold Shift for bigger steps).
- **Enter / Space:** mark the spot under the spyglass.
- **H:** use a hint. **R:** restart the round. **M:** mute or unmute.

Sound is generated live with the Web Audio API — a two-note chime for a find,
a low buzz for a misclick, a little fanfare for a cleared harbor — so the
game ships with zero audio files.

## Run it

Play in the browser, no server needed:

```sh
open game/index.html        # or double-click it
```

Hand the entry in (copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` there with the vendored `buildDossier` helper):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts
ls /tmp/spot-out            # game/  screenshots/  dossier.json
```

Requires Node.js 22 or later for `main.ts`; the game itself needs only a
browser. Screenshot poses are built in for reproducibility:
`game/index.html?shot=play`, `?shot=start` and `?shot=end` render the
mid-game, title and round-complete states shown in `screenshots/`.

## Layout

- `game/index.html` — the whole game: scene drawing, input, scoring, sound.
- `main.ts` — the hand-in program described above.
- `vendor/makefun-game.ts` — the make.fun kit helper, copied unchanged.
- `screenshots/` — `1-play.jpg` (cover), `2-start.jpg`, `3-end.jpg`, real
  renders of the game at 1280×800.

<sub>Entered on [make.fun](https://make.fun/?ref=smavaecf&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
