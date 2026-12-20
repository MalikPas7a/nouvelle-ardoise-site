// Les études de cas de l'accueil et des pages /projets/… (refonte du 20.12.2026).
// Uniquement des faits vérifiés et de vraies photos : tournage du 17.12 pour APB (aucune image générée), Roméo pour Pasta Mo'.
// APB : à publier seulement avec l'accord écrit de Tony ; chiffres de l'ouverture à ajouter quand il les donne.
// Pasta Mo' : aucune photo de Morgane.
import apbCouverture from '../assets/projets/apb-burger-couverture.jpg';
import apbCroustillant from '../assets/projets/apb-burger-croustillant.jpg';
import apbTable from '../assets/projets/apb-burger-table.jpg';
import apbDevanture from '../assets/projets/apb-devanture-logo.jpg';
import apbUne from '../assets/projets/apb-une.jpg';
import apbMainGantee from '../assets/projets/apb-main-gantee.jpg';
import apbSalle from '../assets/projets/apb-salle.jpg';
import pmEnseigne from '../assets/projets/pm-enseigne.jpg';
import pmSauce from '../assets/projets/pm-sauce.jpg';
import pmPesto from '../assets/projets/pm-pesto.jpg';
import pmService from '../assets/projets/pm-service.jpg';
import pmCuisson from '../assets/projets/pm-cuisson.jpg';

export const PROJETS = [
  {
    id: 'atelier-paris-burger', lien: '/projets/atelier-paris-burger/',
    client: 'Atelier Paris Burger', lieu: 'Genève', annee: '2026',
    phrase: 'Lancer une nouvelle enseigne à Genève.',
    resume: 'Un burger qu’on trempe dans la sauce Café de Paris. On a bâti le lancement autour de ce geste : des réels, des créateurs invités, une soirée de pré-ouverture, puis l’ouverture.',
    etiquettes: ['Stratégie', 'Photo et vidéo', 'Réels', 'Influence', 'Événement'],
    une: apbUne,
    couverture: apbCouverture, couvertureAlt: 'Un burger croustillant d’Atelier Paris Burger et ses frites, sur un plat en métal posé sur le bois du comptoir',
    defi: 'Atelier Paris Burger arrivait à Genève avec un geste que personne ne connaissait ici : tremper son burger dans une sauce chaude. Personne ne pouvait encore le goûter. Il fallait donc le faire voir, le faire raconter par d’autres, puis faire venir les gens le jour de l’ouverture.',
    titreFait: 'La stratégie',
    fait: [
      { titre: 'Un geste au centre', texte: 'Toute la communication part du trempage. C’est la première image de chaque réel, de chaque post et de la carte : on comprend le concept en une seconde, sans texte.' },
      { titre: 'Des réels tournés sur place', texte: 'Un tournage dans le restaurant, en vidéo verticale et en photo, plus un vol de drone au-dessus du Jet d’eau. De là sont sortis les réels d’annonce, en français pour Genève et en espagnol pour Madrid.' },
      { titre: 'Les créateurs invités', texte: 'Une liste de créateurs food à Genève et à Madrid, contactés un par un et suivis dans un tableau partagé avec le client. Ils ont été invités à goûter avant tout le monde.' },
      { titre: 'La soirée de pré-ouverture', texte: 'Le jeudi 17 décembre au soir : 30 places, une page d’invitation avec inscription, les créateurs et les proches du restaurant. Le tournage s’est fait le jour même, dans la salle prête.' },
      { titre: 'L’ouverture', texte: 'Le samedi 19 décembre : 100 burgers réservés aux inscrits, qui montrent le QR code reçu par e-mail. Les autres découvrent le menu signature.' },
    ],
    resultat: 'Pré-ouverture le jeudi 17 décembre, ouverture officielle le samedi 19 décembre 2026. Toutes les photos de cette page viennent du shooting réel du restaurant.',
    galerie: [
      { src: apbCroustillant, alt: 'Un burger au poulet croustillant d’Atelier Paris Burger, salade et frites' },
      { src: apbDevanture, alt: 'L’entrée décorée d’Atelier Paris Burger le soir de la pré-ouverture, avec le logo sur la vitrine' },
      { src: apbMainGantee, alt: 'Une main gantée pose les deux moitiés du burger dans la sauce Café de Paris', large: true },
      { src: apbTable, alt: 'Un cheeseburger aux jalapeños et ses frites servi à table' },
      { src: apbSalle, alt: 'La salle d’Atelier Paris Burger prête pour la pré-ouverture, tables en bois et chaises en métal' },
    ],
  },
  {
    id: 'pasta-mo', lien: '/projets/pasta-mo/',
    client: 'Pasta Mo’', lieu: 'Suisse romande', annee: '2026',
    phrase: 'Une marque qu’on fait tourner nous-mêmes.',
    resume: 'Des pâtes fraîches servies en bol, sur les courses, les fêtes et en entreprise. On a tout construit, et on la vend chaque semaine : c’est notre laboratoire.',
    etiquettes: ['Identité', 'Stand', 'Commande en ligne', 'Traiteur', 'Réels'],
    une: pmSauce,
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
