/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 1
   Sujet : les dynamiques d'une aire urbaine
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours.
   Exemple étudié en classe : l'aire urbaine de Lyon (Lyon, Villeurbanne, Meyzieu).
   Places choisies pour les lieux : Lyon et la Part-Dieu = ville-centre ; Villeurbanne = banlieue ;
   Meyzieu = mobilités (tramway T3 vers la Part-Dieu). À déplacer si le cours les range autrement.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G1-sujet-aires-urbaines-2",
  titre: "Les aires urbaines",
  sousTitre: "L'exemple de Lyon",
  fichier: "G1-sujet-aires-urbaines",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Décrivez l'organisation d'une aire urbaine française et expliquez ses dynamiques. Vous vous appuierez sur l'exemple de Lyon. » Retrouve les 3 parties du développement. Dans chaque partie : 2 à 5 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "Dans la couronne périurbaine, l'habitat pavillonnaire domine, car les habitants recherchent un cadre de vie plus calme et moins cher.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "La ville-centre": "Le cœur de l'aire urbaine, où se concentrent habitants, emplois, services et équipements.",
    "La banlieue": "Espaces urbanisés autour de la ville-centre.",
    "La couronne périurbaine": "Communes où beaucoup d'habitants travaillent dans l'agglomération.",
    "Gentrification": "Arrivée d'habitants aisés dans un quartier populaire rénové, qui fait monter les prix.",
    "Densification": "Construction de logements et d'équipements dans des espaces déjà urbanisés.",
    "Périurbanisation": "Installation de nouveaux habitants dans la couronne périurbaine.",
    "Mobilités": "Les déplacements des habitants, et les moyens de transport qui les permettent.",
    "Métropolisation": "Concentration des emplois, des services et des fonctions de commandement dans les grandes villes.",
    "Les causes de l'étalement urbain": "Ce qui pousse la ville à s'étendre sur les espaces ruraux.",
    "Les conséquences de l'étalement urbain": "Les effets de l'extension de la ville.",
    "Des acteurs qui aménagent": "Ceux qui décident, financent et transforment l'aire urbaine.",
    "Lyon": "Ville-centre de la deuxième aire urbaine de France.",
    "Part-Dieu": "Quartier d'affaires de Lyon, autour de sa grande gare.",
    "Villeurbanne": "Commune de banlieue collée à Lyon, à l'est.",
    "Meyzieu": "Commune de l'est lyonnais, reliée à la Part-Dieu par le tramway T3.",
    "Métropole de Lyon": "Collectivité territoriale qui aménage Lyon et 58 communes voisines.",
    "quartier d'affaires": "Quartier de bureaux où se trouvent les sièges des grandes entreprises.",
    "grands ensembles": "Grands immeubles de logements construits dans les banlieues à partir des années 1950.",
    "habitat pavillonnaire": "Maisons individuelles avec jardin.",
    "hausse des prix": "Les logements rénovés deviennent plus chers : les habitants modestes doivent partir.",
    "lotissements": "Ensembles de maisons construites en même temps sur d'anciennes terres agricoles.",
    "tramway": "Transport en commun sur rails, en ville.",
    "fonctions de commandement": "Lieux de décision : sièges sociaux, administrations, centres financiers.",
    "déplacements pendulaires": "Allers-retours quotidiens entre le domicile et le lieu de travail.",
    "artificialisation des sols": "Transformation de terres agricoles ou naturelles en routes, maisons ou zones commerciales.",
    "collectivités territoriales": "Communes, départements, régions : elles aménagent l'aire urbaine.",
    "promoteurs immobiliers": "Entreprises qui construisent et vendent des logements ou des bureaux."
  },
  defis: [
    { a: "Part-Dieu", b: "Villeurbanne", question: "Partie 1 : compare la ville-centre et la banlieue de Lyon." },
    { a: "hausse des prix", b: "lotissements", question: "Partie 2 : montre que les habitants se déplacent dans l'aire urbaine." },
    { a: "déplacements pendulaires", b: "artificialisation des sols", question: "Partie 3 : montre que l'étalement urbain pose des problèmes." }
  ],
  poles: [
    { nom: "Une aire urbaine organisée en trois espaces", icone: "🏙️", couleur: "#37474f", angle: 178,
      reveler: [ "trois espaces", "organisation de l'aire urbaine", "espaces de l'aire urbaine", "une aire urbaine en trois espaces",
        "organisation", "les espaces de l'aire urbaine" ],
      aide: "Du centre vers l'extérieur, en combien d'espaces complémentaires l'aire urbaine est-elle organisée ?",
      mots: [ "aire urbaine", "agglomération|pôle urbain" ],
      sousThemes: [
        { nom: "La ville-centre", reveler: [ "ville-centre", "ville centre", "centre-ville", "cœur de l'aire urbaine" ],
          lieux: [ "*Lyon", "*Part-Dieu|La Part-Dieu|quartier de la Part-Dieu" ],
          mots: [ "*quartier d'affaires|quartiers d'affaires", "*très bien desservie|transports nombreux", "*patrimoine|monuments" ] },
        { nom: "La banlieue", reveler: [ "banlieue", "banlieues", "proche banlieue" ],
          lieux: [ "*Villeurbanne" ],
          mots: [ "*grands ensembles|grand ensemble|immeubles", "*zones d'activités|zone d'activités", "mixité|inégalités entre quartiers" ] },
        { nom: "La couronne périurbaine", reveler: [ "couronne périurbaine", "périurbain", "espace périurbain", "couronne" ],
          mots: [ "*habitat pavillonnaire|pavillons|maisons individuelles", "*espaces agricoles|champs|espaces naturels" ] }
      ] },

    { nom: "Des dynamiques qui transforment l'aire urbaine", icone: "🔄", couleur: "#1E7B40", angle: 2,
      reveler: [ "dynamiques", "les dynamiques", "dynamiques de l'aire urbaine", "transformations", "évolutions de l'aire urbaine",
        "des espaces en transformation" ],
      aide: "L'aire urbaine change sans cesse : quels mouvements de population, de constructions et d'activités ?",
      sousThemes: [
        { nom: "Gentrification", reveler: [ "embourgeoisement", "rénovation des quartiers anciens", "quartiers rénovés" ],
          mots: [ "*hausse des prix|hausse des loyers|prix qui augmentent", "*populations aisées|habitants aisés|arrivée de populations aisées",
            "départ des habitants modestes" ] },
        { nom: "Densification", reveler: [ "densifier", "construire dans la ville", "ville plus dense" ],
          mots: [ "*construction d'immeubles|nouveaux immeubles", "augmentation du nombre d'habitants" ] },
        { nom: "Périurbanisation", reveler: [ "périurbanisation", "installation dans le périurbain" ],
          mots: [ "*lotissements|lotissement", "*éloignement du lieu de travail|loin du travail" ] },
        { nom: "Mobilités", reveler: [ "mobilité", "transports", "déplacements", "moyens de transport" ],
          lieux: [ "*Meyzieu" ],
          mots: [ "*tramway|tram|T3|tramway T3", "*métro", "*RER", "*pistes cyclables|vélo", "bus", "TER" ] },
        { nom: "Métropolisation", reveler: [ "concentration des emplois", "attractivité", "concentration des activités" ],
          mots: [ "*fonctions de commandement|sièges sociaux", "*rayonnement mondial|rayonnement international|rayonnement" ] }
      ] },

    { nom: "L'étalement urbain", icone: "🏡", couleur: "#8f5a2e", angle: 90,
      reveler: [ "étalement urbain", "étalement", "extension de la ville", "la ville s'étend", "une dynamique : l'étalement urbain" ],
      aide: "La ville s'étend de plus en plus loin sur les espaces ruraux : comment s'appelle ce phénomène ?",
      mots: [ "zones commerciales|zone commerciale", "infrastructures" ],
      sousThemes: [
        { nom: "Les causes de l'étalement urbain", reveler: [ "causes", "pourquoi la ville s'étend", "causes de l'étalement", "raisons" ],
          mots: [ "*cadre de vie|jardin|logement moins cher|recherche d'un meilleur cadre de vie", "*voiture|routes|amélioration des transports" ] },
        { nom: "Les conséquences de l'étalement urbain", reveler: [ "conséquences", "effets de l'étalement", "conséquences de l'étalement", "problèmes" ],
          mots: [ "*déplacements pendulaires|migrations pendulaires|navettes", "*artificialisation des sols|artificialisation",
            "*embouteillages|temps de transport", "pollution" ] },
        { nom: "Des acteurs qui aménagent", reveler: [ "acteurs", "les acteurs", "acteurs de l'aménagement", "qui aménage" ],
          mots: [ "*collectivités territoriales|communes|région|département", "*Métropole de Lyon|métropole", "*promoteurs immobiliers|promoteurs|entreprises",
            "*habitants|ménages", "État|pouvoirs publics" ] }
      ] }
  ]
};
