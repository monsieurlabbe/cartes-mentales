/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 4
   Sujet : le régime de Vichy et la collaboration
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours
   (II : régime antidémocratique, autoritaire, antisémite ; collaboration).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H4-sujet-vichy-2",
  titre: "Le régime de Vichy",
  sousTitre: "France, 1940-1944",
  fichier: "H4-sujet-regime-de-vichy",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Décrivez le régime de Vichy et sa politique de collaboration avec l'Allemagne nazie. » Retrouve les 3 parties du développement. Dans chaque partie : 2 à 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Le régime de Vichy est antisémite, car il exclut les Juifs de nombreux métiers avec le statut des Juifs d'octobre 1940.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "allemagne": null },
  definitions: {
    "Fin de la IIIe République": "Le régime démocratique en place depuis 1870 est renversé.",
    "Révolution nationale": "L'idéologie officielle du régime de Vichy.",
    "Suppression des libertés": "Les Français n'ont plus le droit de s'exprimer ni de s'opposer.",
    "Culte de la personnalité": "Le chef est présenté comme un sauveur que tout le monde doit admirer.",
    "Exclusion des Juifs": "Les Juifs sont mis à l'écart de la société par des lois.",
    "Participation au génocide": "La police française arrête des Juifs, qui sont livrés aux Allemands.",
    "Collaboration politique et militaire": "L'État français coopère avec l'occupant et l'aide à traquer ses ennemis.",
    "Collaboration économique": "L'économie et les travailleurs français sont mis au service de l'Allemagne.",
    "pleins pouvoirs": "L'Assemblée donne à Pétain le droit de gouverner seul.",
    "Travail, Famille, Patrie": "La nouvelle devise, qui remplace « Liberté, Égalité, Fraternité ».",
    "Maréchal nous voilà": "Chanson à la gloire de Pétain.",
    "statut des Juifs": "Loi qui interdit aux Juifs de nombreux métiers (médias, officiers, fonctionnaires).",
    "étoile jaune": "Signe imposé aux Juifs de la zone occupée par une ordonnance allemande (juin 1942) : ce n'est pas une loi de Vichy.",
    "aryanisation": "Confiscation des entreprises et des biens des Juifs par Vichy, à partir de juillet 1941.",
    "rafle du Vel d'Hiv": "Arrestation de 13 000 Juifs à Paris par la police française.",
    "Montoire": "Ville où Pétain rencontre Hitler et lui serre la main.",
    "Milice": "Organisation créée par Laval pour arrêter les Juifs et les résistants.",
    "STO": "Service du travail obligatoire : des Français sont envoyés travailler en Allemagne.",
    "10 juillet 1940": "Jour où Pétain obtient les pleins pouvoirs.",
    "3 octobre 1940": "Date de la loi portant statut des Juifs.",
    "16 juillet 1942": "Date de la rafle du Vel d'Hiv.",
    "24 octobre 1940": "Date de la rencontre entre Pétain et Hitler à Montoire.",
    "janvier 1943": "Date de la création de la Milice."
  },
  defis: [
    { a: "pleins pouvoirs", b: "Travail, Famille, Patrie", question: "Partie 1 : montre que le régime de Vichy n'est plus une démocratie." },
    { a: "statut des Juifs", b: "rafle du Vel d'Hiv", question: "Partie 2 : montre que le régime de Vichy persécute les Juifs." },
    { a: "Montoire", b: "STO", question: "Partie 3 : montre que le régime de Vichy collabore avec l'Allemagne nazie." }
  ],
  poles: [
    { nom: "Un régime antidémocratique et autoritaire", icone: "🪓", couleur: "#37474f", angle: 178,
      reveler: [ "antidémocratique", "autoritaire", "régime autoritaire", "régime antidémocratique", "antidémocratique et autoritaire",
        "autoritaire et antidémocratique", "dictature", "une dictature", "régime antidémocratique et autoritaire" ],
      aide: "Pétain met fin à la République : comment qualifier son régime ? Il y a deux adjectifs sur ta carte.",
      personnes: [ "Pétain|maréchal Pétain|Philippe Pétain", "Pierre Laval|Laval" ],
      mots: [ "dictature", "État français", "Vichy|régime de Vichy", "francisque" ],
      sousThemes: [
        { nom: "Fin de la IIIe République", reveler: [ "fin de la République", "fin de la Troisième République", "la République est renversée",
            "renverse la IIIe République", "fin de la démocratie", "plus de République" ],
          mots: [ "*pleins pouvoirs|pleins pouvoirs à Pétain|Pétain obtient les pleins pouvoirs", "actes constitutionnels",
            "*fin des élections|plus d'élections", "*partis interdits|partis politiques interdits" ],
          dates: [ "10 juillet 1940|juillet 1940|1940" ] },
        { nom: "Révolution nationale", reveler: [ "idéologie officielle", "idéologie du régime", "idéologie de Vichy", "idéologie" ],
          mots: [ "*Travail, Famille, Patrie|travail famille patrie|nouvelle devise|devise" ] },
        { nom: "Suppression des libertés", reveler: [ "libertés supprimées", "fin des libertés", "plus de libertés", "plus de liberté", "libertés" ],
          mots: [ "*liberté d'expression", "*liberté de la presse|presse", "*droit de grève|grève",
            "*arrestation des opposants|arrestation des opposants politiques|opposants arrêtés|opposants", "communistes", "Léon Blum|Blum" ] },
        { nom: "Culte de la personnalité", reveler: [ "culte du chef", "culte du Maréchal", "culte de Pétain", "propagande" ],
          mots: [ "*Maréchal nous voilà|Maréchal, nous voilà|chanson", "*affiches|portraits de Pétain|portraits" ] }
      ] },

    { nom: "Un régime antisémite", icone: "✡️", couleur: "#8f5a2e", angle: 2,
      reveler: [ "antisémite", "antisémitisme", "régime antisémite", "un régime antisémite", "persécution des Juifs", "contre les Juifs",
        "politique antisémite" ],
      aide: "Contre qui le régime de Vichy prend-il des lois dès octobre 1940 ? Trouve l'adjectif qui qualifie ce régime.",
      mots: [ "Juifs", "antisémitisme" ],
      sousThemes: [
        { nom: "Exclusion des Juifs", reveler: [ "métiers interdits", "exclusion", "discrimination", "lois antisémites", "Juifs exclus",
            "lois contre les Juifs" ],
          mots: [ "*statut des Juifs|loi portant statut des Juifs|loi du 3 octobre 1940", "*aryanisation|aryanisation des biens juifs|spoliation|biens confisqués|confiscation des biens", "recensement des Juifs|fichier des Juifs", "étoile jaune|port de l'étoile jaune",
            "fonctionnaires", "officiers", "médias" ],
          dates: [ "3 octobre 1940|octobre 1940|1940" ] },
        { nom: "Participation au génocide", reveler: [ "génocide juif", "génocide", "Juifs livrés aux Allemands", "arrestation des Juifs",
            "déportation des Juifs", "rafles", "rafle", "Juifs internés" ],
          evenements: [ "*rafle du Vel d'Hiv|rafle du Vél d'Hiv|Vel d'Hiv|Vél d'Hiv|rafle du Vélodrome d'Hiver" ],
          mots: [ "*13 000 Juifs arrêtés|13 000 Juifs|13 000", "déportation|déportation des enfants|déportation des moins de 16 ans",
            "police française" ],
          dates: [ "16 juillet 1942|juillet 1942|1942" ] }
      ] },

    { nom: "La collaboration avec l'Allemagne nazie", icone: "🤝", couleur: "#a8201a", angle: 90,
      reveler: [ "collaboration", "la collaboration", "collaborer", "collaboration avec l'Allemagne", "collaboration avec le IIIe Reich",
        "collaboration avec les nazis", "collaboration avec l'occupant", "collaboration avec l'Allemagne nazie" ],
      aide: "Comment appelle-t-on le fait de coopérer avec l'occupant ennemi ?",
      mots: [ "collaboration", "IIIe Reich|Allemagne nazie|Allemagne", "occupant|occupation", "zone libre|invasion de la zone libre" ],
      dates: [ "novembre 1942" ],
      sousThemes: [
        { nom: "Collaboration politique et militaire", reveler: [ "collaboration politique", "politique et militaire", "collaboration militaire",
            "politique", "militaire" ],
          evenements: [ "*Montoire|rencontre de Montoire|rencontre Pétain-Hitler|poignée de main de Montoire" ],
          mots: [ "*Milice|la Milice" ],
          dates: [ "24 octobre 1940|octobre 1940|1940", "janvier 1943|1943" ] },
        { nom: "Collaboration économique", reveler: [ "économique", "économie" ],
          mots: [ "*STO|service du travail obligatoire", "*Renault|production industrielle pour le Reich|usines Renault",
            "prisonniers", "volontaires", "matières premières", "main-d'œuvre" ] }
      ] }
  ]
};
