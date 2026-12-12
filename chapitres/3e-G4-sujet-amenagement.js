/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 4
   Sujet : un aménagement pour réduire les inégalités entre territoires (la LGV Sud Europe Atlantique)
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (I, II).
   Ajouté par rapport au cours : les limites (hausse des prix à Bordeaux, villes moins bien desservies) ;
   les 30 000 emplois sont l'objectif du projet Euratlantique, pas un résultat.
   Chiffres sur Bordeaux repris du cours, non vérifiés.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G4-sujet-amenagement-1",
  titre: "Aménager le territoire",
  sousTitre: "La LGV Sud Europe Atlantique",
  fichier: "G4-sujet-amenagement",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « À partir d'un exemple étudié en classe, montrez comment un aménagement cherche à réduire les inégalités entre les territoires, et quels effets il a. » Retrouve les 3 parties du développement. Dans chaque partie : 2 à 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas la date 📅 !",
  exemplePhrase: "Depuis 2017, la LGV met Bordeaux à 2 heures de Paris, ce qui attire de nouvelles entreprises comme Ubisoft.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    "La localisation": "Où passe la ligne, et depuis quand.",
    "Rapprocher les territoires": "Réduire le temps de trajet entre Paris et le Sud-Ouest.",
    "Rééquilibrer le réseau": "Réduire les inégalités entre l'Ouest et l'Est de la France, mieux équipé en LGV.",
    "Des acteurs publics": "L'Union européenne, l'État et les collectivités territoriales décident et financent.",
    "Des acteurs privés": "Des entreprises construisent et exploitent la ligne.",
    "Des effets économiques": "La LGV attire des entreprises et crée des emplois à Bordeaux.",
    "L'essor du tourisme": "Les touristes viennent plus nombreux, souvent en train.",
    "Le projet Euratlantique": "Grand projet d'aménagement urbain autour de la gare Saint-Jean.",
    "Des effets contestés": "La LGV a aussi des conséquences négatives.",
    "LGV": "Ligne à grande vitesse : la voie ferrée sur laquelle circulent les TGV.",
    "Tours": "Ville où commence la LGV Sud Europe Atlantique.",
    "2017": "Année de l'inauguration de la LGV Sud Europe Atlantique.",
    "2 heures": "Durée du trajet Paris-Bordeaux en TGV depuis 2017.",
    "Grand Sud-Ouest": "La LGV doit aider le développement de cette partie de la France.",
    "Union européenne": "Elle finance une partie de la LGV.",
    "Bordeaux Métropole": "Collectivité territoriale qui regroupe Bordeaux et les communes voisines.",
    "VINCI": "Entreprise qui a construit la ligne.",
    "LISEA": "Entreprise qui exploite la ligne pendant 50 ans.",
    "Ubisoft": "Entreprise de jeux vidéo qui a ouvert un studio à Bordeaux.",
    "bassin d'Arcachon": "Station balnéaire proche de Bordeaux.",
    "MÉCA": "Maison de l'économie créative et de la culture en Aquitaine, construite dans le quartier Euratlantique.",
    "gare Saint-Jean": "Gare de Bordeaux, où arrivent les TGV.",
    "hausse des prix": "Les logements deviennent plus chers à Bordeaux : les habitants modestes ont du mal à se loger.",
    "Natura 2000": "Réseau européen d'espaces naturels protégés.",
    "aménagement": "Action qui transforme l'espace pour répondre aux besoins des habitants.",
    "acteur": "Personne, groupe ou organisation qui agit sur l'espace et participe à son aménagement."
  },
  defis: [
    { a: "Tours", b: "2 heures", question: "Partie 1 : montre que la LGV rapproche Bordeaux de Paris." },
    { a: "Union européenne", b: "VINCI", question: "Partie 2 : montre que de nombreux acteurs participent au projet." },
    { a: "Ubisoft", b: "hausse des prix", question: "Partie 3 : montre que la LGV a des effets positifs et négatifs à Bordeaux." }
  ],
  poles: [
    { nom: "Un aménagement à l'échelle nationale", icone: "🚄", couleur: "#37474f", angle: 178,
      reveler: [ "échelle nationale", "à l'échelle nationale", "un aménagement national", "aménagement national", "la LGV à l'échelle nationale",
        "réduire les inégalités de transport" ],
      aide: "Commence par la plus grande échelle : où passe la ligne, et quelles inégalités doit-elle réduire ?",
      mots: [ "LGV|ligne à grande vitesse|LGV Sud Europe Atlantique|LGV SEA", "TGV", "inégalités|inégalités entre territoires", "aménagement" ],
      sousThemes: [
        { nom: "La localisation", reveler: [ "localisation", "tracé", "le tracé", "où passe la ligne" ],
          lieux: [ "*Tours|entre Tours et Bordeaux|Tours-Bordeaux", "*Centre-Val de Loire" ],
          dates: [ "2017" ] },
        { nom: "Rapprocher les territoires", reveler: [ "rapprocher", "réduire le temps de trajet", "gain de temps", "enjeux économiques",
            "développer le Sud-Ouest" ],
          mots: [ "*2 heures|2 h|deux heures|Paris-Bordeaux en 2 heures", "*Grand Sud-Ouest|Sud-Ouest", "trafic ferroviaire" ] },
        { nom: "Rééquilibrer le réseau", reveler: [ "rééquilibrer", "rééquilibrage", "réseau LGV", "équilibre Est-Ouest" ],
          mots: [ "*entre l'Ouest et l'Est|Ouest et Est|Est et Ouest", "Paris et le reste du territoire" ] }
      ] },

    { nom: "Des acteurs nombreux", icone: "🤝", couleur: "#1E7B40", angle: 2,
      reveler: [ "acteurs", "les acteurs", "acteurs et leurs rôles", "les acteurs de l'aménagement", "des acteurs à différentes échelles",
        "des acteurs nombreux" ],
      aide: "Qui décide, qui finance, qui construit la ligne ?",
      mots: [ "acteur" ],
      sousThemes: [
        { nom: "Des acteurs publics", reveler: [ "acteurs publics", "pouvoirs publics", "collectivités", "public" ],
          mots: [ "*Union européenne|UE", "*État|l'État", "*Bordeaux Métropole", "*région Nouvelle-Aquitaine|Nouvelle-Aquitaine",
            "*département de la Gironde|Gironde" ] },
        { nom: "Des acteurs privés", reveler: [ "acteurs privés", "entreprises privées", "privé" ],
          mots: [ "*VINCI|Vinci", "*LISEA|Lisea" ] }
      ] },

    { nom: "Des effets à l'échelle locale : Bordeaux", icone: "🍷", couleur: "#8f5a2e", angle: 90,
      reveler: [ "échelle locale", "à l'échelle locale", "effets à Bordeaux", "effets de la LGV", "les effets", "effets à l'échelle locale",
        "conséquences à Bordeaux" ],
      aide: "Change d'échelle : qu'a changé l'arrivée de la LGV à Bordeaux, en bien et en moins bien ?",
      lieux: [ "Bordeaux" ],
      sousThemes: [
        { nom: "Des effets économiques", reveler: [ "effets économiques", "nouvelles entreprises", "création d'emplois", "emplois", "économie" ],
          mots: [ "*Ubisoft", "*Deezer", "*Back Market", "*2 000 emplois|2000 emplois", "bureaux en région" ] },
        { nom: "L'essor du tourisme", reveler: [ "tourisme", "touristes", "hausse du tourisme", "augmentation du tourisme" ],
          mots: [ "*3,7 millions de touristes|3,7 millions", "*œnotourisme|tourisme culturel" ],
          lieux: [ "*bassin d'Arcachon|Arcachon" ] },
        { nom: "Le projet Euratlantique", reveler: [ "Euratlantique", "projet Euratlantique", "aménagements autour de la gare", "quartier Euratlantique" ],
          mots: [ "*MÉCA|MECA", "*gare Saint-Jean|Saint-Jean", "*logements", "*bureaux et commerces", "cité numérique", "30 000 emplois" ] },
        { nom: "Des effets contestés", reveler: [ "limites", "effets négatifs", "critiques", "enjeux environnementaux", "effets contestés", "oppositions" ],
          mots: [ "*hausse des prix|prix de l'immobilier|hausse des loyers", "*viaducs|impact sur le paysage", "*bruit|nuisances sonores",
            "*Natura 2000", "villes moins bien desservies", "riverains" ] }
      ] }
  ]
};
