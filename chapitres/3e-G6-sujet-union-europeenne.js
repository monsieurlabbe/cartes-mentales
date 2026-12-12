/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Géographie, chapitre 6
   Sujet : l'Union européenne, un territoire de référence et d'appartenance pour la France
   ---------------------------------------------------------------------
   Parties et idées reprises de la carte mentale du cours, de sa banque de mots et de
   l'étude de cas Grande Région.
   Mis à jour par rapport au cours : « marché unique » (depuis 1993) ; la zone euro compte 21 États
   depuis 2026 et l'espace Schengen 29, dont 25 de l'UE ; la Lorraine fait partie de la région Grand Est.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-G6-sujet-union-europeenne-1",
  titre: "La France dans l'Union européenne",
  sousTitre: "Un territoire de référence",
  fichier: "G6-sujet-union-europeenne",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que l'Union européenne est un territoire de référence et d'appartenance pour la France et ses habitants. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑.",
  exemplePhrase: "Grâce à l'espace Schengen, les travailleurs frontaliers de Lorraine franchissent sans contrôle la frontière du Luxembourg.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "Luxembourg": null, "Allemagne": null, "Belgique": null },
  definitions: {
    "Un marché unique": "Les marchandises, les services et les capitaux circulent sans droits de douane entre les pays de l'UE.",
    "Une monnaie commune": "21 pays de l'UE ont l'euro comme monnaie.",
    "Un espace de libre circulation": "Les personnes passent les frontières sans contrôle systématique.",
    "Des valeurs communes, mais des eurosceptiques": "Les pays de l'UE partagent des valeurs, mais certains citoyens se méfient de l'Union.",
    "La politique de cohésion": "L'UE finance les régions les plus pauvres pour réduire les inégalités.",
    "Des projets communs": "Des politiques menées ensemble par tous les pays de l'UE.",
    "Des réseaux de transport européens": "Des routes, des voies ferrées et des tunnels pensés à l'échelle de l'Europe.",
    "Une position de carrefour": "La France est située entre l'Europe du Nord et l'Europe du Sud.",
    "Des villes européennes": "Des villes françaises accueillent des institutions ou des entreprises européennes.",
    "Des régions transfrontalières": "Des régions de part et d'autre d'une frontière coopèrent.",
    "zone euro": "Ensemble des 21 pays de l'UE qui utilisent l'euro (depuis 2026).",
    "espace Schengen": "Espace de 29 pays (dont 25 de l'UE) sans contrôle systématique aux frontières intérieures.",
    "démocratie": "Valeur commune aux pays de l'UE, avec l'État de droit et les droits de l'homme.",
    "Brexit": "Sortie du Royaume-Uni de l'UE en 2020.",
    "FEDER": "Fonds européen de développement régional.",
    "FSE": "Fonds social européen : il finance l'emploi et la formation.",
    "PAC": "Politique agricole commune : aides de l'UE aux agriculteurs.",
    "Erasmus": "Programme qui permet aux étudiants et aux élèves d'étudier dans un autre pays de l'UE.",
    "Lyon-Turin": "Liaison ferroviaire en construction entre la France et l'Italie.",
    "Strasbourg": "Ville du Parlement européen.",
    "Toulouse": "Ville du siège d'Airbus, entreprise européenne.",
    "Grande Région": "Région transfrontalière entre la France (Lorraine), le Luxembourg, la Belgique (Wallonie) et l'Allemagne (Sarre, Rhénanie-Palatinat).",
    "travailleurs frontaliers": "Personnes qui vivent dans un pays et travaillent dans un pays voisin.",
    "Interreg": "Programme de l'UE qui finance la coopération entre régions de pays différents.",
    "eurorégion": "Espace frontalier où les collectivités coopèrent de part et d'autre de la frontière."
  },
  defis: [
    { a: "zone euro", b: "espace Schengen", question: "Partie 1 : montre que les pays de l'UE partagent un même espace." },
    { a: "FEDER", b: "Erasmus", question: "Partie 2 : montre que l'UE mène des politiques communes." },
    { a: "Strasbourg", b: "travailleurs frontaliers", question: "Partie 3 : montre que la France est bien intégrée dans l'UE." }
  ],
  poles: [
    { nom: "Une association de 27 États", icone: "🏛️", couleur: "#37474f", angle: 178,
      reveler: [ "association de 27 États", "27 États", "une union d'États", "27 pays", "association d'États" ],
      aide: "Combien de pays forment l'UE, et que partagent-ils ?",
      mots: [ "Union européenne|UE", "États membres|pays membres" ],
      sousThemes: [
        { nom: "Un marché unique", reveler: [ "marché unique", "marché commun", "libre circulation des marchandises" ],
          mots: [ "*sans droits de douane|pas de droits de douane|suppression des droits de douane", "*libre circulation des marchandises et des services|marchandises" ] },
        { nom: "Une monnaie commune", reveler: [ "monnaie commune", "monnaie unique" ],
          mots: [ "*zone euro|euro", "21 pays|21 États" ] },
        { nom: "Un espace de libre circulation", reveler: [ "libre circulation", "libre circulation des personnes", "circuler librement" ],
          mots: [ "*espace Schengen|Schengen", "29 États|29 pays" ] },
        { nom: "Des valeurs communes, mais des eurosceptiques", reveler: [ "valeurs communes", "valeurs", "eurosceptiques", "euroscepticisme" ],
          mots: [ "*démocratie|droits de l'homme|État de droit", "*Brexit" ] }
      ] },

    { nom: "Des politiques communes", icone: "🤝", couleur: "#1E7B40", angle: 2,
      reveler: [ "politiques communes", "politiques européennes", "des politiques communes", "politiques de l'UE" ],
      aide: "L'UE ne fait pas que supprimer les frontières : elle agit et finance. Dans quels domaines ?",
      sousThemes: [
        { nom: "La politique de cohésion", reveler: [ "cohésion", "politique de cohésion", "réduire les inégalités régionales", "inégalités régionales",
            "fonds structurels" ],
          mots: [ "*FEDER|Fonds européen de développement régional", "*FSE|Fonds social européen", "*Fonds de cohésion|FC" ] },
        { nom: "Des projets communs", reveler: [ "projets communs", "projets européens", "programmes européens" ],
          mots: [ "*PAC|politique agricole commune", "*Erasmus|Erasmus+" ] },
        { nom: "Des réseaux de transport européens", reveler: [ "réseaux de transport", "transports européens", "réseaux européens", "transports" ],
          mots: [ "*Lyon-Turin|liaison Lyon-Turin|tunnel Lyon-Turin", "*LGV Est européenne|LGV Est", "*autoroutes|autoroute" ] }
      ] },

    { nom: "La France dans l'UE", icone: "🗺️", couleur: "#8f5a2e", angle: 90,
      reveler: [ "la France dans l'UE", "France dans l'Union européenne", "place de la France", "la France en Europe",
        "intégration de la France", "France intégrée" ],
      aide: "Où est la France en Europe, et comment ses villes et ses régions sont-elles liées aux autres pays ?",
      mots: [ "France|pays fondateur" ],
      sousThemes: [
        { nom: "Une position de carrefour", reveler: [ "carrefour", "position de carrefour", "position centrale", "entre l'Europe du Nord et l'Europe du Sud" ],
          mots: [ "*Europe du Nord et Europe du Sud|Nord et Sud", "*façades maritimes|ports", "Le Havre", "Marseille" ] },
        { nom: "Des villes européennes", reveler: [ "villes européennes", "villes françaises européennes", "institutions européennes en France" ],
          lieux: [ "*Strasbourg|Parlement européen", "*Toulouse|Airbus" ] },
        { nom: "Des régions transfrontalières", reveler: [ "régions transfrontalières", "transfrontalier", "coopération transfrontalière", "eurorégion",
            "coopération territoriale" ],
          lieux: [ "*Grande Région", "*Luxembourg", "Metz", "Sarrebruck", "Trèves", "Lorraine|Grand Est" ],
          mots: [ "*travailleurs frontaliers|frontaliers|transfrontaliers", "*Interreg", "GECT", "Mobiregio" ] }
      ] }
  ]
};
