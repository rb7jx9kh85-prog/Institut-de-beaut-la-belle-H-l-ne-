/**
 * Source unique de vérité du site Institut Belle-Hélène.
 * Les horaires proviennent des fiches local.ch / search.ch : à confirmer avec Hélène.
 */

export const site = {
  nom: "Institut Belle-Hélène",
  raisonSociale: "Institut Belle-Hélène Sàrl",
  baseline: "Esthétique & Onglerie",
  gerante: "Hélène Es-Borrat",
  depuis: 2009,
  adresse: {
    rue: "Chemin du Verger 24",
    npa: "1868",
    ville: "Collombey",
    region: "Valais",
    pays: "Suisse",
  },
  telephone: "079 623 93 56",
  telephoneE164: "+41796239356",
  ide: "CHE-114.988.112",
  capital: "CHF 20'000",
  note: { valeur: 5, avis: 9 },
  liens: {
    instagram: "https://www.instagram.com/belleavechelene/",
    facebook: "https://www.facebook.com/",
    maps: "https://share.google/hzaLZXTIiIOGHoT5r",
  },
} as const;

export const horaires = [
  { jour: "Lundi", plage: "08:30 — 18:30", ouvert: true },
  { jour: "Mardi", plage: "08:30 — 12:00", ouvert: true },
  { jour: "Mercredi", plage: "Fermé", ouvert: false },
  { jour: "Jeudi", plage: "08:30 — 18:30", ouvert: true },
  { jour: "Vendredi", plage: "Fermé", ouvert: false },
  { jour: "Samedi", plage: "Fermé", ouvert: false },
  { jour: "Dimanche", plage: "Fermé", ouvert: false },
] as const;

export type Prestation = {
  categorie: string;
  numero: string;
  intro: string;
  soins: { nom: string; detail: string; duree?: string }[];
};

export const prestations: Prestation[] = [
  {
    categorie: "Visage",
    numero: "01",
    intro:
      "Un diagnostic de peau, puis un protocole construit pour vous : nettoyage, extraction douce, modelage et masque sur mesure.",
    soins: [
      {
        nom: "Soin du visage signature",
        detail: "Nettoyage profond, gommage, modelage et masque adapté à votre peau.",
        duree: "60 — 75 min",
      },
      {
        nom: "Soin éclat express",
        detail: "Un coup de fraîcheur avant un événement, sans temps mort.",
        duree: "30 min",
      },
      {
        nom: "Soin ciblé",
        detail: "Déshydratation, sensibilité, imperfections ou premières rides.",
        duree: "60 min",
      },
    ],
  },
  {
    categorie: "Corps & bien-être",
    numero: "02",
    intro:
      "Le temps ralentit. Des massages pensés pour relâcher réellement les tensions, dans une pièce calme et une lumière douce.",
    soins: [
      {
        nom: "Massage relaxant",
        detail: "Corps entier, pression douce à moyenne, huiles chaudes.",
        duree: "60 min",
      },
      {
        nom: "Massage dos & nuque",
        detail: "Ciblé sur les zones de tension du quotidien.",
        duree: "30 min",
      },
    ],
  },
  {
    categorie: "Épilation",
    numero: "03",
    intro:
      "Épilation à la cire, méthode précise et rapide, dans le respect de la sensibilité de votre peau.",
    soins: [
      { nom: "Visage", detail: "Sourcils, lèvre, menton — dessin net et naturel." },
      { nom: "Demi-jambes · jambes complètes", detail: "Cire tiède, finition minutieuse." },
      { nom: "Aisselles · maillot", detail: "Rapide, soigné, discret." },
    ],
  },
  {
    categorie: "Mains",
    numero: "04",
    intro:
      "L'onglerie est une signature de la maison depuis 2009 : gel, vernis permanent et manucure classique.",
    soins: [
      {
        nom: "Manucure",
        detail: "Mise en forme, soin des cuticules, finition vernis classique.",
        duree: "45 min",
      },
      {
        nom: "Ongles en gel",
        detail: "Pose complète ou remplissage, tenue longue durée.",
        duree: "75 — 90 min",
      },
      {
        nom: "Vernis permanent",
        detail: "Couleur impeccable pendant deux à trois semaines.",
        duree: "45 min",
      },
    ],
  },
  {
    categorie: "Pieds",
    numero: "05",
    intro:
      "Beauté des pieds complète : on remet tout au propre, on adoucit, on finit avec la couleur de votre choix.",
    soins: [
      {
        nom: "Beauté des pieds",
        detail: "Ponçage, soin des ongles et des cuticules, modelage.",
        duree: "50 min",
      },
      { nom: "Beauté des pieds + vernis permanent", detail: "Le soin complet, tenue longue durée.", duree: "70 min" },
    ],
  },
  {
    categorie: "Regard",
    numero: "06",
    intro:
      "Quelques minutes suffisent pour ouvrir le regard et se passer de maquillage pendant plusieurs semaines.",
    soins: [
      { nom: "Teinture des cils", detail: "Un regard défini, au naturel.", duree: "20 min" },
      { nom: "Teinture des sourcils", detail: "Densité et dessin harmonisés.", duree: "15 min" },
      { nom: "Restructuration des sourcils", detail: "Épilation + teinture, ligne redessinée.", duree: "30 min" },
    ],
  },
];

export const avis = [
  {
    texte:
      "Hélène prend vraiment le temps. On ressort détendue et la peau est magnifique. Je ne vais plus ailleurs.",
    auteur: "Cliente Google",
    contexte: "Soin du visage",
  },
  {
    texte:
      "Un travail d'onglerie très propre et une tenue impeccable. Toujours à l'écoute de ce qu'on souhaite.",
    auteur: "Cliente Google",
    contexte: "Ongles en gel",
  },
  {
    texte:
      "Accueil chaleureux, institut calme et impeccable. Le genre d'endroit où l'on se sent tout de suite bien.",
    auteur: "Cliente Google",
    contexte: "Massage",
  },
] as const;

export const valeurs = [
  {
    titre: "Un seul rendez-vous à la fois",
    texte:
      "Vous n'êtes jamais un créneau à remplir. L'institut accueille une personne à la fois, sans précipitation.",
  },
  {
    titre: "Quinze ans de main",
    texte:
      "Depuis 2009, la même exigence sur le geste, l'hygiène et la précision. C'est ce qui fait la différence sur un gel ou un sourcil.",
  },
  {
    titre: "Des conseils, pas des ventes",
    texte:
      "Vous repartez en sachant quoi faire chez vous. Rien ne vous est proposé si vous n'en avez pas besoin.",
  },
] as const;

export const faq = [
  {
    q: "Comment prendre rendez-vous ?",
    r: "Par téléphone au 079 623 93 56, ou par message sur Instagram. Un message vocal ou un SMS suffit si l'institut est en soin : Hélène vous rappelle dès qu'elle est disponible.",
  },
  {
    q: "Où se trouve l'institut et peut-on se garer ?",
    r: "Chemin du Verger 24, à Collombey, à quelques minutes de Monthey et de la sortie d'autoroute. Le stationnement se fait facilement à proximité immédiate.",
  },
  {
    q: "Combien de temps prévoir ?",
    r: "Comptez 30 minutes pour un soin express ou une teinture, 45 à 60 minutes pour une manucure ou un massage ciblé, et 75 à 90 minutes pour une pose complète en gel ou un soin du visage signature.",
  },
  {
    q: "Que faire en cas d'empêchement ?",
    r: "Prévenez au plus tôt, idéalement 24 heures à l'avance : le créneau peut ainsi être proposé à une autre cliente.",
  },
  {
    q: "Proposez-vous des bons cadeaux ?",
    r: "Oui. Un bon peut être établi pour un soin précis ou pour un montant libre, à retirer directement à l'institut.",
  },
] as const;
