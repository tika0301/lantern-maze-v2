// Ember Atlas — hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (one self-contained
// index.html: no build step, no network, no assets). This program hands
// the entry in: it copies game/ and screenshots/ from beside this file
// into the output directory and writes dossier.json there with the
// vendored make.fun library, exactly as the bounty rules describe.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps, so a local run refuses what the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(name + '/ is missing beside main.ts');
  cpSync(from, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('buildDossier refused this entry: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
