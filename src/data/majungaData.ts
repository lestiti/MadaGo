import { Hotel, TouristSpot, HotelReview, Booking } from '../types';

export const MAJUNGA_DISTRICTS = [
  'Tous les secteurs',
  'Amborovy',
  'Bord de Mer',
  'Centre-Ville',
  'Petite Plage',
  'Katsepy',
  'Antsanitia'
];

export const INITIAL_HOTELS: Hotel[] = [
  {
    id: 'hotel-baobab-tree',
    name: 'Le Baobab Royal Resort & Spa',
    tagline: 'Luxe 4 étoiles face au Canal de Mozambique',
    starRating: 4,
    district: 'Bord de Mer',
    address: 'Boulevard Caille, Bord de Mer, Mahajanga 401',
    coordinates: { lat: -15.7215, lng: 46.3090 },
    description: 'Sur la célèbre promenade du Bord de Mer de Majunga, Le Baobab Royal Resort & Spa offre une expérience luxueuse et authentique. Piscine à débordement géante avec vue panoramique sur les dégradés bleu turquoise de l\'océan, spa raffiné, restaurant gastronomique aux crevettes fraîches de Majunga et suites climatisées de haut standing.',
    shortDescription: 'Piscine à débordement iconique, spa de relaxation et vue directe sur le coucher de soleil d\'Amborovy.',
    mainImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Piscine à débordement', 'Spa & Wellness', 'Climatisation', 'Wi-Fi Haut Débit', 'Vue Mer', 'Restaurant Gastronomique', 'Navette Aéroport', 'Bar Sunset'],
    featuredSpotDistance: 'À 2 min à pied du Grand Baobab historique',
    ownerId: 'owner-baobab',
    contactEmail: 'contact@baobabroyal.mg',
    contactPhone: '+261 34 00 123 45',
    featured: true,
    promoTag: '-15% Offre Sunset',
    rooms: [
      {
        id: 'bt-room-1',
        name: 'Chambre Deluxe Vue Océan',
        type: 'deluxe',
        description: 'Chambre spacieuse avec grand balcon privé donnant sur le Canal de Mozambique et le coucher de soleil.',
        priceMGA: 320000, // ~65€
        capacity: 2,
        sizeSqm: 35,
        bedType: '1 Lit King Size',
        amenities: ['Climatisation', 'Balcon Vue Mer', 'Minibar', 'Machine Nespresso', 'Wi-Fi gratuit', 'TV Satellite'],
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 8,
        availableUnits: 5
      },
      {
        id: 'bt-room-2',
        name: 'Suite Prestige Baobab',
        type: 'suite',
        description: 'Suite d\'exception avec salon séparé, jacuzzi privé et panorama imprenable sur l\'océan et les baobabs.',
        priceMGA: 520000, // ~105€
        capacity: 3,
        sizeSqm: 65,
        bedType: '1 Lit Super King + Méridienne',
        amenities: ['Jacuzzi Privé', 'Terrace Panoramique', 'Climatisation Inverter', 'Service Majordome', 'Petit-déjeuner inclus'],
        images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 4,
        availableUnits: 2
      }
    ]
  },
  {
    id: 'hotel-roches-rouges',
    name: 'Hôtel Les Falaises Dorées',
    tagline: 'Établissement pittoresque en bord de falaise',
    starRating: 3,
    district: 'Bord de Mer',
    address: 'Corniche de la Mairie, Bord de Mer, Mahajanga',
    coordinates: { lat: -15.7240, lng: 46.3080 },
    description: 'Niché sur la corniche rocheuse de Majunga, Les Falaises Dorées offre une vue plongeante sur l\'embouchure de la Betsiboka. Ambiance tropicale chic, terrasse ventilée sous les manguiers et accès direct aux promenades nocturnes du Bord de Mer.',
    shortDescription: 'Vue panoramique spectaculaire sur les falaises de la baie et ambiance conviviale malgache.',
    mainImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Piscine Extérieure', 'Restaurant Grill Seafood', 'Wi-Fi', 'Bar Coucher de Soleil', 'Parking Sécurisé', 'Excursions Katsepy'],
    featuredSpotDistance: 'Face à la Corniche du Bord de Mer',
    ownerId: 'owner-roches',
    contactEmail: 'falaisesdorees@majunga-tourisme.mg',
    contactPhone: '+261 32 07 888 90',
    featured: true,
    promoTag: 'Top Avis Clients',
    rooms: [
      {
        id: 'rr-room-1',
        name: 'Bungalow Supérieur Falaise',
        type: 'bungalow',
        description: 'Bungalow individuel en palissandre avec terrasse privée ombragée donnant sur la mer.',
        priceMGA: 210000, // ~42€
        capacity: 2,
        sizeSqm: 28,
        bedType: '1 Lit Double Queen',
        amenities: ['Climatisation', 'Terrasse Végétale', 'Salle de bain privée', 'Wi-Fi'],
        images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 10,
        availableUnits: 7
      },
      {
        id: 'rr-room-2',
        name: 'Chambre Familiale Vue Jardin',
        type: 'family',
        description: 'Grande chambre climatisée idéale pour les familles en vacances à Majunga.',
        priceMGA: 280000, // ~56€
        capacity: 4,
        sizeSqm: 45,
        bedType: '1 Lit King + 2 Lits Simples',
        amenities: ['Climatisation', 'Espace Séjour', 'Refrigérateur', 'TV LED'],
        images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 5,
        availableUnits: 3
      }
    ]
  },
  {
    id: 'antsanitia-resort',
    name: 'L\'Éco-Lodge Sauvage d\'Antsanitia',
    tagline: 'Refuge éco-responsable & Plage vierge d\'Antsanitia',
    starRating: 4,
    district: 'Antsanitia',
    address: 'Plage d\'Antsanitia, 25km au Nord de Mahajanga',
    coordinates: { lat: -15.5220, lng: 46.4310 },
    description: 'Havre de paix éco-responsable niché dans une nature préservée au bord de l\'Océan Indien. Bungalows intégrés dans la végétation tropicale, plage privée de sable blanc déserte, pirogues traditionnelles et excursions baleines en saison.',
    shortDescription: 'Éco-lodge d\'évasion totale au bord d\'une plage déserte sauvage et lagon d\'eau turquoise.',
    mainImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Plage Privée', 'Piscine Panoramique', 'Éco-Spa', 'Sortie Pirogue', 'Restaurant Bio Lagon', 'Observatoire Baleines', 'Transfert 4x4'],
    featuredSpotDistance: 'Accès direct à la Plage Vierge & Estuaire',
    ownerId: 'owner-antsanitia',
    contactEmail: 'resa@ecolodge-antsanitia.mg',
    contactPhone: '+261 34 02 456 78',
    featured: true,
    promoTag: 'Coup de Cœur Évasion',
    rooms: [
      {
        id: 'ant-room-1',
        name: 'Villa Suite Lagon',
        type: 'suite',
        description: 'Grande villa sur pilotis naturel avec varangue privée face aux vagues du lagon.',
        priceMGA: 450000, // ~90€
        capacity: 2,
        sizeSqm: 55,
        bedType: '1 Lit King en Bois Sacré',
        amenities: ['Varangue Vue Lagon', 'Douche Extérieure Sous Étoiles', 'Ventilateur & Brise Marine', 'Service Petit-Déjeuner sur Plage'],
        images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 6,
        availableUnits: 4
      },
      {
        id: 'ant-room-2',
        name: 'Bungalow Traditionnel Ravinala',
        type: 'bungalow',
        description: 'Bungalow en matériaux naturels locaux (Satrana et Bois), ventilé par la brise tropicale.',
        priceMGA: 260000, // ~52€
        capacity: 2,
        sizeSqm: 32,
        bedType: '1 Lit Queen avec Moustiquaire de Soie',
        amenities: ['Terrasse Ombragée', 'Moustiquaire de Charme', 'Coffre-fort', 'Espace Hamac'],
        images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 8,
        availableUnits: 6
      }
    ]
  },
  {
    id: 'coco-lodge-majunga',
    name: 'Oasis Palmeira Lodge & Spa',
    tagline: 'Hôtel Gourmand & Centre d\'Excursions au cœur de la ville',
    starRating: 3,
    district: 'Centre-Ville',
    address: 'Avenue de France, Mahajanga Centre 401',
    coordinates: { lat: -15.7180, lng: 46.3150 },
    description: 'Une véritable oasis tropicale au cœur de Majunga. Oasis Palmeira Lodge est réputé pour sa piscine tropicale intime, son bar à cocktails exotiques et son restaurant gastronomique récompensé. Organisateur spécialiste d\'excursions vers le Cirque Rouge, la grotte d\'Anjohibe et Katsepy.',
    shortDescription: 'Oasis tropicale au centre-ville avec piscine, bar lounge convivial et excursions guidées 4x4.',
    mainImage: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Piscine Centrale', 'Restaurant Gastronomique', 'Wi-Fi Fibre', 'Organisation Excursions 4x4', 'Bar à Cocktails', 'Massage'],
    featuredSpotDistance: 'À 10 min du Port & Marché aux Épices',
    ownerId: 'owner-cocolodge',
    contactEmail: 'contact@oasispalmeira.mg',
    contactPhone: '+261 34 07 011 11',
    featured: false,
    rooms: [
      {
        id: 'cl-room-1',
        name: 'Chambre Supérieure Piscine',
        type: 'standard',
        description: 'Chambre confortable climatisée située au rez-de-chaussée directement autour de la piscine.',
        priceMGA: 190000, // ~38€
        capacity: 2,
        sizeSqm: 26,
        bedType: '1 Lit Double King',
        amenities: ['Climatisation', 'Accès direct Piscine', 'Canal+', 'Wi-Fi'],
        images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 12,
        availableUnits: 9
      }
    ]
  },
  {
    id: 'hotel-karibu-amborovy',
    name: 'Résidence Lagon d\'Amborovy',
    tagline: 'Ambiance Pieds dans l\'Eau à la Petite Plage d\'Amborovy',
    starRating: 3,
    district: 'Petite Plage',
    address: 'Petite Plage d\'Amborovy, Mahajanga',
    coordinates: { lat: -15.6680, lng: 46.3320 },
    description: 'Situé directement sur le sable chaud de la Petite Plage d\'Amborovy. Réveillez-vous au son doux des vagues, savourez du poisson grillé fraîchement pêché sur la terrasse de plage et profitez du soleil toute l\'année.',
    shortDescription: 'Accès direct les pieds dans l\'eau sur la plage d\'Amborovy avec paillotes de charme.',
    mainImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Accès Direct Plage', 'Restaurant Paillote', 'Location Jet-Ski & Paddle', 'Wi-Fi', 'Climatisation', 'Terrasse Sunset'],
    featuredSpotDistance: '0 min - Sur la Petite Plage d\'Amborovy',
    ownerId: 'owner-karibu',
    contactEmail: 'contact@lagon-amborovy.mg',
    contactPhone: '+261 33 11 900 22',
    featured: true,
    promoTag: 'Promo Plage',
    rooms: [
      {
        id: 'kb-room-1',
        name: 'Bungalow Vue Mer Pieds dans l\'Eau',
        type: 'bungalow',
        description: 'Ouvrez votre porte directement sur la plage d\'Amborovy.',
        priceMGA: 230000, // ~46€
        capacity: 2,
        sizeSqm: 30,
        bedType: '1 Lit Double Queen',
        amenities: ['Vue Mer Directe', 'Climatisation', 'Transats Privés', 'Moustiquaire'],
        images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 7,
        availableUnits: 3
      }
    ]
  },
  {
    id: 'zahamena-hotel',
    name: 'Les Sables du Grand Pavois',
    tagline: 'Resort Tropical à la Plage du Grand Pavois',
    starRating: 3,
    district: 'Amborovy',
    address: 'Grand Pavois, Amborovy, Mahajanga',
    coordinates: { lat: -15.6450, lng: 46.3500 },
    description: 'Implanté au bord de la plage du Grand Pavois, Les Sables du Grand Pavois propose de superbes bungalows entourés de cocotiers et d\'hibiscus. Idéal pour admirer les falaises rouges du Cirque Rouge situées à quelques minutes.',
    shortDescription: 'Plage du Grand Pavois, piscine tropicale et proximité immédiate du Cirque Rouge.',
    mainImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Piscine', 'Restaurant de Poissons', 'Plage Grand Pavois', 'Parking', 'Excursions Cirque Rouge'],
    featuredSpotDistance: 'À 5 min en quad du Cirque Rouge',
    ownerId: 'owner-zahamena',
    contactEmail: 'contact@sables-grandpavois.mg',
    contactPhone: '+261 34 15 333 44',
    featured: false,
    rooms: [
      {
        id: 'zm-room-1',
        name: 'Bungalow Jardin Tropical',
        type: 'bungalow',
        description: 'Niché dans un parc luxuriant de manguiers et de palmiers.',
        priceMGA: 180000, // ~36€
        capacity: 2,
        sizeSqm: 25,
        bedType: '1 Lit Double',
        amenities: ['Ventilateur', 'Terrasse Jardin', 'Douche chaude', 'Wi-Fi'],
        images: ['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'],
        totalUnits: 10,
        availableUnits: 8
      }
    ]
  }
];

export const MAJUNGA_SPOTS: TouristSpot[] = [
  {
    id: 'spot-cirque-rouge',
    name: 'Le Cirque Rouge',
    category: 'Incontournable',
    description: 'Canyon naturel spectaculaire sculpté par l\'érosion dans des strates de sédiments multicolores (du carmin au rose, blanc et ocre). Un paysage lunaire féérique qui s\'illumine majestueusement sous la lumière dorée du coucher de soleil.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    coordinates: { lat: -15.5800, lng: 46.4300 },
    distanceFromCenter: '18 km au Nord de Majunga (près du Grand Pavois)',
    bestTimeToVisit: 'En fin d\'après-midi (16h30-18h) pour le coucher de soleil',
    tips: 'N\'oubliez pas vos chaussures de marche légères et votre appareil photo. Possibilité de ramener de petits flacons de sable coloré souvenir auprès des guides locaux.'
  },
  {
    id: 'spot-baobab-geant',
    name: 'Le Grand Baobab du Bord de Mer',
    category: 'Culture & Histoire',
    description: 'Symbole vivant et légendaire de Mahajanga ! Ce baobab multicentenaire géant de plus de 14 mètres de circonférence trône fièrement sur la place du Bord de Mer. C\'est le point de ralliement des soirées majungaises pour déguster des brochettes zébu fraîches.',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80',
    coordinates: { lat: -15.7231, lng: 46.3105 },
    distanceFromCenter: 'En plein cœur du Bord de Mer',
    bestTimeToVisit: 'À la tombée de la nuit pour l\'ambiance festive des brochettes et jus de baobab',
    tips: 'Prenez une glace à la vanille bourbon ou un jus de Corossol frais aux kiosques du bord de mer autour du Baobab.'
  },
  {
    id: 'spot-petite-plage',
    name: 'Petite Plage & Grand Pavois d\'Amborovy',
    category: 'Plage',
    description: 'Les plages préférées des vacances à Majunga. Eau tiède et calme toute l\'année, sable doux, paillotes traditionnelles pour déguster des marinières de crabes géants et des brochettes de camarons.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    coordinates: { lat: -15.6667, lng: 46.3333 },
    distanceFromCenter: '12 km du centre-ville (accessible en Tuk-tuk ou Taxi-Brousse)',
    bestTimeToVisit: 'Toute la journée, idéal pour la baignade en famille',
    tips: 'Goûtez le poisson frît à la sauce coco prepared en direct sur la plage par les restauratrices locales.'
  },
  {
    id: 'spot-katsepy-phare',
    name: 'Katsepy & Son Phare Historique',
    category: 'Aventure',
    description: 'Accessible en traversee mémorable par le bac (ferry) ou en vedette rapide depuis le port de Majunga. Village de pêcheurs authentique, visite du phare Eiffel centenaire avec vue à 360° sur la baie de Baly et observation des lémuriens couronnés.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    coordinates: { lat: -15.7667, lng: 46.2333 },
    distanceFromCenter: '45 min de traversée en bateau depuis le Port de Majunga',
    bestTimeToVisit: 'Départ le matin vers 8h pour revenir en milieu d\'après-midi',
    tips: 'Combinez la visite du phare avec un repas de crevettes au cirque de Katsepy.'
  },
  {
    id: 'spot-anjohibe-caves',
    name: 'Les Grottes d\'Anjohibe & Chutes d\'Eau',
    category: 'Aventure',
    description: 'Un complexe spéléologique colossal perdu dans la brousse. Stalactites impressionnantes, piscine naturelle turquoise bordée d\'arbres sacrés et cascades cristallines où se rafraîchir sous les salutations des lémuriens Propithèques.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    coordinates: { lat: -15.5500, lng: 46.8800 },
    distanceFromCenter: '80 km (Excursion d\'une journée en 4x4 organisée)',
    bestTimeToVisit: 'Saison sèche (Mai à Novembre)',
    tips: 'Prévoir un maillot de bain et une lampe frontale pour explorer les cathédrales de roche.'
  }
];

export const INITIAL_REVIEWS: HotelReview[] = [
  {
    id: 'rev-1',
    hotelId: 'hotel-baobab-tree',
    userName: 'Rasoa Haja (Antananarivo)',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '18 Juillet 2026',
    comment: 'Séjour inoubliable au Baobab Royal ! La piscine à débordement donnant sur le coucher de soleil de Majunga est époustouflante. Le personnel est aux petits soins et les crevettes au combava du chef sont divines.',
    categories: { cleanliness: 5, location: 5, service: 5, value: 4.8 },
    ownerReply: {
      date: '19 Juillet 2026',
      comment: 'Misaotra betsaka Rasoa pour vos gentils mots ! Toute l\'équipe vous attend avec grand plaisir pour vos prochaines vacances sous le soleil majungais.'
    }
  },
  {
    id: 'rev-2',
    hotelId: 'hotel-baobab-tree',
    userName: 'Jean-Marc & Sophie (La Réunion)',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '10 Juillet 2026',
    comment: 'Chambre Deluxe avec vue imprenable. Le wifi fonctionne super bien pour le télétravail et le spa est très relaxant. Emplacement parfait pour se promener le soir au Baobab du Bord de Mer.',
    categories: { cleanliness: 5, location: 5, service: 4.9, value: 4.7 }
  },
  {
    id: 'rev-3',
    hotelId: 'hotel-roches-rouges',
    userName: 'Andry Razafy',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 4.8,
    date: '02 Juillet 2026',
    comment: 'Le vrai charme des falaises de Majunga ! Dormir avec le bruit des vagues contre les roches, puis prendre son café sous les manguiers... magique !',
    categories: { cleanliness: 4.7, location: 5, service: 4.8, value: 5 }
  },
  {
    id: 'rev-4',
    hotelId: 'antsanitia-resort',
    userName: 'Claire & Thomas (France)',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '25 Juin 2026',
    comment: 'Un véritable paradis sauvage. Plage déserte à perte de vue, sortie en pirogue à balancier magique et bungalows écologiques hyper confortables. Le lieu parfait pour se ressourcer.',
    categories: { cleanliness: 5, location: 5, service: 5, value: 4.8 }
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bk-1001',
    reference: 'MJG-2026-8941',
    hotelId: 'hotel-baobab-tree',
    hotelName: 'Le Baobab Royal Resort & Spa',
    roomId: 'bt-room-1',
    roomName: 'Chambre Deluxe Vue Océan',
    guestName: 'Mamy Rakoto',
    guestEmail: 'mamy.rakoto@gmail.com',
    guestPhone: '+261 34 12 345 67',
    checkIn: '2026-08-01',
    checkOut: '2026-08-05',
    nights: 4,
    guestsCount: 2,
    totalPriceMGA: 1280000,
    paymentMethod: 'mvola',
    paymentStatus: 'paid',
    bookingStatus: 'confirmed',
    createdAt: '2026-07-25 14:32',
    specialRequests: 'Arrivée tardive vers 19h, lit double souhaité.'
  },
  {
    id: 'bk-1002',
    reference: 'MJG-2026-9012',
    hotelId: 'hotel-baobab-tree',
    hotelName: 'Le Baobab Royal Resort & Spa',
    roomId: 'bt-room-2',
    roomName: 'Suite Prestige Baobab',
    guestName: 'Sarah Jenkins',
    guestEmail: 'sarah.j@travel.co.uk',
    guestPhone: '+44 7700 900077',
    checkIn: '2026-08-10',
    checkOut: '2026-08-14',
    nights: 4,
    guestsCount: 2,
    totalPriceMGA: 2080000,
    paymentMethod: 'card',
    paymentStatus: 'paid',
    bookingStatus: 'confirmed',
    createdAt: '2026-07-26 09:15',
    specialRequests: 'Honeymoon arrangement, fruits de saison.'
  },
  {
    id: 'bk-1003',
    reference: 'MJG-2026-7782',
    hotelId: 'hotel-roches-rouges',
    hotelName: 'Hôtel Les Falaises Dorées',
    roomId: 'rr-room-1',
    roomName: 'Bungalow Supérieur Falaise',
    guestName: 'Lova Randria',
    guestEmail: 'lova.randria@yahoo.fr',
    guestPhone: '+261 32 44 555 66',
    checkIn: '2026-08-02',
    checkOut: '2026-08-04',
    nights: 2,
    guestsCount: 2,
    totalPriceMGA: 420000,
    paymentMethod: 'orange_money',
    paymentStatus: 'paid',
    bookingStatus: 'confirmed',
    createdAt: '2026-07-27 08:10'
  }
];

export const MGA_PER_EUR = 4900; // 1 EUR = ~4900 MGA
