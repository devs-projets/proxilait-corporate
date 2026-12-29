/* Contenu du site corporate Proxilait.
   Origine des données : application Proxilait (captures et modèle de données), plan d'affaires 2027-2030,
   site d'A'mansi. Tout ce qui est fictif porte reel:false ; tout ce qui reste à confirmer est signalé. */
window.PX = window.PX || {};
PX.data = {
  marque: { nom: 'Proxilait', domaine: 'proxilait.com' },
  magasins: {
    ios: 'https://apps.apple.com/ne/app/proxilait/id6818253221',
    android: 'https://play.google.com/store/apps/details?id=ne.proxilait.android'
  },

  /* Les cinq métiers présents sur la plateforme. */
  types: {
    producteur: { un: 'Coopérative de producteurs', pluriel: 'Producteurs', court: 'Producteur', icone: 'cow', couleur: '#a87a12',
      resume: 'Les éleveurs et leurs coopératives déclarent leur production, suivent les contrôles de qualité et leurs paiements.' },
    collecteur: { un: 'Centre de collecte', pluriel: 'Collecteurs', court: 'Collecteur', icone: 'drop', couleur: '#3f78c4',
      resume: 'Les centres de collecte enregistrent le lait reçu, le paient et annoncent les volumes disponibles aux laiteries.' },
    transformateur: { un: 'Laiterie', pluriel: 'Transformateurs', court: 'Transformateur', icone: 'factory', couleur: '#00795c',
      resume: 'Les laiteries suivent leurs approvisionnements, leur production, leurs stocks et les commandes des points de vente.' },
    distributeur: { un: 'Point de vente', pluriel: 'Distributeurs', court: 'Distributeur', icone: 'store', couleur: '#d9772b',
      resume: 'Boutiques et relais commandent aux laiteries, gèrent leur stock et servent les familles.' },
    livraison: { un: 'Agence de livraison', pluriel: 'Livraison', court: 'Livraison', icone: 'truck', couleur: '#8a5aa8',
      resume: 'Les agences de livraison relient les points de vente et les familles. Leur module est en préparation.' }
  },

  /* Une entrée par portail. pos : longitude, latitude ; decalage : écart en pixels autour de Niamey. */
  organisations: [
    { slug: 'amansi', sous: 'amansi', type: 'transformateur', nom: 'A’mansi', nomComplet: 'Laiterie Fromagerie A’mansi', ville: 'Niamey', reel: true,
      couleur: '#7f1018', monogramme: 'Am', slogan: 'Le bon goût du lait local', pos: [2.11, 13.51], decalage: [0, -66],
      texte: 'Laiterie fromagère spécialisée dans la transformation du lait du terroir nigérien. A’mansi est à l’origine de Proxilait ; elle y est aujourd’hui un transformateur partenaire.',
      adresse: '11770, boulevard Mali Béro, Niamey', horaires: 'Du lundi au samedi, de 9 h à 19 h', tel: '+227 87 51 11 11' },
    { slug: 'amansi-shop', sous: 'amansi-shop', type: 'distributeur', nom: 'A’mansi Shop', ville: 'Niamey', reel: true,
      couleur: '#7f1018', monogramme: 'AS', slogan: 'La boutique de la laiterie', pos: [2.11, 13.51], decalage: [64, -20],
      texte: 'La boutique d’A’mansi : yaourts, fromages, beurre clarifié et lait pasteurisé de la laiterie.',
      adresse: '11770, boulevard Mali Béro, Niamey', horaires: 'Du lundi au samedi, de 9 h à 19 h', tel: '+227 87 51 11 11' },
    { slug: 'satu-market', sous: 'satu', type: 'distributeur', nom: 'Satu Market', ville: 'Niamey', reel: true,
      couleur: '#0e5a3f', monogramme: 'SM', slogan: 'Votre point de vente à la Cité Satu', pos: [2.11, 13.51], decalage: [40, 54],
      texte: 'Point de vente présent sur l’application Proxilait, au quartier Cité Satu.',
      adresse: 'Quartier Cité Satu, Niamey' },
    { slug: 'refell', sous: 'refell', type: 'distributeur', nom: 'Refell', ville: 'Niamey', reel: true,
      couleur: '#b5532c', monogramme: 'Rf', slogan: 'Votre point de vente au terrain musulman', pos: [2.11, 13.51], decalage: [-40, 54],
      texte: 'Point de vente présent sur l’application Proxilait, au terrain musulman.',
      adresse: 'Terrain musulman, Niamey' },

    { slug: 'cooperative-nagge', sous: 'nagge', type: 'producteur', nom: 'Coopérative Nagge', ville: 'Tillabéri', reel: false,
      couleur: '#8a5a12', monogramme: 'Ng', slogan: 'Des éleveurs qui avancent ensemble', pos: [1.45, 14.21], membres: 24,
      texte: 'Coopérative d’éleveurs de la région de Tillabéri, présentée pour montrer ce qu’un portail de producteurs contient.' },
    { slug: 'cooperative-wuro', sous: 'wuro', type: 'producteur', nom: 'Coopérative Wuro', ville: 'Dosso', reel: false,
      couleur: '#7a4a2a', monogramme: 'Wu', slogan: 'Le lait de nos villages', pos: [3.19, 13.05], membres: 17,
      texte: 'Coopérative d’éleveuses et d’éleveurs de la région de Dosso, présentée à titre de démonstration.' },
    { slug: 'relais-du-fleuve', sous: 'fleuve', type: 'collecteur', nom: 'Relais du Fleuve', ville: 'Gothèye', reel: false,
      couleur: '#2b5f9e', monogramme: 'RF', slogan: 'Du village à la laiterie avant midi', pos: [1.58, 13.83],
      texte: 'Centre de collecte situé sur le fleuve, entre les éleveurs de Tillabéri et les laiteries de Niamey. Portail de démonstration.' },
    { slug: 'collecte-goroubi', sous: 'goroubi', type: 'collecteur', nom: 'Collecte Goroubi', ville: 'Say', reel: false,
      couleur: '#2c7a8c', monogramme: 'CG', slogan: 'La collecte au plus près des éleveurs', pos: [2.36, 13.10],
      texte: 'Centre de collecte au sud de Niamey, présenté à titre de démonstration.' },
    { slug: 'kabu-kabu', sous: 'kabukabu', type: 'livraison', nom: 'Kabu-Kabu Livraisons', ville: 'Niamey', reel: false,
      couleur: '#72448f', monogramme: 'KK', slogan: 'La livraison à moto et à tricycle', pos: [2.11, 13.51], decalage: [-64, -20],
      texte: 'Agence de livraison de démonstration. Le module livraison est en préparation sur la plateforme.' }
  ],

  /* Produits d'A'mansi, montrés comme savoir-faire : aucun prix sur le site corporate. */
  produits: [
    ['Lait frais pasteurisé', 'lait-frais'], ['Yaourt nature', 'yaourt'], ['Yaourt sucré', 'yaourt-sucre'], ['Kindirmou, lait caillé', 'kindirmou'],
    ['Manshanou, beurre clarifié', 'manshanou'], ['Fromage frais', 'frais'], ['Fromage frais sucré', 'frais-sucre'], ['Tchoukou', 'tchoukou']
  ],

  /* Le fil conducteur de la page d'accueil. Les champs sont ceux que la plateforme enregistre ; les valeurs sont des exemples. */
  parcours: [
    { id: 'elever', verbe: 'Élever', type: 'producteur', titre: 'Tout commence à la traite',
      texte: 'L’éleveur, seul ou avec sa coopérative, déclare la quantité de lait et sa richesse, puis choisit son centre de collecte.',
      fiche: { titre: 'Production déclarée', resume: '12 L', par: 'Coopérative Nagge', lignes: [['Quantité', '12 L'], ['Matière grasse', '4,8 %'], ['Protéines', '3,5 %'], ['Centre choisi', 'Relais du Fleuve']] } },
    { id: 'collecter', verbe: 'Collecter', type: 'collecteur', titre: 'Le lait est contrôlé puis payé',
      texte: 'La qualité est vérifiée. La collecte est enregistrée et le paiement à l’éleveur est suivi jusqu’au bout.',
      fiche: { titre: 'Contrôle et collecte', resume: 'Conforme et payé', par: 'Relais du Fleuve', lignes: [['Température', '27 °C'], ['pH', '6,7'], ['Test de falsification', 'Conforme'], ['Lait reçu', '12 L'], ['Paiement à l’éleveur', 'Effectué']] } },
    { id: 'transformer', verbe: 'Transformer', type: 'transformateur', titre: 'La laiterie sait ce qu’elle reçoit',
      texte: 'Elle suit ses approvisionnements, son stock de lait cru et ce qu’elle en fabrique, avec les dates à respecter.',
      fiche: { titre: 'Approvisionnement et production', resume: 'Kindirmou', par: 'A’mansi', lignes: [['Fournisseur', 'Relais du Fleuve'], ['Lait cru reçu', '240 L'], ['Produit fabriqué', 'Kindirmou 500 g'], ['Fabriqué le', '29 décembre'], ['À consommer avant le', '5 janvier']] } },
    { id: 'vendre', verbe: 'Distribuer', type: 'distributeur', titre: 'Le point de vente commande à temps',
      texte: 'Il commande à la laiterie, suit la livraison et voit son stock sans compter les pots à la main.',
      fiche: { titre: 'Commande et stock', resume: '60 unités', par: 'Satu Market', lignes: [['Commande à la laiterie', 'N° 0142'], ['Livraison prévue', '30 décembre'], ['Stock en rayon', '60 unités'], ['Statut', 'Disponible']] } },
    { id: 'savourer', verbe: 'Savourer', type: 'famille', titre: 'La famille commande depuis son téléphone',
      texte: 'Elle choisit son point de vente, paie par mobile money et cumule des points de fidélité.',
      fiche: { titre: 'Commande familiale', resume: 'Mobile money', par: 'Une famille de Niamey', lignes: [['Point de vente', 'Satu Market'], ['Paiement', 'Mobile money'], ['Points de fidélité', '+ 10'], ['Livraison', 'À domicile']] } }
  ],

  /* Captures réelles de l'application. */
  ecrans: [
    { img: 'accueil-app', titre: 'Avec ou sans compte', texte: 'On parcourt l’application librement. Le compte, par téléphone ou par e-mail, sert à commander.', profil: 'famille' },
    { img: 'marche', titre: 'L’accueil du consommateur', texte: 'La place de marché, les points de vente et les commandes au même endroit.', profil: 'famille' },
    { img: 'points-de-vente', titre: 'Des points de vente certifiés', texte: 'Chaque point de vente a sa page, son adresse et son numéro.', profil: 'famille' },
    { img: 'boutique', titre: 'La page d’une boutique', texte: 'Horaires, adresse, téléphone et produits disponibles.', profil: 'famille' },
    { img: 'categories', titre: 'Les produits par famille', texte: 'Lait, yaourts, fromages et beurre clarifié, classés et faciles à trouver.', profil: 'famille' },
    { img: 'produit', titre: 'Le stock affiché', texte: 'La fiche produit indique les unités réellement disponibles.', profil: 'famille' },
    { img: 'transformateur', titre: 'L’espace des professionnels', texte: 'La laiterie produit, s’approvisionne et commande son lait depuis son téléphone.', profil: 'pro' }
  ],

  /* Tableau de bord : un profil par métier. Toutes les valeurs sont des exemples. */
  roles: {
    admin: { nom: 'Administrateur', pour: 'L’équipe Proxilait', titre: 'Chaîne laitière, vue globale',
      menu: ['Tableau de bord', 'Producteurs', 'Centres de collecte', 'Transformateurs', 'Détaillants', 'Clients', 'Messages', 'Activer un service'],
      indicateurs: [['Lait collecté ce mois', '11 840 L', '+ 9 % sur un mois'], ['Points de vente actifs', '5', 'Niamey'], ['Livraisons ce mois', '212', '+ 18 sur un mois'], ['Organisations connectées', '9', 'sur la plateforme']],
      fonctions: ['Comptes des partenaires et activation des services', 'Suivi des transactions de chaque métier', 'Provenance des approvisionnements', 'Messages des clients et moyens de paiement'],
      graphes: ['collecte', 'provenance'], tableau: { titre: 'Dernières activités', colonnes: ['Organisation', 'Action', 'Volume', 'Statut'], lignes: [['Coopérative Nagge', 'Production déclarée', '12 L', 'Collectée'], ['Relais du Fleuve', 'Lait livré à la laiterie', '240 L', 'Reçu'], ['A’mansi', 'Production de kindirmou', '96 pots', 'En stock'], ['Satu Market', 'Commande à la laiterie', '40 pots', 'En route']] } },
    producteur: { nom: 'Producteur', pour: 'Une coopérative', titre: 'Ma coopérative', org: 'cooperative-nagge',
      menu: ['Tableau de bord', 'Mes productions', 'Contrôles de qualité', 'Certifications', 'Paiements'],
      indicateurs: [['Lait déclaré ce mois', '2 140 L', '+ 6 % sur un mois'], ['Collectes payées', '46 sur 48', '2 en attente'], ['Matière grasse moyenne', '4,7 %', 'sur 30 jours'], ['Membres actifs', '22 sur 24', '']],
      fonctions: ['Déclarer une production et choisir un centre de collecte', 'Suivre les contrôles : température, pH, falsification', 'Conserver les certifications et leurs dates', 'Voir chaque paiement, payé ou en attente'],
      graphes: ['production'], tableau: { titre: 'Mes dernières productions', colonnes: ['Date', 'Quantité', 'Matière grasse', 'Paiement'], lignes: [['29 décembre', '12 L', '4,8 %', 'Effectué'], ['28 décembre', '14 L', '4,6 %', 'Effectué'], ['27 décembre', '11 L', '4,9 %', 'Effectué'], ['26 décembre', '13 L', '4,7 %', 'En attente']] } },
    collecteur: { nom: 'Collecteur', pour: 'Un centre de collecte', titre: 'Mon centre de collecte', org: 'relais-du-fleuve',
      menu: ['Tableau de bord', 'Collectes', 'Stock', 'Laiteries clientes', 'Paiements'],
      indicateurs: [['Lait disponible', '180 L', 'à 9 h ce matin'], ['Collecté aujourd’hui', '312 L', '14 éleveurs'], ['Taux de conformité', '96 %', 'sur 30 jours'], ['Paiements en attente', '3', '']],
      fonctions: ['Enregistrer chaque collecte : quantité, heure, prix', 'Annoncer le lait disponible aux laiteries', 'Suivre son stock', 'Payer les éleveurs et garder l’historique'],
      graphes: ['semaine'], tableau: { titre: 'Collectes du jour', colonnes: ['Heure', 'Éleveur', 'Quantité', 'Statut'], lignes: [['06 h 40', 'Membre 07', '12 L', 'Collecté'], ['06 h 55', 'Membre 12', '18 L', 'Collecté'], ['07 h 10', 'Membre 03', '9 L', 'Collecté'], ['07 h 30', 'Membre 19', '15 L', 'En attente']] } },
    transformateur: { nom: 'Transformateur', pour: 'Une laiterie', titre: 'Ma laiterie', org: 'amansi',
      menu: ['Tableau de bord', 'Approvisionnements', 'Production', 'Stocks', 'Commandes', 'Centres de collecte'],
      indicateurs: [['Lait cru en stock', '420 L', 'à utiliser sous 24 h'], ['Produits fabriqués ce mois', '3 260', 'unités'], ['Commandes à préparer', '7', 'des points de vente'], ['Fournisseurs actifs', '4', 'centres et collecteurs']],
      fonctions: ['Commander son lait aux centres de collecte', 'Enregistrer la production et les dates de péremption', 'Suivre les stocks de lait cru et de produits', 'Préparer les commandes et accorder des remises'],
      graphes: ['provenance', 'fabrication'], tableau: { titre: 'Commandes des points de vente', colonnes: ['Commande', 'Point de vente', 'Livraison', 'Statut'], lignes: [['N° 0142', 'Satu Market', '30 décembre', 'En préparation'], ['N° 0141', 'Refell', '30 décembre', 'En préparation'], ['N° 0139', 'A’mansi Shop', '29 décembre', 'Livrée'], ['N° 0138', 'Satu Market', '28 décembre', 'Livrée']] } },
    distributeur: { nom: 'Distributeur', pour: 'Un point de vente', titre: 'Mon point de vente', org: 'satu-market',
      menu: ['Tableau de bord', 'Ma boutique', 'Stock', 'Commandes clients', 'Commandes laiterie', 'Promotions'],
      indicateurs: [['Commandes clients ce mois', '184', '+ 12 sur un mois'], ['Clients distincts', '96', ''], ['Produits en rayon', '16', 'références'], ['Alertes de rupture', '2', 'à réapprovisionner']],
      fonctions: ['Mettre à jour sa page : horaires, bannière, présentation', 'Commander aux laiteries et suivre la livraison', 'Traiter les commandes des familles', 'Lancer une promotion et voir ce qui se vend'],
      graphes: ['commandes'], tableau: { titre: 'Stock à surveiller', colonnes: ['Produit', 'En rayon', 'Seuil', 'Statut'], lignes: [['Yaourt nature 50 cl', '8', '20', 'À commander'], ['Fromage frais 400 g', '6', '15', 'À commander'], ['Kindirmou 500 g', '60', '20', 'Disponible'], ['Lait pasteurisé 50 cl', '34', '20', 'Disponible']] } },
    livraison: { nom: 'Livraison', pour: 'Une agence', titre: 'Tournée du jour', org: 'kabu-kabu', aVenir: true,
      menu: ['Tableau de bord', 'Tournées', 'Zones desservies', 'Frais de livraison'],
      indicateurs: [['Arrêts prévus', '6', 'aujourd’hui'], ['Colis livrés', '4 sur 6', ''], ['Zones desservies', '3', 'à Niamey'], ['Frais de livraison', 'Réglables', 'base et par article']],
      fonctions: ['Recevoir les courses des points de vente', 'Organiser la tournée du jour', 'Définir les zones et les frais de livraison', 'Confirmer chaque remise au client'],
      graphes: [], tableau: { titre: 'Tournée du matin', colonnes: ['Ordre', 'Arrêt', 'Heure prévue', 'Statut'], lignes: [['1', 'A’mansi, chargement', '07 h 30', 'Fait'], ['2', 'Satu Market', '08 h 10', 'Fait'], ['3', 'Refell', '08 h 45', 'En route'], ['4', 'Client, Cité Satu', '09 h 20', 'À venir']] } }
  },

  /* Graphiques d'exemple. */
  graphes: {
    collecte: { titre: 'Lait collecté par mois', unite: 'L', type: 'colonnes', donnees: [['Juil.', 7200], ['Août', 8400], ['Sept.', 9100], ['Oct.', 9900], ['Nov.', 10860], ['Déc.', 11840]] },
    production: { titre: 'Lait déclaré par mois', unite: 'L', type: 'colonnes', donnees: [['Juil.', 1420], ['Août', 1610], ['Sept.', 1780], ['Oct.', 1900], ['Nov.', 2020], ['Déc.', 2140]] },
    semaine: { titre: 'Lait reçu ces 7 derniers jours', unite: 'L', type: 'colonnes', donnees: [['Lun', 286], ['Mar', 302], ['Mer', 295], ['Jeu', 318], ['Ven', 276], ['Sam', 340], ['Dim', 312]] },
    provenance: { titre: 'Provenance des approvisionnements', unite: '%', type: 'parts', donnees: [['Centres de collecte', 58], ['Collecteurs indépendants', 27], ['Éleveurs en direct', 15]] },
    fabrication: { titre: 'Unités fabriquées ce mois', unite: '', type: 'barres', donnees: [['Yaourt', 1240], ['Kindirmou', 860], ['Fromage frais', 540], ['Lait pasteurisé', 420], ['Beurre clarifié', 200]] },
    commandes: { titre: 'Commandes clients par semaine', unite: '', type: 'colonnes', donnees: [['S48', 36], ['S49', 41], ['S50', 44], ['S51', 49], ['S52', 50]] }
  },

  /* Contexte national, avec sa source. source:null = à confirmer. */
  contexte: {
    habitants: { v: '28,1 millions', t: 'd’habitants en 2025', source: 'DataReportal et Macrotrends' },
    bovins: { v: '15 millions', t: 'de bovins environ (2020)', source: null },
    litres: { v: '63,8 L', t: 'de lait consommés par habitant et par an', source: null },
    imports: { v: '15 200 t', t: 'd’équivalent lait importées chaque année en moyenne (2007-2017)', source: 'Inter-réseaux, données INS' },
    poudre: { v: '80 %', t: 'de ces importations arrivent sous forme de poudre', source: 'Inter-réseaux, données INS' },
    unites: { v: '1 500', t: 'petites unités de production alimentent Niamey', source: 'Étude AIDD, 2016' },
    mobiles: { v: '17,4 millions', t: 'de connexions mobiles (61,7 % de la population)', source: 'DataReportal, Digital 2026' }
  },

  etude: { n: 244, utile: '82,4 %', attentes: [['Comparer les prix', 71], ['Trouver un point de vente', 57], ['Profiter des promotions', 48], ['Commander en ligne', 26.4], ['Connaître l’origine du lait', 19.4]] },

  jalons: [
    { quand: 'Novembre et décembre 2026', titre: 'Préparation', texte: 'Premiers partenariats, essais de l’application et pré-lancement.', actuel: true },
    { quand: 'Janvier 2027', titre: 'Lancement à Niamey', texte: 'Cinq points de vente aménagés et une équipe de dix personnes.' },
    { quand: 'Premier semestre 2027', titre: 'Premiers partenaires', texte: 'Boutiques en ligne, contrats de distribution, formations et programme de fidélité.' },
    { quand: 'Second semestre 2027', titre: 'Pleine capacité', texte: 'Huit partenaires et un réseau consolidé.' },
    { quand: '2028', titre: 'Changer d’échelle', texte: 'Un million d’articles par an distribués grâce au réseau.' },
    { quand: 'Ensuite', titre: 'Le Sahel', texte: 'Chaque organisation sur sa propre adresse, et de nouvelles villes puis de nouveaux pays.' }
  ],

  partenaires: ['ANSI', 'Enabel', 'CISV', 'Africa ’70', 'RECA Niger', 'IP Lait', 'RBM', 'SNV'],

  temoignages: [
    { q: 'Depuis que je travaille avec A’mansi, mon lait est valorisé à sa juste valeur.', qui: 'Adamou Moussa', role: 'Éleveur à Tillabéri' },
    { q: 'A’mansi a changé notre façon de travailler.', qui: 'Halima Maïga', role: 'Éleveuse, région de Dosso' }
  ],

  actualites: [
    { slug: 'pathways', date: '10 décembre 2026', tag: 'Formation', scene: 'transformer', titre: 'Trois femmes migrantes diplômées de la laiterie A’mansi grâce au projet Pathways to Protection' },
    { slug: 'formation-niamey', date: '21 septembre 2026', tag: 'Formation', scene: 'collecter', titre: 'Proxilait outille les acteurs de la filière lait lors d’une session de formation à Niamey' },
    { slug: 'gitex', date: '12 mars 2025', tag: 'Événement', scene: 'vendre', titre: 'A’mansi met en lumière l’innovation laitière africaine à GITEX Africa' }
  ],

  metiersEquipe: [['Développeur mobile et web', 1], ['Administrateur de plateforme', 1], ['Responsable distribution', 1], ['Commercial', 1], ['Gérant de boutique', 5], ['Chauffeur livreur', 1]]
};
