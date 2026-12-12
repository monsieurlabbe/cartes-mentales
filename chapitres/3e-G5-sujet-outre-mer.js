/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 5
   Sujet : les territoires ultramarins, des territoires à aménager (l'exemple de La Réunion)
   ---------------------------------------------------------------------
   Parties et idées reprises de la carte mentale du cours et de sa banque de mots.
   Exemples ajoutés (le cours ne nomme aucun lieu) : La Réunion, étudiée en classe.
   « Attachement à la République » remplacé par « Des statuts différents » (discutable depuis 2024 en Nouvelle-Calédonie).
   Nouvelle route du littoral : ouverte de Saint-Denis à la Grande Chaloupe en 2023, achèvement prévu en 2030.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G5-sujet-outre-mer-2",
  titre: "Les territoires ultramarins",
  sousTitre: "L'exemple de La Réunion",
  fichier: "G5-sujet-outre-mer",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que les territoires ultramarins ont des caractéristiques communes, des liens étroits avec la métropole et l'Union européenne, et qu'ils font l'objet d'aménagements spécifiques. Vous vous appuierez sur l'exemple de La Réunion. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "La Réunion est très exposée aux aléas : le Piton de la Fournaise est l'un des volcans les plus actifs du monde.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Des territoires éloignés et dispersés": "Ils sont situés sur plusieurs océans, à des milliers de kilomètres de la métropole.",
    "Une forte exposition aux aléas": "Ils sont souvent touchés par des phénomènes naturels dangereux.",
    "Une grande biodiversité": "Ils abritent une très grande variété d'espèces vivantes.",
    "Une faible intégration régionale": "Ils échangent peu avec les pays voisins.",
    "Des statuts différents": "Tous les territoires ultramarins ne sont pas organisés de la même façon.",
    "Des liaisons et des échanges avec la métropole": "Avions et bateaux les relient à la métropole, d'où viennent la plupart des produits.",
    "Les aides de la métropole et de l'UE": "La France et l'Union européenne financent leur développement.",
    "Réduire les inégalités socio-économiques": "Le niveau de vie y est plus bas qu'en métropole et le chômage plus élevé.",
    "Développer les activités économiques": "Créer des emplois et des richesses sur place.",
    "Réduire la discontinuité géographique": "Mieux relier les territoires entre eux et avec la métropole.",
    "La Réunion": "Île française de l'océan Indien, à plus de 9 000 km de Paris.",
    "océan Indien": "Océan où se trouve La Réunion, à l'est de Madagascar.",
    "cyclones": "Tempêtes tropicales très violentes, fréquentes de décembre à avril.",
    "Piton de la Fournaise": "Volcan de La Réunion, l'un des plus actifs du monde.",
    "Parc national de La Réunion": "Parc qui protège le cœur de l'île ; ses pitons, cirques et remparts sont inscrits au patrimoine mondial.",
    "lagon": "Étendue d'eau peu profonde protégée par un récif de corail, sur la côte ouest.",
    "Madagascar": "Grande île voisine, beaucoup plus pauvre, avec laquelle La Réunion échange peu.",
    "île Maurice": "Île voisine de La Réunion.",
    "DROM": "Département et région d'outre-mer : c'est le statut de La Réunion.",
    "COM": "Collectivités d'outre-mer, comme la Polynésie française, qui ont plus d'autonomie.",
    "importations": "Produits achetés à l'extérieur, surtout en métropole.",
    "RUP": "Régions ultrapériphériques : territoires de l'UE éloignés de l'Europe, qui reçoivent des aides.",
    "FEDER": "Fonds européen de développement régional.",
    "rénovation urbaine": "Démolition et reconstruction de quartiers dégradés.",
    "logements sociaux": "Logements à loyer modéré pour les ménages modestes.",
    "Saint-Gilles": "Station balnéaire de la côte ouest de La Réunion.",
    "canne à sucre": "Principale culture de La Réunion.",
    "Nouvelle route du littoral": "Route construite sur la mer entre Saint-Denis et La Possession, à l'abri des chutes de pierres.",
    "aéroport Roland-Garros": "Aéroport de La Réunion, relié à Paris.",
    "Port Réunion": "Grand port de commerce de l'île, au Port.",
    "discontinuité": "Séparation d'un territoire en plusieurs morceaux, par la mer par exemple."
  },
  defis: [
    { a: "cyclones", b: "Parc national de La Réunion", question: "Partie 1 : montre que La Réunion a un milieu naturel riche mais dangereux." },
    { a: "importations", b: "RUP", question: "Partie 2 : montre que La Réunion dépend de la métropole et de l'UE." },
    { a: "Saint-Gilles", b: "Nouvelle route du littoral", question: "Partie 3 : montre que des aménagements aident La Réunion à se développer." }
  ],
  poles: [
    { nom: "Des caractéristiques communes", icone: "🏝️", couleur: "#37474f", angle: 178,
      reveler: [ "caractéristiques communes", "caractéristiques", "points communs", "des territoires qui se ressemblent" ],
      aide: "Malgré leur diversité, qu'ont en commun ces territoires : leur situation, leur nature, leurs voisins ?",
      mots: [ "territoires ultramarins|outre-mer|territoires d'outre-mer", "insularité|île" ],
      sousThemes: [
        { nom: "Des territoires éloignés et dispersés", reveler: [ "éloignement", "éloignés", "éloignement de la métropole", "dispersés",
            "loin de la métropole" ],
          lieux: [ "*La Réunion|Réunion|île de La Réunion", "*océan Indien", "Guyane", "Polynésie française|Polynésie", "Martinique", "Guadeloupe",
            "Mayotte", "Saint-Pierre-et-Miquelon", "Wallis-et-Futuna" ],
          mots: [ "*plus de 9 000 km de Paris|9 000 km|9 400 km" ] },
        { nom: "Une forte exposition aux aléas", reveler: [ "aléas", "risques", "risques naturels", "exposition aux aléas", "catastrophes naturelles" ],
          mots: [ "*cyclones|cyclone", "*éruptions volcaniques|volcan|volcans", "glissements de terrain|chutes de pierres" ],
          lieux: [ "*Piton de la Fournaise" ] },
        { nom: "Une grande biodiversité", reveler: [ "biodiversité", "grande biodiversité", "richesse naturelle", "milieux naturels riches" ],
          lieux: [ "*Parc national de La Réunion|parc national", "*cirques|pitons, cirques et remparts|Mafate|Cilaos|Salazie" ],
          mots: [ "*lagon|récifs coralliens|coraux", "forêt amazonienne" ] },
        { nom: "Une faible intégration régionale", reveler: [ "intégration régionale", "faible intégration", "peu d'échanges avec les voisins" ],
          lieux: [ "*Madagascar", "*île Maurice|Maurice" ],
          mots: [ "*voisins pauvres|pays voisins|voisins" ] }
      ] },

    { nom: "Des liens étroits avec la métropole et l'UE", icone: "✈️", couleur: "#1E7B40", angle: 2,
      reveler: [ "liens avec la métropole", "liens étroits", "liens avec la métropole et l'UE", "liens avec la France et l'Europe",
        "dépendance", "dépendance à la métropole" ],
      aide: "Ces territoires sont loin de Paris et de Bruxelles, mais très liés à eux : comment ?",
      mots: [ "métropole", "Union européenne|UE" ],
      sousThemes: [
        { nom: "Des statuts différents", reveler: [ "statuts", "statut", "organisation politique", "statuts différents" ],
          mots: [ "*DROM|départements et régions d'outre-mer|département et région d'outre-mer|DROM-COM", "*COM|collectivités d'outre-mer",
            "Nouvelle-Calédonie" ] },
        { nom: "Des liaisons et des échanges avec la métropole", reveler: [ "liaisons aériennes", "échanges commerciaux", "liaisons", "échanges",
            "liaisons aériennes et échanges commerciaux" ],
          mots: [ "*importations|produits importés", "*vols vers Paris|liaisons aériennes avec Paris|avion", "continuité territoriale" ] },
        { nom: "Les aides de la métropole et de l'UE", reveler: [ "aides", "aides de la métropole", "aides de l'UE", "subventions", "financements" ],
          mots: [ "*RUP|régions ultrapériphériques|région ultrapériphérique", "*FEDER|fonds européens", "aides de l'État" ] }
      ] },

    { nom: "Des aménagements spécifiques", icone: "🏗️", couleur: "#8f5a2e", angle: 90,
      reveler: [ "aménagements", "aménagements spécifiques", "des aménagements", "aménager les territoires ultramarins", "aménager" ],
      aide: "Pour quelles raisons, et comment, aménage-t-on ces territoires ?",
      mots: [ "aménagement" ],
      sousThemes: [
        { nom: "Réduire les inégalités socio-économiques", reveler: [ "inégalités", "inégalités socio-économiques", "réduire les inégalités",
            "pauvreté", "chômage" ],
          mots: [ "*rénovation urbaine|programmes d'aménagement urbain", "*logements sociaux", "*équipements|hôpitaux|écoles|collèges" ] },
        { nom: "Développer les activités économiques", reveler: [ "activités économiques", "développement économique", "développer l'économie",
            "économie" ],
          lieux: [ "*Saint-Gilles|Saint-Gilles-les-Bains" ],
          mots: [ "*stations balnéaires|tourisme|aménagements touristiques", "*canne à sucre|sucre", "centre spatial guyanais|Kourou" ] },
        { nom: "Réduire la discontinuité géographique", reveler: [ "discontinuité", "discontinuité géographique", "désenclaver", "désenclavement",
            "relier les territoires" ],
          mots: [ "*Nouvelle route du littoral|NRL|route du littoral", "*aéroport Roland-Garros|Roland-Garros|aéroport|aéroports",
            "*Port Réunion|port|ports" ] }
      ] }
  ]
};
