// Les études de cas de l'accueil et des pages /projets/… (refonte du 20.12.2026).
// Uniquement des faits vérifiés et de vraies photos : tournage du 17.12 pour APB (aucune image générée), Roméo pour Pasta Mo'.
// APB : à publier seulement avec l'accord écrit de Tony ; chiffres de l'ouverture à ajouter quand il les donne.
// Pasta Mo' : aucune photo de Morgane.
import apbCouverture from '../assets/projets/apb-burger-couverture.jpg';
import apbCroustillant from '../assets/projets/apb-burger-croustillant.jpg';
import apbTable from '../assets/projets/apb-burger-table.jpg';
import apbDevanture from '../assets/projets/apb-devanture-logo.jpg';
import apbUne from '../assets/projets/apb-une.jpg';
import apbSalle from '../assets/projets/apb-salle.jpg';
import pmEnseigne from '../assets/projets/pm-enseigne.jpg';
import pmSauce from '../assets/projets/pm-sauce.jpg';
import pmBox from '../assets/projets/pm-box-bolo.jpg';
import pmService from '../assets/projets/pm-service.jpg';
import apbTrempage from '../assets/projets/apb-sauce-trempage.jpg';
import apbInvitation from '../assets/projets/apb-invitation.jpg';
import pmNeon from '../assets/projets/pm-neon-service.jpg';
import pmQr from '../assets/projets/pm-qr-menu.jpg';
import pmStand from '../assets/projets/pm-stand-nuit.jpg';

// banniere : la bande de l'accueil et du haut de l'étude de cas (couleur de la marque, logo, vidéo réelle en boucle, sans son).
// chapitres : l'histoire du projet, un temps par chapitre, chacun avec une vraie image, une vidéo ou une capture.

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
    banniere: { fond: '#490917', accent: '#D99125', logo: '/projets/logos/apb.svg', video: '/projets/video/apb-banniere.mp4', poster: '/projets/video/apb-banniere.jpg', image: apbTrempage, cadrage: '50% 18%' },
    enBref: 'Une soirée de pré-ouverture le <mark>jeudi 17.12</mark> pour <mark>30 invités</mark>, <mark>527 000 vues</mark> en moins de 3 jours chez trois créateurs genevois, puis <mark>100 burgers</mark> réservés aux inscrits le jour de l’ouverture.',
    chiffres: [
      { valeur: '17.12', libelle: 'soirée de pré-ouverture' },
      { valeur: '30', libelle: 'places à la soirée, sur invitation' },
      { valeur: '1', libelle: 'dark kitchen à Madrid : réels en espagnol et créateurs démarchés' },
      { valeur: '100', libelle: 'burgers réservés aux inscrits le jour J' },
    ],
    chapitres: [
      { titre: 'La stratégie de lancement', texte: 'Un seul geste au centre de tout : tremper son burger dans la sauce Café de Paris. C’est la première image de chaque réel, de chaque post et de la carte. On comprend le concept en une seconde, sans texte.', media: { type: 'image', src: apbTrempage, alt: 'Les deux moitiés d’un cheeseburger posées dans la sauce Café de Paris, à côté des frites, sur un plat en métal' } },
      { titre: 'Le shooting', texte: 'Une journée dans le restaurant avec un photographe, un vidéaste et un drone au-dessus du Jet d’eau. Des photos pour la carte, le site et la livraison, et des heures de vidéo verticale pour les réseaux.', media: { type: 'image', src: apbCroustillant, alt: 'Un burger au poulet croustillant d’Atelier Paris Burger, salade et frites' } },
      { titre: 'Les réels', texte: 'Des réels courts et rythmés, montés avec les vrais sons de la cuisine : le couteau, la sauce, la plancha. Pour l’ouverture de la dark kitchen à Madrid, ils ont été traduits en espagnol, et les créateurs madrilènes démarchés un par un.', media: { type: 'video', src: '/projets/video/apb-reel.mp4', poster: '/projets/video/apb-reel.jpg', alt: 'Réel Atelier Paris Burger : la sauce versée, le burger coupé puis trempé' } },
      { titre: 'Les créateurs invités', texte: 'Une liste de créateurs food à Genève, contactés un par un et suivis dans un tableau partagé avec le client. Ils ont été invités à goûter avant tout le monde. Chez Mike in Geneva, Geneva Aesthetics et Geneva Soul, leurs vidéos comptent 527 000 vues en moins de 3 jours sur Instagram et TikTok, 11 700 j’aime, 10 600 partages et 4 400 enregistrements, sans compter Facebook.', media: { type: 'image', src: apbDevanture, alt: 'L’entrée décorée d’Atelier Paris Burger le soir de la pré-ouverture, avec le logo sur la vitrine' } },
      { titre: 'La soirée de pré-ouverture', texte: 'Le jeudi 17 décembre au soir : une page d’invitation aux couleurs de la marque, 30 places, une inscription en trente secondes et une confirmation immédiate. Les créateurs et les proches du restaurant ont goûté en premier.', media: { type: 'ecran', src: apbInvitation, alt: 'La page d’invitation à la soirée de pré-ouverture sur iPhone, avec le formulaire d’inscription' } },
      { titre: 'L’ouverture', texte: 'Le samedi 19 décembre : 100 burgers réservés aux inscrits, qui montrent le QR code reçu par e-mail. Les autres découvrent le menu signature.', media: { type: 'image', src: apbSalle, alt: 'La salle d’Atelier Paris Burger prête pour l’ouverture, tables en bois et chaises en métal' } },
    ],
    resultat: 'Une enseigne inconnue à Genève, lancée de A à Z : pré-ouverture le jeudi 17 décembre, ouverture officielle le samedi 19 décembre 2026. Toutes les images de cette page viennent du shooting réel du restaurant.',
  },
  {
    id: 'pasta-mo', lien: '/projets/pasta-mo/',
    client: 'Pasta Mo’', lieu: 'Suisse romande', annee: '2026',
    phrase: 'Une marque qu’on fait tourner nous-mêmes.',
    resume: 'Des pâtes fraîches servies en bol, sur les courses, les fêtes et en entreprise. On a tout construit, et on la vend chaque semaine : c’est notre laboratoire.',
    etiquettes: ['Identité', 'Stand', 'Commande en ligne', 'Traiteur', 'Réels'],
    une: pmBox,
    couverture: pmEnseigne, couvertureAlt: 'L’enseigne lumineuse Pasta Mo’ sous la tente du stand, le soir',
    defi: 'Créer de zéro une marque de street food italienne capable de servir des centaines de personnes en une soirée, et de vendre aussi le reste de la semaine.',
    banniere: { fond: '#17120E', accent: '#E8B04B', logo: '/projets/logos/pasta-mo.svg', video: '/projets/video/pm-banniere.mp4', poster: '/projets/video/pm-banniere.jpg', image: pmBox, cadrage: '50% 45%' },
    enBref: '<mark>Trois grands rendez-vous</mark> cet hiver, jusqu’à <mark>80 messages</mark> de prospection ciblée par jour, et <mark>une appli de commande</mark>, sur place et livrée le soir.',
    chiffres: [
      { valeur: '3', libelle: 'grands rendez-vous cet hiver' },
      { valeur: '80', libelle: 'messages de prospection ciblée par jour' },
      { valeur: '1', libelle: 'appli de commande, sur place et livrée le soir' },
    ],
    chapitres: [
      { titre: 'La marque', texte: 'Le nom, le logo, les bols, la tente et l’enseigne lumineuse, les affiches et les menus. Une marque qu’on reconnaît de loin, le soir, au milieu d’une course.', media: { type: 'image', src: pmNeon, alt: 'L’enseigne lumineuse Pasta Mo’ au-dessus du service des pâtes' } },
      { titre: 'Le stand', texte: 'Un stand pensé pour servir vite et beaucoup, de jour comme de nuit : des pâtes fraîches servies en bol, et un passage fluide de la commande au service.', media: { type: 'image', src: pmStand, alt: 'Le stand Pasta Mo’ éclairé, le soir d’une course' } },
      { titre: 'Les réels', texte: 'Chaque présence est annoncée avant, puis racontée pendant, avec des réels tournés sur le stand : la cuisson, le service, la file qui avance.', media: { type: 'video', src: '/projets/video/pm-pince.mp4', poster: '/projets/video/pm-pince.jpg', alt: 'Réel Pasta Mo’ : les pâtes servies à la pince dans un bol' } },
      { titre: 'La commande en ligne', texte: 'Un QR code sur le menu : on commande depuis son téléphone, sans attendre à la caisse. La même appli gère la livraison du soir et les commandes traiteur des entreprises.', media: { type: 'image', src: pmQr, alt: 'Le menu Pasta Mo’ affiché au stand avec le QR code de commande' } },
      { titre: 'La prospection ciblée', texte: 'Des entreprises, des clubs et des organisateurs d’événements de Suisse romande, choisis un par un : jusqu’à 80 messages personnalisés par jour, puis des relances. Le but : remplir l’agenda du stand et les commandes traiteur.', media: { type: 'image', src: pmService, alt: 'Le service des pâtes dans les bols, au stand' } },
      { titre: 'Les événements', texte: 'La Meyrin Run, la Corrida de Neuchâtel, le traiteur de la CCIG : à chaque fois le stand, l’équipe, les annonces et les réels.', media: { type: 'video', src: '/projets/video/pm-pesto.mp4', poster: '/projets/video/pm-pesto.jpg', alt: 'Réel Pasta Mo’ : un bol de pâtes au pesto' } },
    ],
    resultat: 'Une marque partie de zéro, présente sur les courses, en entreprise et en livraison. Ce qui marche sur Pasta Mo’, on le propose ensuite à nos clients.',
  },
];
