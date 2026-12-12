/* =====================================================================
   CARTE MENTALE « SUJET DE BREVET » — 3e, Histoire, chapitre 8
   Sujet : enjeux et conflits dans le monde après 1989
   ---------------------------------------------------------------------
   Parties, idées et exemples repris de la carte mentale du cours (I, II, III).
   Mis à jour par rapport au cours : Afghanistan 2001-2021 ; armée française partie du Mali en 2022 ;
   guerre en Ukraine (2022) ajoutée ; BRICS+ élargis.
   Consigne rédigée sur le modèle du DNB (pas un sujet tombé).
   Mode d'emploi du format : voir l'en-tête de chapitre-3e-H2-sujet-nazi.js
   ===================================================================== */
const CONFIG = {
  sujet: true,
  id: "3e-H8-sujet-monde-1",
  titre: "Le monde après 1989",
  sousTitre: "Enjeux et conflits",
  fichier: "H8-sujet-monde-apres-1989",
  exemple: "Écris une idée, un exemple ou le titre d'une partie…",
  consigne: "Sujet de brevet : « Décrivez les rapports de puissance, les conflits et les grands enjeux du monde depuis 1989. » Retrouve les 3 parties du développement. Dans chaque partie : 2 à 4 idées, chacune avec un exemple. Idée + exemple = 🔑. N'oublie pas les dates 📅 !",
  exemplePhrase: "Le 11 septembre 2001, l'organisation terroriste Al-Qaïda frappe New York : le terrorisme islamiste devient une menace mondiale.",
  objectifPhrases: 3,
  afficherPolesCaches: true,
  centreY: 0.36,
  drapeaux: { "Chine": null, "Russie": null, "Ukraine": null, "Mali": null, "Syrie": null, "Afghanistan": null },
  definitions: {
    "Une hyperpuissance américaine": "Après 1991, les États-Unis sont la seule superpuissance : ils dominent le monde.",
    "La fin de l'URSS": "L'URSS disparaît et se divise en quinze États.",
    "Des puissances concurrentes": "D'autres puissances contestent la domination des États-Unis : le monde devient multipolaire.",
    "Des guerres civiles": "Guerres entre des groupes d'habitants d'un même pays.",
    "Le terrorisme islamiste": "Attentats commis par des groupes qui se réclament d'une lecture extrémiste de l'islam.",
    "Des interventions militaires": "Des armées étrangères interviennent dans un pays en guerre.",
    "Le retour de la guerre en Europe": "Une guerre entre États éclate de nouveau sur le continent européen.",
    "Une prise de conscience internationale": "Les États se réunissent pour lutter contre le réchauffement climatique.",
    "La mobilisation de la société civile": "Des citoyens et des associations agissent pour le climat.",
    "guerre du Golfe": "En 1991, les États-Unis mènent une coalition contre l'Irak, qui avait envahi le Koweït.",
    "gendarme du monde": "Rôle que prennent les États-Unis en intervenant dans les conflits.",
    "éclatement de l'URSS": "En décembre 1991, l'URSS se divise en quinze États, dont la Russie.",
    "BRICS": "Brésil, Russie, Inde, Chine, Afrique du Sud, rejoints depuis 2024 par d'autres pays (BRICS+).",
    "Chine": "Deuxième puissance économique mondiale, rivale des États-Unis.",
    "Syrie": "Pays en guerre civile à partir de 2011 ; le régime de Bachar el-Assad tombe en décembre 2024.",
    "Al-Qaïda": "Organisation terroriste islamiste responsable des attentats du 11 septembre 2001.",
    "Daech": "Organisation terroriste islamiste, appelée aussi « État islamique ».",
    "Afghanistan": "Pays où les États-Unis et leurs alliés interviennent de 2001 à 2021.",
    "opération Serval": "Intervention de l'armée française au Mali en 2013 contre les groupes islamistes.",
    "Ukraine": "Pays envahi par la Russie en février 2022.",
    "COP21": "Conférence de l'ONU sur le climat, à Paris en 2015.",
    "accord de Paris": "Accord de 2015 où 195 pays s'engagent à limiter leurs émissions de gaz à effet de serre.",
    "Greta Thunberg": "Jeune militante suédoise pour le climat, qui a parlé à l'ONU.",
    "1991": "Année de la guerre du Golfe et de la fin de l'URSS.",
    "11 septembre 2001": "Date des attentats d'Al-Qaïda à New York et Washington.",
    "2015": "Année de la COP21 et de l'accord de Paris sur le climat.",
    "février 2022": "Date de l'invasion de l'Ukraine par la Russie."
  },
  defis: [
    { a: "guerre du Golfe", b: "BRICS", question: "Partie 1 : montre que les États-Unis dominent le monde après 1991, puis sont concurrencés." },
    { a: "Al-Qaïda", b: "opération Serval", question: "Partie 2 : montre que le terrorisme islamiste provoque des guerres." },
    { a: "accord de Paris", b: "Greta Thunberg", question: "Partie 3 : montre que la lutte contre le réchauffement climatique mobilise États et citoyens." }
  ],
  poles: [
    { nom: "Vers un monde multipolaire", icone: "🌐", couleur: "#37474f", angle: 178,
      reveler: [ "monde multipolaire", "multipolaire", "vers un monde multipolaire", "nouveaux rapports de puissance", "rapports de puissance",
        "les puissances" ],
      aide: "Après la guerre froide, une seule superpuissance domine… puis d'autres apparaissent. Comment appelle-t-on un monde à plusieurs pôles ?",
      mots: [ "hyperpuissance", "fin de la guerre froide", "Union européenne|UE", "Inde", "Brésil" ],
      sousThemes: [
        { nom: "Une hyperpuissance américaine", reveler: [ "hyperpuissance américaine", "domination des États-Unis", "les États-Unis dominent",
            "puissance américaine", "États-Unis hyperpuissance" ],
          evenements: [ "*guerre du Golfe" ],
          mots: [ "*gendarme du monde|gendarmes du monde" ],
          dates: [ "1991" ] },
        { nom: "La fin de l'URSS", reveler: [ "fin de l'URSS", "disparition de l'URSS", "chute de l'URSS", "effondrement de l'URSS" ],
          mots: [ "*éclatement de l'URSS|morcellement de l'URSS|quinze États" ],
          pays: [ "Russie" ],
          dates: [ "décembre 1991" ] },
        { nom: "Des puissances concurrentes", reveler: [ "puissances concurrentes", "concurrents des États-Unis", "nouvelles puissances",
            "puissances émergentes", "pays émergents" ],
          mots: [ "*BRICS|BRICS+" ],
          pays: [ "*Chine" ] }
      ] },

    { nom: "La multiplication des conflits", icone: "⚔️", couleur: "#8f5a2e", angle: 2,
      reveler: [ "multiplication des conflits", "conflits", "les conflits", "de nombreux conflits", "guerres et tensions", "un monde instable" ],
      aide: "Le monde n'est pas en paix après 1989 : quels types de violences et de guerres ?",
      mots: [ "arc des crises", "Moyen-Orient", "Afrique" ],
      sousThemes: [
        { nom: "Des guerres civiles", reveler: [ "guerres civiles", "guerre civile" ],
          pays: [ "*Syrie" ],
          dates: [ "2011" ] },
        { nom: "Le terrorisme islamiste", reveler: [ "terrorisme", "terrorisme islamiste", "attentats", "attaques terroristes", "organisations islamistes" ],
          mots: [ "*Al-Qaïda|Al Qaida", "*Daech|État islamique", "attentats de 2015|Charlie Hebdo|13 novembre" ],
          lieux: [ "New York" ],
          dates: [ "11 septembre 2001|2001" ] },
        { nom: "Des interventions militaires", reveler: [ "interventions militaires", "intervention militaire", "interventions étrangères",
            "intervention de la France" ],
          pays: [ "*Afghanistan|guerre d'Afghanistan", "Mali" ],
          mots: [ "*opération Serval|Serval", "Barkhane|opération Barkhane", "MINUSMA" ],
          dates: [ "2013" ] },
        { nom: "Le retour de la guerre en Europe", reveler: [ "guerre en Europe", "retour de la guerre", "guerre entre États" ],
          pays: [ "*Ukraine|guerre en Ukraine|invasion de l'Ukraine" ],
          dates: [ "février 2022|2022|24 février 2022" ] }
      ] },

    { nom: "Le défi climatique", icone: "🌡️", couleur: "#a8201a", angle: 90,
      reveler: [ "climat", "défi climatique", "réchauffement climatique", "enjeux climatiques", "le défi des enjeux climatiques",
        "changement climatique" ],
      aide: "Quel grand enjeu concerne toute la planète et mobilise États et citoyens ?",
      mots: [ "gaz à effet de serre", "engagements non respectés|engagements peu respectés" ],
      sousThemes: [
        { nom: "Une prise de conscience internationale", reveler: [ "prise de conscience", "conférences internationales", "accords internationaux",
            "les États s'engagent" ],
          mots: [ "*COP21|COP 21", "*accord de Paris|accords de Paris", "195 pays" ],
          dates: [ "2015" ] },
        { nom: "La mobilisation de la société civile", reveler: [ "société civile", "mobilisation des citoyens", "mobilisation citoyenne",
            "citoyens mobilisés" ],
          personnes: [ "*Greta Thunberg|Greta" ],
          mots: [ "*marches pour le climat|marche pour le climat" ] }
      ] }
  ]
};
