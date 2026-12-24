// /llms.txt : un résumé en texte simple de l'agence, pour les moteurs de réponse (ChatGPT, Perplexity, Gemini, Claude).
// Format llmstxt.org. Refait le 24.12.2026 avec le positionnement « agence créative ». Aucun prix, aucun chiffre non vérifié.
import { SITE } from '../config.js';
import { SERVICES } from '../data/services.js';
import { PROJETS } from '../data/projets.js';

export function GET() {
  const texte = `# ${SITE.nom}

> Agence créative à Genève et en Suisse romande. Stratégie, création, développement pour les marques, les lieux et les événements. « On crée votre image. On la fait vendre. » Fondée par ${SITE.responsable}, graphiste, avec des indépendants spécialisés (photo, vidéo, développement), un seul interlocuteur.

## Ce que fait ${SITE.nom}

${SERVICES.map((s) => `- ${s.nom} : ${s.phrase} ${s.points.join(', ')}.`).join('\n')}

Méthode : on efface (on garde ce qui marche, on enlève le reste), on réécrit (nom, signe, images, mots), on fait décoller (lancement, commande en ligne, réseaux, prospection, mesure). Toujours de vraies photos, faites par un photographe.

## Projets

${PROJETS.map((p) => `- [${p.client}](${SITE.url}${p.lien}) (${p.lieu}, ${p.annee}) : ${p.phrase} ${p.resume}`).join('\n')}

## Pages

- [Accueil](${SITE.url}/) : la promesse, les projets, les trois métiers, la méthode
- [Services](${SITE.url}/services/) : stratégie, création, développement en détail
- [Contact](${SITE.url}/contact/) : formulaire, réponse le jour ouvré suivant

## Contact

${SITE.nom}, ${SITE.adresse}, ${SITE.localite}, ${SITE.pays}. Téléphone : 078 213 38 68. E-mail : ${SITE.email}. Instagram : @${SITE.instagram}.
`;
  return new Response(texte, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
