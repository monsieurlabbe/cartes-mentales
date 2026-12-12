/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 5
   Sujet : les territoires ultramarins, des territoires à aménager
   ---------------------------------------------------------------------
   Parties et idées reprises de la carte mentale du cours et de sa banque de mots.
   Ajouté par rapport au cours, qui ne nomme aucun territoire : les noms des territoires,
   les statuts (DROM, COM), les régions ultrapériphériques et le centre spatial de Kourou.
   « Attachement à la République » remplacé par « Des statuts différents » (discutable depuis 2024 en Nouvelle-Calédonie).
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G5-sujet-outre-mer-1",
  titre: "Les territoires ultramarins",
  sousTitre: "Des territoires à aménager",
  fichier: "G5-sujet-outre-mer",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que les territoires ultramarins ont des caractéristiques communes, des liens étroits avec la métropole et l'Union européenne, et qu'ils font l'objet d'aménagements spécifiques. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "Les territoires ultramarins sont très exposés aux aléas, comme les cyclones aux Antilles.",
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
    "Guyane": "Territoire d'Amérique du Sud, couvert par la forêt amazonienne.",
    "La Réunion": "Île de l'océan Indien, avec le volcan du Piton de la Fournaise.",
    "Polynésie française": "Ensemble d'îles du Pacifique sud.",
    "cyclones": "Tempêtes tropicales très violentes.",
    "Piton de la Fournaise": "Volcan actif de La Réunion.",
    "forêt amazonienne": "Grande forêt équatoriale qui couvre la plus grande partie de la Guyane.",
    "récifs coralliens": "Constructions sous-marines formées par les coraux.",
    "DROM": "Départements et régions d'outre-mer : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte.",
    "COM": "Collectivités d'outre-mer, comme la Polynésie française, qui ont plus d'autonomie.",
    "importations": "Produits achetés à l'extérieur, surtout en métropole.",
    "RUP": "Régions ultrapériphériques : territoires de l'UE éloignés de l'Europe, qui reçoivent des aides.",
    "FEDER": "Fonds européen de développement régional.",
    "rénovation urbaine": "Démolition et reconstruction de quartiers dégradés.",
    "stations balnéaires": "Villes ou villages aménagés pour le tourisme au bord de la mer.",
    "Kourou": "Ville de Guyane où se trouve le centre spatial d'où partent les fusées Ariane.",
    "aéroports": "Ils relient les territoires ultramarins à la métropole et au reste du monde.",
    "discontinuité": "Séparation d'un territoire en plusieurs morceaux, par la mer par exemple."
  },
  defis: [
    { a: "cyclones", b: "forêt amazonienne", question: "Partie 1 : montre que les territoires ultramarins ont un milieu naturel riche mais dangereux." },
    { a: "importations", b: "RUP", question: "Partie 2 : montre que les territoires ultramarins dépendent de la métropole et de l'UE." },
    { a: "Kourou", b: "aéroports", question: "Partie 3 : montre que des aménagements aident les territoires ultramarins à se développer." }
  ],
  poles: [
    { nom: "Des caractéristiques communes", icone: "🏝️", couleur: "#37474f", angle: 178,
      reveler: [ "caractéristiques communes", "caractéristiques", "points communs", "des territoires qui se ressemblent" ],
      aide: "Malgré leur diversité, qu'ont en commun ces territoires : leur situation, leur nature, leurs voisins ?",
      mots: [ "territoires ultramarins|outre-mer|territoires d'outre-mer", "insularité|îles" ],
      sousThemes: [
        { nom: "Des territoires éloignés et dispersés", reveler: [ "éloignement", "éloignés", "éloignement de la métropole", "dispersés",
            "loin de la métropole" ],
          lieux: [ "*Guyane", "*La Réunion|Réunion", "*Polynésie française|Polynésie", "*Martinique", "*Guadeloupe", "*Mayotte",
            "Saint-Pierre-et-Miquelon", "Wallis-et-Futuna" ] },
        { nom: "Une forte exposition aux aléas", reveler: [ "aléas", "risques", "risques naturels", "exposition aux aléas", "catastrophes naturelles" ],
          mots: [ "*cyclones|cyclone|ouragans", "*éruptions volcaniques|volcan|volcans", "séismes" ],
          lieux: [ "*Piton de la Fournaise" ] },
        { nom: "Une grande biodiversité", reveler: [ "biodiversité", "grande biodiversité", "richesse naturelle", "milieux naturels riches" ],
          mots: [ "*forêt amazonienne|forêt équatoriale", "*récifs coralliens|coraux|lagon" ] },
        { nom: "Une faible intégration régionale", reveler: [ "intégration régionale", "faible intégration", "peu d'échanges avec les voisins" ],
          mots: [ "*voisins pauvres|pays voisins|voisins" ] }
      ] },

    { nom: "Des liens étroits avec la métropole et l'UE", icone: "✈️", couleur: "#1E7B40", angle: 2,
      reveler: [ "liens avec la métropole", "liens étroits", "liens avec la métropole et l'UE", "liens avec la France et l'Europe",
        "dépendance", "dépendance à la métropole" ],
      aide: "Ces territoires sont loin de Paris et de Bruxelles, mais très liés à eux : comment ?",
      mots: [ "métropole", "Union européenne|UE" ],
      sousThemes: [
        { nom: "Des statuts différents", reveler: [ "statuts", "statut", "organisation politique", "statuts différents" ],
          mots: [ "*DROM|départements et régions d'outre-mer|DROM-COM", "*COM|collectivités d'outre-mer", "*Nouvelle-Calédonie" ] },
        { nom: "Des liaisons et des échanges avec la métropole", reveler: [ "liaisons aériennes", "échanges commerciaux", "liaisons", "échanges",
            "liaisons aériennes et échanges commerciaux" ],
          mots: [ "*importations|produits importés", "*avion|vols|liaisons aériennes avec Paris", "continuité territoriale" ] },
        { nom: "Les aides de la métropole et de l'UE", reveler: [ "aides", "aides de la métropole", "aides de l'UE", "subventions", "financements" ],
          mots: [ "*RUP|régions ultrapériphériques", "*FEDER|fonds européens", "aides de l'État" ] }
      ] },

    { nom: "Des aménagements spécifiques", icone: "🏗️", couleur: "#8f5a2e", angle: 90,
      reveler: [ "aménagements", "aménagements spécifiques", "des aménagements", "aménager les territoires ultramarins", "aménager" ],
      aide: "Pour quelles raisons, et comment, aménage-t-on ces territoires ?",
      mots: [ "aménagement" ],
      sousThemes: [
        { nom: "Réduire les inégalités socio-économiques", reveler: [ "inégalités", "inégalités socio-économiques", "réduire les inégalités",
            "pauvreté", "chômage" ],
          mots: [ "*rénovation urbaine|programmes d'aménagement urbain", "*équipements|hôpitaux|écoles|collèges", "logements sociaux" ] },
        { nom: "Développer les activités économiques", reveler: [ "activités économiques", "développement économique", "développer l'économie",
            "économie" ],
          mots: [ "*stations balnéaires|tourisme|aménagements touristiques", "*centre spatial guyanais|centre spatial|Ariane" ],
          lieux: [ "*Kourou" ] },
        { nom: "Réduire la discontinuité géographique", reveler: [ "discontinuité", "discontinuité géographique", "désenclaver", "désenclavement",
            "relier les territoires" ],
          mots: [ "*aéroports|aéroport", "*ports|port", "*ponts|pont", "*routes|nouvelles routes" ] }
      ] }
  ]
};
