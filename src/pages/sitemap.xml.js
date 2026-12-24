// Plan du site pour Google, construit à chaque compilation (refait le 24.12.2026 avec le site « agence créative »).
// Les maquettes clients (/demos/), les aperçus prospects (/apercu/) et les pages privées n'y figurent jamais.
import { SITE } from '../config.js';
import { PROJETS } from '../data/projets.js';

const MAJ = '2026-12-24';
const PAGES = [
  ['/', MAJ], ['/services/', MAJ],
  ...PROJETS.map((p) => [p.lien, MAJ]),
  ['/contact/', MAJ], ['/mentions-legales/', MAJ], ['/confidentialite/', MAJ],
];

export function GET() {
  const urls = PAGES.map(([p, d]) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
