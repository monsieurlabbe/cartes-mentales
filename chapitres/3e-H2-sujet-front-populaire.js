/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 2
   Sujet : la France face aux crises des années 1930, le Front populaire
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H2-sujet-front-populaire-1",
  titre: "La France des années 1930",
  sousTitre: "La crise et le Front populaire",
  fichier: "H2-sujet-front-populaire",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez comment la France fait face aux crises des années 1930 : décrivez l'arrivée au pouvoir du Front populaire et ses grandes mesures. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Le Front populaire améliore la vie des salariés, car il crée deux semaines de congés payés.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "allemagne": null, "italie": null },
  definitions: {
    "Crise économique": "Les usines ferment, la production recule.",
    "Crise sociale": "Les conditions de vie de la population se dégradent.",
    "Crise internationale": "Ce qui se passe au même moment chez les voisins de la France.",
    "Crise politique": "Les gouvernements sont instables et la République est contestée.",
    "Union de trois partis de gauche": "Une alliance pour défendre la République et les travailleurs.",
    "Victoire aux élections": "Le moment où l'alliance de gauche obtient la majorité des députés.",
    "Mouvement de grèves": "Les ouvriers arrêtent le travail pour obtenir les réformes promises.",
    "Président du Conseil": "Nom du chef du gouvernement sous la IIIe République.",
    "Accords de Matignon": "Accords signés entre le gouvernement, les patrons et les syndicats.",
    "Lois sociales": "Lois votées pour améliorer la vie des travailleurs.",
    "Fin du Front populaire": "Les difficultés et les divisions font éclater l'alliance.",
    "krach boursier": "Effondrement de la Bourse de New York, à l'origine de la crise.",
    "chômage": "De plus en plus de personnes n'ont plus de travail.",
    "ligues d'extrême droite": "Groupes violents, hostiles à la République, qui manifestent à Paris.",
    "antiparlementarisme": "Rejet du Parlement et des députés.",
    "SFIO": "Le parti socialiste de Léon Blum.",
    "Parti radical": "Le parti d'Édouard Daladier.",
    "PCF": "Le parti communiste de Maurice Thorez.",
    "grèves joyeuses": "Nom donné aux grèves de 1936, dans une ambiance de fête.",
    "Léon Blum": "Chef de la SFIO, premier président du Conseil socialiste.",
    "congés payés": "Deux semaines de vacances pendant lesquelles le salaire est versé.",
    "semaine de 40 heures": "Durée maximale de travail par semaine, au lieu de 48 heures.",
    "conventions collectives": "Accords qui fixent les règles de travail dans une profession.",
    "1929": "L'année du krach boursier de Wall Street.",
    "6 février 1934": "Jour de la manifestation des ligues d'extrême droite à Paris.",
    "mai 1936": "Le mois de la victoire du Front populaire aux élections.",
    "juin 1936": "Le mois des grèves et des accords de Matignon.",
    "1937": "L'année de la démission de Léon Blum.",
    "1938": "L'année de la fin du Front populaire."
  },
  defis: [
    { a: "chômage", b: "ligues d'extrême droite", question: "Partie 1 : montre que la France traverse plusieurs crises dans les années 1930." },
    { a: "SFIO", b: "Léon Blum", question: "Partie 2 : explique comment le Front populaire arrive au pouvoir." },
    { a: "congés payés", b: "semaine de 40 heures", question: "Partie 3 : montre que le Front populaire améliore la vie des travailleurs." }
  ],
  poles: [
    { nom: "Le contexte : la France en crise", icone: "📉", couleur: "#37474f", angle: 178,
      reveler: [ "contexte", "le contexte", "crise", "crises", "les crises", "la France en crise", "France en crise",
        "la crise des années 1930", "démocratie en crise", "une démocratie fragilisée", "démocratie fragilisée" ],
      aide: "Dans quelle situation se trouve la France au début des années 1930 ? Un mot revient quatre fois sur ta carte.",
      mots: [ "IIIe République|Troisième République|République", "démocratie", "années 1930" ],
      sousThemes: [
        { nom: "Crise économique", reveler: [ "économique", "crise de 1929", "grande dépression" ],
          mots: [ "*krach boursier|krach boursier de Wall Street|krach de Wall Street|krach|Wall Street|jeudi noir", "*chômage|chômeurs",
            "ralentissement industriel|faillites|faillite", "baisse du pouvoir d'achat|pouvoir d'achat", "États-Unis" ],
          dates: [ "1929|octobre 1929" ] },
        { nom: "Crise sociale", reveler: [ "sociale" ],
          mots: [ "*misère|pauvreté", "mécontentement|mécontentement social", "soupes populaires|soupe populaire" ] },
        { nom: "Crise internationale", reveler: [ "internationale", "montée des dictatures", "dictatures en Europe", "dictatures" ],
          personnes: [ "*Hitler", "*Mussolini" ],
          mots: [ "fascisme", "nazisme", "Allemagne nazie|Allemagne", "Italie fasciste|Italie" ] },
        { nom: "Crise politique", reveler: [ "politique", "instabilité politique", "crise de la démocratie" ],
          mots: [ "*ligues d'extrême droite|ligues|manifestation des ligues|manifestations des ligues d'extrême droite|extrême droite",
            "*antiparlementarisme", "instabilité gouvernementale|gouvernements instables" ],
          dates: [ "6 février 1934|février 1934|1934" ] }
      ] },

    { nom: "L'arrivée du Front populaire au pouvoir", icone: "🤝", couleur: "#8f5a2e", angle: 2,
      reveler: [ "Front populaire", "le Front populaire", "arrivée du Front populaire", "l'arrivée du Front populaire",
        "arrivée au pouvoir du Front populaire", "victoire du Front populaire", "le Front populaire au pouvoir" ],
      aide: "Quelle alliance de gauche arrive au pouvoir en 1936 ?",
      personnes: [ "Daladier|Édouard Daladier", "Thorez|Maurice Thorez" ],
      mots: [ "Front populaire", "gauche|partis de gauche", "lutte contre le fascisme|antifascisme", "Pain, paix, liberté|pain paix liberté" ],
      sousThemes: [
        { nom: "Union de trois partis de gauche", reveler: [ "union de la gauche", "trois partis de gauche", "alliance de gauche",
            "coalition de gauche", "union des gauches", "trois partis", "union" ],
          mots: [ "*SFIO|socialistes|parti socialiste", "*Parti radical|radicaux", "*PCF|parti communiste français|communistes|parti communiste" ] },
        { nom: "Victoire aux élections", reveler: [ "élections", "victoire électorale", "victoire aux élections législatives",
            "le Front populaire gagne les élections", "victoire" ],
          mots: [ "*élections législatives|élections de 1936", "Chambre des députés|majorité à la Chambre des députés" ],
          dates: [ "mai 1936|1936" ] },
        { nom: "Mouvement de grèves", reveler: [ "grèves", "grève", "les grèves", "grèves ouvrières", "immense mouvement de grèves" ],
          mots: [ "*grèves joyeuses", "*occupation des usines|occupations d'usines|usines occupées|les ouvriers occupent les usines" ],
          dates: [ "juin 1936" ] },
        { nom: "Président du Conseil", reveler: [ "chef du gouvernement", "président du Conseil socialiste", "gouvernement" ],
          personnes: [ "*Léon Blum|Blum" ] }
      ] },

    { nom: "Grandes mesures et fin", icone: "📜", couleur: "#a8201a", angle: 90,
      reveler: [ "grandes mesures", "mesures", "les mesures", "réformes", "grandes réformes", "les réformes du Front populaire",
        "mesures et fin", "mesures du Front populaire", "bilan du Front populaire" ],
      aide: "Que fait le Front populaire une fois au pouvoir… et comment cela se termine-t-il ?",
      mots: [ "nationalisations|nationalisation", "SNCF", "culture et loisirs|loisirs|culture" ],
      sousThemes: [
        { nom: "Accords de Matignon", reveler: [ "Matignon", "accords Matignon", "les accords de Matignon" ],
          mots: [ "*hausse des salaires|hausses salariales|augmentation des salaires", "*conventions collectives|convention collective",
            "*reconnaissance des syndicats|syndicats|droit syndical", "délégués du personnel|délégué du personnel", "CGT", "patronat" ],
          dates: [ "7 juin 1936|juin 1936|1936" ] },
        { nom: "Lois sociales", reveler: [ "réformes sociales", "avancées sociales", "mesures sociales", "lois" ],
          mots: [ "*congés payés|2 semaines de congés payés|deux semaines de congés payés|15 jours de congés payés",
            "*semaine de 40 heures|40 heures|40h|semaine de 40h|semaine de 40 h" ] },
        { nom: "Fin du Front populaire", reveler: [ "fin", "la fin", "échec du Front populaire", "échec" ],
          mots: [ "*démission de Blum|démission de Léon Blum", "difficultés économiques", "divisions|divisions de la gauche|oppositions" ],
          dates: [ "1937|juin 1937", "1938|avril 1938" ] }
      ] }
  ]
};
