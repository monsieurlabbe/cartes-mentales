/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 5
   Sujet : la décolonisation et l'émergence du tiers-monde
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (I, II, III)
   et de sa banque de mots. « Angleterre » remplacé par « Royaume-Uni ».
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H5-sujet-decolonisation-1",
  titre: "La décolonisation",
  sousTitre: "Asie et Afrique, 1945-1965",
  fichier: "H5-sujet-decolonisation",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Expliquez comment les colonies d'Asie et d'Afrique accèdent à l'indépendance après 1945, puis comment les nouveaux États s'affirment sur la scène internationale. » Retrouve les 3 parties du développement. Dans chaque partie : 2 ou 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "En 1955, la conférence de Bandung réunit des pays d'Asie et d'Afrique qui condamnent la colonisation.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "États-Unis": null, "URSS": null, "Royaume-Uni": null, "France": null },
  definitions: {
    "Des puissances coloniales affaiblies": "La France et le Royaume-Uni sortent ruinés de la Seconde Guerre mondiale.",
    "Le soutien de l'ONU": "L'ONU défend le droit de chaque peuple à choisir son gouvernement.",
    "Le soutien des deux Grands": "Les États-Unis et l'URSS sont hostiles aux empires coloniaux.",
    "L'Inde : une indépendance négociée": "Le Royaume-Uni négocie l'indépendance avec les partis indiens.",
    "L'Algérie : une guerre d'indépendance": "La France refuse l'indépendance : une guerre éclate de 1954 à 1962.",
    "La conférence de Bandung": "Réunion de pays d'Asie et d'Afrique qui condamnent la colonisation.",
    "Le non-alignement": "Refus de choisir entre le camp américain et le camp soviétique.",
    "Des pays pauvres qui demandent de l'aide": "Les nouveaux États, pauvres, réclament une aide au développement.",
    "Seconde Guerre mondiale": "Guerre de 1939-1945 qui ruine les puissances coloniales européennes.",
    "droit des peuples à disposer d'eux-mêmes": "Principe selon lequel chaque peuple choisit librement son gouvernement.",
    "Gandhi": "Chef du mouvement pour l'indépendance de l'Inde, partisan de la non-violence.",
    "Pakistan": "État créé en 1947 pour les musulmans, à côté de l'Union indienne.",
    "FLN": "Front de libération nationale : il lutte pour l'indépendance de l'Algérie.",
    "accords d'Évian": "Accords signés en mars 1962 qui mettent fin à la guerre d'Algérie.",
    "Nasser": "Dirigeant de l'Égypte, l'un des chefs du tiers-monde.",
    "Nehru": "Premier ministre de l'Inde indépendante.",
    "Sukarno": "Président de l'Indonésie, pays qui accueille la conférence de Bandung.",
    "Belgrade": "Capitale de la Yougoslavie, où se réunissent les non-alignés en 1961.",
    "CNUCED": "Organisation de l'ONU pour le commerce et le développement, créée à la demande des pays pauvres.",
    "tiers-monde": "Ensemble des pays pauvres d'Asie, d'Afrique et d'Amérique latine.",
    "1947": "Année de l'indépendance de l'Inde.",
    "1955": "Année de la conférence de Bandung.",
    "1961": "Année de la conférence des non-alignés à Belgrade."
  },
  defis: [
    { a: "Seconde Guerre mondiale", b: "droit des peuples à disposer d'eux-mêmes", question: "Partie 1 : explique pourquoi le contexte est favorable à la décolonisation." },
    { a: "Gandhi", b: "FLN", question: "Partie 2 : compare la décolonisation de l'Inde et celle de l'Algérie." },
    { a: "Nasser", b: "Belgrade", question: "Partie 3 : montre que les nouveaux États veulent peser dans le monde." }
  ],
  poles: [
    { nom: "Un contexte international favorable", icone: "🌍", couleur: "#37474f", angle: 178,
      reveler: [ "contexte favorable", "contexte international", "un contexte favorable", "contexte", "causes de la décolonisation",
        "un contexte international favorable à la décolonisation" ],
      aide: "Après 1945, la situation dans le monde aide-t-elle ou freine-t-elle les colonies qui veulent leur indépendance ?",
      mots: [ "colonies|colonie|empires coloniaux", "décolonisation" ],
      sousThemes: [
        { nom: "Des puissances coloniales affaiblies", reveler: [ "puissances coloniales affaiblies", "métropoles affaiblies", "France et Royaume-Uni affaiblis",
            "affaiblissement des puissances coloniales", "Europe affaiblie" ],
          evenements: [ "*Seconde Guerre mondiale|SGM|guerre de 1939-1945" ],
          pays: [ "Royaume-Uni|Angleterre", "France" ] },
        { nom: "Le soutien de l'ONU", reveler: [ "ONU", "soutien de l'ONU", "Nations unies", "l'ONU soutient les colonies" ],
          mots: [ "*droit des peuples à disposer d'eux-mêmes|droit des peuples" ],
          dates: [ "1945" ] },
        { nom: "Le soutien des deux Grands", reveler: [ "deux Grands", "soutien des deux Grands", "superpuissances", "soutien des superpuissances",
            "États-Unis et URSS" ],
          pays: [ "*États-Unis|USA|Etats-Unis", "*URSS" ] }
      ] },

    { nom: "La décolonisation en Asie et en Afrique", icone: "🕊️", couleur: "#8f5a2e", angle: 2,
      reveler: [ "décolonisation en Asie et en Afrique", "deux décolonisations", "accès à l'indépendance", "les indépendances",
        "décolonisation en Asie", "décolonisation en Afrique", "comment les colonies deviennent indépendantes" ],
      aide: "Deux exemples étudiés : une indépendance obtenue par la négociation, une autre par la guerre.",
      sousThemes: [
        { nom: "L'Inde : une indépendance négociée", reveler: [ "Inde", "indépendance de l'Inde", "décolonisation pacifique", "décolonisation négociée",
            "négociation", "décolonisation de l'Inde" ],
          personnes: [ "*Gandhi" ],
          mots: [ "*Pakistan|Union indienne et Pakistan|partition|deux États", "parti du Congrès|Congrès", "Ligue musulmane",
            "violences entre musulmans et hindous|violences entre hindous et musulmans" ],
          dates: [ "1947|août 1947" ] },
        { nom: "L'Algérie : une guerre d'indépendance", reveler: [ "Algérie", "guerre d'Algérie", "décolonisation violente", "indépendance de l'Algérie",
            "décolonisation de l'Algérie", "guerre d'indépendance" ],
          mots: [ "*FLN|Front de libération nationale", "*accords d'Évian|accords d'Evian|Évian", "Toussaint rouge", "harkis", "pieds-noirs" ],
          dates: [ "1954|1er novembre 1954", "1962|5 juillet 1962" ] }
      ] },

    { nom: "L'émergence du tiers-monde", icone: "✊", couleur: "#a8201a", angle: 90,
      reveler: [ "tiers-monde", "tiers monde", "émergence du tiers-monde", "affirmation du tiers-monde", "naissance du tiers-monde",
        "les nouveaux États s'affirment" ],
      aide: "Comment appelle-t-on l'ensemble des nouveaux États pauvres, qui refusent de choisir entre les deux blocs ?",
      mots: [ "nouveaux États", "sous-développés|sous-développement" ],
      sousThemes: [
        { nom: "La conférence de Bandung", reveler: [ "Bandung", "conférence de Bandung", "condamnation de la colonisation", "contre la colonisation" ],
          personnes: [ "*Nasser", "*Nehru", "*Sukarno" ],
          dates: [ "1955" ] },
        { nom: "Le non-alignement", reveler: [ "non-alignés", "mouvement des non-alignés", "non alignement", "non-aligné", "refus de choisir un camp",
            "ni Est ni Ouest" ],
          lieux: [ "*Belgrade" ],
          dates: [ "1961" ] },
        { nom: "Des pays pauvres qui demandent de l'aide", reveler: [ "aide au développement", "pays pauvres", "pauvreté", "demande d'aide",
            "pression à l'ONU", "pays sous-développés" ],
          mots: [ "*CNUCED", "*groupe des 77|appel des 77|G77" ] }
      ] }
  ]
};
