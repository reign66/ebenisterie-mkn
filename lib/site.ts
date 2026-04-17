export const site = {
  name: "Ébénisterie MKN",
  shortName: "MKN",
  owner: "Marc Knoepflin",
  tagline: "Une démarche écoresponsable, au cœur du bois",
  role: "Ébéniste, artisan d'art",
  description:
    "Ébéniste artisan d'art en Pic Saint-Loup (Hérault). Meubles sur mesure, rénovation et surcyclage de mobilier, agencement intérieur. Une démarche écoresponsable entre Montpellier et le Gard.",
  url: "https://ebenisterie-mkn.vercel.app",
  locale: "fr_FR",
  // NOTE: Coordinates are for Saint Bauzille de Montmel, Hérault.
  address: {
    locality: "Saint-Bauzille-de-Montmel",
    region: "Hérault",
    postalCode: "34160",
    country: "FR",
    latitude: 43.7689,
    longitude: 3.9547,
    serviceArea: "Grand Pic Saint-Loup, Hérault et Gard",
    serviceRadiusKm: 50,
  },
  contact: {
    instagram: "https://www.instagram.com/ebenisterie.mkn/",
    facebook: "https://www.facebook.com/ebenisterie.mkn",
    phone: "+33666056324",
    phoneDisplay: "06 66 05 63 24",
    email: "contact@ebenisterie-mkn.fr",
  },
  founded: "2021",
  siret: "918256827",
} as const;

export const serviceAreaCities = [
  { name: "Montpellier", slug: "montpellier" },
  { name: "Castries", slug: "castries" },
  { name: "Jacou", slug: "jacou" },
  { name: "Teyran", slug: "teyran" },
  { name: "Clapiers", slug: "clapiers" },
  { name: "Prades-le-Lez", slug: "prades-le-lez" },
  { name: "Saint-Gély-du-Fesc", slug: "saint-gely-du-fesc" },
  { name: "Saint-Clément-de-Rivière", slug: "saint-clement-de-riviere" },
  { name: "Saint-Mathieu-de-Tréviers", slug: "saint-mathieu-de-treviers" },
  { name: "Les Matelles", slug: "les-matelles" },
  { name: "Saint-Martin-de-Londres", slug: "saint-martin-de-londres" },
  { name: "Ganges", slug: "ganges" },
  { name: "Sommières", slug: "sommieres" },
  { name: "Lunel", slug: "lunel" },
  { name: "Nîmes", slug: "nimes" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  bullets: string[];
  cta: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "mobilier-sur-mesure",
    title: "Mobilier sur mesure",
    short: "Créer",
    description:
      "Du dessin à l'atelier : chaque meuble est pensé pour votre espace, vos usages et vos essences préférées. Chêne massif, noyer, frêne, châtaignier — le bois choisi raconte l'objet.",
    bullets: [
      "Étude personnalisée, croquis et plans 3D",
      "Essences locales et bois certifiés PEFC",
      "Assemblages traditionnels et finitions huilées",
      "Livraison et pose assurées en région",
    ],
    cta: "Créer votre meuble",
    image: "/images/projects/plateau-table-chene.webp",
  },
  {
    slug: "renovation-surcyclage",
    title: "Rénovation & surcyclage",
    short: "Redonner vie",
    description:
      "Donner une seconde vie aux meubles anciens : restauration d'armoires Louis-Philippe, surcyclage de commodes, réparation de placages. Le bois patiné a une histoire — nous la prolongeons.",
    bullets: [
      "Restauration respectueuse du patrimoine",
      "Surcyclage créatif : transformation et réemploi",
      "Rebouchage, placage, décapage, finitions traditionnelles",
      "Conseil sur la valeur historique de vos pièces",
    ],
    cta: "Rénover votre meuble",
    image: "/images/projects/armoire-noyer.webp",
  },
  {
    slug: "agencement-interieur",
    title: "Agencement intérieur",
    short: "Aménager",
    description:
      "Bibliothèques, dressings, meubles d'entrée, cuisines, garde-corps : aménager un lieu de vie avec du bois juste, ajusté au millimètre, conçu pour durer des décennies.",
    bullets: [
      "Bibliothèques murales et cloisons ajourées",
      "Dressings et rangements sur mesure",
      "Garde-corps, escaliers, menuiserie d'intérieur",
      "Collaboration avec architectes et décorateurs",
    ],
    cta: "Agencer votre intérieur",
    image: "/images/projects/double-bibliotheque.webp",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: "agencement" | "creation" | "renovation";
  categoryLabel: string;
  material: string;
  date: string;
  image: string;
  excerpt: string;
};

export const projects: Project[] = [
  {
    slug: "bibliotheque-chene-sur-mesure",
    title: "Bibliothèque sur mesure en chêne",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Chêne massif",
    date: "Avril 2026",
    image: "/images/projects/bibliotheque-chene.webp",
    excerpt:
      "Bibliothèque toute hauteur en chêne massif, assemblages traditionnels, finition huilée. Conçue pour un salon familial à Montpellier.",
  },
  {
    slug: "plateau-table-chene-massif",
    title: "Plateau de table à manger en chêne massif",
    category: "creation",
    categoryLabel: "Création",
    material: "Chêne massif",
    date: "Mars 2026",
    image: "/images/projects/plateau-table-chene.webp",
    excerpt:
      "Plateau en chêne massif français, arêtes adoucies, finition à l'huile dure. Pensé pour les grandes tablées.",
  },
  {
    slug: "double-bibliotheque-frene",
    title: "Paire de bibliothèques en latté plaqué frêne",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Frêne olivier",
    date: "Janvier 2026",
    image: "/images/projects/double-bibliotheque.webp",
    excerpt:
      "Deux bibliothèques jumelles en latté plaqué frêne olivier, pour encadrer une cheminée ancienne.",
  },
  {
    slug: "armoire-louis-philippe-noyer",
    title: "Armoire style Louis-Philippe en noyer",
    category: "renovation",
    categoryLabel: "Rénovation",
    material: "Noyer",
    date: "Décembre 2025",
    image: "/images/projects/armoire-noyer.webp",
    excerpt:
      "Restauration complète d'une armoire Louis-Philippe en noyer : décapage, rebouchage, finition à la cire d'abeille.",
  },
  {
    slug: "garde-corps-ipe",
    title: "Garde-corps en ipé",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Ipé",
    date: "Décembre 2025",
    image: "/images/projects/garde-corps-ipe.webp",
    excerpt:
      "Garde-corps extérieur en ipé, bois exotique imputrescible. Conçu pour résister aux étés du Pic Saint-Loup.",
  },
  {
    slug: "meuble-entree",
    title: "Agencement meuble d'entrée",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Chêne & laiton",
    date: "Novembre 2025",
    image: "/images/projects/meuble-entree.webp",
    excerpt:
      "Meuble d'entrée intégré, banc, rangements et portemanteau, mélange chêne et laiton patiné.",
  },
  {
    slug: "table-a-jeu-contemporaine",
    title: "Table à jeu contemporaine",
    category: "creation",
    categoryLabel: "Création",
    material: "Chêne & feutre",
    date: "Septembre 2025",
    image: "/images/projects/hero-table-a-jeu.webp",
    excerpt:
      "Table à jeu contemporaine au plateau feutré, assemblages invisibles, conçue pour des soirées tactiques.",
  },
  {
    slug: "agencement-bibliotheque-tablettes",
    title: "Bibliothèque à tablettes",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Frêne",
    date: "Automne 2025",
    image: "/images/projects/agencement-bibliotheque.webp",
    excerpt:
      "Bibliothèque à tablettes ajourées, équerres laiton, pensée comme une ponctuation graphique du mur.",
  },
  {
    slug: "agencement-st-series",
    title: "Série Saint-Bauzille",
    category: "agencement",
    categoryLabel: "Agencement",
    material: "Frêne",
    date: "Été 2025",
    image: "/images/projects/agencement-st-series-frene.webp",
    excerpt:
      "Série d'agencements en frêne, lignes sobres, inspirée du paysage calcaire du Pic Saint-Loup.",
  },
  {
    slug: "commode-bleue-restauree",
    title: "Commode bleue restaurée",
    category: "renovation",
    categoryLabel: "Rénovation",
    material: "Bois peint",
    date: "2022",
    image: "/images/projects/commode-bleue.webp",
    excerpt:
      "Surcyclage d'une commode chinée : décapage partiel, patine bleu-pigeon, nouvelles poignées tournées.",
  },
  {
    slug: "table-art-deco",
    title: "Table Art Déco rénovée",
    category: "renovation",
    categoryLabel: "Rénovation",
    material: "Placage",
    date: "2022",
    image: "/images/projects/table-art-deco.webp",
    excerpt:
      "Table Art Déco : reprise des placages, traitement insecticide, vernis gomme-laque appliqué au tampon.",
  },
];

export type Testimonial = {
  name: string;
  quote: string;
  context: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Gaëlle Courtois",
    quote:
      "Artisan passionné, travail soigné, attentif aux détails. Marc sait écouter et transcrire les souhaits en beaux objets.",
    context: "Projet d'agencement, Hérault",
  },
  {
    name: "Hélène Leandro",
    quote:
      "Excellente expérience. Marc est sympathique, professionnel et force de propositions originales. Un vrai savoir-faire.",
    context: "Rénovation de mobilier",
  },
  {
    name: "Annie Laforet",
    quote:
      "Travail impeccable, tarif raisonnable. C'est un plaisir de rencontrer quelqu'un de passionné par son métier.",
    context: "Meuble sur mesure",
  },
  {
    name: "O. S.",
    quote:
      "Superbe résultat ! Très beau travail, minutie appréciée. Je recommande sans hésiter.",
    context: "Restauration de meuble ancien",
  },
];

export const navLinks = [
  { href: "/mobilier-sur-mesure", label: "Mobilier sur mesure" },
  { href: "/renovation-surcyclage", label: "Surcyclage & rénovation" },
  { href: "/agencement-interieur", label: "Agencement intérieur" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/a-propos", label: "À propos" },
  { href: "/localisation", label: "Localisation" },
  { href: "/contact", label: "Contact" },
] as const;

export const valuePillars = [
  {
    title: "Écoresponsable",
    body: "Essences locales, fournisseurs certifiés PEFC, chutes valorisées, finitions naturelles à l'huile dure.",
  },
  {
    title: "Sur mesure",
    body: "Chaque pièce est dessinée pour votre espace, vos usages, vos proportions — jamais un meuble catalogue.",
  },
  {
    title: "Tradition vivante",
    body: "Assemblages à tenons et mortaises, queue d'aronde, placage au tampon — gestes anciens, regard contemporain.",
  },
  {
    title: "Accompagnement",
    body: "De la première visite au montage : un seul interlocuteur, du croquis jusqu'à la livraison posée.",
  },
];

export const faqs = [
  {
    q: "Quelle est la différence entre un ébéniste et un menuisier ?",
    a: "Le menuisier travaille principalement les structures bois d'un bâtiment (portes, fenêtres, escaliers). L'ébéniste est spécialisé dans la fabrication et la restauration de meubles : pièces fines en bois massif, souvent sur mesure, avec un niveau de finition supérieur.",
  },
  {
    q: "Combien coûte un meuble sur mesure chez un ébéniste en 2026 ?",
    a: "Un ébéniste facture en moyenne 40 à 80 € de l'heure en France. Un meuble sur mesure en bois massif se situe entre 1 500 € et 5 000 €. Pour un dressing ou une bibliothèque intégrée, comptez 2 000 à 6 000 € selon les dimensions, essences et finitions.",
  },
  {
    q: "Où se trouve l'atelier MKN ?",
    a: "L'atelier de Marc Knoepflin est installé à Saint-Bauzille-de-Montmel (34160), au cœur du Grand Pic Saint-Loup, à 25 minutes au nord de Montpellier et à proximité du Gard. Il intervient dans un rayon de 50 km.",
  },
  {
    q: "Intervenez-vous à Montpellier, dans l'Hérault et le Gard ?",
    a: "Oui, dans un rayon d'environ 50 km autour de Saint-Bauzille-de-Montmel : Montpellier, Castries, Jacou, Clapiers, Teyran, Prades-le-Lez, Saint-Gély-du-Fesc, Ganges, Sommières, Lunel, Nîmes, et toutes les communes du Grand Pic Saint-Loup.",
  },
  {
    q: "Qu'est-ce que le surcyclage (upcycling) d'un meuble ?",
    a: "Le surcyclage consiste à transformer un meuble existant en pièce de qualité supérieure plutôt que de le jeter. Il génère jusqu'à 80 % moins d'émissions de CO₂ que fabriquer un meuble neuf. L'ébéniste conserve la structure saine et réinterprète le design.",
  },
  {
    q: "Un ébéniste peut-il restaurer une armoire ancienne ?",
    a: "Oui. La restauration inclut diagnostic de la structure, démontage, décapage (souvent sans produit chimique), réparations en essence identique, puis finition par vernis, huile ou patine. Comptez 3 à 8 jours de travail selon l'état, pour 600 à 2 500 €.",
  },
  {
    q: "Combien de temps faut-il pour fabriquer un meuble sur mesure ?",
    a: "Entre la validation du devis et la livraison, prévoyez 6 à 12 semaines : conception et plans (1 à 2 semaines), approvisionnement du bois (1 à 3 semaines selon essence), fabrication atelier (2 à 5 semaines), pose chez le client (1 journée en général).",
  },
  {
    q: "Quels bois utilisez-vous ?",
    a: "En priorité des essences locales et françaises — chêne, frêne, noyer, châtaignier — certifiées PEFC ou issues de scieries régionales. Pour les garde-corps extérieurs, des bois exotiques durables comme l'ipé.",
  },
  {
    q: "Proposez-vous la livraison et la pose ?",
    a: "Oui, la livraison et la pose sont assurées en Hérault et dans le Gard. Pour les projets plus éloignés, un devis transport est établi au cas par cas.",
  },
  {
    q: "Comment choisir un bon ébéniste dans l'Hérault ?",
    a: "Vérifiez l'inscription à la Chambre de Métiers et de l'Artisanat (CMA Hérault), la qualification Artisan d'Art, les labels écologiques (PEFC, FSC), le portfolio de réalisations et les avis Google. Demandez un devis détaillé mentionnant essences, finitions et délais.",
  },
];
