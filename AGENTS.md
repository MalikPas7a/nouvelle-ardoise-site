## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Sites clients : compétences de mouvement

Compétences de design dans `.claude/skills/`, à utiliser pour toutes les créations Nouvelle Ardoise (sites, maquettes clients, box, visuels) :

- Meng To (MIT) : `build-awwwards-quality-sites`, `cinematic-gsap-lenis-motion-system`, `masked-reveal`.
- Emil Kowalski (MIT, github.com/emilkowalski/skills) : `emil-design-eng` (finition UI, détails, mouvement), `animate`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-vocabulary`, `animation-performance`, `break-ui` (pousser l'interface dans ses cas limites).
- Impeccable (Apache 2.0, github.com/pbakaus/impeccable) : `impeccable` (critique, audit, polish, typographie, mise en page, couleurs, adaptation mobile).
- Taste (MIT, github.com/Leonxlnx/taste-skill) : `taste-skill` (direction artistique moins générique, références, contrôle dans un vrai navigateur).
- Unslop (CC BY 4.0, github.com/heydamir/unslop, Damir Sokolovsky) : `unslop` (repère tout ce qui « fait IA » dans une interface, puis corrige en 9 passes : espacements, couleurs, icônes, textes, typo, mise en page, détails, visuels, mouvement). Créditer l'auteur en cas de copie.
- Hallmark (MIT, github.com/Nutlope/hallmark) : `hallmark` (pages neuves qui ont l'air dessinées, pas générées).
- Addy Osmani (MIT, github.com/addyosmani/web-quality-skills) : `web-quality-audit`, `performance`, `core-web-vitals`, `accessibility` (WCAG 2.2), `seo`, `best-practices`.
- Vercel (MIT, github.com/vercel-labs/web-interface-guidelines) : `web-interface-guidelines` (relecture du code ligne par ligne : focus, formulaires, cibles tactiles, typo, images).
- Corey Haines (MIT, github.com/coreyhaines31/marketingskills) : `cro` (conversion : commander, réserver, appeler), `copywriting`, `seo-audit` (dont SEO local et fiche Google), `schema` (JSON-LD Restaurant, Menu), `ai-seo` (être cité par ChatGPT, Perplexity, Google IA).
- VoltAgent (MIT, github.com/VoltAgent/awesome-design-md) : `design-md` (84 DESIGN.md de vrais sites comme références + méthode pour écrire le DESIGN.md d'un client et garder ses pages cohérentes).
- Abi Raja (MIT, github.com/abi/screenshot-to-code) : `image-to-code` (capture, maquette ou croquis vers page Astro, puis comparaison automatique image / rendu avec planche des écarts). L'appli d'origine n'est pas installée : elle demande ses propres clés API payantes.
- Affaan Mustafa (MIT, github.com/affaan-m/everything-claude-code, « ECC ») : seulement 11 skills choisis, pas le reste du kit (ni ses hooks ni son apprentissage continu) : `frontend-slides` (présentations HTML animées pour RDV et devis), `brand-voice` (profil d'écriture tiré des vrais textes de Malik ou du client), `brand-discovery` (entretien d'identité de marque en 8 modules), `market-research` (marché et concurrents avec sources), `content-engine` (contenus adaptés à chaque réseau), `article-writing` (articles, newsletters), `marketing-campaign` (plan de campagne complet), `lead-intelligence` (méthode de prospection ciblée ; sans clé API payante), `browser-qa` (contrôle d'un site après mise en ligne), `click-path-audit` (suivre chaque bouton jusqu'au bout), `ui-demo` (vidéo de démo d'une page, sans musique).
- Vercel (MIT, github.com/vercel-labs/skills) : `find-skills` (chercher sur skills.sh et GitHub le meilleur skill pour un projet donné, le vérifier et le proposer à Malik avant de l'installer ; commande `npx skills find <mots>`).
- Maison : `rendu-3d-realiste` (12 réglages ajoutés un par un pour une scène 3D réaliste, Three.js ou Blender : ordre, coût iPhone, imitations en temps réel, script `scripts/etape.mjs` de captures avant/après et planche ; à suivre pour toute scène 3D).
- Maison : `audit-excellence` (grille sur 100 en 10 axes + script de mesure `scripts/audit.mjs` : iPhone, Lighthouse, WCAG, SEO, conversion, signes IA, règles NA, comparaison au secteur).

Boucle de travail : direction choisie avec Malik, puis code, puis contrôle dans un navigateur (Playwright, déjà installé dans le conteneur) avec captures bureau et iPhone, puis `audit-excellence` (note sur 100, bloquants, 5 corrections prioritaires) en s'appuyant sur `impeccable` critique/audit et `review-animations`, puis corrections, puis nouvel audit jusqu'au statut « Excellence » (≥ 90, aucun bloquant) avant de demander « publie ». Nos règles passent avant les leurs :

- Jamais de plat, de burger ou de nourriture générés par IA : uniquement les vraies photos du client ou du photographe. L'IA sert seulement à animer ou agrandir une vraie photo.
- Jamais d'alcool, dans aucun texte ni visuel.
- Un seul moteur de défilement (Lenis), toujours coupé sous `prefers-reduced-motion`.
- Pas de curseur personnalisé ni d'effet magnétique sur un site de restaurant, sauf demande explicite.
- Choisir la direction artistique avec Malik avant de coder (guide `/mnt/project-files/styles/guide-styles.md`).
- Les images d'archives ou de musées proposées par `taste-skill` ne remplacent jamais une photo de plat : la nourriture vient toujours du client ou du photographe.

## Vidéos et motion design : compétences

Compétences motion dans `.claude/skills/`, à utiliser pour toutes les vidéos, réels et animations (Nouvelle Ardoise et clients) :

- Charlie Hills (MIT, github.com/charlie947/motion-graphics-skills) : `brand-intake` (à lancer en premier pour une marque), `motion-brief-writer`, `motion-prompt-writer`, `reference-to-motion`, `motion-effects`, `launch-video`, `apple-launch-film`, `title-sequence-3d`, `animated-chart`, `milestone-reveal`, `vox-explainer`, `newsletter-promo`, `model-showdown`, `loop-cover`, `reel-export` (formats 9:16, 1:1, 16:9).
- Bart (MIT, github.com/Barty-Bart/motion-graphics) : `motion-broll` (habillage animé calé sur la voix d'une vidéo), `object-separation` (détourer une personne ou un produit dans une vidéo), `explainer-default`, `explainer-engaging`, `explainer-high-energy`. Son skill `sound-effects` n'est pas installé : il est construit autour d'une musique et de whoosh.
- cth9191 (MIT, github.com/cth9191/animate) : `animate-procedural` (animations dessinées en code : papier découpé, encre, riso, carnet, isométrique…, avec storyboard validé avant rendu). Renommé pour ne pas écraser `animate` d'Emil Kowalski.
- whaleyxbt (MIT, github.com/whaleyxbt/claude-motion) : `claude-motion` (projet Remotion complet, règles de goût chiffrées, relecture planche par planche, simulations web en 60 i/s).
- LottieFiles (MIT, github.com/LottieFiles/motion-design-skill) : `motion-design` (principes de mise en mouvement, durées, courbes, chorégraphie, valables en CSS, GSAP, Lottie, Remotion).

Chaque SKILL.md commence par un encadré « Règles Nouvelle Ardoise » qui passe avant le reste :

- AUCUNE MUSIQUE dans aucune vidéo (ni fournie, ni synthétisée). Voix off, vrais bruitages sobres et rares, silences. Jamais de whoosh, riser ou impact cinéma.
- Jamais d'alcool ; nourriture uniquement en vraies photos du client ou du photographe.
- Relire chaque vidéo image par image (planches) avant de la livrer.
