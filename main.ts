// TrueLow's hand-in program (Node 22, standard library only).
//
// The site itself is the app/ folder beside this file: plain static files (ES modules and CSS, no build
// step) that a browser opens at app/index.html. Its deals are data in app/data.js, so nothing the site
// runs, styles or shows is fetched over the network; the only addresses that leave the machine are the
// store links a shopper clicks. This program hands the site in:
//
//   1. it sanity-checks the bundle it is about to ship (app/ exists, screenshots/ holds 3 or 4 images),
//   2. it copies app/ and screenshots/ into the output directory (MAKEFUN_OUTPUT_DIR, or /output in the
//      grader's container),
//   3. it writes dossier.json there with buildDossier from the vendored make.fun library, which must
//      stay byte-identical to the kit's copy: the scorer rebuilds the dossier with its own copy and
//      compares the two byte for byte.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';
import { deals } from './app/data.js';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// --- Pre-flight: fail loudly here rather than hand in a bundle the gate would refuse. ---
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');
if (!existsSync(join(appDir, 'index.html'))) throw new Error('app/index.html is missing');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name) && !name.startsWith('.'))
  : [];
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
}
const appFiles = readdirSync(appDir, { recursive: true }).filter((name) =>
  statSync(join(appDir, name)).isFile(),
);

// --- Copy the site and its screenshots into the output directory. ---
mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// --- Write the dossier with the vendored library, under the scorer's own caps. ---
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(
  `TrueLow handed in: ${deals.length} deals, ${appFiles.length} app files, ${shots.length} screenshots, dossier.json written.`,
);
