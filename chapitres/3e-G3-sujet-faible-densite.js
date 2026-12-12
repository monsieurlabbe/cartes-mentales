/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 3
   Sujet : les atouts et les contraintes des espaces de faible densité (la Lozère)
   ---------------------------------------------------------------------
   Plan, idées et exemples repris du texte modèle du cours (Lozère).
   Corrigé / mis à jour par rapport au cours : les ZRR sont remplacées depuis le 1er juillet 2024
   par le zonage France ruralités revitalisation ; c'est le bien « Causses et Cévennes » qui est
   inscrit au patrimoine mondial ; le roquefort est affiné en Aveyron (lait de brebis de plusieurs départements).
   Consigne = la phrase d'introduction du texte modèle.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G3-sujet-faible-densite-1",
  titre: "Les espaces de faible densité",
  sousTitre: "L'exemple de la Lozère",
  fichier: "G3-sujet-faible-densite",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que les espaces de faible densité disposent d'atouts qu'ils mettent en valeur pour dépasser leurs contraintes. Vous vous appuierez sur l'exemple de la Lozère. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "La Lozère attire les amateurs de tourisme vert, par exemple dans les gorges du Tarn.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Un cadre de vie agréable": "Peu de bruit, peu de pollution, des paysages préservés.",
    "Le tourisme vert": "Tourisme dans la nature : randonnée, activités de plein air.",
    "De nouveaux habitants": "Des personnes venues des villes s'installent à la campagne.",
    "L'élevage extensif": "Élevage sur de grandes surfaces, avec peu d'animaux par hectare.",
    "Des produits de qualité": "Des produits reconnus par des labels.",
    "Les circuits courts": "Vente avec peu ou pas d'intermédiaires entre le producteur et le client.",
    "L'isolement": "L'éloignement des villes et des services.",
    "La fracture numérique": "Inégalité d'accès à internet et aux outils numériques.",
    "La déprise démographique": "Baisse ou vieillissement de la population.",
    "Les aides publiques": "Aides de l'État et de l'UE pour développer les territoires ruraux.",
    "Lozère": "Département du sud du Massif central, en Occitanie, le moins peuplé de France.",
    "15 hab./km²": "Densité de la Lozère, environ six fois moins que la moyenne française.",
    "paysages préservés": "Paysages peu transformés par l'homme.",
    "gorges du Tarn": "Canyon creusé par le Tarn, très visité.",
    "Causses et Cévennes": "Paysages agropastoraux inscrits au patrimoine mondial de l'UNESCO.",
    "néo-ruraux": "Anciens citadins qui s'installent à la campagne.",
    "viande bovine": "Viande de bœuf, produite par l'élevage.",
    "AOP": "Appellation d'origine protégée : label qui garantit l'origine et le savoir-faire.",
    "roquefort": "Fromage AOP au lait de brebis, affiné à Roquefort-sur-Soulzon (Aveyron).",
    "vente directe": "Le producteur vend lui-même ses produits, à la ferme ou au marché.",
    "relief escarpé": "Relief aux pentes fortes, qui rend les déplacements difficiles.",
    "internet lent": "Connexion insuffisante, qui limite le télétravail.",
    "vieillissement": "Part croissante des personnes âgées dans la population.",
    "déficit naturel": "Il y a plus de décès que de naissances.",
    "France ruralités revitalisation": "Zonage qui donne des avantages fiscaux aux communes rurales fragiles (il remplace les ZRR depuis 2024).",
    "contrainte": "Élément qui gêne les activités humaines.",
    "atout": "Avantage propre à un espace, qui facilite les activités humaines."
  },
  defis: [
    { a: "gorges du Tarn", b: "néo-ruraux", question: "Partie 1 : montre que la nature de la Lozère attire touristes et habitants." },
    { a: "AOP", b: "vente directe", question: "Partie 2 : montre que les agriculteurs valorisent leurs produits." },
    { a: "vieillissement", b: "relief escarpé", question: "Partie 3 : montre que la Lozère doit faire face à des contraintes." }
  ],
  poles: [
    { nom: "Des atouts liés à l'environnement naturel", icone: "🏞️", couleur: "#37474f", angle: 178,
      reveler: [ "atouts naturels", "environnement naturel", "atouts liés à la nature", "des atouts naturels", "la nature, un atout",
        "atouts liés à l'environnement" ],
      aide: "Qu'est-ce que la nature de la Lozère offre aux habitants et aux visiteurs ?",
      lieux: [ "Lozère", "Massif central", "Occitanie" ],
      mots: [ "15 hab./km²|15 habitants par km²|15 hab/km²", "faible densité|faibles densités", "moyenne montagne|montagne" ],
      sousThemes: [
        { nom: "Un cadre de vie agréable", reveler: [ "cadre de vie", "qualité de vie", "cadre de vie agréable" ],
          mots: [ "*paysages préservés|paysages", "*peu de nuisances|calme|peu de pollution" ] },
        { nom: "Le tourisme vert", reveler: [ "tourisme", "tourisme vert", "tourisme de nature", "développement du tourisme" ],
          lieux: [ "*gorges du Tarn", "*Causses et Cévennes|Cévennes|parc national des Cévennes", "*Malzieu|Le Malzieu" ],
          mots: [ "randonnée|activités de plein air", "classe de nature", "UNESCO|patrimoine mondial" ] },
        { nom: "De nouveaux habitants", reveler: [ "nouveaux habitants", "arrivée de nouveaux habitants", "installation de citadins" ],
          mots: [ "*néo-ruraux|néoruraux|néo-rural", "*retraités" ] }
      ] },

    { nom: "La valorisation de l'agriculture", icone: "🐄", couleur: "#1E7B40", angle: 2,
      reveler: [ "agriculture", "valorisation de l'agriculture", "valoriser l'agriculture", "activités agricoles", "l'agriculture, un atout",
        "valorisation agricole" ],
      aide: "Quelle activité reste essentielle dans ces espaces, et comment les producteurs gagnent-ils mieux leur vie ?",
      mots: [ "agriculture en crise", "agriculteurs|agriculteur" ],
      sousThemes: [
        { nom: "L'élevage extensif", reveler: [ "élevage", "élevage extensif" ],
          mots: [ "*viande bovine|bovins|vaches|bœufs", "*brebis|moutons" ] },
        { nom: "Des produits de qualité", reveler: [ "produits de qualité", "labels", "labellisation", "valorisation des produits" ],
          mots: [ "*AOP|appellation d'origine protégée|label", "roquefort", "pélardon", "fromage" ] },
        { nom: "Les circuits courts", reveler: [ "circuits courts", "circuit court", "vente locale" ],
          mots: [ "*vente directe|vente à la ferme|vente à la fromagerie", "*marchés|marché" ] }
      ] },

    { nom: "D'importantes contraintes", icone: "⛰️", couleur: "#8f5a2e", angle: 90,
      reveler: [ "contraintes", "des contraintes", "importantes contraintes", "difficultés", "les contraintes" ],
      aide: "Ces territoires ont aussi des faiblesses : lesquelles ?",
      mots: [ "désertification rurale|désertification" ],
      sousThemes: [
        { nom: "L'isolement", reveler: [ "isolement", "éloignement", "enclavement", "mobilité difficile", "éloignement des villes" ],
          mots: [ "*relief escarpé|relief|pentes", "*transports limités|peu de transports|infrastructures limitées" ] },
        { nom: "La fracture numérique", reveler: [ "fracture numérique", "numérique", "accès à internet" ],
          mots: [ "*internet lent|connexion lente|zones blanches", "*télétravail difficile|télétravail" ] },
        { nom: "La déprise démographique", reveler: [ "déprise démographique", "perte d'habitants", "baisse de la population", "dépeuplement" ],
          mots: [ "*vieillissement|population âgée|vieillissement de la population", "*déficit naturel|plus de décès que de naissances",
            "*fermeture des services|écoles qui ferment|fermeture des écoles|commerces qui ferment" ] },
        { nom: "Les aides publiques", reveler: [ "aides", "aides publiques", "aides de l'État", "politiques publiques" ],
          mots: [ "*France ruralités revitalisation|FRR", "*zones de revitalisation rurale|ZRR", "fonds européens" ] }
      ] }
  ]
};
