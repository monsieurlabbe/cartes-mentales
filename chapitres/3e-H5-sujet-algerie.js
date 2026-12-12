/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 5
   Sujet : l'indépendance de l'Algérie, obtenue au terme d'une guerre
   ---------------------------------------------------------------------
   Plan, idées et exemples repris du texte modèle du cours (verso de la carte).
   Consigne = la problématique du texte modèle.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H5-sujet-algerie-1",
  titre: "La guerre d'Algérie",
  sousTitre: "1954-1962",
  fichier: "H5-sujet-algerie",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Expliquez pourquoi l'indépendance de l'Algérie n'a été obtenue qu'au terme d'une guerre. » Retrouve les 3 parties du développement. Dans chaque partie : 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Le 1er novembre 1954, le FLN commet une série d'attentats : c'est la Toussaint rouge, le début de la guerre.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Une société inégalitaire": "Les Européens d'Algérie sont plus riches, mieux instruits et mieux soignés que les Algériens musulmans.",
    "Une répression violente": "Les manifestations pour l'indépendance sont durement réprimées par la France.",
    "La montée du nationalisme": "De plus en plus d'Algériens réclament l'indépendance de leur pays.",
    "Le FLN déclenche la guerre": "Le FLN passe à la lutte armée pour obtenir l'indépendance.",
    "La France refuse de négocier": "Pour la France, l'Algérie fait partie de son territoire : pas question de négocier.",
    "Une guerre asymétrique": "Les deux camps n'ont pas les mêmes moyens : guérilla contre une armée moderne.",
    "Torture et attentats": "Les deux camps utilisent des méthodes brutales.",
    "Une crise politique en France": "La guerre divise les Français et fait tomber la IVe République.",
    "L'indépendance": "L'Algérie devient un État indépendant en 1962.",
    "pieds-noirs": "Nom donné aux Européens d'Algérie, environ un million de personnes.",
    "Sétif": "Ville d'Algérie où une manifestation pour l'indépendance est réprimée dans le sang le 8 mai 1945.",
    "FLN": "Front de libération nationale, fondé en 1954 pour obtenir l'indépendance.",
    "Krim Belkacem": "L'un des six chefs historiques qui fondent le FLN.",
    "Toussaint rouge": "Série d'attentats du FLN le 1er novembre 1954 : début de la guerre.",
    "départements français": "Depuis 1848, l'Algérie est divisée en départements, comme la métropole.",
    "ALN": "Armée de libération nationale : la branche armée du FLN.",
    "appelés du contingent": "Jeunes Français qui font leur service militaire et sont envoyés en Algérie.",
    "harkis": "Soldats algériens qui combattent aux côtés de l'armée française.",
    "bataille d'Alger": "En 1957, l'armée française démantèle le FLN à Alger, en utilisant la torture.",
    "de Gaulle": "Revenu au pouvoir en 1958, il finit par accepter l'indépendance.",
    "OAS": "Organisation de l'armée secrète : partisans de l'Algérie française qui commettent des attentats.",
    "accords d'Évian": "Accords signés le 18 mars 1962 qui mettent fin à la guerre.",
    "8 mai 1945": "Date du massacre de Sétif.",
    "1er novembre 1954": "Date de la Toussaint rouge.",
    "1957": "Année de la bataille d'Alger.",
    "1958": "Année du retour au pouvoir du général de Gaulle.",
    "18 mars 1962": "Date de la signature des accords d'Évian.",
    "5 juillet 1962": "Date de la proclamation de l'indépendance de l'Algérie."
  },
  defis: [
    { a: "pieds-noirs", b: "Sétif", question: "Partie 1 : montre que la situation coloniale crée de fortes tensions." },
    { a: "Toussaint rouge", b: "harkis", question: "Partie 2 : explique comment la guerre commence et qui s'affronte." },
    { a: "bataille d'Alger", b: "accords d'Évian", question: "Partie 3 : montre que la guerre est violente avant d'aboutir à l'indépendance." }
  ],
  poles: [
    { nom: "Une situation coloniale source de tensions", icone: "⚖️", couleur: "#37474f", angle: 178,
      reveler: [ "situation coloniale", "tensions", "une colonie inégalitaire", "causes de la guerre", "la situation coloniale",
        "des tensions coloniales", "situation coloniale tendue" ],
      aide: "Avant 1954 : qu'est-ce qui, dans l'Algérie coloniale, provoque le mécontentement des Algériens ?",
      mots: [ "colonie|colonie de peuplement", "Français musulmans|Algériens musulmans|musulmans" ],
      dates: [ "1830" ],
      sousThemes: [
        { nom: "Une société inégalitaire", reveler: [ "inégalités", "société inégalitaire", "injustices", "inégalités entre Européens et musulmans" ],
          mots: [ "*pieds-noirs|Européens d'Algérie|colons", "*terres inégalement réparties|terres agricoles|répartition des terres",
            "*enfants moins scolarisés|scolarisation|école" ] },
        { nom: "Une répression violente", reveler: [ "répression", "manifestations réprimées", "répression française", "massacre" ],
          lieux: [ "*Sétif|massacre de Sétif" ],
          dates: [ "8 mai 1945|mai 1945|1945" ] },
        { nom: "La montée du nationalisme", reveler: [ "nationalisme", "nationalistes", "revendications nationalistes", "radicalisation",
            "échec des réformes" ],
          mots: [ "*FLN|Front de libération nationale" ],
          personnes: [ "*Krim Belkacem|six chefs historiques" ] }
      ] },

    { nom: "Le déclenchement de la guerre", icone: "💥", couleur: "#8f5a2e", angle: 2,
      reveler: [ "déclenchement de la guerre", "début de la guerre", "le début du conflit", "déclenchement du conflit",
        "la guerre commence", "refus du dialogue" ],
      aide: "Comment, et à quelle date, la guerre commence-t-elle ? Qui s'affronte ?",
      mots: [ "guerre d'Algérie" ],
      sousThemes: [
        { nom: "Le FLN déclenche la guerre", reveler: [ "attentats du FLN", "premiers attentats", "lutte armée", "le FLN passe à la lutte armée" ],
          evenements: [ "*Toussaint rouge" ],
          dates: [ "1er novembre 1954|novembre 1954|1954" ] },
        { nom: "La France refuse de négocier", reveler: [ "refus de négocier", "pas de négociation", "Algérie française", "refus de l'indépendance",
            "la France refuse l'indépendance" ],
          mots: [ "*départements français|trois départements|partie de la France|territoire français", "colons opposés aux réformes" ] },
        { nom: "Une guerre asymétrique", reveler: [ "guerre asymétrique", "guérilla", "deux armées inégales", "asymétrique" ],
          mots: [ "*ALN|Armée de libération nationale", "*appelés du contingent|appelés|contingent", "*harkis|harki", "militaires professionnels" ] }
      ] },

    { nom: "Une guerre longue et violente jusqu'à l'indépendance", icone: "🕊️", couleur: "#a8201a", angle: 90,
      reveler: [ "guerre longue et violente", "une guerre violente", "longue guerre", "vers l'indépendance", "fin de la guerre",
        "une guerre longue", "violence de la guerre" ],
      aide: "La guerre dure 8 ans : quelles violences, quelles conséquences en France, et comment se termine-t-elle ?",
      mots: [ "300 000 à 500 000 morts|400 000 morts|bilan humain" ],
      sousThemes: [
        { nom: "Torture et attentats", reveler: [ "torture", "méthodes brutales", "atrocités", "violences des deux camps", "attentats" ],
          evenements: [ "*bataille d'Alger" ],
          mots: [ "bombardements de villages" ],
          dates: [ "1957" ] },
        { nom: "Une crise politique en France", reveler: [ "crise politique", "division des Français", "société française divisée", "opinion divisée",
            "retour de de Gaulle", "crise de 1958" ],
          personnes: [ "*de Gaulle|général de Gaulle|Charles de Gaulle" ],
          mots: [ "*OAS|Organisation de l'armée secrète", "fin de la IVe République" ],
          dates: [ "1958" ] },
        { nom: "L'indépendance", reveler: [ "indépendance", "indépendance de l'Algérie", "l'Algérie devient indépendante" ],
          mots: [ "*accords d'Évian|accords d'Evian|Évian", "*exode des pieds-noirs|départ des pieds-noirs|rapatriés", "référendum" ],
          dates: [ "18 mars 1962|mars 1962", "5 juillet 1962|juillet 1962|1962" ] }
      ] }
  ]
};
