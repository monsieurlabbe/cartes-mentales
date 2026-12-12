/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 4
   Sujet : la Résistance aux Allemands et à Vichy
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (III).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H4-sujet-resistance-1",
  titre: "La Résistance",
  sousTitre: "France, 1940-1944",
  fichier: "H4-sujet-resistance",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Décrivez les formes et les actions de la Résistance aux Allemands et au régime de Vichy. » Retrouve les 3 parties du développement. Dans chaque partie : 2 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "La Résistance s'unifie en 1943, car Jean Moulin rassemble les mouvements dans le CNR.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "Appel du général de Gaulle": "Discours qui demande aux Français de refuser la défaite et de continuer le combat.",
    "France libre": "Organisation créée par de Gaulle pour continuer la guerre aux côtés des Alliés.",
    "Groupes structurés": "Au début isolés, les résistants s'organisent peu à peu.",
    "Actions clandestines": "Ce que font les résistants, en se cachant de l'occupant et de Vichy.",
    "Unification de la Résistance": "Les différents groupes de résistants se rassemblent sous une même direction.",
    "Libération": "Les Alliés et les résistants chassent l'occupant du territoire français.",
    "de Gaulle": "Général français qui refuse l'armistice et part à Londres.",
    "BBC": "Radio de Londres d'où de Gaulle lance son appel.",
    "FFL": "Forces françaises libres : l'armée de la France libre.",
    "croix de Lorraine": "Symbole de la France libre.",
    "réseaux": "Groupes spécialisés dans le renseignement, le sabotage ou l'évasion.",
    "maquis": "Groupes de résistants armés cachés dans les forêts et les montagnes.",
    "FFI": "Forces françaises de l'intérieur : elles réunissent les résistants armés.",
    "sabotages": "Destruction de voies ferrées, d'usines ou de matériel utilisés par l'occupant.",
    "CNR": "Conseil national de la Résistance : il regroupe la Résistance intérieure.",
    "Jean Moulin": "Envoyé par de Gaulle, il unifie la Résistance.",
    "débarquement en Normandie": "Arrivée des troupes alliées sur les plages françaises.",
    "GPRF": "Gouvernement provisoire de la République française, dirigé par de Gaulle.",
    "18 juin 1940": "Date de l'appel du général de Gaulle.",
    "mai 1943": "Date de la fondation du CNR.",
    "6 juin 1944": "Date du débarquement en Normandie.",
    "août 1944": "Mois de la libération de Paris."
  },
  defis: [
    { a: "de Gaulle", b: "FFL", question: "Partie 1 : explique comment la Résistance s'organise depuis Londres." },
    { a: "maquis", b: "sabotages", question: "Partie 2 : décris les actions des résistants en France." },
    { a: "Jean Moulin", b: "CNR", question: "Partie 3 : explique comment la Résistance s'unifie." }
  ],
  poles: [
    { nom: "La Résistance extérieure", icone: "📻", couleur: "#37474f", angle: 178,
      reveler: [ "résistance extérieure", "extérieure", "résistance de l'extérieur", "résistance à Londres", "depuis Londres",
        "résistance hors de France", "à l'extérieur" ],
      aide: "D'où de Gaulle organise-t-il la Résistance en 1940 : de l'intérieur ou de l'extérieur du pays ?",
      lieux: [ "Londres" ],
      mots: [ "Résistance|résistants|résistant", "Alliés|aux côtés des Alliés" ],
      sousThemes: [
        { nom: "Appel du général de Gaulle", reveler: [ "appel", "l'appel", "appel du 18 juin", "appel de De Gaulle", "appel à la résistance",
            "appel à poursuivre le combat", "appel de Londres" ],
          personnes: [ "*de Gaulle|général de Gaulle|Charles de Gaulle" ],
          mots: [ "*BBC|radio de Londres|radio" ],
          dates: [ "18 juin 1940|juin 1940|1940" ] },
        { nom: "France libre", reveler: [ "la France libre", "création de la France libre" ],
          mots: [ "*FFL|Forces françaises libres", "*croix de Lorraine", "armée française de la Libération" ] }
      ] },

    { nom: "La Résistance intérieure", icone: "🗞️", couleur: "#8f5a2e", angle: 2,
      reveler: [ "résistance intérieure", "intérieure", "résistance de l'intérieur", "résistance en France", "à l'intérieur",
        "résistance sur le sol français" ],
      aide: "Et ceux qui résistent en restant en France ?",
      personnes: [ "Lucie Aubrac" ],
      mots: [ "groupes isolés", "clandestinité|clandestin|clandestins" ],
      sousThemes: [
        { nom: "Groupes structurés", reveler: [ "groupes de résistants", "groupes organisés", "organisation de la Résistance", "organisations",
            "mise en place de groupes structurés", "groupes" ],
          mots: [ "*réseaux|réseaux de résistance|réseau", "*maquis", "*mouvements|mouvements de résistance|mouvement",
            "*FFI|Forces françaises de l'intérieur" ] },
        { nom: "Actions clandestines", reveler: [ "actions", "actions de la Résistance", "actions des résistants", "actions clandestines des résistants" ],
          mots: [ "*tracts|tract", "*journaux|journaux clandestins|journal clandestin", "*sabotages|sabotage", "*renseignements|renseignement" ] }
      ] },

    { nom: "Unification de la Résistance et Libération", icone: "🗽", couleur: "#a8201a", angle: 90,
      reveler: [ "unification et libération", "unification de la résistance et libération", "l'unification et la libération", "unification",
        "vers la Libération" ],
      aide: "Deux étapes : les résistants se rassemblent en 1943, puis la France est… en 1944.",
      sousThemes: [
        { nom: "Unification de la Résistance", reveler: [ "unifier la Résistance", "résistance unifiée", "union de la Résistance",
            "la Résistance s'unifie" ],
          mots: [ "*CNR|Conseil national de la Résistance" ],
          personnes: [ "*Jean Moulin|Moulin" ],
          dates: [ "mai 1943|1943" ] },
        { nom: "Libération", reveler: [ "la Libération", "libération de la France", "la France libérée" ],
          evenements: [ "*débarquement en Normandie|débarquement|débarquement de Normandie", "*libération de Paris|Paris libéré" ],
          mots: [ "*GPRF|Gouvernement provisoire de la République française|gouvernement provisoire" ],
          dates: [ "6 juin 1944|juin 1944|1944", "août 1944|19-25 août 1944|25 août 1944" ] }
      ] }
  ]
};
