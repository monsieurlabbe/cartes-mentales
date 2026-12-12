/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 3
   Sujet : la Seconde Guerre mondiale, une guerre d'anéantissement
   ---------------------------------------------------------------------
   Parties et idées reprises de la carte mentale du cours (I, II, III).
   ATTENTION : la carte du cours est une version à trous. Les exemples
   viennent de ses rares mentions (Varsovie, Londres, Dresde, 6 et 9 août
   1945), de la fiche Stalingrad / génocide au dos, et pour le reste des
   réponses attendues habituelles : À RELIRE par le professeur.
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H3-sujet-aneantissement-1",
  titre: "Une guerre d'anéantissement",
  sousTitre: "Seconde Guerre mondiale, 1939-1945",
  fichier: "H3-sujet-guerre-aneantissement",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Montrez que la Seconde Guerre mondiale est une guerre d'anéantissement. » Retrouve les 3 parties du développement. Dans chaque partie : 3 ou 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "La violence touche aussi les civils, car les villes sont bombardées, comme Londres ou Dresde.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  // pas de drapeaux sur cette carte : ceux de 1939-1945 ne sont pas ceux d'aujourd'hui
  drapeaux: { "allemagne": null, "italie": null, "japon": null, "royaume uni": null, "angleterre": null, "grande bretagne": null,
              "etat uni": null, "pologne": null },
  definitions: {
    "Pays de l'Axe": "L'alliance formée autour de l'Allemagne nazie.",
    "Pays des Alliés": "Les pays qui combattent l'Axe.",
    "Guerre totale": "Conflit armé qui mobilise tout un pays afin d'en détruire un autre.",
    "Bombardements des villes": "Les avions attaquent directement les habitants, loin du front.",
    "Violences de masse": "Violences exercées à grande échelle sur les soldats et les populations civiles.",
    "Des idéologies opposées": "Les deux camps se battent aussi pour des idées qui s'excluent : elles renforcent la violence.",
    "Bilan humain total": "Le nombre de morts de toute la guerre, militaires et civils.",
    "Ghettos": "Quartiers fermés où les Juifs sont enfermés et meurent de faim et de maladies.",
    "Shoah par balles": "Fusillades de masse des Juifs en URSS.",
    "Solution finale": "Nom donné par les nazis à l'extermination des Juifs dans des centres de mise à mort.",
    "Bilan humain lourd": "Le nombre de victimes du génocide.",
    "Stalingrad": "Ville d'URSS où une bataille oppose Allemands et Soviétiques ; environ 450 000 soldats tués de chaque côté.",
    "Hiroshima": "Ville japonaise détruite par la première bombe atomique.",
    "Einsatzgruppen": "Groupes de soldats SS chargés d'exterminer les Juifs et les opposants sur le front russe.",
    "Babi Yar": "Massacre de plus de 100 000 personnes en Ukraine.",
    "Auschwitz": "Le plus grand centre de mise à mort, en Pologne.",
    "chambres à gaz": "Salles où les victimes sont tuées avec un gaz, le Zyklon B.",
    "Varsovie": "Ville de Pologne où se trouve le plus grand ghetto.",
    "6 et 9 août 1945": "Dates des deux bombes atomiques lancées sur le Japon.",
    "1942-1943": "Les années de la bataille de Stalingrad.",
    "1941-1942": "Les années des fusillades de masse en URSS.",
    "1942-1945": "Les années de la « solution finale »."
  },
  defis: [
    { a: "Allemagne", b: "URSS", question: "Partie 1 : montre que la guerre oppose deux camps à l'échelle du monde." },
    { a: "Stalingrad", b: "Hiroshima", question: "Partie 2 : montre que la violence touche les militaires comme les civils." },
    { a: "Einsatzgruppen", b: "Auschwitz", question: "Partie 3 : décris les étapes du génocide des Juifs et des Tsiganes." }
  ],
  poles: [
    { nom: "Une guerre planétaire et totale", icone: "🌍", couleur: "#37474f", angle: 178,
      reveler: [ "guerre planétaire", "planétaire", "guerre mondiale", "mondiale", "planétaire et totale", "guerre planétaire et totale",
        "une guerre mondiale et totale" ],
      aide: "Deux adjectifs : l'un dit OÙ on se bat, l'autre QUI est mobilisé.",
      lieux: [ "Europe", "Asie", "Pacifique|océan Pacifique", "Afrique|Afrique du Nord" ],
      dates: [ "1939|1er septembre 1939|septembre 1939", "1945|8 mai 1945|2 septembre 1945" ],
      personnes: [ "Hitler", "Mussolini", "Hirohito", "Churchill", "Roosevelt", "Staline" ],
      sousThemes: [
        { nom: "Pays de l'Axe", reveler: [ "Axe", "l'Axe", "les pays de l'Axe", "forces de l'Axe" ],
          lieux: [ "*Allemagne|Allemagne nazie", "*Italie", "*Japon" ] },
        { nom: "Pays des Alliés", reveler: [ "Alliés", "les Alliés" ],
          lieux: [ "*Royaume-Uni|Angleterre|Grande-Bretagne", "*États-Unis|USA", "*URSS|Union soviétique" ] },
        { nom: "Guerre totale", reveler: [ "totale", "mobilisation totale", "mobilisation", "une guerre totale" ],
          mots: [ "*mobilisation des civils|civils mobilisés", "*mobilisation des colonies|colonies mobilisées|colonies",
            "économie de guerre|usines d'armement" ] }
      ] },

    { nom: "Une violence extrême", icone: "💥", couleur: "#8f5a2e", angle: 2,
      reveler: [ "violence extrême", "violences extrêmes", "violence", "violences", "extrême violence", "une violence extrême" ],
      aide: "Comment qualifier la violence de cette guerre, qui dépasse tout ce qu'on avait connu ?",
      mots: [ "tanks|chars", "missiles V2|V2", "armes industrielles|armes produites de façon industrielle", "anéantissement|guerre d'anéantissement" ],
      sousThemes: [
        { nom: "Bombardements des villes", reveler: [ "bombardements", "bombardement", "villes bombardées", "bombardements de villes" ],
          lieux: [ "*Londres", "*Dresde", "*Hiroshima", "*Nagasaki" ],
          mots: [ "bombes atomiques|bombe atomique", "Blitz" ],
          dates: [ "6 et 9 août 1945|août 1945|6 août 1945|9 août 1945|1945" ] },
        { nom: "Violences de masse", reveler: [ "violence de masse", "violences contre les militaires et les civils", "massacres" ],
          lieux: [ "*Stalingrad|bataille de Stalingrad" ],
          mots: [ "450 000 soldats tués|450 000", "100 000 civils tués", "terre brûlée", "prisonniers" ],
          dates: [ "1942-1943|1942 - 1943|1942|1943|juillet 1942|février 1943" ] },
        { nom: "Des idéologies opposées", reveler: [ "idéologies", "idéologies opposées", "guerre idéologique", "idéologie" ],
          mots: [ "*nazisme", "*fascisme", "*communisme" ] },
        { nom: "Bilan humain total", reveler: [ "bilan total", "bilan de la guerre", "bilan humain de la guerre" ],
          mots: [ "*45 millions de civils|45 millions|45 millions de morts civils", "*18,6 millions de militaires|18,6 millions|18 millions de militaires|18 millions",
            "*60 millions de morts|60 millions|plus de 60 millions de morts|50 millions de morts|50 millions" ] }
      ] },

    { nom: "Le génocide des Juifs et des Tsiganes", icone: "🕯️", couleur: "#a8201a", angle: 90,
      reveler: [ "génocide", "le génocide", "génocide des Juifs", "génocide des Juifs et des Tsiganes", "Shoah", "la Shoah",
        "extermination des Juifs", "extermination des Juifs et des Tsiganes", "extermination" ],
      aide: "Comment appelle-t-on l'extermination programmée et systématique de tout un peuple ?",
      mots: [ "Shoah|Holocauste", "Juifs", "Tsiganes|Tziganes", "SS", "étoile jaune" ],
      sousThemes: [
        { nom: "Ghettos", reveler: [ "ghetto", "les ghettos" ],
          lieux: [ "*Varsovie|ghetto de Varsovie", "Pologne" ],
          mots: [ "faim et maladies|faim|maladies" ] },
        { nom: "Shoah par balles", reveler: [ "fusillades", "fusillades de masse", "massacres par balles", "la Shoah par balles" ],
          mots: [ "*Einsatzgruppen|Einsatzgruppe" ],
          evenements: [ "*Babi Yar|massacre de Babi Yar" ],
          dates: [ "1941-1942|1941 - 1942|1941" ] },
        { nom: "Solution finale", reveler: [ "la solution finale", "extermination dans les camps", "camps de la mort" ],
          lieux: [ "*Auschwitz|Auschwitz-Birkenau" ],
          mots: [ "*chambres à gaz|chambre à gaz", "*centres de mise à mort|centre de mise à mort|camps d'extermination|camp d'extermination",
            "Zyklon B", "fours crématoires|four crématoire", "trains|déportation" ],
          dates: [ "1942-1945|1942 - 1945|1942" ] },
        { nom: "Bilan humain lourd", reveler: [ "bilan du génocide", "bilan de la Shoah", "nombre de victimes" ],
          mots: [ "*6 millions de Juifs|6 millions|près de 6 millions de Juifs|5,8 millions de Juifs|5,8 millions" ] }
      ] }
  ]
};
