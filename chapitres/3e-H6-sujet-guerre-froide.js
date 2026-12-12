/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 6
   Sujet : la guerre froide, un affrontement idéologique, culturel et militaire
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (I, II, III)
   et de la fiche Berlin / Cuba au dos.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H6-sujet-guerre-froide-1",
  titre: "La guerre froide",
  sousTitre: "Un monde bipolaire, 1947-1991",
  fichier: "H6-sujet-guerre-froide",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que la guerre froide que se livrent États-Unis et URSS pour l'affirmation de leur puissance est à la fois un affrontement idéologique, culturel et militaire. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Berlin est un lieu d'affrontement entre les deux blocs, car l'URSS y fait construire un mur en 1961.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Les États-Unis et leurs alliés": "Le bloc de l'Ouest.",
    "L'URSS et ses alliés": "Le bloc de l'Est.",
    "L'équilibre de la terreur": "Chaque superpuissance peut détruire l'autre : aucune n'ose attaquer directement.",
    "Crise de Berlin": "La ville, coupée en deux, est un lieu de tension de 1948 à 1989.",
    "Guerre de Corée": "Guerre en Asie où chaque bloc soutient un des deux camps.",
    "Crise de Cuba": "Deux semaines où le monde frôle la guerre nucléaire.",
    "Arts et culture": "Films, bandes dessinées, livres : chaque camp se met en valeur et critique l'autre.",
    "Information": "Chaque bloc diffuse ses idées jusque chez l'adversaire.",
    "Sport": "Les compétitions servent à montrer la supériorité de son camp.",
    "Course à l'espace": "Compétition scientifique : être le premier dans l'espace, puis sur la Lune.",
    "capitalisme": "Système économique fondé sur la propriété privée et la liberté d'entreprendre.",
    "communisme": "Idéologie qui veut une société sans classes sociales et sans propriété privée.",
    "doctrine Truman": "Politique américaine d'endiguement : empêcher le communisme de s'étendre.",
    "plan Marshall": "Aide financière des États-Unis pour reconstruire l'Europe.",
    "doctrine Jdanov": "Réponse soviétique : le camp socialiste serait celui de la démocratie et de la paix.",
    "OTAN": "Alliance militaire des États-Unis et de leurs alliés.",
    "pacte de Varsovie": "Alliance militaire de l'URSS et de ses alliés.",
    "blocus de Berlin": "Staline bloque l'accès à Berlin-Ouest ; les Occidentaux ravitaillent la ville par un pont aérien.",
    "mur de Berlin": "Mur construit pour empêcher les Allemands de l'Est de passer à l'Ouest.",
    "missiles": "Armes nucléaires que l'URSS installe à Cuba, tout près des États-Unis.",
    "Kennedy": "Président des États-Unis pendant la crise de Cuba.",
    "Khrouchtchev": "Dirigeant de l'URSS pendant la crise de Cuba.",
    "Spoutnik": "Premier satellite, lancé par l'URSS.",
    "Gagarine": "Soviétique, premier homme dans l'espace.",
    "Armstrong": "Américain, premier homme sur la Lune.",
    "Voice of America": "Radio américaine écoutée jusque dans le bloc de l'Est.",
    "1949": "L'année de la création de l'OTAN.",
    "1955": "L'année de la création du pacte de Varsovie.",
    "1948": "L'année où commence le blocus de Berlin.",
    "1961": "L'année de la construction du mur de Berlin, et du premier homme dans l'espace.",
    "1989": "L'année de la chute du mur de Berlin.",
    "1950": "L'année où commence la guerre de Corée.",
    "1962": "L'année de la crise de Cuba.",
    "1957": "L'année du lancement de Spoutnik.",
    "1969": "L'année du premier homme sur la Lune."
  },
  defis: [
    { a: "capitalisme", b: "communisme", question: "Partie 1 : montre que deux visions du monde s'opposent." },
    { a: "blocus de Berlin", b: "mur de Berlin", question: "Partie 2 : montre que Berlin est un lieu d'affrontement entre les deux blocs." },
    { a: "missiles", b: "Kennedy", question: "Partie 2 : explique pourquoi la crise de Cuba a failli provoquer une guerre nucléaire." },
    { a: "Spoutnik", b: "Armstrong", question: "Partie 3 : montre que la course à l'espace est aussi un affrontement." }
  ],
  poles: [
    { nom: "Des visions du monde en conflit", icone: "🌐", couleur: "#37474f", angle: 178,
      reveler: [ "visions du monde en conflit", "visions du monde", "deux visions du monde", "affrontement idéologique", "idéologique",
        "deux blocs", "division en deux blocs", "la division en deux blocs", "monde bipolaire", "bipolaire", "deux idéologies", "idéologies" ],
      aide: "Le monde est coupé en deux blocs qui ne pensent pas de la même façon : quel adjectif du sujet correspond ?",
      dates: [ "1947", "1945" ],
      mots: [ "guerre froide", "superpuissances|deux superpuissances", "ONU|Organisation des Nations unies" ],
      sousThemes: [
        { nom: "Les États-Unis et leurs alliés", reveler: [ "bloc de l'Ouest", "bloc occidental", "bloc américain", "États-Unis", "camp américain",
            "l'Ouest", "Ouest", "bloc capitaliste", "les États-Unis" ],
          mots: [ "*capitalisme|libéralisme|libéralisme et capitalisme", "*doctrine Truman|Truman|endiguement|politique d'endiguement",
            "*plan Marshall", "*OTAN" ],
          dates: [ "1949" ] },
        { nom: "L'URSS et ses alliés", reveler: [ "bloc de l'Est", "bloc soviétique", "bloc communiste", "URSS", "camp soviétique", "l'Est", "Est",
            "l'URSS" ],
          mots: [ "*communisme", "*doctrine Jdanov|Jdanov", "*pacte de Varsovie" ],
          dates: [ "1955" ] },
        { nom: "L'équilibre de la terreur", reveler: [ "équilibre de la terreur", "terreur nucléaire", "équilibre nucléaire", "dissuasion nucléaire",
            "dissuasion" ],
          mots: [ "*arme nucléaire|armes nucléaires|bombe atomique|nucléaire", "*course aux armements" ] }
      ] },

    { nom: "Des crises entre les deux blocs", icone: "🚀", couleur: "#8f5a2e", angle: 2,
      reveler: [ "crises", "des crises", "les crises", "crises entre les deux blocs", "affrontement militaire", "militaire",
        "crises de la guerre froide" ],
      aide: "Les deux blocs ne se font jamais la guerre directement, mais ils s'opposent lors de plusieurs…",
      dates: [ "1991" ],
      personnes: [ "Gorbatchev|Mikhaïl Gorbatchev" ],
      mots: [ "fin de la guerre froide|fin de l'URSS|éclatement de l'URSS|disparition de l'URSS", "Détente|la Détente", "rideau de fer" ],
      sousThemes: [
        { nom: "Crise de Berlin", reveler: [ "Berlin", "crises de Berlin", "Allemagne et Berlin", "crise en Allemagne", "crise en Allemagne et à Berlin" ],
          evenements: [ "*blocus de Berlin|blocus|blocus de Berlin-Ouest", "*mur de Berlin|construction du mur|construction du mur de Berlin|mur",
            "*chute du mur de Berlin|chute du mur" ],
          mots: [ "pont aérien|ponts aériens", "RFA", "RDA", "Ich bin ein Berliner", "réunification|réunification de l'Allemagne" ],
          dates: [ "1948|1948-1949|juin 1948", "1961|août 1961|12 au 13 août 1961", "1989|9 novembre 1989|novembre 1989" ] },
        { nom: "Guerre de Corée", reveler: [ "Corée", "la Corée", "guerre en Corée" ],
          lieux: [ "*Corée du Nord", "*Corée du Sud" ],
          dates: [ "1950|1950-1953|1950 - 1953" ] },
        { nom: "Crise de Cuba", reveler: [ "Cuba", "crise des missiles", "crise des missiles de Cuba", "crise cubaine" ],
          personnes: [ "*Kennedy|John Fitzgerald Kennedy|John Kennedy", "*Khrouchtchev", "Fidel Castro|Castro" ],
          mots: [ "*missiles|missiles soviétiques|missiles nucléaires", "blocus naval|quarantaine", "téléphone rouge", "risque de guerre nucléaire" ],
          dates: [ "1962|octobre 1962" ] }
      ] },

    { nom: "Un affrontement idéologique et culturel", icone: "🎬", couleur: "#a8201a", angle: 90,
      reveler: [ "affrontement culturel", "culturel", "culture", "idéologique et culturel", "affrontement idéologique et culturel",
        "guerre culturelle", "propagande" ],
      aide: "On s'affronte aussi sans armes : au cinéma, à la radio, dans les stades et dans l'espace. Quel adjectif du sujet correspond ?",
      sousThemes: [
        { nom: "Arts et culture", reveler: [ "arts", "les arts", "arts et la culture", "dans les arts", "les arts et la culture" ],
          mots: [ "*cinéma|films|film", "*BD|bande dessinée|bandes dessinées|comics|Captain America", "littérature populaire|littérature" ] },
        { nom: "Information", reveler: [ "domaine de l'information", "l'information", "médias", "radio", "radios" ],
          mots: [ "*Voice of America|Radio Voice of America", "*Radio Moscou" ] },
        { nom: "Sport", reveler: [ "le sport", "sports", "compétitions sportives" ],
          mots: [ "*Jeux olympiques|JO" ] },
        { nom: "Course à l'espace", reveler: [ "sciences", "les sciences", "espace", "l'espace", "conquête de l'espace", "conquête spatiale" ],
          mots: [ "*Spoutnik", "premier homme dans l'espace", "premier homme sur la Lune|Lune" ],
          personnes: [ "*Gagarine|Youri Gagarine", "*Armstrong|Neil Armstrong", "Valentina Terechkova|Terechkova" ],
          dates: [ "1957", "1961", "1969" ] }
      ] }
  ]
};
