// Twin Tide Harbor - hand-in program for the spot-the-difference bounty.
//
// Copies game/ and screenshots/ from this repository into the output
// directory ($MAKEFUN_OUTPUT_DIR, or /output in the grader) and writes
// dossier.json there with buildDossier from the vendored kit helper.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

for (const required of ['game/index.html', 'screenshots']) {
  if (!existsSync(join(here, required))) {
    throw new Error(`Twin Tide Harbor: missing ${required} next to main.ts`);
  }
}
const shots = readdirSync(join(here, 'screenshots')).filter((n) => /\.(jpe?g|png)$/i.test(n));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`Twin Tide Harbor: expected 3-4 screenshots, found ${shots.length}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`Twin Tide Harbor handed in: game/, screenshots/ and dossier.json (${dossier.length} bytes) -> ${outDir}`);
