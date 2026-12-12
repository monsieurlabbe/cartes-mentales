/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 2
   Sujet : les caractéristiques de l'URSS de Staline
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours
   (mêmes trois blocs que pour l'Allemagne nazie).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H2-sujet-urss-1",
  titre: "L'URSS de Staline",
  sousTitre: "URSS, 1924-1939",
  fichier: "H2-sujet-urss-staline",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Présentez les principales caractéristiques du régime mis en place par Staline en URSS. Vous illustrerez chaque caractéristique par un exemple. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Staline fait régner la terreur grâce à sa police politique, le NKVD, car il veut éliminer tous ses opposants.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Un seul chef": "Une seule personne dirige le pays et décide de tout.",
    "Arrivée au pouvoir": "La façon dont Staline devient le dirigeant de l'URSS.",
    "Élimination des oppositions": "Tous ceux qui pourraient s'opposer au chef sont interdits ou éliminés.",
    "Police politique": "Police chargée de surveiller et d'arrêter ceux qui s'opposent au régime.",
    "Embrigadement de la jeunesse": "Les enfants et les adolescents sont enrôlés dans une organisation qui leur apprend à obéir au régime.",
    "Propagande et culte de la personnalité": "Les médias sont contrôlés pour faire accepter les idées du régime et faire admirer le chef.",
    "Camps de travail": "Lieux où le régime enferme ses opposants et les force à travailler.",
    "Une société sans classes": "Le but du communisme : plus de riches ni de pauvres, plus de patrons ni d'ouvriers.",
    "Collectivisation des terres": "Les terres des paysans sont regroupées de force dans de grandes fermes.",
    "Étatisation de l'économie": "C'est l'État qui possède les usines et qui décide de ce qu'on produit.",
    "Staline": "Dirigeant de l'URSS après la mort de Lénine.",
    "mort de Lénine": "Événement qui permet à Staline de prendre la tête de l'URSS.",
    "PCUS": "Le parti communiste, seul parti autorisé en URSS.",
    "Trotski": "Rival de Staline, chassé d'URSS.",
    "procès de Moscou": "Procès truqués où d'anciens dirigeants communistes sont condamnés à mort.",
    "NKVD": "La police politique de Staline, qui arrête et fait disparaître les opposants.",
    "Grande Terreur": "Vague d'arrestations et d'exécutions en URSS.",
    "Pionniers et Komsomol": "Organisations qui encadrent les enfants et les jeunes Soviétiques.",
    "Petit père des peuples": "Surnom donné à Staline par la propagande.",
    "Goulag": "Système des camps de travail forcé en URSS.",
    "suppression des classes sociales": "Faire disparaître les différences entre riches et pauvres.",
    "abolition de la propriété privée": "Plus personne ne possède de terres, d'usines ou de commerces.",
    "kolkhoze": "Grande ferme collective où les paysans travaillent ensemble.",
    "plans quinquennaux": "Programmes de 5 ans fixés par l'État pour développer l'industrie.",
    "1924": "L'année de la mort de Lénine.",
    "1936-1938": "Les années des procès de Moscou.",
    "1937-1938": "Les années de la Grande Terreur.",
    "1929": "L'année où commence la collectivisation des terres."
  },
  defis: [
    { a: "Staline", b: "procès de Moscou", question: "Partie 1 : explique comment Staline élimine ses rivaux." },
    { a: "NKVD", b: "Goulag", question: "Partie 2 : montre que Staline fait régner la terreur." },
    { a: "kolkhoze", b: "plans quinquennaux", question: "Partie 3 : explique comment Staline impose le communisme dans l'économie." }
  ],
  poles: [
    { nom: "Mise en place d'une dictature", icone: "👤", couleur: "#37474f", angle: 178,
      reveler: [ "dictature", "une dictature", "la dictature", "installation de la dictature", "Staline installe une dictature",
        "Staline met en place une dictature", "dictature de Staline", "dictature stalinienne" ],
      aide: "Quel type de régime Staline met-il en place ? C'est le contraire d'une démocratie.",
      personnes: [ "Lénine" ],
      mots: [ "dictature|dictature stalinienne", "URSS|Union soviétique|Union des républiques socialistes soviétiques",
        "faucille et marteau|faucille|marteau", "drapeau rouge|étoile rouge" ],
      sousThemes: [
        { nom: "Un seul chef", reveler: [ "chef", "un chef", "chef unique", "le dictateur", "dictateur", "un seul chef : le dictateur" ],
          personnes: [ "*Staline|Joseph Staline" ] },
        { nom: "Arrivée au pouvoir", reveler: [ "prise du pouvoir", "Staline arrive au pouvoir", "Staline prend le pouvoir", "accession au pouvoir" ],
          evenements: [ "*mort de Lénine|succède à Lénine|succession de Lénine|Staline succède à Lénine" ],
          dates: [ "1924" ] },
        { nom: "Élimination des oppositions", reveler: [ "élimination des opposants", "éliminer les opposants", "éliminer les oppositions",
            "plus d'opposition", "opposition", "oppositions", "opposants", "écarte ses rivaux", "rivaux" ],
          mots: [ "*PCUS|parti communiste|parti communiste d'Union soviétique|parti unique|un seul parti|1 seul parti|1 seul parti politique" ],
          personnes: [ "*Trotski|Trotsky|Léon Trotski|exil de Trotski" ],
          evenements: [ "*procès de Moscou|procès" ],
          dates: [ "1936-1938|1936 - 1938|1936 à 1938|1936" ] }
      ] },

    { nom: "Un régime fondé sur la terreur et l'embrigadement", icone: "👁️", couleur: "#8f5a2e", angle: 2,
      reveler: [ "terreur", "embrigadement", "terreur et embrigadement", "la terreur et l'embrigadement", "régime de terreur",
        "contrôle de la société", "contrôler la société", "société contrôlée", "soumission de la société", "soumission et obéissance",
        "soumission et obéissance de la société", "obéissance de la société", "société embrigadée" ],
      aide: "Par quels moyens le régime obtient-il la soumission et l'obéissance de la société ? Il y en a deux : la peur et…",
      mots: [ "terreur", "embrigadement|endoctrinement", "censure" ],
      sousThemes: [
        { nom: "Police politique", reveler: [ "surveillance et terreur", "surveillance", "police secrète", "police" ],
          mots: [ "*NKVD|OGPU|OGPU puis NKVD|Guépéou|GPU" ],
          evenements: [ "*Grande Terreur|grandes purges|purges" ],
          dates: [ "1937-1938|1937 - 1938|1937 à 1938|1937|1938" ] },
        { nom: "Embrigadement de la jeunesse", reveler: [ "embrigadement des jeunes", "jeunesse embrigadée", "endoctrinement de la jeunesse",
            "endoctrinement des jeunes", "contrôle de la jeunesse" ],
          mots: [ "*Pionniers et Komsomol|Pionniers|Komsomol|Jeunesses communistes" ] },
        { nom: "Propagande et culte de la personnalité", reveler: [ "propagande", "la propagande", "culte de la personnalité", "culte du chef",
            "médias contrôlés", "contrôle des médias" ],
          mots: [ "*Petit père des peuples", "portraits de Staline|statues de Staline|affiches|affiches soviétiques" ] },
        { nom: "Camps de travail", reveler: [ "camps", "camp de travail", "les camps", "camps de travail forcé" ],
          mots: [ "*Goulag|goulags", "travaux forcés|travail forcé", "déportés|déportation" ],
          lieux: [ "Sibérie" ] }
      ] },

    { nom: "Un projet de société : imposer le communisme", icone: "🚜", couleur: "#a8201a", angle: 90,
      reveler: [ "imposer le communisme", "projet de société", "un projet de société", "communisme", "le communisme",
        "société communiste", "projet communiste", "idéologie communiste", "idéologie" ],
      aide: "Quelle société Staline veut-il construire ? Elle porte le nom de son idéologie.",
      mots: [ "communisme|communiste|idéologie communiste", "ouvriers", "paysans", "Karl Marx|Marx|marxisme" ],
      sousThemes: [
        { nom: "Une société sans classes", reveler: [ "société sans classes", "société égalitaire", "égalité", "plus de classes sociales",
            "société sans riches ni pauvres" ],
          mots: [ "*suppression des classes sociales|classes sociales", "*abolition de la propriété privée|propriété privée|fin de la propriété privée" ] },
        { nom: "Collectivisation des terres", reveler: [ "collectivisation", "collectivisation de l'agriculture", "terres collectivisées",
            "collectiviser les terres" ],
          mots: [ "*kolkhoze|kolkhozes", "sovkhoze|sovkhozes", "koulak|koulaks|dékoulakisation", "famine|famine en Ukraine" ],
          dates: [ "1929" ] },
        { nom: "Étatisation de l'économie", reveler: [ "économie étatisée", "économie dirigée par l'État", "planification", "économie planifiée",
            "l'État dirige l'économie" ],
          mots: [ "*plans quinquennaux|plan quinquennal|plans de 5 ans|plan de 5 ans", "*industrie lourde|priorité à l'industrie lourde|industrialisation",
            "Stakhanov|stakhanovisme" ] }
      ] }
  ]
};
