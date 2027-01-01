#!/usr/bin/env node
// Capture une étape de la méthode « rendu-3d-realiste » : bureau + iPhone, mesure des i/s,
// puis reconstruit planche.png (toutes les étapes côte à côte) et mesures.md.
// Usage : node etape.mjs "<url>" --dossier /tmp/rendu-x --nom 03-roughness [--attente 2500]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

// Playwright est installé globalement dans le conteneur (comme pour audit-excellence)
const req = createRequire(import.meta.url);
let playwright;
try { playwright = req('playwright'); }
catch { playwright = req(path.join(process.env.NODE_PATH || '/usr/local/lib/node_modules_global', 'playwright')); }
const { chromium, devices } = playwright;

const args = process.argv.slice(2);
const url = args[0]?.startsWith('--') ? undefined : args[0];
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const dossier = opt('dossier', '/tmp/rendu-3d');
const nom = opt('nom', `etape-${Date.now()}`);
const attente = Number(opt('attente', 2500));
if (!url) { console.error('Usage : node etape.mjs "<url>" --dossier <dir> --nom <NN-nom>'); process.exit(1); }
fs.mkdirSync(dossier, { recursive: true });

const vues = [
  { id: 'bureau', ctx: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { id: 'iphone', ctx: { ...devices['iPhone 15'] } },
];

const browser = await chromium.launch({ args: ['--use-gl=angle', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ligne = { nom };
for (const v of vues) {
  const ctx = await browser.newContext(v.ctx);
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(attente);
  const m = await page.evaluate(() => new Promise((ok) => {
    let n = 0; const t0 = performance.now();
    const tick = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(tick); else {
      const r = window.__renderer?.info?.render;
      ok({ fps: Math.round((n * 1000) / (performance.now() - t0)), appels: r?.calls ?? null, triangles: r?.triangles ?? null });
    } };
    requestAnimationFrame(tick);
  }));
  await page.screenshot({ path: path.join(dossier, `${nom}-${v.id}.png`) });
  ligne[v.id] = { ...m, erreurs: erreurs.length };
  await ctx.close();
}

// Journal des mesures
const jsonPath = path.join(dossier, 'mesures.json');
const journal = fs.existsSync(jsonPath) ? JSON.parse(fs.readFileSync(jsonPath, 'utf8')).filter((l) => l.nom !== nom) : [];
journal.push(ligne);
journal.sort((a, b) => a.nom.localeCompare(b.nom));
fs.writeFileSync(jsonPath, JSON.stringify(journal, null, 2));
const md = ['# Mesures par étape', '', 'i/s du conteneur = rendu logiciel : comparer les étapes entre elles, pas une vraie mesure iPhone.', '',
  '| Étape | i/s bureau | i/s iPhone | Appels de dessin | Triangles | Erreurs |', '|---|---|---|---|---|---|',
  ...journal.map((l) => `| ${l.nom} | ${l.bureau.fps} | ${l.iphone.fps} | ${l.iphone.appels ?? '–'} | ${l.iphone.triangles ?? '–'} | ${l.bureau.erreurs + l.iphone.erreurs} |`)];
fs.writeFileSync(path.join(dossier, 'mesures.md'), md.join('\n') + '\n');

// Planche : une ligne par étape, bureau à gauche, iPhone à droite
const img = (f) => `data:image/png;base64,${fs.readFileSync(path.join(dossier, f)).toString('base64')}`;
const rangs = journal.map((l) => `<div class="r"><h2>${l.nom}<small> bureau ${l.bureau.fps} i/s · iPhone ${l.iphone.fps} i/s</small></h2>
<div class="i"><img src="${img(`${l.nom}-bureau.png`)}" class="b"><img src="${img(`${l.nom}-iphone.png`)}" class="p"></div></div>`).join('');
const page = await (await browser.newContext({ viewport: { width: 1400, height: 800 } })).newPage();
await page.setContent(`<style>body{margin:0;padding:24px;background:#111;color:#eee;font:15px system-ui}
.r{margin-bottom:28px}h2{font-size:17px;margin:0 0 8px}small{color:#999;font-weight:400;margin-left:12px}
.i{display:flex;gap:12px;align-items:flex-start}.b{width:960px}.p{width:200px}</style>${rangs}`);
await page.screenshot({ path: path.join(dossier, 'planche.png'), fullPage: true });
await browser.close();
console.log(`${nom} : bureau ${ligne.bureau.fps} i/s, iPhone ${ligne.iphone.fps} i/s → ${dossier}/planche.png`);
