import { Trail } from "../types";

export const trails: Trail[] = [
  {
    id: "montagnon",
    name: "Lac du Montagnon d’Iseye",
    slug: "lac-du-montagnon-d-iseye",
    location: "Aydius, Vallée d’Ossau",
    region: "Pyrénées-Atlantiques",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20de%20Montagnon%20d%E2%80%99iseye.jpg",
    description:
      "Randonnée alpine vers le célèbre lac en forme de cœur. Idéal pour un projet bivouac contemplatif, mais la météo et la réglementation doivent être vérifiées avant départ.",
    distanceKm: 13.8,
    elevationGainM: 1120,
    duration: "6h30 à 8h",
    difficulty: "Difficile",
    minAltitudeM: 930,
    maxAltitudeM: 2003,
    season: ["Juin", "Juillet", "Août", "Septembre", "Octobre"],
    routeType: "Aller-retour",
    startPoint: {
      name: "Départ d’Aydius",
      description: "Départ classique du secteur d’Aydius vers le vallon du Montagnon.",
      latitude: 42.9546,
      longitude: -0.5411,
      parkingInfo: "Stationnement limité. Arriver tôt en saison."
    },
    bivouacStatus: "À vérifier",
    bivouacVerdict: "Possible à confirmer",
    bivouacSummary: "Je ne peux pas le classer comme autorisé officiellement : le secteur est en Natura 2000, mais je n’ai pas trouvé d’arrêté local clair qui autorise ou interdit précisément le bivouac au lac. À utiliser comme spot à vérifier avant départ.",
    allowedWhen: [
      "Uniquement si la mairie / préfecture / gestionnaire local confirme qu’aucun arrêté n’interdit le bivouac ce jour-là.",
      "Une seule nuit, installation tardive et démontage tôt le matin.",
      "Tente légère, discrète, hors zones humides et hors passages pastoraux."
    ],
    forbidden: [
      "Feu de camp : à considérer interdit sauf autorisation officielle explicite.",
      "Camping longue durée ou installation de journée.",
      "Installation proche des troupeaux, cabanes pastorales, zones humides ou terrains privés sans accord."
    ],
    protectedAreas: [
      "Natura 2000 FR7200745 — Massif du Montagnon",
      "Secteur pastoral et montagne d’altitude"
    ],
    sources: [
      "Légifrance — Natura 2000 FR7200745 Massif du Montagnon",
      "Préfecture / mairie à contacter avant départ"
    ],
    waterPoints: [
      {
        id: "montagnon-water-1",
        name: "Ruisseau de montée",
        type: "Ruisseau",
        latitude: 42.9629,
        longitude: -0.5374,
        drinkable: "À filtrer",
        description: "Point d’eau utile pendant la montée, débit variable selon la saison."
      },
      {
        id: "montagnon-water-2",
        name: "Lac du Montagnon",
        type: "Lac",
        latitude: 42.9692,
        longitude: -0.5254,
        drinkable: "Non vérifié",
        description: "Eau naturelle à filtrer obligatoirement."
      }
    ],
    refuges: [
      {
        id: "montagnon-refuge-1",
        name: "Cabane pastorale du secteur",
        type: "Cabane",
        latitude: 42.9601,
        longitude: -0.5338,
        description: "Cabane pastorale à ne pas considérer comme hébergement garanti.",
        bookingRequired: false
      }
    ],
    bivouacSpots: [
      {
        id: "biv-montagnon-1",
        name: "Replat du Montagnon",
        trailId: "montagnon",
        location: "Lac du Montagnon d’Iseye",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20Montagnon%20d%27Iseye.jpg",
        latitude: 42.9694,
        longitude: -0.5261,
        altitudeM: 2000,
        status: "À vérifier",
        description: "Petit replat d’altitude avec superbe vue sur le lac. Exposition au vent à anticiper.",
        waterNearby: true,
        waterInfo: "Lac à proximité, eau à filtrer.",
        refugeNearby: false,
        groundType: "Herbe rase et terrain rocheux",
        windExposure: "Forte",
        tentCapacity: "2 à 4 petites tentes",
        accessTime: "3h30 à 4h30",
        distanceFromStartKm: 6.9,
        safetyTips: [
          "Éviter le secteur en cas d’orage ou de vent fort.",
          "Prévoir une doudoune même en été.",
          "Ne pas s’installer trop près de l’eau."
        ],
        leaveNoTraceTips: [
          "Montage tardif, départ matinal.",
          "Aucun feu.",
          "Zéro déchet."
        ]
      }
    ],
    routeCoordinates: [
      [42.9546, -0.5411],
      [42.9592, -0.538],
      [42.9629, -0.5374],
      [42.9655, -0.5314],
      [42.9692, -0.5254]
    ],
    steps: [
      "Départ du secteur d’Aydius.",
      "Montée progressive dans le vallon.",
      "Dernière partie plus soutenue avant le lac.",
      "Arrivée au lac et repérage du replat selon les conditions."
    ],
    regulations:
      `Protection : site Natura 2000 FR7200745 "Massif du Montagnon".

Règle bivouac : dans les sources officielles consultées, je n\'ai pas retrouvé de règle locale aussi explicite que dans le Parc national pour ce spot précis. Le secteur reste donc classé "À vérifier".

Concrètement : confirme avant départ auprès de la commune, de la préfecture ou de l\'OFB. Aucun feu. Installation discrète et zéro trace.

Sources : Préfecture des Pyrénées-Atlantiques / Natura 2000 FR7200745.`,
    tips: [
      "Partir tôt.",
      "Télécharger une carte hors ligne.",
      "Filtrer toute eau naturelle.",
      "Prévoir une marge météo et une vraie protection au vent."
    ]
  },
  {
    id: "gaube",
    name: "Lac de Gaube",
    slug: "lac-de-gaube",
    location: "Cauterets, Pont d’Espagne",
    region: "Hautes-Pyrénées",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20de%20Gaube-1.jpg",
    description:
      "Une grande classique des Pyrénées. Très accessible, magnifique pour se projeter, mais la réglementation du secteur doit être vérifiée avec attention.",
    distanceKm: 7.2,
    elevationGainM: 320,
    duration: "2h30 à 3h30",
    difficulty: "Moyenne",
    minAltitudeM: 1460,
    maxAltitudeM: 1725,
    season: ["Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre"],
    routeType: "Aller-retour",
    startPoint: {
      name: "Parking du Pont d’Espagne",
      description: "Départ très fréquenté, facile à repérer.",
      latitude: 42.8513,
      longitude: -0.1413,
      parkingInfo: "Parking souvent payant et fréquenté en saison."
    },
    bivouacStatus: "Réglementé",
    bivouacVerdict: "Possible sous conditions",
    bivouacSummary: "Bivouac possible uniquement si tu respectes la règle du Parc national : 19h-9h et emplacement à plus d’une heure de marche d’un accès motorisé ou des limites de la zone cœur. Le lac de Gaube est un secteur sensible et très fréquenté : ne pars pas en mode camping libre.",
    allowedWhen: [
      "Entre 19h et 9h seulement.",
      "À plus d’une heure de marche d’un accès motorisé ou des limites de la zone cœur du Parc national.",
      "Tente légère uniquement, montée le soir et démontée le matin.",
      "Après vérification saisonnière : dans les Hautes-Pyrénées, certains lacs de montagne ont une interdiction de bivouac jusqu’au 1er juin inclus."
    ],
    forbidden: [
      "Camping : interdit en zone cœur du Parc national.",
      "Feu : interdit.",
      "Installation en journée ou stationnement de camping-car.",
      "Bivouac si l’emplacement est trop proche d’un accès motorisé ou d’une zone interdite."
    ],
    protectedAreas: [
      "Cœur du Parc national des Pyrénées",
      "Natura 2000 FR7300925 — Gaube, Vignemale"
    ],
    sources: [
      "Parc national des Pyrénées — Campement et bivouac",
      "Légifrance — Natura 2000 FR7300925 Gaube, Vignemale",
      "Arrêté préfectoral Hautes-Pyrénées lacs de montagne — à vérifier selon saison"
    ],
    waterPoints: [
      {
        id: "gaube-water-1",
        name: "Lac de Gaube",
        type: "Lac",
        latitude: 42.8323,
        longitude: -0.1421,
        drinkable: "Non vérifié",
        description: "Eau du lac à filtrer si utilisée."
      }
    ],
    refuges: [
      {
        id: "gaube-refuge-1",
        name: "Hôtellerie du Lac de Gaube",
        type: "Refuge gardé",
        latitude: 42.8319,
        longitude: -0.1407,
        description: "Point de repli utile si tu ne veux pas dormir sous tente.",
        bookingRequired: true
      }
    ],
    bivouacSpots: [
      {
        id: "biv-gaube-1",
        name: "Secteur lac de Gaube",
        trailId: "gaube",
        location: "Rive du lac de Gaube",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gaube%20Lake.jpg",
        latitude: 42.8326,
        longitude: -0.1436,
        altitudeM: 1725,
        status: "Réglementé",
        description: "Secteur mythique mais sensible. À considérer uniquement si la réglementation l’autorise réellement.",
        waterNearby: true,
        waterInfo: "Lac proche, filtration obligatoire.",
        refugeNearby: true,
        groundType: "Herbe et terrain mixte",
        windExposure: "Moyenne",
        tentCapacity: "Très limité",
        accessTime: "1h30 à 2h",
        distanceFromStartKm: 3.6,
        safetyTips: [
          "Vérifier les règles du parc national.",
          "Éviter les zones trop proches du rivage.",
          "Anticiper la fréquentation."
        ],
        leaveNoTraceTips: [
          "Aucun feu.",
          "Installation discrète uniquement si autorisée.",
          "Repartir avec tous ses déchets."
        ]
      }
    ],
    routeCoordinates: [
      [42.8513, -0.1413],
      [42.8477, -0.1399],
      [42.8434, -0.1402],
      [42.8376, -0.1415],
      [42.8323, -0.1421]
    ],
    steps: [
      "Départ du Pont d’Espagne.",
      "Montée régulière en forêt.",
      "Passages panoramiques au-dessus du gave.",
      "Arrivée au lac et repérage des alentours."
    ],
    regulations:
      `Protection : cœur du Parc national des Pyrénées + site Natura 2000 FR7300925 "Gaube, Vignemale".

Règle bivouac : bivouac possible mais réglementé, uniquement entre 19h et 9h, à plus d\'une heure de marche d\'un accès motorisé ou des limites de la zone cœur. Le campement est interdit.

Concrètement : autour du lac, il faut vérifier que l\'emplacement choisi respecte bien la règle du Parc. Aucun feu.

Sources : Parc national des Pyrénées / Legifrance Natura 2000 FR7300925.`,
    tips: [
      "Très bien pour une sortie test ou une première approche bivouac/rando.",
      "Prendre de l’eau malgré la présence du lac.",
      "Préférer les heures creuses."
    ]
  },
  {
    id: "ayous",
    name: "Lacs d’Ayous",
    slug: "lacs-d-ayous",
    location: "Bious-Artigues, Vallée d’Ossau",
    region: "Pyrénées-Atlantiques",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lacs%20d%27Ayous%20depuis%20le%20Col%20d%27Ayous.jpg",
    description:
      "Randonnée emblématique avec plusieurs lacs et vue sur le Pic du Midi d’Ossau. Un des meilleurs secteurs pour se projeter dans un bivouac de carte postale.",
    distanceKm: 15.4,
    elevationGainM: 760,
    duration: "5h30 à 7h",
    difficulty: "Difficile",
    minAltitudeM: 1420,
    maxAltitudeM: 2080,
    season: ["Juin", "Juillet", "Août", "Septembre"],
    routeType: "Boucle",
    startPoint: {
      name: "Parking de Bious-Artigues",
      description: "Départ classique pour le tour des lacs d’Ayous.",
      latitude: 42.8683,
      longitude: -0.4815,
      parkingInfo: "Affluence importante en pleine saison."
    },
    bivouacStatus: "Réglementé",
    bivouacVerdict: "Interdit sur certaines zones",
    bivouacSummary: "Bivouac envisageable, mais pas partout : le Parc indique qu’une partie des rives du lac Gentau est interdite au bivouac. Il faut utiliser uniquement les zones non interdites / matérialisées et respecter les règles horaires du Parc à proximité.",
    allowedWhen: [
      "Uniquement dans les zones non interdites autour d’Ayous / Gentau.",
      "Entre 19h et 9h si tu es dans le périmètre soumis aux règles du cœur du Parc national.",
      "À plus d’une heure de marche de la route lorsque la règle du Parc s’applique.",
      "Idéalement après confirmation auprès du refuge d’Ayous ou du Parc."
    ],
    forbidden: [
      "Une partie des rives du lac Gentau est interdite au bivouac.",
      "Feu : interdit.",
      "Installation gênant les troupeaux, les passages ou les abords immédiats du refuge.",
      "Camping longue durée ou tente laissée en journée."
    ],
    protectedAreas: [
      "Secteur d’Ayous / lac Gentau",
      "Proximité du cœur du Parc national des Pyrénées",
      "Zone pastorale avec forte fréquentation estivale"
    ],
    sources: [
      "Parc national des Pyrénées — Refuge d’Ayous",
      "Parc national des Pyrénées — information bivouac lac Gentau"
    ],
    waterPoints: [
      {
        id: "ayous-water-1",
        name: "Lac Gentau",
        type: "Lac",
        latitude: 42.8414,
        longitude: -0.4976,
        drinkable: "Non vérifié",
        description: "Le plus iconique des lacs du secteur, eau à filtrer."
      },
      {
        id: "ayous-water-2",
        name: "Ruisseau d’altitude",
        type: "Ruisseau",
        latitude: 42.8487,
        longitude: -0.4904,
        drinkable: "À filtrer",
        description: "Point d’appoint selon la saison."
      }
    ],
    refuges: [
      {
        id: "ayous-refuge-1",
        name: "Refuge d’Ayous",
        type: "Refuge gardé",
        latitude: 42.8422,
        longitude: -0.4982,
        description: "Excellent plan B pour une nuit sans tente.",
        bookingRequired: true
      }
    ],
    bivouacSpots: [
      {
        id: "biv-ayous-1",
        name: "Zone proche du lac Gentau",
        trailId: "ayous",
        location: "Lacs d’Ayous",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Gentau%20Pic%20du%20Midi%20Ossau.jpg",
        latitude: 42.8409,
        longitude: -0.4967,
        altitudeM: 1947,
        status: "Réglementé",
        description: "Ambiance magnifique face à l’Ossau. Très bon spot pour se projeter, sous réserve de réglementation.",
        waterNearby: true,
        waterInfo: "Lac et petits écoulements proches, filtration obligatoire.",
        refugeNearby: true,
        groundType: "Herbe rase",
        windExposure: "Moyenne",
        tentCapacity: "Quelques tentes selon zone autorisée",
        accessTime: "2h30 à 3h30",
        distanceFromStartKm: 6.4,
        safetyTips: [
          "Prévoir protection contre le vent.",
          "Ne pas s’installer dans les zones de passage.",
          "Attention aux orages d’altitude."
        ],
        leaveNoTraceTips: [
          "Aucun feu.",
          "Respecter la tranquillité du lieu.",
          "Repartir sans laisser de trace."
        ]
      }
    ],
    routeCoordinates: [
      [42.8683, -0.4815],
      [42.8599, -0.4852],
      [42.8502, -0.4899],
      [42.8422, -0.4982],
      [42.8386, -0.5059],
      [42.8481, -0.4948],
      [42.8683, -0.4815]
    ],
    steps: [
      "Départ de Bious-Artigues.",
      "Montée vers les premiers lacs.",
      "Passage au refuge d’Ayous.",
      "Tour panoramique des lacs puis retour."
    ],
    regulations:
      "Protection : secteur d'Ayous au contact du cœur du Parc national des Pyrénées ; refuge d'Ayous situé dans le cœur du Parc.\n\nRègle bivouac : au lac Gentau, le Parc indique qu'une partie des rives fait l'objet d'une interdiction de bivouac. À proximité immédiate, dans le cœur du Parc, le bivouac n'est possible qu'entre 19h et 9h et à plus d'une heure de marche de la route.\n\nConcrètement : bivouac possible mais très encadré. Utiliser uniquement les zones non interdites et demander confirmation au gardien / au Parc. Aucun feu.\n\nSources : Parc national des Pyrénées (refuge d'Ayous + information lac Gentau).",
    tips: [
      "Très beau compromis entre panorama, accès et projection bivouac.",
      "Réserver le refuge si tu veux garder une option confort.",
      "Prévoir carte hors ligne."
    ]
  },
  {
    id: "ilheou",
    name: "Lac Bleu d’Ilhéou",
    slug: "lac-bleu-d-ilheou",
    location: "Cauterets",
    region: "Hautes-Pyrénées",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20Bleu%20d%27Ilh%C3%A9ou%20%28Hautes-Pyr%C3%A9n%C3%A9es%29%202.jpg",
    description:
      "Superbe lac d’altitude avec une ambiance plus sauvage. Bon choix pour un bivouac contemplatif et un itinéraire moins cliché que Gaube.",
    distanceKm: 14.2,
    elevationGainM: 980,
    duration: "6h à 7h30",
    difficulty: "Difficile",
    minAltitudeM: 1380,
    maxAltitudeM: 1978,
    season: ["Juin", "Juillet", "Août", "Septembre"],
    routeType: "Aller-retour",
    startPoint: {
      name: "Parking du Cambasque",
      description: "Départ fréquent pour le lac d’Ilhéou.",
      latitude: 42.8795,
      longitude: -0.1036,
      parkingInfo: "Départ pratique pour une montée régulière."
    },
    bivouacStatus: "Réglementé",
    bivouacVerdict: "Possible sous conditions",
    bivouacSummary: "Le refuge d’Ilhéou est indiqué dans le cœur du Parc national : le bivouac n’est pas libre, mais possible sous la règle Parc national. À organiser comme un bivouac réglementé, pas comme un camping.",
    allowedWhen: [
      "Entre 19h et 9h seulement.",
      "À plus d’une heure de marche d’un accès routier ou des limites de la zone cœur.",
      "Sur zone adaptée, discrète, et idéalement après avis du refuge / gardien.",
      "Tente légère démontée le matin."
    ],
    forbidden: [
      "Camping en zone cœur : interdit.",
      "Feu : interdit.",
      "Installation durable ou tente laissée en journée.",
      "Installation hors zone adaptée ou trop proche des milieux fragiles."
    ],
    protectedAreas: [
      "Cœur du Parc national des Pyrénées",
      "Refuge d’Ilhéou — secteur Cauterets"
    ],
    sources: [
      "Parc national des Pyrénées — Campement et bivouac",
      "Parc national des Pyrénées — Refuge d’Ilhéou"
    ],
    waterPoints: [
      {
        id: "ilheou-water-1",
        name: "Lac Bleu d’Ilhéou",
        type: "Lac",
        latitude: 42.8544,
        longitude: -0.0975,
        drinkable: "Non vérifié",
        description: "Eau du lac à filtrer."
      }
    ],
    refuges: [
      {
        id: "ilheou-refuge-1",
        name: "Refuge d’Ilhéou",
        type: "Refuge gardé",
        latitude: 42.8527,
        longitude: -0.0993,
        description: "Refuge proche du lac, utile pour une organisation simple.",
        bookingRequired: true
      }
    ],
    bivouacSpots: [
      {
        id: "biv-ilheou-1",
        name: "Secteur du lac Bleu",
        trailId: "ilheou",
        location: "Lac Bleu d’Ilhéou",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pic%20de%20Courounalas%202.jpg",
        latitude: 42.8539,
        longitude: -0.0987,
        altitudeM: 1975,
        status: "Réglementé",
        description: "Secteur très esthétique pour passer la nuit, avec refuge proche comme solution alternative.",
        waterNearby: true,
        waterInfo: "Lac à proximité, filtration obligatoire.",
        refugeNearby: true,
        groundType: "Prairie d’altitude et pierriers",
        windExposure: "Moyenne",
        tentCapacity: "2 à 5 tentes selon terrain",
        accessTime: "3h à 4h",
        distanceFromStartKm: 7.1,
        safetyTips: [
          "Vérifier météo et vent.",
          "Prévoir une nuit fraîche.",
          "Repérer une zone plane avant la tombée du jour."
        ],
        leaveNoTraceTips: [
          "Éviter de dégrader les zones humides.",
          "Aucun feu.",
          "Respecter le refuge et la tranquillité du lieu."
        ]
      }
    ],
    routeCoordinates: [
      [42.8795, -0.1036],
      [42.8722, -0.1021],
      [42.8647, -0.1008],
      [42.8582, -0.0985],
      [42.8544, -0.0975]
    ],
    steps: [
      "Départ du Cambasque.",
      "Montée progressive en vallée.",
      "Passage près du refuge.",
      "Arrivée au lac et installation selon conditions."
    ],
    regulations:
      "Protection : refuge d'Ilhéou situé dans le cœur du Parc national des Pyrénées.\n\nRègle bivouac : dans le cœur du Parc, le bivouac est possible mais réglementé, uniquement entre 19h et 9h et à plus d'une heure de marche d'un accès routier ou des limites de la zone cœur. Le campement est interdit.\n\nConcrètement : pour le secteur d'Ilhéou, on parle donc d'un bivouac autorisé mais réglementé, pas d'un camping libre. Aucun feu.\n\nSources : Parc national des Pyrénées (réglementation bivouac + fiche refuge d'Ilhéou).",
    tips: [
      "Bon spot pour un bivouac plus calme qu’à Gaube.",
      "Le refuge simplifie l’organisation.",
      "Filtre à eau indispensable."
    ]
  },
  {
    id: "estaing",
    name: "Lac d’Estaing",
    slug: "lac-d-estaing",
    location: "Estaing",
    region: "Hautes-Pyrénées",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20d%27Estaing%20%28Hautes-Pyr%C3%A9n%C3%A9es%29%201.jpg",
    description:
      "Spot plus accessible et très pratique pour une sortie courte ou une mise en jambe avant des bivouacs plus engagés.",
    distanceKm: 8.6,
    elevationGainM: 410,
    duration: "3h à 4h30",
    difficulty: "Moyenne",
    minAltitudeM: 1160,
    maxAltitudeM: 1300,
    season: ["Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre"],
    routeType: "Boucle",
    startPoint: {
      name: "Parking du lac d’Estaing",
      description: "Départ facile pour une rando courte avec belle ambiance montagne.",
      latitude: 42.8837,
      longitude: -0.2035,
      parkingInfo: "Accès simple, bon choix pour un repérage terrain."
    },
    bivouacStatus: "À vérifier",
    bivouacVerdict: "Non conseillé / à vérifier",
    bivouacSummary: "Je ne l’affiche pas comme autorisé : le secteur est en Natura 2000 et, pour les lacs de montagne des Hautes-Pyrénées, une interdiction saisonnière jusqu’au 1er juin inclus est mentionnée. Après cette date, il faut confirmer localement avant de dormir sur place.",
    allowedWhen: [
      "Seulement après confirmation auprès de la mairie / préfecture / gestionnaire local.",
      "Hors période d’interdiction saisonnière si elle s’applique au moment de la sortie.",
      "Une seule nuit, tente légère, installation discrète et démontage tôt."
    ],
    forbidden: [
      "Bivouac jusqu’au 1er juin inclus si l’arrêté départemental l’applique au lac concerné.",
      "Feu : à considérer interdit sans autorisation écrite.",
      "Camping longue durée, stationnement nocturne ou installation visible en journée.",
      "Installation en zone humide ou fragile au bord du lac."
    ],
    protectedAreas: [
      "Natura 2000 FR7300924 — Péguère, Barbat, Cambalès",
      "Département des Hautes-Pyrénées"
    ],
    sources: [
      "Légifrance — Natura 2000 FR7300924 Péguère, Barbat, Cambalès",
      "Arrêté préfectoral Hautes-Pyrénées lacs de montagne — interdiction jusqu’au 1er juin inclus"
    ],
    waterPoints: [
      {
        id: "estaing-water-1",
        name: "Lac d’Estaing",
        type: "Lac",
        latitude: 42.8858,
        longitude: -0.2024,
        drinkable: "Non vérifié",
        description: "Eau du lac à traiter."
      }
    ],
    refuges: [],
    bivouacSpots: [
      {
        id: "biv-estaing-1",
        name: "Prairies du lac d’Estaing",
        trailId: "estaing",
        location: "Abords du lac d’Estaing",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20d%27Estaing%20et%20massif%20du%20Pic%20du%20Midi%20d%27Arrens.jpg",
        latitude: 42.8862,
        longitude: -0.2014,
        altitudeM: 1161,
        status: "À vérifier",
        description: "Bon secteur pour se projeter facilement, notamment pour une première nuit en montagne légère.",
        waterNearby: true,
        waterInfo: "Lac proche, eau à filtrer.",
        refugeNearby: false,
        groundType: "Prairie",
        windExposure: "Faible",
        tentCapacity: "Plusieurs tentes selon zone et réglementation",
        accessTime: "30 min à 1h",
        distanceFromStartKm: 1.2,
        safetyTips: [
          "Même spot facile = réglementation à vérifier.",
          "Prévoir de quoi gérer l’humidité au sol.",
          "Éviter les zones de passage."
        ],
        leaveNoTraceTips: [
          "Ne rien laisser sur les pelouses.",
          "Pas de feu sans autorisation explicite.",
          "Limiter le bruit."
        ]
      }
    ],
    routeCoordinates: [
      [42.8837, -0.2035],
      [42.8851, -0.2028],
      [42.8865, -0.2015],
      [42.8859, -0.1984],
      [42.8834, -0.2001],
      [42.8837, -0.2035]
    ],
    steps: [
      "Départ du parking du lac.",
      "Tour ou demi-tour des abords selon ton objectif.",
      "Repérage des zones praticables.",
      "Retour facile au point de départ."
    ],
    regulations:
      `Protection : site Natura 2000 FR7300924 "Péguère, Barbat, Cambalès" (commune d\'Estaing).

Règle bivouac : dans les sources officielles consultées, je n\'ai pas identifié de règle locale suffisamment claire pour classer ce spot comme "autorisé" sans réserve. Il reste donc en "À vérifier".

Concrètement : vérifie avant départ auprès de la commune ou de la préfecture. Aucun feu. Installation discrète et respect des milieux.

Sources : Legifrance Natura 2000 FR7300924.`,
    tips: [
      "Très bien pour tester ton matériel.",
      "Convient à une organisation simple sur 1 journée + nuit potentielle.",
      "Bon choix de mise en jambe avant des sorties plus alpines."
    ]
  },
  {
    id: "oo",
    name: "Lac d’Oô",
    slug: "lac-d-oo",
    location: "Vallée d’Astau",
    region: "Haute-Garonne",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20d%27O%C3%B4.jpg",
    description:
      "Une randonnée très connue, parfaite pour se projeter rapidement grâce à sa grande cascade et son accès relativement simple.",
    distanceKm: 6.8,
    elevationGainM: 440,
    duration: "2h30 à 3h30",
    difficulty: "Moyenne",
    minAltitudeM: 1130,
    maxAltitudeM: 1507,
    season: ["Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre"],
    routeType: "Aller-retour",
    startPoint: {
      name: "Granges d’Astau",
      description: "Départ le plus classique pour le lac d’Oô.",
      latitude: 42.7296,
      longitude: 0.4987,
      parkingInfo: "Stationnement fréquenté en saison."
    },
    bivouacStatus: "À vérifier",
    bivouacVerdict: "Possible à confirmer",
    bivouacSummary: "Le lac d’Oô est en zone Natura 2000, hors Parc national des Pyrénées. Je n’ai pas trouvé de règle locale officielle claire qui autorise le bivouac au lac : il faut donc le traiter comme possible uniquement après confirmation locale.",
    allowedWhen: [
      "Seulement si la mairie / préfecture / refuge confirme qu’aucun arrêté local ne l’interdit.",
      "Une seule nuit, installation tardive et démontage tôt.",
      "Tente légère, discrète, hors zones humides et hors abords sensibles du refuge."
    ],
    forbidden: [
      "Feu : à considérer interdit sauf autorisation officielle explicite.",
      "Camping longue durée ou installation en journée.",
      "Installation près des berges fragiles, des zones de passage ou du refuge si cela gêne l’exploitation."
    ],
    protectedAreas: [
      "Natura 2000 FR7300880 — Haute vallée d’Oô",
      "Vallées du Lys, de la Pique et d’Oô — zone Natura 2000 oiseaux à proximité"
    ],
    sources: [
      "Légifrance — Natura 2000 FR7300880 Haute vallée d’Oô",
      "Mairie / préfecture / refuge à contacter avant départ"
    ],
    waterPoints: [
      {
        id: "oo-water-1",
        name: "Lac d’Oô",
        type: "Lac",
        latitude: 42.7398,
        longitude: 0.4922,
        drinkable: "Non vérifié",
        description: "Eau du lac à traiter."
      }
    ],
    refuges: [
      {
        id: "oo-refuge-1",
        name: "Refuge du lac d’Oô",
        type: "Refuge gardé",
        latitude: 42.7389,
        longitude: 0.4937,
        description: "Refuge utile si tu veux une organisation sans tente.",
        bookingRequired: true
      }
    ],
    bivouacSpots: [
      {
        id: "biv-oo-1",
        name: "Secteur du lac d’Oô",
        trailId: "oo",
        location: "Lac d’Oô",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Lac%20d%27O%C3%B4%2C%20Luchon.jpg",
        latitude: 42.7394,
        longitude: 0.4915,
        altitudeM: 1507,
        status: "À vérifier",
        description: "Très beau lieu pour imaginer une nuit, avec l’avantage d’un refuge proche comme solution de secours.",
        waterNearby: true,
        waterInfo: "Lac et écoulements proches, filtration obligatoire.",
        refugeNearby: true,
        groundType: "Herbe et terrain mixte",
        windExposure: "Moyenne",
        tentCapacity: "Quelques petites tentes selon zone",
        accessTime: "1h30 à 2h",
        distanceFromStartKm: 3.4,
        safetyTips: [
          "Vérifier fréquentation et météo.",
          "Repérer un terrain plat suffisamment tôt.",
          "Utiliser le refuge comme plan B si besoin."
        ],
        leaveNoTraceTips: [
          "Respecter le site très fréquenté.",
          "Aucun feu.",
          "Ne pas dégrader les berges."
        ]
      }
    ],
    routeCoordinates: [
      [42.7296, 0.4987],
      [42.7335, 0.4966],
      [42.7367, 0.4942],
      [42.7398, 0.4922]
    ],
    steps: [
      "Départ des Granges d’Astau.",
      "Montée régulière sur sentier bien marqué.",
      "Arrivée face à la cascade et au lac.",
      "Repérage du refuge et des alentours."
    ],
    regulations:
      `Protection : site Natura 2000 FR7300880 "Haute vallée d\'Oô".

Règle bivouac : dans les sources officielles consultées, je n\'ai pas trouvé de règle locale assez précise pour afficher "autorisé" sans réserve sur le lac d\'Oô. Le spot reste donc classé "À vérifier".

Concrètement : confirmer avant départ auprès de la mairie, de la préfecture ou du gestionnaire local. Aucun feu.

Sources : Legifrance Natura 2000 FR7300880.`,
    tips: [
      "Très bien pour une sortie courte avec gros effet visuel.",
      "Le refuge simplifie l’organisation.",
      "Partir tôt pour éviter la foule."
    ]
  }
];

export const bivouacSpots = trails.flatMap((trail) => trail.bivouacSpots);
