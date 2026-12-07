// Warung Senja — main.ts (Node 22, standard library only).
// The hand-in program for the best-point-and-click-game-20261206-2000 bounty.
// It copies this directory's game/ and screenshots/ to /output and writes
// /output/dossier.json with buildDossier from the vendored make.fun library,
// exactly as the kit's starter does. The game itself is plain static files a
// desktop browser loads offline (game/index.html and its ES modules, no library
// and no network request). Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the hand-in before copying: the entrypoint itself refuses early,
// with a named reason, instead of letting buildDossier stop at its first cap.
const indexPath = join(here, 'game', 'index.html');
if (!existsSync(indexPath)) {
  console.error('main.ts: game/index.html is missing');
  process.exitCode = 1;
} else {
  const shotsDir = join(here, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort()
    : [];
  const oversize = shots.filter((n) => statSync(join(shotsDir, n)).size > 262144);
  if (shots.length < 3 || shots.length > 4) {
    console.error(`main.ts: screenshots/ holds ${shots.length} images (need 3 or 4)`);
    process.exitCode = 1;
  } else if (oversize.length > 0) {
    console.error(`main.ts: screenshot over 256 KiB: ${oversize.join(', ')}`);
    process.exitCode = 1;
  }
}
if (process.exitCode) process.exit(process.exitCode);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (from the kit's reference/gate.json): only
// text_max_bytes shapes the bytes; the rest refuse an entry the scorer would
// refuse (more than 4 screenshots or one over 256 KiB; more than 993 files in
// game/ or 48 MiB of game files in all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
  console.log(`main.ts: wrote ${out} (game/ + ${shots.length} screenshots: ${shots.join(', ')} + dossier.json)`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
