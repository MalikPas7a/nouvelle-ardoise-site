// Les études de cas de l'accueil et des pages /projets/… (refonte du 20.12.2026).
// Uniquement des faits vérifiés et de vraies photos (photographe d'APB, Roméo pour Pasta Mo').
// APB : à publier seulement avec l'accord écrit de Tony ; chiffres de l'ouverture à ajouter quand il les donne.
// Pasta Mo' : aucune photo de Morgane.
import apbTrempage from '../assets/projets/apb-trempage.jpg';
import apbCoupe from '../assets/projets/apb-coupe.jpg';
import apbEntier from '../assets/projets/apb-entier.jpg';
import apbBrasserie from '../assets/projets/apb-brasserie.jpg';
import pmEnseigne from '../assets/projets/pm-enseigne.jpg';
import pmSauce from '../assets/projets/pm-sauce.jpg';
import pmPesto from '../assets/projets/pm-pesto.jpg';
import pmService from '../assets/projets/pm-service.jpg';
import pmCuisson from '../assets/projets/pm-cuisson.jpg';

export const PROJETS = [
  {
    id: 'atelier-paris-burger', lien: '/projets/atelier-paris-burger/',
    client: 'Atelier Paris Burger', lieu: 'Genève', annee: '2026',
    phrase: 'Ouvrir un concept parisien à Genève.',
    resume: 'Un burger qu’on trempe dans la sauce Café de Paris. Il fallait que Genève le comprenne, en ait envie, et réserve avant l’ouverture.',
    etiquettes: ['Photo', 'Vidéo', 'Carte', 'Emballages', 'Lancement'],
    couverture: apbTrempage, couvertureAlt: 'Une main gantée trempe un burger d’Atelier Paris Burger dans la sauce Café de Paris',
    defi: 'Atelier Paris Burger arrivait à Genève avec un geste que personne ne connaissait ici : tremper son burger dans une sauce chaude. Il fallait le montrer, le rendre désirable et remplir la salle dès la première semaine.',
    fait: [
      { titre: 'Les images', texte: 'Photos du burger et du geste du trempage, déclinées pour la livraison, la carte et les réseaux. Réels pour Instagram, en français et en espagnol pour Madrid.' },
      { titre: 'La carte et les objets', texte: 'Carte de table, boîtes à emporter, décor de l’entrée pour l’ouverture.' },
      { titre: 'Le lancement', texte: 'Page d’invitation pour la pré-ouverture, offre « 200 burgers à 2 francs » sur réservation, suivi des influenceurs à Genève et à Madrid.' },
    ],
    resultat: 'Pré-ouverture le jeudi 17 décembre, ouverture officielle le samedi 19 décembre 2026.',
    galerie: [
      { src: apbCoupe, alt: 'Burger Atelier Paris Burger coupé en deux, posé dans la sauce Café de Paris' },
      { src: apbEntier, alt: 'Le burger Atelier Paris Burger entier, posé dans la sauce Café de Paris' },
      { src: apbBrasserie, alt: 'Le trempage du burger dans un décor de brasserie parisienne', large: true },
    ],
  },
  {
    id: 'pasta-mo', lien: '/projets/pasta-mo/',
    client: 'Pasta Mo’', lieu: 'Suisse romande', annee: '2026',
    phrase: 'Une marque qu’on fait tourner nous-mêmes.',
    resume: 'Des pâtes fraîches servies en bol, sur les courses, les fêtes et en entreprise. On a tout construit, et on la vend chaque semaine : c’est notre laboratoire.',
    etiquettes: ['Identité', 'Stand', 'Commande en ligne', 'Traiteur', 'Réels'],
    couverture: pmEnseigne, couvertureAlt: 'L’enseigne lumineuse Pasta Mo’ sous la tente du stand, le soir',
    defi: 'Créer de zéro une marque de street food italienne capable de servir des centaines de personnes en une soirée, et de vendre aussi le reste de la semaine.',
    fait: [
      { titre: 'La marque', texte: 'Le logo, les bols, la tente et l’enseigne lumineuse, les affiches et les menus.' },
      { titre: 'La vente', texte: 'L’appli de commande sur place avec QR code, la livraison du soir, la page traiteur pour les entreprises.' },
      { titre: 'Les événements', texte: 'Meyrin Run, Corrida de Neuchâtel, traiteur de la CCIG : le stand, les réels et les annonces de chaque présence.' },
    ],
    resultat: '300 box préparées pour la Meyrin Run. Ce qui marche sur Pasta Mo’, on le propose ensuite à nos clients.',
    galerie: [
      { src: pmSauce, alt: 'Les pâtes à la sauce tomate versées dans un bol Pasta Mo’' },
      { src: pmPesto, alt: 'Un bol de pâtes au pesto Pasta Mo’ tenu à la main' },
      { src: pmService, alt: 'Le service des pâtes dans les bols, au stand' },
      { src: pmCuisson, alt: 'Les pâtes fraîches tout juste égouttées, dans la casserole' },
      { src: pmEnseigne, alt: 'L’enseigne Pasta Mo’ allumée sous la tente' },
    ],
  },
];
