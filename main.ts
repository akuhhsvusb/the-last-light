// main.ts — The Last Light's hand-in program (Node 22, standard library only).
//
// The game lives in game/ as plain static files a desktop browser loads
// offline. This program copies game/ and screenshots/ into /output and writes
// /output/dossier.json with the vendored make.fun library — the dossier is
// the summary the judge reads, so it is written last and from the same files
// the scorer will rebuild it from.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:    node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's caps, mirrored from the kit so a refusal surfaces here, in the
// local run, instead of silently at the scorer.
const caps: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  process.stderr.write(`the last light: the dossier refuses this hand-in: ${err.message}\n`);
  process.exit(1);
}

process.stdout.write('the last light: handed in game/, screenshots/ and dossier.json\n');
