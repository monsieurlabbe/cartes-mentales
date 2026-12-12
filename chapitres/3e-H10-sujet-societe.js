/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 10
   Sujet : femmes et hommes dans la société française (années 1950 – années 1980)
   ---------------------------------------------------------------------
   Idées et exemples repris de la carte mentale du cours (quatre blocs regroupés en trois parties).
   Corrigé par rapport au cours : les Trente Glorieuses vont de 1945 à 1975 environ (pas 1943-1973).
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H10-sujet-societe-1",
  titre: "Femmes et hommes dans la société",
  sousTitre: "France, années 1950 – années 1980",
  fichier: "H10-sujet-societe",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que la société française change profondément des années 1950 aux années 1980 et que l'État s'adapte à ces changements. » Retrouve les 3 parties du développement. Dans chaque partie : 2 ou 3 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "En 1975, la loi Veil autorise l'avortement : l'État répond aux revendications des féministes.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Le travail des femmes": "De plus en plus de femmes ont un emploi salarié.",
    "Les revendications féministes": "Des femmes réclament l'égalité et le droit de disposer de leur corps.",
    "La réponse de l'État aux femmes": "Des lois donnent de nouveaux droits aux femmes.",
    "Le baby-boom et l'explosion scolaire": "Les naissances augmentent après 1945 ; les jeunes restent plus longtemps à l'école.",
    "Une culture jeune": "Les jeunes ont leurs propres goûts : musique, mode, loisirs.",
    "La réponse de l'État aux jeunes": "L'État donne plus de droits aux jeunes.",
    "Le développement de l'immigration": "La France fait venir des travailleurs étrangers pour la reconstruction et l'industrie.",
    "La montée du chômage": "Après 1974, la crise économique provoque un chômage de masse.",
    "La réponse de l'État à la crise": "L'État limite l'immigration de travail et aide les plus pauvres.",
    "travail salarié féminin": "Travail des femmes en échange d'un salaire, hors du foyer.",
    "accès à l'éducation": "Les filles font des études aussi longues que les garçons.",
    "MLF": "Mouvement de libération des femmes, fondé en 1970.",
    "loi Neuwirth": "Loi de 1967 qui autorise la contraception.",
    "loi Veil": "Loi de 1975 qui dépénalise l'avortement (IVG).",
    "baby-boom": "Forte hausse des naissances après la Seconde Guerre mondiale.",
    "rock": "Musique qui séduit la jeunesse des années 1950-1960.",
    "majorité à 18 ans": "En 1974, l'âge de la majorité passe de 21 à 18 ans.",
    "besoin de main-d'œuvre": "Pendant les Trente Glorieuses, les entreprises manquent de travailleurs.",
    "immigration extra-européenne": "Immigrés venus du Maghreb et d'Afrique subsaharienne.",
    "Trente Glorieuses": "Période de forte croissance économique et de plein emploi, de 1945 à 1975 environ.",
    "choc pétrolier": "Hausse brutale du prix du pétrole en 1973, qui déclenche une crise économique.",
    "chômage de masse": "Chômage qui touche une très grande partie de la population active.",
    "regroupement familial": "Depuis 1976, les familles des travailleurs immigrés peuvent les rejoindre en France.",
    "RMI": "Revenu minimum d'insertion, créé en 1988 pour les personnes sans ressources.",
    "1967": "Année de la loi Neuwirth sur la contraception.",
    "1975": "Année de la loi Veil sur l'avortement.",
    "1974": "Année de la majorité à 18 ans et de l'arrêt de l'immigration de travail.",
    "1976": "Année du regroupement familial.",
    "1988": "Année de la création du RMI."
  },
  defis: [
    { a: "travail salarié féminin", b: "loi Veil", question: "Partie 1 : montre que la place des femmes change." },
    { a: "baby-boom", b: "majorité à 18 ans", question: "Partie 2 : montre que la jeunesse prend une place nouvelle." },
    { a: "besoin de main-d'œuvre", b: "regroupement familial", question: "Partie 3 : montre que l'immigration change avec la crise." }
  ],
  poles: [
    { nom: "La nouvelle place des femmes", icone: "♀️", couleur: "#37474f", angle: 178,
      reveler: [ "place des femmes", "la nouvelle place des femmes", "les femmes", "émancipation des femmes", "condition féminine",
        "évolution de la place des femmes" ],
      aide: "Travail, études, droits : quelle évolution pour la moitié de la population ?",
      mots: [ "égalité|égalité hommes-femmes" ],
      sousThemes: [
        { nom: "Le travail des femmes", reveler: [ "travail des femmes", "femmes au travail", "emploi des femmes", "travail féminin" ],
          mots: [ "*travail salarié féminin|travail salarié|salariées", "*accès à l'éducation|études|éducation des filles" ] },
        { nom: "Les revendications féministes", reveler: [ "féminisme", "revendications féministes", "féministes", "mouvement féministe" ],
          mots: [ "*MLF|Mouvement de libération des femmes", "*manifestations féministes|manifestations de femmes" ] },
        { nom: "La réponse de l'État aux femmes", reveler: [ "lois pour les femmes", "nouveaux droits des femmes", "droits des femmes", "réponse de l'État aux femmes" ],
          mots: [ "*loi Neuwirth|contraception|loi sur la contraception", "*loi Veil|avortement|IVG|loi sur l'avortement" ],
          dates: [ "1967", "1975" ] }
      ] },

    { nom: "Les aspirations de la jeunesse", icone: "🎸", couleur: "#8f5a2e", angle: 2,
      reveler: [ "jeunesse", "la jeunesse", "aspirations de la jeunesse", "les jeunes", "place des jeunes" ],
      aide: "Une génération nombreuse grandit après la guerre : que veut-elle ?",
      sousThemes: [
        { nom: "Le baby-boom et l'explosion scolaire", reveler: [ "baby-boom et explosion scolaire", "explosion scolaire", "jeunes plus nombreux",
            "scolarisation" ],
          mots: [ "*baby-boom|baby boom", "*collège|lycée|études plus longues" ] },
        { nom: "Une culture jeune", reveler: [ "culture jeune", "culture de la jeunesse", "culture des jeunes", "société de consommation" ],
          mots: [ "*rock|yéyé|musique", "*mai 68|mai 1968|revendications de mai 68" ] },
        { nom: "La réponse de l'État aux jeunes", reveler: [ "droits des jeunes", "réponse de l'État aux jeunes", "lois pour les jeunes" ],
          mots: [ "*majorité à 18 ans|abaissement de la majorité|majorité" ],
          dates: [ "1974" ] }
      ] },

    { nom: "Immigration et chômage", icone: "🏭", couleur: "#a8201a", angle: 90,
      reveler: [ "immigration et chômage", "de la croissance à la crise", "fin des Trente Glorieuses", "la crise", "immigration et crise",
        "une société en crise" ],
      aide: "Pendant les Trente Glorieuses, on manque de travailleurs ; après 1974, c'est l'inverse. Quelles conséquences ?",
      mots: [ "Trente Glorieuses|plein emploi", "crise économique|crise" ],
      sousThemes: [
        { nom: "Le développement de l'immigration", reveler: [ "immigration", "immigrés", "travailleurs immigrés", "développement de l'immigration" ],
          mots: [ "*besoin de main-d'œuvre|manque de main-d'œuvre|main-d'œuvre", "*immigration extra-européenne|Maghreb|Algériens|Marocains",
            "précarité|bidonvilles" ] },
        { nom: "La montée du chômage", reveler: [ "chômage", "montée du chômage", "hausse du chômage", "chômage de masse" ],
          mots: [ "*choc pétrolier|choc pétrolier de 1973", "*fermetures d'usines|licenciements" ],
          dates: [ "1973" ] },
        { nom: "La réponse de l'État à la crise", reveler: [ "réponse de l'État à la crise", "lois face à la crise", "aides de l'État" ],
          mots: [ "*regroupement familial", "*RMI|revenu minimum d'insertion", "*arrêt de l'immigration de travail|interdiction de l'immigration de travail" ],
          dates: [ "1976", "1988" ] }
      ] }
  ]
};
