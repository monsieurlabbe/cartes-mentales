/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 7
   Sujet : les étapes et les objectifs de la construction européenne
   ---------------------------------------------------------------------
   Idées et exemples repris de la carte mentale du cours (cinq blocs regroupés en trois parties).
   Corrigé par rapport au cours : le 3e élargissement va de 1995 à 2013 (pas 1989) ;
   « traités de Rome » au pluriel ; Adenauer dirige la RFA.
   Consigne : sujet du DNB 2026 (Amérique du Nord).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H7-sujet-europe-1",
  titre: "La construction européenne",
  sousTitre: "Depuis 1945",
  fichier: "H7-sujet-construction-europeenne",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet (2026) : « Expliquez les étapes et les objectifs de la construction européenne depuis la fin de la Seconde Guerre mondiale. » Retrouve les 3 parties du développement. Dans chaque partie : 2 ou 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "En 1957, les six pays fondateurs signent les traités de Rome, qui créent la CEE et un marché commun.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "Royaume-Uni": null },
  definitions: {
    "Maintenir la paix": "Après deux guerres mondiales, les Européens veulent que la guerre ne soit plus possible entre eux.",
    "Assurer la prospérité": "Commercer ensemble pour reconstruire et enrichir l'Europe.",
    "Le contexte de la guerre froide": "L'Europe de l'Ouest s'unit face à la menace soviétique.",
    "Les premières communautés": "Les six premiers pays mettent en commun leur charbon, leur acier puis leur économie.",
    "Les élargissements": "De nouveaux pays entrent dans la communauté européenne.",
    "Le traité de Maastricht": "Traité qui crée l'Union européenne.",
    "La monnaie unique": "Plusieurs pays de l'UE remplacent leur monnaie nationale par la même monnaie.",
    "De nouveaux défis": "Les difficultés que rencontre l'Union européenne au XXIe siècle.",
    "réconciliation franco-allemande": "La France et l'Allemagne, ennemies pendant les deux guerres mondiales, deviennent partenaires.",
    "Robert Schuman": "Ministre français, l'un des pères de l'Europe.",
    "Adenauer": "Chancelier de la RFA, l'un des pères de l'Europe.",
    "marché commun": "Espace où les marchandises circulent sans droits de douane entre les pays membres.",
    "menace soviétique": "Peur de l'URSS et du communisme en Europe de l'Ouest.",
    "CECA": "Communauté européenne du charbon et de l'acier, créée en 1951 par six pays.",
    "traités de Rome": "Traités signés en 1957 qui créent la Communauté économique européenne (CEE).",
    "Royaume-Uni": "Entre dans la communauté européenne en 1973 et en sort en 2020.",
    "élargissement à l'Est": "Entrée de dix pays, dont beaucoup d'anciens pays communistes, en 2004.",
    "citoyenneté européenne": "Droits communs à tous les habitants de l'UE, comme voter aux élections européennes.",
    "euro": "Monnaie unique mise en circulation en 2002.",
    "Brexit": "Sortie du Royaume-Uni de l'Union européenne.",
    "euroscepticisme": "Méfiance ou hostilité envers l'Union européenne.",
    "1951": "Année de la création de la CECA.",
    "1957": "Année des traités de Rome.",
    "1992": "Année du traité de Maastricht.",
    "2002": "Année de la mise en circulation de l'euro.",
    "2020": "Année de la sortie du Royaume-Uni de l'UE."
  },
  defis: [
    { a: "Robert Schuman", b: "réconciliation franco-allemande", question: "Partie 1 : explique pourquoi les Européens veulent s'unir après 1945." },
    { a: "traités de Rome", b: "élargissement à l'Est", question: "Partie 2 : montre que la communauté européenne s'agrandit." },
    { a: "euro", b: "Brexit", question: "Partie 3 : montre que l'Union européenne s'approfondit mais rencontre des difficultés." }
  ],
  poles: [
    { nom: "Les objectifs de la construction européenne", icone: "🕊️", couleur: "#37474f", angle: 178,
      reveler: [ "objectifs", "les objectifs", "pourquoi construire l'Europe", "objectifs de la construction européenne", "le contexte",
        "contexte et objectifs", "pourquoi s'unir" ],
      aide: "Après 1945, pourquoi des pays européens décident-ils de s'unir ?",
      mots: [ "pères de l'Europe", "Seconde Guerre mondiale" ],
      sousThemes: [
        { nom: "Maintenir la paix", reveler: [ "paix", "la paix", "garantir la paix", "préserver la paix", "plus jamais la guerre" ],
          mots: [ "*réconciliation franco-allemande|réconciliation" ],
          personnes: [ "*Robert Schuman|Schuman", "*Adenauer|Konrad Adenauer" ] },
        { nom: "Assurer la prospérité", reveler: [ "prospérité", "reconstruction", "développement économique", "s'enrichir ensemble", "croissance" ],
          mots: [ "*marché commun" ] },
        { nom: "Le contexte de la guerre froide", reveler: [ "guerre froide", "contexte de guerre froide", "face à l'URSS", "s'unir face à l'URSS" ],
          mots: [ "*menace soviétique|URSS|bloc soviétique|communisme", "plan Marshall" ] }
      ] },

    { nom: "Les étapes de la construction européenne", icone: "🧱", couleur: "#8f5a2e", angle: 2,
      reveler: [ "étapes", "les étapes", "étapes de la construction européenne", "les débuts et les élargissements", "débuts et élargissements",
        "une construction progressive" ],
      aide: "Comment l'Europe se construit-elle : quelles premières communautés, puis combien de pays membres ?",
      mots: [ "six pays fondateurs|6 pays fondateurs|pays fondateurs", "RFA", "Italie", "Belgique", "Pays-Bas", "Luxembourg" ],
      sousThemes: [
        { nom: "Les premières communautés", reveler: [ "débuts", "les débuts", "premières communautés", "premières étapes", "communautés européennes" ],
          mots: [ "*CECA|Communauté européenne du charbon et de l'acier", "*traités de Rome|traité de Rome|CEE|Communauté économique européenne" ],
          dates: [ "1951", "1957" ] },
        { nom: "Les élargissements", reveler: [ "élargissement", "élargissements successifs", "de nouveaux membres", "de 6 à 28 pays", "agrandissement" ],
          pays: [ "*Royaume-Uni" ],
          mots: [ "*élargissement à l'Est|anciens pays communistes", "12 pays|12 membres", "28 pays|28 membres", "27 pays|27 membres" ],
          dates: [ "1973", "2004" ] }
      ] },

    { nom: "L'approfondissement et de nouveaux défis", icone: "🔗", couleur: "#a8201a", angle: 90,
      reveler: [ "approfondissement", "l'approfondissement", "approfondissement et défis", "de nouveaux défis et l'approfondissement",
        "approfondissement et nouveaux défis" ],
      aide: "L'Europe ne fait pas que s'agrandir : elle va plus loin dans l'union… mais rencontre aussi des difficultés.",
      sousThemes: [
        { nom: "Le traité de Maastricht", reveler: [ "Maastricht", "traité de Maastricht", "création de l'UE", "naissance de l'Union européenne" ],
          mots: [ "*Union européenne|UE", "*citoyenneté européenne|citoyens européens", "politiques communes" ],
          dates: [ "1992" ] },
        { nom: "La monnaie unique", reveler: [ "monnaie unique", "monnaie commune", "union monétaire", "union économique et monétaire" ],
          mots: [ "*euro|zone euro" ],
          dates: [ "2002" ] },
        { nom: "De nouveaux défis", reveler: [ "nouveaux défis", "difficultés", "crises", "défis actuels" ],
          mots: [ "*Brexit", "*euroscepticisme|eurosceptiques|eurosceptique", "crise migratoire", "terrorisme", "guerre en Ukraine" ],
          dates: [ "2020" ] }
      ] }
  ]
};
