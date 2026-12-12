/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 2
   Sujet : un espace productif et son insertion dans la mondialisation (Disneyland Paris)
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (I, II, III).
   Corrigé / mis à jour par rapport au cours : les 82 ha sont ceux des deux parcs, le complexe
   en couvre environ 2 230 ; plus de 375 millions de visites depuis 1992.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G2-sujet-espaces-productifs-1",
  titre: "Les espaces productifs",
  sousTitre: "Disneyland Paris et la France",
  fichier: "G2-sujet-espaces-productifs",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « À partir d'un exemple étudié en classe, décrivez un espace productif et expliquez son insertion dans la mondialisation. Montrez ensuite comment évoluent les espaces productifs français. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "Disneyland Paris est très accessible : le RER A et le TGV ont une gare dans le complexe, et l'aéroport de Roissy est proche.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "La localisation": "Où se trouve l'espace productif, à différentes échelles.",
    "La production": "Ce que produit l'espace productif : ici, des services touristiques.",
    "Emplois et richesses": "Les emplois et l'argent créés par l'espace productif.",
    "Une très bonne accessibilité": "On y accède facilement par la route, le train et l'avion.",
    "Des acteurs publics et privés": "L'État, la région et une entreprise ont construit et développé le site.",
    "Une clientèle internationale": "Les visiteurs viennent du monde entier.",
    "Désindustrialisation et tertiarisation": "Les usines ferment ; les emplois de services deviennent majoritaires.",
    "L'attractivité du Sud et de l'Ouest": "Les activités nouvelles s'installent surtout dans le Sud et l'Ouest de la France.",
    "Des régions agricoles mondialisées": "Les régions agricoles les plus productives exportent dans le monde entier.",
    "De nouveaux facteurs de localisation": "Ce que recherchent aujourd'hui les entreprises pour s'installer.",
    "Marne-la-Vallée": "Ville nouvelle à l'est de Paris où se trouve Disneyland Paris.",
    "parcs à thèmes": "Disneyland Paris compte deux parcs à thèmes et des hôtels.",
    "1992": "Année d'ouverture de Disneyland Paris.",
    "56 000 emplois": "Nombre d'emplois directs et indirects liés à Disneyland Paris.",
    "RER A": "Ligne de RER qui relie Paris à Disneyland Paris.",
    "gare TGV": "Gare de Marne-la-Vallée – Chessy, dans le complexe.",
    "Roissy": "Aéroport Paris-Charles-de-Gaulle, relié au complexe par le train.",
    "Walt Disney Company": "Firme transnationale américaine qui a construit et gère le parc.",
    "ville nouvelle": "Ville créée par l'État pour organiser la croissance de la région parisienne.",
    "visiteurs étrangers": "Plus de la moitié des visiteurs viennent de l'étranger.",
    "reconversion": "Nouvelle activité installée à la place d'une activité disparue.",
    "hautes technologies": "Activités de pointe : aéronautique, informatique, biotechnologies…",
    "Bassin parisien": "Grande région de cultures céréalières, très productive.",
    "centres de recherche": "Laboratoires et universités qui attirent les entreprises innovantes.",
    "main-d'œuvre qualifiée": "Travailleurs bien formés."
  },
  defis: [
    { a: "Marne-la-Vallée", b: "parcs à thèmes", question: "Partie 1 : décris Disneyland Paris." },
    { a: "RER A", b: "Walt Disney Company", question: "Partie 2 : explique pourquoi Disneyland Paris est inséré dans la mondialisation." },
    { a: "reconversion", b: "centres de recherche", question: "Partie 3 : montre que les espaces productifs français changent." }
  ],
  poles: [
    { nom: "Un espace productif de services", icone: "🏰", couleur: "#37474f", angle: 178,
      reveler: [ "description", "décrire l'espace productif", "un espace productif touristique", "espace productif de services",
        "Disneyland Paris, un espace productif", "un complexe touristique" ],
      aide: "Première étape : décrire l'exemple étudié. Où est-il, que produit-il, que rapporte-t-il ?",
      lieux: [ "Disneyland Paris|Disneyland|Disney" ],
      mots: [ "secteur tertiaire|tertiaire|services", "complexe touristique et urbain|2 230 ha", "1re destination touristique d'Europe|première destination touristique",
        "375 millions de visites|375 millions" ],
      sousThemes: [
        { nom: "La localisation", reveler: [ "localisation", "situation", "localiser", "où se trouve-t-il" ],
          lieux: [ "*Marne-la-Vallée|Marne la Vallée", "*Île-de-France|Ile-de-France", "*à l'est de Paris|30 km de Paris|est de Paris", "Chessy" ] },
        { nom: "La production", reveler: [ "production", "ce qui est produit", "activité", "activités touristiques" ],
          mots: [ "*parcs à thèmes|parcs d'attractions|deux parcs|attractions", "*hôtels|15 hôtels", "*Disney Village|boutiques et restaurants" ],
          dates: [ "1992" ] },
        { nom: "Emplois et richesses", reveler: [ "emplois", "richesses", "richesse créée", "emploi et richesse", "création d'emplois" ],
          mots: [ "*56 000 emplois|56000 emplois", "*chiffre d'affaires|2,4 milliards" ] }
      ] },

    { nom: "Un espace inséré dans la mondialisation", icone: "🌍", couleur: "#1E7B40", angle: 2,
      reveler: [ "mondialisation", "insertion dans la mondialisation", "inséré dans la mondialisation", "explication",
        "intégré à la mondialisation", "ouvert sur le monde" ],
      aide: "Deuxième étape : expliquer. Pourquoi ce site attire-t-il des visiteurs du monde entier ?",
      mots: [ "place centrale en Europe|centre de l'Europe" ],
      sousThemes: [
        { nom: "Une très bonne accessibilité", reveler: [ "accessibilité", "accessible", "très bonne accessibilité", "facile d'accès", "transports" ],
          mots: [ "*RER A|RER", "*autoroute A4|A4", "*gare TGV|TGV", "*Roissy|aéroport de Roissy|Roissy-Charles-de-Gaulle|aéroport" ] },
        { nom: "Des acteurs publics et privés", reveler: [ "acteurs", "les acteurs", "acteurs publics et privés", "rôle des acteurs" ],
          mots: [ "*Walt Disney Company|FTN|firme transnationale", "*ville nouvelle|État", "*région|prolongement du RER A" ] },
        { nom: "Une clientèle internationale", reveler: [ "clientèle internationale", "visiteurs du monde entier", "touristes étrangers", "clientèle" ],
          mots: [ "*visiteurs étrangers|56 % d'étrangers|étrangers", "*visite de Paris|visitent Paris" ] }
      ] },

    { nom: "Les espaces productifs français en mutation", icone: "🏭", couleur: "#8f5a2e", angle: 90,
      reveler: [ "à l'échelle de la France", "espaces productifs français", "évolution des espaces productifs", "mutations",
        "recomposition des espaces productifs", "les espaces productifs évoluent" ],
      aide: "Troisième étape : changer d'échelle. Comment évoluent les espaces productifs de toute la France ?",
      mots: [ "délocalisations|délocaliser", "innovation|innover", "Union européenne|UE", "métropolisation" ],
      sousThemes: [
        { nom: "Désindustrialisation et tertiarisation", reveler: [ "désindustrialisation", "tertiarisation", "fermeture des usines" ],
          mots: [ "*reconversion|reconversion des anciennes régions industrielles|anciennes régions industrielles", "*Nord et Est|Nord-Est" ] },
        { nom: "L'attractivité du Sud et de l'Ouest", reveler: [ "Sud et Ouest", "attractivité", "régions attractives", "forte attractivité" ],
          mots: [ "*hautes technologies|technopôles|technopôle" ] },
        { nom: "Des régions agricoles mondialisées", reveler: [ "agriculture", "régions agricoles", "spécialisation agricole", "espaces agricoles" ],
          lieux: [ "*Bassin parisien" ],
          mots: [ "*grands vignobles|vignobles|vin" ] },
        { nom: "De nouveaux facteurs de localisation", reveler: [ "facteurs de localisation", "nouveaux facteurs", "pourquoi s'installer" ],
          mots: [ "*centres de recherche|universités|recherche", "*main-d'œuvre qualifiée|main d'oeuvre qualifiée" ] }
      ] }
  ]
};
