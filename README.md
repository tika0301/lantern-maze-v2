# Ember Atlas — The Sunken Meridian

[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/tika0301/lantern-maze-v2/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/tika0301/lantern-maze-v2/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

A cartographer's maze game for the make.fun **"Make the best maze game"** bounty.
You are a brass compass charting a drowned labyrinth of glass and stone. Gather
every **tide-shard** to unseal the **Meridian Gate**, watch your atlas fill in as
you walk, and do not let the sentries chart *you*.

## Play

Open `game/index.html` in a desktop browser — that's it. One self-contained
file, no build step, no network, no assets: every wall, glow and sound is
drawn or synthesised in code.

- **WASD / arrow keys** — walk (smooth, continuous movement)
- **Click any corridor** — your compass charts a path (BFS) and walks it
- **Shift** — dash, on a stamina bar
- **Space** — sonar ping (−50 pts) that reveals the atlas around you
- **R** restart depth · **P** pause · **M** sound on/off

## The game

- **Five depths**, harder for a reason: bigger mazes, fewer loops (less
  braiding), more shards, and sentries that patrol — then hunt by
  breadth-first search when you come close. A sentry's touch costs
  **+10 seconds and 300 points** and throws you back to the start, so a
  wrong turn is never free. Your atlas keeps what you learned.
- **A map that fills as you go**: corridors you have walked turn to pale
  glass-sand, your golden thread marks the route you actually took, and the
  atlas panel charts only what you have seen — shards, sentries and the gate
  appear once discovered.
- **Timed and counted**: every run shows time, steps, score and depth;
  charting new stone pays slowly, shards pay 250, and escaping pays a
  500-point bonus plus time-under-par and few-steps bonuses.
- **Seeded mazes**: each depth is generated from a fixed seed (recursive
  backtracker + braiding), so every player charts the same five labyrinths
  and scores are comparable.
- **Synthesised sound**: footsteps, shard chimes, the gate unsealing, the
  sentry's warning tone — all WebAudio, no audio files.

## Layout

- `game/index.html` — the whole game (HTML/CSS/JS, offline)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to the output
  directory and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — three real renders of the game in a browser
  (`?scene=cover|deep|victory` sets up genuine mid-run states through the
  game's own movement, reveal and pickup rules)

Run the hand-in locally with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
