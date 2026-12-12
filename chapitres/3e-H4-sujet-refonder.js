/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 4 (partie 1944-1947)
   Sujet : refonder la République et la démocratie (1944-1947)
   ---------------------------------------------------------------------
   Parties, idées et exemples repris du verso de la carte mentale du chapitre 4.
   Corrigé par rapport au cours : Air France existe depuis 1933 (nationalisée en 1945) ;
   de Gaulle démissionne en janvier 1946, avant la Constitution d'octobre 1946.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H4-sujet-refonder-1",
  titre: "Refonder la République",
  sousTitre: "France, 1944-1947",
  fichier: "H4-sujet-refonder",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez qu'entre 1944 et 1947, la France rétablit la démocratie et refonde la République. » Retrouve les 3 parties du développement. Dans chaque partie : 2 ou 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "En 1945, la Sécurité sociale est créée : elle rembourse les dépenses de santé et finance les retraites.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Un gouvernement provisoire": "Gouvernement chargé de diriger la France libérée en attendant une nouvelle Constitution.",
    "Retour des libertés": "Les libertés supprimées par le régime de Vichy sont rétablies.",
    "Droit de vote des femmes": "Les femmes obtiennent le droit de voter et d'être élues.",
    "Sécurité sociale": "Système qui protège les salariés contre la maladie, les accidents du travail et la vieillesse.",
    "Nationalisations": "Passage d'une entreprise du secteur privé au secteur public.",
    "Une nouvelle Constitution": "Texte qui fixe l'organisation des pouvoirs de la nouvelle République.",
    "Le départ de de Gaulle": "De Gaulle quitte le pouvoir, car il refuse une République où les partis dominent.",
    "GPRF": "Gouvernement provisoire de la République française, dirigé par le général de Gaulle.",
    "pluralisme politique": "Plusieurs partis politiques peuvent exister et se présenter aux élections.",
    "syndicats": "Organisations qui défendent les salariés, de nouveau autorisées.",
    "élections municipales de 1945": "Premières élections où les Françaises votent.",
    "retraites": "Somme versée chaque mois aux personnes âgées qui ne travaillent plus.",
    "EDF": "Électricité de France, entreprise nationalisée en 1946.",
    "Renault": "Entreprise nationalisée en 1945 pour punir Louis Renault de sa collaboration.",
    "Air France": "Compagnie aérienne créée en 1933 et nationalisée en 1945.",
    "référendum": "Vote où les citoyens répondent par oui ou par non à une question.",
    "IVe République": "Régime politique de la France de 1946 à 1958.",
    "programme du CNR": "Programme adopté par la Résistance en mars 1944 : il prévoit les grandes réformes de la Libération.",
    "État-providence": "État qui protège la population contre les risques de la vie (maladie, vieillesse…).",
    "RPF": "Rassemblement du peuple français : parti fondé par de Gaulle en 1947.",
    "21 avril 1944": "Date de l'ordonnance qui donne le droit de vote aux femmes.",
    "octobre 1945": "Date de la création de la Sécurité sociale.",
    "janvier 1946": "Date de la démission du général de Gaulle.",
    "octobre 1946": "Date de l'adoption de la Constitution de la IVe République."
  },
  defis: [
    { a: "GPRF", b: "pluralisme politique", question: "Partie 1 : montre que la démocratie est rétablie à la Libération." },
    { a: "retraites", b: "Renault", question: "Partie 2 : montre que les réformes de la Libération transforment la société et l'économie." },
    { a: "référendum", b: "RPF", question: "Partie 3 : explique comment naît la IVe République et pourquoi de Gaulle s'y oppose." }
  ],
  poles: [
    { nom: "Le retour à la démocratie", icone: "🗳️", couleur: "#37474f", angle: 178,
      reveler: [ "retour à la démocratie", "rétablir la démocratie", "rétablissement de la démocratie", "restaurer la démocratie",
        "retour de la démocratie", "la démocratie rétablie" ],
      aide: "À la Libération, le régime de Vichy disparaît. Quel type de régime est rétabli ?",
      mots: [ "Libération", "fin du régime de Vichy|fin de Vichy" ],
      sousThemes: [
        { nom: "Un gouvernement provisoire", reveler: [ "gouvernement provisoire", "nouveau gouvernement", "gouvernement de la Libération" ],
          mots: [ "*GPRF|Gouvernement provisoire de la République française" ],
          personnes: [ "*de Gaulle|général de Gaulle|Charles de Gaulle" ],
          dates: [ "juin 1944|3 juin 1944" ] },
        { nom: "Retour des libertés", reveler: [ "libertés", "libertés rétablies", "rétablissement des libertés", "libertés fondamentales",
            "retour des libertés fondamentales" ],
          mots: [ "*pluralisme politique|partis politiques|pluralisme", "*syndicats|syndicat|liberté syndicale", "*liberté de la presse|presse libre" ] },
        { nom: "Droit de vote des femmes", reveler: [ "vote des femmes", "suffrage universel", "suffrage féminin", "les femmes votent",
            "droit de vote aux femmes", "suffrage universel étendu aux femmes" ],
          mots: [ "*élections municipales de 1945|municipales de 1945|premier vote des femmes", "*éligibles|droit d'être élues" ],
          dates: [ "21 avril 1944|avril 1944|1944" ] }
      ] },

    { nom: "Les grandes réformes du programme du CNR", icone: "🏥", couleur: "#8f5a2e", angle: 2,
      reveler: [ "réformes", "grandes réformes", "programme du CNR", "réformes du CNR", "réformes de la Libération",
        "réformes sociales et économiques", "réformes économiques et sociales" ],
      aide: "La Résistance avait préparé un programme pour la France libérée : quelles transformations met-il en œuvre ?",
      mots: [ "État-providence|Etat providence|État providence", "CNR|Conseil national de la Résistance" ],
      sousThemes: [
        { nom: "Sécurité sociale", reveler: [ "la Sécurité sociale", "création de la Sécurité sociale", "protection sociale" ],
          mots: [ "*remboursement des dépenses de santé|dépenses de santé|soins remboursés", "*retraites|retraite",
            "financée par les salariés et les employeurs|cotisations" ],
          dates: [ "octobre 1945|1945" ] },
        { nom: "Nationalisations", reveler: [ "nationalisation", "nationaliser", "entreprises nationalisées", "secteur public" ],
          mots: [ "*EDF|Électricité de France", "*GDF|Gaz de France", "*Renault", "*Air France", "énergie", "transports" ] }
      ] },

    { nom: "Une nouvelle République", icone: "🏛️", couleur: "#a8201a", angle: 90,
      reveler: [ "nouvelle République", "IVe République", "quatrième République", "naissance de la IVe République",
        "la IVe République", "fondation de la IVe République" ],
      aide: "Après la IIIe République et le régime de Vichy, quelle République est fondée en 1946 ?",
      sousThemes: [
        { nom: "Une nouvelle Constitution", reveler: [ "constitution", "nouvelle constitution", "constitution de 1946", "constitution de la IVe République" ],
          mots: [ "*référendum|adoptée par référendum", "*régime parlementaire|pouvoir au Parlement|Assemblée nationale" ],
          dates: [ "octobre 1946|1946" ] },
        { nom: "Le départ de de Gaulle", reveler: [ "démission de de Gaulle", "de Gaulle démissionne", "départ du général de Gaulle",
            "de Gaulle quitte le pouvoir", "de Gaulle se retire" ],
          mots: [ "*RPF|Rassemblement du peuple français", "*opposé au régime des partis|refuse le régime des partis|contre les partis" ],
          dates: [ "janvier 1946" ] }
      ] }
  ]
};
