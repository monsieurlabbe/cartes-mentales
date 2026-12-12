/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 2
   Sujet : les caractéristiques du régime nazi (1933-1939)
   ---------------------------------------------------------------------
   sujet: true  → carte « sujet de brevet » (le fonctionnement est dans moteur.js) :
     1 pôle  = 1 partie du développement. L'élève doit trouver son titre
               (nom, ou une des formules de « reveler ») ; « aide » = indice.
     1 bulle = 1 idée (nom à trouver, ou une des formules de « reveler »).
     *mot dans une bulle = un exemple qui illustre l'idée (un seul suffit).
     La 🔑 est gagnée quand l'élève a trouvé l'idée ET un exemple.
     dates: [...] dans une bulle = dates à trouver (compteur 📅 sur la bulle et sur la partie).
     Les mots sans * sont acceptés mais ne comptent pas.
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H2-sujet-regime-nazi-3",   // changer l'id quand le contenu change : les cartes enregistrées par les élèves repartent de zéro
  titre: "Le régime nazi",
  sousTitre: "Allemagne, 1933-1939",
  fichier: "H2-sujet-regime-nazi",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Présentez les principales caractéristiques du régime mis en place en Allemagne entre 1933 et 1939. Vous illustrerez chaque caractéristique par un exemple. » Retrouve les 3 parties du développement. Dans chaque partie : 2 à 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Les nazis s'appuient sur une police politique, la Gestapo, car ils veulent éliminer tous leurs opposants.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  definitions: {
    // idées (les intitulés sont ceux de la carte mentale du cours)
    "Un seul chef": "Une seule personne dirige le pays et décide de tout.",
    "Arrivée au pouvoir": "La façon dont Hitler devient le dirigeant de l'Allemagne.",
    "Élimination des oppositions": "Tous ceux qui pourraient s'opposer au chef sont interdits ou éliminés.",
    "Police politique": "Police chargée de surveiller et d'arrêter ceux qui s'opposent au régime.",
    "Embrigadement de la jeunesse": "Les enfants et les adolescents sont enrôlés dans une organisation qui leur apprend à obéir au régime.",
    "Propagande et culte de la personnalité": "Les médias sont contrôlés pour faire accepter les idées du régime et faire admirer le chef.",
    "Camps de concentration": "Lieux où le régime enferme ses opposants.",
    "Société raciste et antisémite": "Les nazis classent les êtres humains en « races » et rejettent les Juifs.",
    "L'État prépare la guerre et la conquête": "L'Allemagne se donne les moyens militaires d'agrandir son territoire.",
    // exemples
    "Hitler": "Chef du parti nazi, il dirige l'Allemagne de 1933 à 1945.",
    "chancelier": "Chef du gouvernement en Allemagne : Hitler est nommé à ce poste par le président Hindenburg.",
    "pleins pouvoirs": "Droit de gouverner seul, sans le Parlement : Hitler l'obtient en mars 1933.",
    "incendie du Reichstag": "Le Parlement allemand brûle en février 1933 : Hitler en profite pour suspendre les libertés.",
    "NSDAP": "Le parti nazi, seul parti autorisé en Allemagne à partir de 1933.",
    "Nuit des longs couteaux": "En 1934, Hitler fait assassiner ses rivaux à l'intérieur de son propre camp, les chefs des SA.",
    "Gestapo": "La police politique secrète des nazis.",
    "SA et SS": "Milices du parti nazi qui font régner la violence et la terreur.",
    "Jeunesses hitlériennes": "Organisation qui embrigade les jeunes Allemands dans l'idéologie nazie.",
    "Goebbels": "Ministre de la Propagande d'Hitler.",
    "Führer": "Titre que prend Hitler : le « guide » de l'Allemagne.",
    "Dachau": "Premier camp de concentration, ouvert près de Munich dès 1933.",
    "Lois de Nuremberg": "Lois qui retirent aux Juifs leurs droits de citoyens allemands.",
    "Nuit de Cristal": "Pogrom : synagogues et magasins juifs détruits dans toute l'Allemagne.",
    "réarmement": "L'Allemagne reconstruit son armée, malgré le traité de Versailles.",
    "Anschluss": "Annexion de l'Autriche par l'Allemagne nazie.",
    // dates
    "30 janvier 1933": "Date où Hitler est nommé chancelier de l'Allemagne.",
    "1934": "L'année de la Nuit des longs couteaux ; Hitler devient le Führer.",
    "1935": "L'année des lois de Nuremberg.",
    "1938": "L'année de la Nuit de Cristal et de l'Anschluss."
  },
  // un ou deux défis par partie : relier deux exemples en répondant à la question
  defis: [
    { a: "Hitler", b: "pleins pouvoirs", question: "Partie 1 : explique comment Hitler met en place sa dictature." },
    { a: "Gestapo", b: "Jeunesses hitlériennes", question: "Partie 2 : montre que le régime repose sur la terreur et l'embrigadement." },
    { a: "Lois de Nuremberg", b: "Nuit de Cristal", question: "Partie 3 : montre que les Juifs sont persécutés en Allemagne." },
    { a: "réarmement", b: "Anschluss", question: "Partie 3 : montre qu'Hitler prépare la guerre." }
  ],
  // angle : -90 = en haut, 0 = à droite, 90 = en bas, 180 = à gauche
  poles: [
    { nom: "Mise en place d'une dictature", icone: "👤", couleur: "#37474f", angle: 178,
      reveler: [ "dictature", "une dictature", "la dictature", "installation de la dictature", "Hitler installe une dictature",
        "Hitler met en place une dictature", "dictature nazie", "dictature d'Hitler", "fin de la démocratie" ],
      aide: "Quel type de régime Hitler met-il en place dès 1933 ? C'est le contraire d'une démocratie.",
      dates: [ "février 1933|27-28 février 1933|27 février 1933", "mars 1933" ],
      personnes: [ "Hindenburg|président Hindenburg" ],
      mots: [ "dictature|dictature nazie", "IIIe Reich|Troisième Reich|Reich|Allemagne nazie|régime nazi", "croix gammée|svastika",
        "suppression des libertés|libertés supprimées|fin des libertés|plus de libertés" ],
      sousThemes: [
        { nom: "Un seul chef", reveler: [ "chef", "un chef", "chef unique", "le dictateur", "dictateur", "un seul chef : le dictateur", "un chef tout-puissant" ],
          personnes: [ "*Hitler|Adolf Hitler" ] },
        { nom: "Arrivée au pouvoir", reveler: [ "prise du pouvoir", "Hitler arrive au pouvoir", "Hitler prend le pouvoir", "accession au pouvoir" ],
          mots: [ "*chancelier|nommé chancelier|Hitler chancelier", "*pleins pouvoirs" ],
          evenements: [ "*incendie du Reichstag|incendie du Parlement" ],
          dates: [ "30 janvier 1933|30/01/1933|janvier 1933|1933" ] },
        { nom: "Élimination des oppositions", reveler: [ "élimination des opposants", "éliminer les opposants", "éliminer les oppositions",
            "plus d'opposition", "opposition", "oppositions", "opposants" ],
          mots: [ "*NSDAP|parti nazi|parti unique|un seul parti|1 seul parti|1 seul parti politique" ],
          evenements: [ "*Nuit des longs couteaux" ],
          dates: [ "1934" ] }
      ] },

    { nom: "Un régime fondé sur la terreur et l'embrigadement", icone: "📣", couleur: "#8f5a2e", angle: 2,
      reveler: [ "terreur", "embrigadement", "terreur et embrigadement", "la terreur et l'embrigadement", "régime de terreur",
        "contrôle de la société", "contrôler la société", "société contrôlée", "soumission de la société", "soumission et obéissance",
        "soumission et obéissance de la société", "obéissance de la société", "société embrigadée" ],
      aide: "Par quels moyens le régime obtient-il la soumission et l'obéissance de la société ? Il y en a deux : la peur et…",
      mots: [ "terreur", "embrigadement|endoctrinement", "censure" ],
      sousThemes: [
        { nom: "Police politique", reveler: [ "surveillance et terreur", "surveillance", "police secrète", "police" ],
          mots: [ "*Gestapo", "*SA et SS|SA|SS|sections d'assaut" ] },
        { nom: "Embrigadement de la jeunesse", reveler: [ "embrigadement des jeunes", "jeunesse embrigadée", "endoctrinement de la jeunesse",
            "endoctrinement des jeunes", "contrôle de la jeunesse" ],
          mots: [ "*Jeunesses hitlériennes|Hitlerjugend|Jeunesse hitlérienne" ] },
        { nom: "Propagande et culte de la personnalité", reveler: [ "propagande", "la propagande", "culte de la personnalité", "culte du chef",
            "médias contrôlés", "contrôle des médias" ],
          personnes: [ "*Goebbels|Joseph Goebbels|ministre de la Propagande" ],
          mots: [ "*Führer|guide" ] },
        { nom: "Camps de concentration", reveler: [ "camps", "camp de concentration", "les camps" ],
          lieux: [ "*Dachau" ] }
      ] },

    { nom: "Un projet de société raciste et guerrier", icone: "⛔", couleur: "#a8201a", angle: 90,
      reveler: [ "projet de société", "un projet de société", "raciste et guerrier", "projet raciste", "projet raciste et guerrier",
        "idéologie raciste et guerrière", "idéologie raciste", "idéologie nazie", "idéologie", "nazisme" ],
      aide: "Quelle société et quel avenir Hitler veut-il pour l'Allemagne ? Pense à sa vision des « races » et à ses voisins.",
      dates: [ "1939", "1937" ],
      mots: [ "Mein Kampf" ],
      sousThemes: [
        { nom: "Société raciste et antisémite", reveler: [ "antisémitisme", "antisémite", "racisme", "raciste", "société raciste",
            "haine des Juifs", "persécution des Juifs", "exclusion des Juifs", "rejet des Juifs" ],
          evenements: [ "*Lois de Nuremberg|lois raciales|lois de 1935", "*Nuit de Cristal|pogrom" ],
          mots: [ "supériorité de la race aryenne|race aryenne|aryens|race supérieure", "Juifs|Juifs indésirables" ],
          dates: [ "1935", "1938|novembre 1938|9 novembre 1938" ] },
        { nom: "L'État prépare la guerre et la conquête", reveler: [ "préparer la guerre", "préparation de la guerre", "prépare la guerre",
            "guerre", "la guerre", "conquête", "guerre et conquête", "la guerre et la conquête" ],
          mots: [ "*réarmement|réarmer", "espace vital|Lebensraum", "service militaire obligatoire|service militaire" ],
          evenements: [ "*Anschluss|annexion de l'Autriche", "guerre d'Espagne|Guernica|aide à Franco" ],
          lieux: [ "Autriche" ],
          dates: [ "1938|mars 1938" ] }
      ] }
  ]
};
