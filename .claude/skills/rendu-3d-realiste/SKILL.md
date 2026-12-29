---
name: rendu-3d-realiste
description: Méthode maison Nouvelle Ardoise pour rendre une scène 3D réaliste (Three.js en temps réel ou Blender) en ajoutant 12 réglages un par un, avec capture avant/après, mesure iPhone et validation à chaque étape. Utiliser pour toute scène 3D d'un site, d'une démo ou d'une intro (toque, box, vitrine, objets d'identité, plats argentés, décors), quand on dit « rends la 3D réaliste », « ça fait plastique », « pas assez de texture », « trop faux », ou avant de montrer une scène 3D à Malik.
---

# Rendu 3D réaliste : la méthode en 12 réglages

> **Règles Nouvelle Ardoise (passent avant tout le reste).**
> - La nourriture n'est JAMAIS modélisée ni générée : 3D ou IA refusées pour les plats (Palais Culinaire, 29.12). La 3D sert aux objets, supports et décors (toque, roche, box, plat argenté, vitrine, emballages). Un vrai plat entre dans une scène 3D seulement en vraie photo détourée, ou en vraie photo à laquelle on calcule un relief (Gato House, `vitrine/n/`), sans rien inventer.
> - Jamais d'alcool dans un décor (bouteilles, verres à vin, bar à cocktails).
> - Toute animation se coupe sous `prefers-reduced-motion` (image fixe du meilleur plan). Un seul moteur de défilement (Lenis).
> - Premium = fin et épuré. Un effet qui se voit comme un effet (bloom baveux, brouillard de jeu vidéo, reflet miroir partout) est un échec.
> - Une scène floue, bricolée ou « plastique » ne se montre pas : on le dit et on propose mieux.

Source de la liste : réel Instagram d'abyane_nb (déc. 2026), envoyé par Malik le 29.12. Le principe qu'on garde : **un seul réglage à la fois, on regarde, puis le suivant.** Quand trois effets arrivent ensemble, on ne sait plus lequel abîme l'image.

## 0. Avant le premier réglage : choisir le moteur

| Besoin | Moteur | Pourquoi |
|---|---|---|
| Objet qui tourne au doigt, au scroll, interactif | Three.js temps réel | Seule option interactive. Budget iPhone serré. |
| Intro, film, plan fixe, séquence lue au scroll | **Blender (Cycles) puis séquence d'images ou vidéo** | Vraie lumière, vraies ombres, vrais reflets, sans coût sur le téléphone. C'est le geste pro par défaut (voir mémoire `ardoise-3d-blender` : le Three.js bricolé a déjà été jugé « pas au niveau »). |
| Hybride | Rendu Blender « cuit » dans les textures (baking), affiché en Three.js | Ombres, occlusion et lumière gratuites à l'affichage. |

Si la scène peut être un plan rendu, on rend dans Blender. Le temps réel se mérite.

## Le socle, fixé une fois pour toutes (avant l'étape 1)

On règle la couleur d'abord, sinon chaque étape se juge sur des couleurs fausses et tout change à la fin.

```js
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; // provisoire, tranché à l'étape 12
renderer.toneMappingExposure = 1.0;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // jamais 3 sur iPhone
scene.environment = pmrem.fromEquirectangular(hdr).texture; // HDRI Poly Haven CC0, reflets seulement
```

Caméra figée, scène figée (temps arrêté, `?etape=` pour activer les réglages un par un), même cadrage pour toutes les captures. Textures de couleur en `SRGBColorSpace`, textures de données (normal, roughness, AO) en `NoColorSpace`.

## Les 12 réglages, dans l'ordre

Coût iPhone : **0** gratuit · **1** léger · **2** moyen (à doser) · **3** lourd (souvent à éviter sur téléphone). « Imitation » = effet qui fait croire au phénomène physique sans le calculer.

| # | Réglage | Ce qu'il apporte | Three.js | Coût iPhone | Imitation ? | Blender |
|---|---|---|---|---|---|---|
| 1 | Bruit procédural | Casse la surface parfaite : variations de teinte, micro-défauts, usure. Le premier remède au « plastique ». | Bruit (simplex/FBM) dans `onBeforeCompile`, ou mieux : bruit **cuit** en texture une fois. | 1 en shader, 0 cuit | Non | Noise / Voronoi Texture |
| 2 | Normal mapping | Relief fin (grain du métal, pores de la pierre, gaufrage) sans ajouter de polygones. | `normalMap` + `normalScale` (0.3 à 1). | 0 | Oui (relief simulé) mais standard | Normal Map / Bump |
| 3 | Roughness map | Brillance qui varie : traces de doigts, zones polies, mat dans les creux. C'est ce qui fait « or poli » au lieu de « jaune brillant ». | `roughnessMap` (canal vert), `metalnessMap`. | 0 | Non | Roughness dans le Principled BSDF |
| 4 | Occlusion ambiante | Ombre douce dans les creux et au contact. Pose l'objet, donne du poids. | **`aoMap` cuite** (recommandé) ; sinon `GTAOPass` / N8AO. | 0 cuite · 3 en écran | Oui en écran (SSAO) | Natif dans Cycles, ou nœud AO |
| 5 | Ombres douces | Ombre au bord flou, comme sous une vraie lampe. | `PCFShadowMap` + `light.shadow.radius` (PCFSoftShadowMap est déprécié, vérifié en r183), carte 1024 ; ou ombre de contact cuite sur un plan. | 1 cuite · 2 dynamique | Oui (la pénombre ne grandit pas avec la distance) | Taille de la lampe (Radius / Size) |
| 6 | Subsurface scattering | La lumière entre dans la matière et ressort teintée : cire, crème, fruit, savon, marbre fin, lampion. Enlève l'effet « résine ». | Pas de vrai SSS. Imitation : `MeshPhysicalMaterial` `transmission` + `thickness` + `attenuationColor`, ou éclairage « enveloppé » (wrap) maison. | 3 transmission · 1 wrap | **Oui** | Subsurface Weight / Radius du Principled BSDF |
| 7 | Réflexion planaire | Vrai reflet net sur un sol, une table, un plateau miroir. | `Reflector` (rend la scène deux fois) ; souvent mieux : HDRI + roughness ou reflet cuit. | 3 | Oui en écran (SSR) ; `Reflector` = vraie seconde vue | Natif |
| 8 | Caustiques | Taches de lumière concentrée par le verre, l'eau, un objet doré. | Uniquement imitée : texture de caustique animée projetée (cookie de lampe) ou décalque additif. | 1 | **Oui, toujours** | Cycles (Shadow Caustics, lent et bruité) ; souvent imitées aussi |
| 9 | Rim light de Fresnel | Liseré lumineux sur le contour : détache l'objet du fond noir. Clé pour l'or sur fond sombre. | Lampe en contre-jour + terme Fresnel (`pow(1-dot(N,V), k)`) dans le shader, ou `sheen`. | 1 | En partie | Layer Weight / Fresnel, ou lampe arrière |
| 10 | Brouillard volumétrique | Air visible, rais de lumière, profondeur. | `scene.fog` (pas volumétrique, gratuit) ; rais = cônes ou plans additifs dégradés ; vrai volume = raymarching. | 0 fog · 1 rais · 3 raymarching | **Oui** sauf raymarching | Principled Volume / Volume Scatter |
| 11 | Bloom émissif | Halo autour de ce qui brille vraiment (néon, flamme, reflet d'or). | `UnrealBloomPass` **sélectif**, à mi-résolution sur téléphone, `threshold` haut, puis `OutputPass`. | 2 | Oui (imite l'œil et l'objectif) | Glare « Bloom » du compositeur |
| 12 | Tone mapping | Le rendu « cinéma » : hautes lumières qui saturent en douceur, contraste filmique. | Trancher entre `ACESFilmicToneMapping` (contrasté, désature et décale les teintes saturées : le rouge tire vers l'orange), `AgXToneMapping` (doux, couleurs fidèles), `NeutralToneMapping` (Khronos PBR Neutral, couleurs de marque exactes). Comparer les trois sur la même capture. | 0 | Non | View Transform AgX (défaut), Filmic, ou ACES si présent dans la version |

Ordre logique : **matière (1-3) → lumière qui pose (4-5) → lumière qui traverse ou rebondit (6-8) → lumière qui sculpte et l'air (9-10) → finition caméra (11-12)**. On peut sauter un réglage s'il n'apporte rien : on le note, on ne l'ajoute pas « au cas où ».

## La boucle à chaque étape

1. Activer **un seul** réglage.
2. Capturer avant/après au même cadrage, bureau et iPhone, et mesurer :
   ```bash
   node .claude/skills/rendu-3d-realiste/scripts/etape.mjs "<url>?etape=3" --dossier /tmp/rendu-<projet> --nom 03-roughness
   ```
   Le script ajoute les captures à `planche.png` (toutes les étapes côte à côte) et écrit `mesures.md` (images par seconde mesurées, appels de dessin si `window.__renderer` est exposé).
3. Regarder la planche **en vrai à 100 %** et répondre par écrit, une ligne : « mieux / pareil / pire, parce que… ». Pareil = on retire le réglage. Pire = on corrige le dosage ou on retire.
4. Vérifier le budget : sur iPhone, viser 60 i/s, plancher 45 ; au plus 2 passes de post-traitement ; au plus 1 ombre dynamique ; pixel ratio ≤ 2. Le Chromium du conteneur rend en logiciel : ses i/s ne valent que pour **comparer** deux étapes entre elles. La vraie mesure se fait sur l'iPhone de Malik avant de livrer.
5. Garder l'étape (commit ou copie), puis passer à la suivante.

À la fin : planche des 12 étapes + capture finale, puis `audit-excellence` si c'est un site.

## Ce qui sert chez nous

- **Matière, objets d'orfèvre** (toque en or du Palais Culinaire, médaillon APB, plat argenté) : 1, 2, 3, 9, 12, avec une bonne HDRI. C'est le remède à « pas assez de texture ».
- **Lumière qui traverse** (lampions, cire, crème et fruits de la vitrine Gato House à partir des vraies photos) : 6, puis 4 et 5. Rappel : sur des pièces de pâtisserie, seulement les vraies photos et leur relief calculé, jamais une pièce modélisée ou générée.
- **Intros 3D, APB compris** : 5, 10, 11, 12, de préférence rendues dans Blender puis lues en séquence.

## Pièges connus

- Régler les matières sans tone mapping puis l'activer à la fin : tout bouge. D'où le socle.
- ACES décale les couleurs saturées (le lie de vin APB #7F0F28 tire vers l'orange) : comparer avec Neutral et AgX pour les couleurs de marque.
- Bloom non sélectif : tout le blanc bave. Toujours un seuil haut et seulement sur les surfaces émissives.
- `transmission` sur plusieurs objets : coût multiplié sur iPhone. Un seul objet transmissif à l'écran.
- Trois réglages ajoutés d'un coup « pour gagner du temps » : on perd plus de temps à trouver lequel abîme l'image.
