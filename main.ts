// When the Mountain Calls — entrypoint for make.fun's ASCII roguelike bounty.
// The game is plain static files under game/ (no build step, no network).
// This program hands it in: it copies game/ and screenshots/ to /output and
// writes /output/dossier.json with the kit's vendored buildDossier library,
// exactly as the gate rebuilds it. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output, e.g.  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log('When the Mountain Calls handed in: game/, screenshots/ and dossier.json (' +
  dossier.length + ' bytes) written to ' + out + ' — the pass is yours.');
