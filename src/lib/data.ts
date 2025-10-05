export const NAV_LINKS = [
  { name: "Recherche", href: "#recherche" },
  { name: "Retards", href: "#retards" },
  { name: "Offres", href: "#offres" },
  { name: "S.A.D.", href: "#sad" },
  { name: "Avis", href: "#avis" },
  { name: "FAQ", href: "#faq" },
];

export const DELAY_CLASSES = ["Économique", "Business des excuses", "First Retard"];

export const INITIAL_FLIGHTS = [
  { id: "TZR123", from: "TUN", to: "ORY", time: "10:30", newTime: "11h15", status: "Retard léger" },
  { id: "LME456", from: "CDG", to: "JFK", time: "14:00", newTime: "17h45", status: "Retard artistique" },
  { id: "TZR789", from: "DJE", to: "LYS", time: "18:20", newTime: "23h55", status: "Retard cosmique" },
  { id: "LME012", from: "MRS", to: "TUN", time: "08:50", newTime: "09h10", status: "Retard léger" },
];

export const CITIES = ["TUN", "ORY", "CDG", "JFK", "DJE", "LYS", "MRS", "NCE", "LHR", "BCN", "IST", "RAK", "CMN"];

export const OFFERS = [
  { title: "Aller simple (retard compris)", price: "dès 9,99€", description: "Le frisson du départ, la certitude de l'attente." },
  { title: "Retour incertain", price: "reprogrammable 12 fois", description: "Parfait pour ceux qui aiment les surprises. Et les aéroports." },
  { title: "Week-end prolongé malgré vous", price: "48h offertes par l'aéroport", description: "Découvrez le charme caché des halls de transit." },
];

export const SAD_TIMELINE = [
  { icon: 'FormsIcon', title: "Jour 1: Dépôt du formulaire B42-bis-ter", description: "Une lueur d'espoir. Le début d'un long voyage." },
  { icon: 'StampIcon', title: "Mois 2: Réception d'un tampon 'VU'", description: "Votre dossier progresse. Il a été vu. C'est déjà ça." },
  { icon: 'FormsIcon', title: "Mois 4: Demande de pièces complémentaires", description: "Il manque le certificat de naissance de votre grand-oncle." },
  { icon: 'StampIcon', title: "Mois 6: Dossier 'en cours d'analyse'", description: "Nos meilleurs experts en procrastination sont sur le coup." },
];

export const TESTIMONIALS = [
  { text: "J’ai lu Guerre et Paix en salle d’embarquement. Merci retard.com !", author: "Léo T." },
  { text: "Mon retour était hier. On m’a proposé demain. Innovant.", author: "Sarah C." },
  { text: "Le pilote a dit qu’il “arrivait”. J'ai trouvé ça très inspirant.", author: "Marc A." },
];

export const FAQ_ITEMS = [
  {
    question: "Est-ce légal d’arriver après l’heure ?",
    answer: "Oui, si vous avez une excellente excuse, une patience à toute épreuve et un tote-bag 'J'peux pas, j'attends mon vol'."
  },
  {
    question: "Puis-je choisir mon retard ?",
    answer: "Absolument. Nous proposons trois catégories : 'Retard Léger' (juste le temps d'un café), 'Retard Artistique' (le temps de remettre en question vos choix de vie), et 'Retard Cosmique' (une expérience hors du temps)."
  },
  {
    question: "Qu’est-ce que 'First Retard' ?",
    answer: "C'est notre classe premium. Vous attendez, mais avec du champagne tiède et des mini-bretzels. Une file d'attente prioritaire pour patienter plus confortablement."
  },
  {
    question: "Les promos LastMintue sont réelles ?",
    answer: "Aussi réelles que la ponctualité de nos vols. C'est-à-dire que c'est une question de perspective, et si l'on compte en années-lumière, oui."
  },
  {
    question: "Et si mon vol est à l’heure ?",
    answer: "Rassurez-vous, c'est une situation purement hypothétique. Mais si cela devait arriver par une faille spatio-temporelle, notre 'Service d'Incompétence Garanti' trouvera bien un moyen de rétablir la situation."
  },
];
