/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 9
   Sujet : la Ve République, de la République gaullienne à l'alternance et à la cohabitation
   ---------------------------------------------------------------------
   Parties II et III de la carte mentale du cours et de sa banque de mots
   (la partie I, 1944-1946, est dans la carte « Refonder la République »).
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H9-sujet-ve-republique-1",
  titre: "La Ve République",
  sousTitre: "1958 – années 1980",
  fichier: "H9-sujet-ve-republique",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que la Ve République, fondée par le général de Gaulle, connaît ensuite l'alternance et la cohabitation. » Retrouve les 3 parties du développement. Dans chaque partie : 2 ou 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "En 1981, l'élection de François Mitterrand, premier président de gauche de la Ve République, est une alternance.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Le retour de de Gaulle": "La guerre d'Algérie provoque une crise : de Gaulle est rappelé au pouvoir.",
    "Une nouvelle Constitution": "La Constitution de 1958 renforce le pouvoir du président.",
    "L'élection du président au suffrage universel direct": "Depuis la réforme de 1962, les citoyens élisent directement le président.",
    "La contestation de mai 1968": "Étudiants et ouvriers manifestent et font grève contre la société et le pouvoir gaulliste.",
    "Le départ de de Gaulle": "De Gaulle démissionne après avoir perdu un référendum.",
    "Des présidents de droite": "Après de Gaulle, la droite garde la présidence jusqu'en 1981.",
    "L'alternance": "Passage du pouvoir d'un camp politique à l'autre (de la droite à la gauche).",
    "La cohabitation": "Le président et la majorité de l'Assemblée nationale sont de bords politiques opposés.",
    "crise en Algérie": "En mai 1958, la guerre d'Algérie provoque une crise grave qui fait tomber la IVe République.",
    "président du Conseil": "Chef du gouvernement sous la IVe République : de Gaulle l'est le 1er juin 1958.",
    "régime semi-présidentiel": "Régime où le président a beaucoup de pouvoir, mais où le gouvernement reste responsable devant le Parlement.",
    "référendum de 1962": "Vote par lequel les Français acceptent l'élection du président au suffrage universel direct.",
    "élection de 1965": "Première élection présidentielle au suffrage universel direct : de Gaulle est réélu.",
    "grèves": "En mai-juin 1968, des millions de salariés cessent le travail.",
    "référendum de 1969": "De Gaulle le perd et démissionne.",
    "Pompidou": "Président de la République de 1969 à 1974.",
    "Giscard d'Estaing": "Président de 1974 à 1981 : majorité à 18 ans, loi Veil.",
    "Mitterrand": "Premier président de gauche de la Ve République, élu en 1981.",
    "abolition de la peine de mort": "Loi de 1981 défendue par Robert Badinter.",
    "Chirac": "Premier ministre de droite de 1986 à 1988, sous la présidence de Mitterrand.",
    "1er juin 1958": "Date de l'investiture de De Gaulle comme président du Conseil.",
    "octobre 1958": "Date de l'adoption de la Constitution de la Ve République.",
    "1962": "Année de la réforme de l'élection du président.",
    "1968": "Année de la crise de mai 68.",
    "1969": "Année de la démission de De Gaulle.",
    "1981": "Année de l'élection de François Mitterrand.",
    "1986": "Année de la première cohabitation."
  },
  defis: [
    { a: "crise en Algérie", b: "régime semi-présidentiel", question: "Partie 1 : explique comment et pourquoi de Gaulle fonde la Ve République." },
    { a: "grèves", b: "référendum de 1969", question: "Partie 2 : montre que de Gaulle est contesté à la fin des années 1960." },
    { a: "Mitterrand", b: "Chirac", question: "Partie 3 : montre que la Ve République s'adapte à l'alternance et à la cohabitation." }
  ],
  poles: [
    { nom: "De Gaulle fonde la Ve République", icone: "🏛️", couleur: "#37474f", angle: 178,
      reveler: [ "fondation de la Ve République", "naissance de la Ve République", "de Gaulle fonde la Ve République", "de Gaulle et la Ve République",
        "la République gaullienne", "une nouvelle République" ],
      aide: "En 1958, qui revient au pouvoir et quel nouveau régime met-il en place ?",
      personnes: [ "de Gaulle|Charles de Gaulle|général de Gaulle" ],
      mots: [ "Ve République|Vème République|Cinquième République" ],
      sousThemes: [
        { nom: "Le retour de de Gaulle", reveler: [ "retour de de Gaulle", "retour au pouvoir", "de Gaulle revient au pouvoir", "de Gaulle rappelé" ],
          mots: [ "*crise en Algérie|guerre d'Algérie|crise algérienne|résoudre la crise en Algérie", "*président du Conseil" ],
          dates: [ "1er juin 1958|juin 1958|1958" ] },
        { nom: "Une nouvelle Constitution", reveler: [ "constitution", "nouvelle constitution", "constitution de 1958", "constitution de la Ve République" ],
          mots: [ "*régime semi-présidentiel|semi-présidentiel", "*président plus puissant|le président a plus de pouvoir|pouvoir du président renforcé",
            "Premier ministre", "Parlement" ],
          dates: [ "octobre 1958" ] },
        { nom: "L'élection du président au suffrage universel direct", reveler: [ "suffrage universel direct", "élection au suffrage universel",
            "élection du président au suffrage universel", "réforme de 1962", "élection du président" ],
          mots: [ "*référendum de 1962|référendum", "*élection de 1965|élu en 1965|élection présidentielle de 1965" ],
          dates: [ "1962" ] }
      ] },

    { nom: "De Gaulle contesté", icone: "📢", couleur: "#8f5a2e", angle: 2,
      reveler: [ "de Gaulle contesté", "la contestation", "contestation de de Gaulle", "de Gaulle et les Français", "la fin de la République gaullienne",
        "fin du pouvoir de de Gaulle" ],
      aide: "À la fin des années 1960, une partie des Français s'oppose au général : comment cela se termine-t-il ?",
      sousThemes: [
        { nom: "La contestation de mai 1968", reveler: [ "mai 68", "mai 1968", "révolte de mai 1968", "crise de mai 68", "contestation de mai 68" ],
          mots: [ "*grèves|grève générale|grève", "*manifestations étudiantes|étudiants|barricades" ],
          dates: [ "1968" ] },
        { nom: "Le départ de de Gaulle", reveler: [ "démission de de Gaulle", "départ de de Gaulle", "de Gaulle démissionne", "de Gaulle quitte le pouvoir" ],
          mots: [ "*référendum de 1969|référendum perdu|échec au référendum" ],
          dates: [ "1969" ] }
      ] },

    { nom: "La Ve République après de Gaulle", icone: "🔁", couleur: "#a8201a", angle: 90,
      reveler: [ "après de Gaulle", "la Ve République après de Gaulle", "alternance et cohabitation", "une République qui s'adapte",
        "1969 – années 1980" ],
      aide: "Après 1969, la droite, puis la gauche gouvernent. Comment la Ve République s'adapte-t-elle ?",
      sousThemes: [
        { nom: "Des présidents de droite", reveler: [ "présidents de droite", "la droite au pouvoir", "droite" ],
          personnes: [ "*Pompidou|Georges Pompidou", "*Giscard d'Estaing|Valéry Giscard d'Estaing|Giscard" ],
          mots: [ "majorité à 18 ans|abaissement de la majorité à 18 ans", "loi Veil" ] },
        { nom: "L'alternance", reveler: [ "alternance", "alternance politique", "la gauche au pouvoir", "premier président de gauche" ],
          personnes: [ "*Mitterrand|François Mitterrand" ],
          mots: [ "*abolition de la peine de mort|peine de mort", "*nationalisations", "*décentralisation|lois de décentralisation",
            "SMIC|augmentation du SMIC", "39 heures|39 h" ],
          dates: [ "1981|mai 1981" ] },
        { nom: "La cohabitation", reveler: [ "cohabitation", "première cohabitation", "président et Assemblée opposés",
            "président et Assemblée nationale de bords opposés" ],
          personnes: [ "*Chirac|Jacques Chirac" ],
          mots: [ "*Premier ministre de droite|majorité de droite à l'Assemblée" ],
          dates: [ "1986|1986-1988" ] }
      ] }
  ]
};
