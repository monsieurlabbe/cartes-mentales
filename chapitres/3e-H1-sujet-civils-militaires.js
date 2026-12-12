/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 1
   Sujet : civils et militaires dans la Première Guerre mondiale
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
     1 pôle = 1 partie (titre à trouver) · 1 bulle = 1 idée · *mot = exemple
     dates: [...] dans une bulle = dates à trouver
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H1-sujet-civils-militaires-2",   // changer l'id quand le contenu change : les cartes enregistrées repartent de zéro
  titre: "Civils et militaires dans la guerre",
  sousTitre: "Première Guerre mondiale, 1914-1918",
  fichier: "H1-sujet-civils-militaires",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Décrivez les violences subies par les combattants et les civils au cours de la Première Guerre mondiale. » Autre sujet possible : la mobilisation des civils dans une guerre totale. Retrouve les 3 parties. Dans chaque partie : 2 à 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Les soldats vivent dans des conditions très dures, car ils subissent le froid, la boue et les rats dans les tranchées.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Offensives meurtrières": "De grandes attaques où des centaines de milliers de soldats sont tués ou blessés.",
    "Conditions de vie au front": "Ce que les soldats endurent chaque jour dans les tranchées.",
    "Une guerre moderne et industrielle": "Les armes sont nouvelles et produites en grande quantité dans les usines.",
    "Un bilan très lourd": "Le nombre total de morts et de blessés à la fin de la guerre.",
    "Mobilisation économique": "Toute l'économie travaille pour la guerre.",
    "Effort financier": "Les civils donnent ou prêtent leur argent pour payer la guerre.",
    "Propagande et censure": "L'État contrôle les informations pour que les civils gardent le moral.",
    "Conditions de vie à l'arrière": "Ce que les civils endurent loin du front.",
    "Génocide arménien": "Extermination programmée et systématique de tout un peuple, dans l'Empire ottoman.",
    "Verdun": "Bataille de 300 jours dans le nord-est de la France.",
    "mutineries": "Des soldats épuisés refusent d'obéir et de monter à l'assaut.",
    "artillerie": "Canons et obus : l'arme qui tue le plus pendant cette guerre.",
    "gaz": "Arme chimique : les soldats doivent porter un masque.",
    "gueules cassées": "Surnom des soldats blessés au visage.",
    "munitionnettes": "Femmes qui fabriquent les obus dans les usines.",
    "Renault": "Entreprise française dont les usines produisent des obus et des chars.",
    "emprunts nationaux": "L'État demande aux habitants de lui prêter leur argent.",
    "fausses informations": "Nouvelles inventées ou embellies pour rassurer la population.",
    "pénuries": "Manque de nourriture ou de charbon.",
    "réquisitions": "L'armée prend ce dont elle a besoin chez les habitants.",
    "Empire ottoman": "Empire dirigé depuis l'actuelle Turquie, allié de l'Allemagne.",
    "1916": "L'année de la bataille de Verdun.",
    "1917": "L'année des mutineries chez les « poilus ».",
    "1915": "L'année où commence le génocide arménien."
  },
  defis: [
    { a: "Verdun", b: "artillerie", question: "Partie 1 : montre que les combats sont très meurtriers pour les soldats." },
    { a: "boue", b: "mutineries", question: "Partie 1 : explique pourquoi certains soldats refusent de combattre en 1917." },
    { a: "munitionnettes", b: "emprunts nationaux", question: "Partie 2 : montre que les civils participent à l'effort de guerre." },
    { a: "Empire ottoman", b: "déportation", question: "Partie 3 : montre que les Arméniens sont victimes d'un génocide." }
  ],
  poles: [
    { nom: "Les militaires sur le front", icone: "🪖", couleur: "#37474f", angle: 178,
      reveler: [ "militaires", "les militaires", "soldats", "les soldats", "combattants", "les combattants", "le front", "au front",
        "sur le front", "militaires au front", "soldats au front", "violences subies par les combattants",
        "violences subies par les soldats", "violences subies par les militaires", "violences au front", "poilus" ],
      aide: "Qui subit les violences dans les tranchées, et où se trouvent-ils ?",
      mots: [ "tranchées|tranchée|guerre des tranchées", "poilus|poilu", "violences de masse|violence de masse" ],
      sousThemes: [
        { nom: "Offensives meurtrières", reveler: [ "offensives", "offensive", "batailles meurtrières", "batailles", "grandes batailles", "bataille" ],
          lieux: [ "*Verdun|bataille de Verdun" ],
          mots: [ "300 000 morts|300 000", "400 000 blessés|400 000", "60 millions d'obus" ],
          dates: [ "1916|février 1916|février-décembre 1916|décembre 1916" ] },
        { nom: "Conditions de vie au front", reveler: [ "conditions de vie", "conditions de vie des soldats", "vie au front", "vie dans les tranchées",
            "conditions de vie dans les tranchées", "souffrances", "souffrances des soldats" ],
          mots: [ "*boue", "*froid", "*rats", "*faim", "pluie", "manque de sommeil", "manque d'hygiène|hygiène",
            "souffrances psychologiques", "angoisse|peur", "lassitude|fatigue" ],
          evenements: [ "*mutineries|mutineries de 1917|mutinerie", "Chanson de Craonne" ],
          dates: [ "1917" ] },
        { nom: "Une guerre moderne et industrielle", reveler: [ "guerre moderne", "guerre industrielle", "armes modernes", "nouvelles armes",
            "armes industrielles", "armement", "armes", "armes produites en grande quantité" ],
          mots: [ "*artillerie|canons|canon|obus", "*mitrailleuses|mitrailleuse", "*gaz|gaz de combat|masque à gaz",
            "*chars|char|tanks|Renault FT17", "*avions|avion|aviation", "fusils|fusil", "navires et sous-marins|sous-marins|navires" ] },
        { nom: "Un bilan très lourd", reveler: [ "bilan", "bilan humain", "bilan total", "bilan très lourd", "bilan total très lourd",
            "bilan de la guerre", "morts et blessés" ],
          mots: [ "*9,7 millions de morts|9,7 millions|9 millions de morts|9 millions|environ 9 millions de morts|10 millions de morts|10 millions",
            "*20 millions de blessés|20 millions", "*gueules cassées|gueule cassée" ] }
      ] },

    { nom: "Les civils mobilisés", icone: "🏭", couleur: "#8f5a2e", angle: 2,
      reveler: [ "civils mobilisés", "mobilisation des civils", "mobilisation", "la mobilisation", "mobilisation de l'arrière",
        "guerre totale", "une guerre totale", "les civils à l'arrière mobilisés", "civils à l'arrière" ],
      aide: "À l'arrière, que demande-t-on aux civils pour gagner la guerre ? Pense à la définition de « guerre totale ».",
      mots: [ "guerre totale", "arrière|l'arrière", "effort de guerre|participation à l'effort de guerre",
        "empire colonial|colonies|troupes coloniales" ],
      sousThemes: [
        { nom: "Mobilisation économique", reveler: [ "économie de guerre", "mobilisation de l'économie", "économique", "industrie de guerre",
            "travail à l'arrière" ],
          mots: [ "*munitionnettes|munitionnette|travail des femmes|femmes dans les usines", "*Renault|usines Renault",
            "production industrielle tournée vers l'effort de guerre|usines d'armement|production d'obus|production d'armes",
            "enfants|travail des enfants", "populations venues des colonies|travailleurs coloniaux" ] },
        { nom: "Effort financier", reveler: [ "financer la guerre", "financement de la guerre", "financier", "argent" ],
          mots: [ "*emprunts nationaux|emprunt national|emprunts|emprunt", "*hausse des impôts|impôts" ] },
        { nom: "Propagande et censure", reveler: [ "propagande", "censure", "actions de l'État", "action de l'État",
            "contrôle de l'information", "la propagande et la censure" ],
          mots: [ "*fausses informations|fausses nouvelles|bourrage de crâne", "*soutenir le moral des civils|moral des civils|moral",
            "journaux censurés|presse censurée|Le Canard enchaîné|Canard enchaîné" ] }
      ] },

    { nom: "Les civils victimes de la guerre", icone: "🕯️", couleur: "#a8201a", angle: 90,
      reveler: [ "civils victimes", "victimes", "victimes de la guerre", "violences contre les civils", "violences subies par les civils",
        "les civils victimes", "civils victimes de violences", "civils victimes de la guerre" ],
      aide: "Les civils ne sont pas seulement mobilisés : que subissent-ils aussi ?",
      mots: [ "grippe espagnole", "civils|les civils" ],
      sousThemes: [
        { nom: "Conditions de vie à l'arrière", reveler: [ "vie à l'arrière", "conditions de vie des civils", "vie des civils", "privations",
            "difficultés à l'arrière" ],
          mots: [ "*pénuries|pénurie|rationnement", "*réquisitions|réquisition", "travail forcé|travail forcé dans les territoires occupés",
            "*destructions|villages en ruine|villages détruits", "difficultés d'information et de correspondance|correspondance|lettres" ],
          lieux: [ "Nord de la France" ] },
        { nom: "Génocide arménien", reveler: [ "génocide", "génocide des Arméniens", "Arméniens", "extermination des Arméniens" ],
          lieux: [ "*Empire ottoman", "désert de Syrie" ],
          personnes: [ "Talaat Pacha" ],
          mots: [ "*déportation|déportations|marches de la mort", "*1,2 million de morts|1,2 million|1 million de morts|plus d'un million de morts",
            "camps de concentration", "extermination", "exécutions|arrestations" ],
          dates: [ "1915|avril 1915|1915-1916" ] }
      ] }
  ]
};
