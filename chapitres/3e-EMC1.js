/* =====================================================================
   CARTE MENTALE — 3e, EMC : Les règles du jeu démocratique
   ---------------------------------------------------------------------
   Contenu du chapitre seulement ; le fonctionnement est dans moteur.js.
   Mode d'emploi complet : voir l'en-tête de chapitre-3e-H1.js.
     *mot = idée essentielle 🔑 (les étoiles ★ sont calculées dessus)
     +mot = pépite 💎      a|b = variantes d'une même idée
     essentiel: true dans un sous-thème = le nom de la bulle est une idée 🔑
   ===================================================================== */
const CONFIG = {
  id: "3e-EMC1-regles-du-jeu-democratique",
  titre: "Les règles du jeu démocratique",
  sousTitre: "La Ve République et l'Union européenne",
  exemple: "Ex. : Constitution, laïque, Parlement, référendum…",
  exemplePhrase: "Le Parlement vote les lois, puis le président de la République les promulgue.",
  objectifPhrases: 3,
  consigne: "Écris un mot ou une expression qui te fait penser aux règles de la démocratie en France et dans l'Union européenne, puis valide. Découvre les 6 pôles, gagne jusqu'à ★★★ dans chacun grâce aux idées 🔑 et trouve le nom des bulles « ? ». Les 💎 sont des pépites !",
  afficherPolesCaches: true,
  legende: [
    { label: "La République française", couleur: "#1f4e9c", drapeau: true },
    { label: "L'Union européenne", couleur: "#0b3d91" },
    { label: "Les citoyens", couleur: "#00838f" }
  ],
  definitions: {
    "Constitution": "Texte fondamental qui organise les pouvoirs de l'État, définit le fonctionnement des institutions et garantit les droits et libertés.",
    "1958": "Année où la Constitution actuelle (celle de la Ve République) est adoptée.",
    "Conseil constitutionnel": "Il vérifie que les lois respectent la Constitution.",
    "QPC": "Question prioritaire de constitutionnalité : lors d'un procès, on peut contester une loi qui porterait atteinte aux droits garantis par la Constitution.",
    "indivisible": "La République forme un seul ensemble : la même loi s'applique à tous, partout sur le territoire.",
    "laïque": "L'État est indépendant des religions : il n'en favorise aucune et garantit la liberté de croire ou de ne pas croire.",
    "démocratique": "Le pouvoir appartient au peuple, qui choisit ses représentants par des élections libres.",
    "sociale": "La République aide et protège les plus fragiles et lutte contre les inégalités.",
    "souveraineté nationale": "Le pouvoir appartient au peuple, qui l'exerce par ses représentants élus et par le référendum.",
    "représentants élus": "Les personnes que les citoyens choisissent par le vote pour décider à leur place.",
    "référendum": "Vote où les citoyens répondent directement par oui ou par non à une question.",
    "Parlement": "Il vote les lois. Il est formé de deux assemblées : l'Assemblée nationale et le Sénat.",
    "Assemblée nationale": "Assemblée de 577 députés élus pour 5 ans par les citoyens.",
    "Sénat": "Assemblée de 321 sénateurs, la deuxième chambre du Parlement.",
    "président de la République": "Chef de l'État, élu pour 5 ans au suffrage universel direct.",
    "Gouvernement": "Ensemble des ministres dirigé par le Premier ministre : il fait appliquer les lois.",
    "Premier ministre": "Il est nommé par le président de la République et dirige le Gouvernement.",
    "juges": "Ils jugent en appliquant les lois, dans les tribunaux.",
    "initiative": "Première étape : un projet de loi (Gouvernement) ou une proposition de loi (député ou sénateur).",
    "commission": "Groupe de parlementaires qui examine et modifie le texte avant le débat.",
    "navette": "Le texte fait des allers-retours entre l'Assemblée nationale et le Sénat.",
    "promulgation": "Dernière étape : le président de la République signe la loi pour qu'elle s'applique.",
    "abroger": "Supprimer une loi ou un texte.",
    "syndicat": "Organisation qui défend les droits et les intérêts des salariés (ou des employeurs) d'une profession.",
    "citoyen d'un État membre": "La condition pour avoir la citoyenneté européenne.",
    "circuler librement": "Un droit des citoyens européens : aller, vivre et travailler dans les autres pays de l'UE.",
    "Parlement européen": "720 députés européens élus par les citoyens pour 5 ans : il vote les lois et le budget de l'UE.",
    "Commission européenne": "27 commissaires : elle propose les lois européennes et les fait appliquer.",
    "Conseil européen": "Réunion des chefs d'État ou de gouvernement : il fixe les grandes orientations.",
    "Conseil de l'UE": "Réunion des ministres des États membres : il vote les lois avec le Parlement européen.",
    "Ve République": "Le régime politique de la France depuis 1958.",
    "Pouvoir législatif": "Le pouvoir de voter les lois.",
    "Pouvoir exécutif": "Le pouvoir de faire appliquer les lois.",
    "Pouvoir judiciaire": "Le pouvoir de juger en appliquant les lois.",
    "Parcours d'une loi": "Les étapes par lesquelles passe un texte avant de devenir une loi.",
    "Citoyenneté européenne": "Statut qui donne des droits aux citoyens des pays de l'Union européenne.",
    "Triangle institutionnel": "Les trois institutions qui fabriquent les lois européennes : Commission, Parlement européen et Conseil de l'UE."
  },
  defis: [
    { a: "Constitution", b: "droits et libertés", question: "Explique à quoi sert la Constitution." },
    { a: "laïque", b: "liberté de croire", question: "Explique ce que signifie une République laïque." },
    { a: "souveraineté nationale", b: "référendum", question: "Montre que le pouvoir appartient au peuple." },
    { a: "Parlement", b: "Gouvernement", question: "Explique comment les pouvoirs sont séparés en France." },
    { a: "navette", b: "promulgation", question: "Explique comment une loi est fabriquée." },
    { a: "QPC", b: "Conseil constitutionnel", question: "Explique comment un citoyen peut contester une loi." },
    { a: "syndicat", b: "salariés", question: "Explique le rôle d'un syndicat." },
    { a: "citoyen d'un État membre", b: "circuler librement", question: "Explique ce qu'apporte la citoyenneté européenne." },
    { a: "Commission européenne", b: "Parlement européen", question: "Explique comment sont fabriquées les lois européennes." }
  ],
  poles: [
    /* ======================= LA RÉPUBLIQUE FRANÇAISE ======================= */
    { nom: "La Constitution de la Ve République", icone: "📜", couleur: "#1f4e9c", drapeau: true, angle: -150,
      mots: [ "*Constitution|Constitution de 1958", "*1958", "texte fondamental", "*droits et libertés|droits|libertés|garantit les droits et libertés",
        "organise les pouvoirs|fonctionnement des institutions|institutions", "Ve République|Cinquième République",
        "+Charles de Gaulle|de Gaulle", "+préambule", "+Déclaration des droits de l'homme et du citoyen|DDHC|1789" ],
      sousThemes: [
        { nom: "Conseil constitutionnel", essentiel: true, reveler: ["contrôle de constitutionnalité"],
          mots: [ "vérifie la constitutionnalité des lois|constitutionnalité|respect de la Constitution",
            "*QPC|question prioritaire de constitutionnalité", "procès|justiciable", "contester une loi|contester une disposition législative",
            "+9 membres|neuf membres" ] }
      ] },

    { nom: "Les principes de la République", icone: "✨", couleur: "#2b5fb0", drapeau: true, angle: -90,
      mots: [ "*indivisible", "*laïque|laïcité|République laïque", "*démocratique|démocratie", "*sociale|République sociale",
        "principes|4 principes|quatre principes", "liberté de croire ou de ne pas croire|liberté de croire|liberté de conscience",
        "indépendant des religions|neutralité|séparation de l'Église et de l'État", "égalité devant la loi|égalité",
        "Liberté, Égalité, Fraternité|devise", "Marianne", "France|République française|République", "drapeau tricolore|drapeau", "La Marseillaise|hymne",
        "+1905|loi de 1905", "+14 Juillet|fête nationale" ] },

    { nom: "La séparation des pouvoirs", icone: "⚖️", couleur: "#3a6fc4", drapeau: true, angle: -30,
      mots: [ "séparation des pouvoirs|trois pouvoirs|3 pouvoirs", "+Montesquieu" ],
      sousThemes: [
        { nom: "Pouvoir législatif", essentiel: true, reveler: ["législatif"],
          mots: [ "*Parlement", "voter les lois|vote les lois|vote des lois", "*Assemblée nationale", "*Sénat",
            "députés|député|577 députés", "sénateurs|sénateur|321 sénateurs", "peut renverser le Gouvernement|motion de censure" ] },
        { nom: "Pouvoir exécutif", essentiel: true, reveler: ["exécutif"],
          mots: [ "*président de la République|président|chef de l'État", "*Gouvernement|ministres|ministre",
            "Premier ministre", "faire appliquer les lois|fait appliquer les lois|appliquer les lois",
            "élu pour 5 ans|mandat de 5 ans|quinquennat|5 ans", "nomme le Premier ministre", "peut dissoudre|dissolution",
            "suffrage universel direct|suffrage universel", "+Élysée", "+Matignon" ] },
        { nom: "Pouvoir judiciaire", essentiel: true, reveler: ["judiciaire", "justice"],
          mots: [ "*juges|juge", "tribunaux|tribunal", "juger|jugent", "en appliquant les lois", "magistrats|magistrat",
            "+Cour de cassation" ] }
      ] },

    { nom: "La fabrication de la loi", icone: "🏛️", couleur: "#4a7fd0", drapeau: true, angle: 25,
      mots: [ "loi|lois", "*abroger|abrogation|supprimer une loi" ],
      sousThemes: [
        { nom: "Parcours d'une loi", reveler: ["étapes d'une loi", "parcours législatif", "4 étapes", "étapes"],
          mots: [ "*initiative", "projet de loi", "proposition de loi", "*commission|examen en commission|examen du texte en commission",
            "discussion et vote|discussion|débat", "*navette|navette parlementaire",
            "*promulgation|promulguer|promulgue", "+Journal officiel", "amendement|amendements" ] }
      ] },

    /* ======================= LES CITOYENS ======================= */
    { nom: "Les citoyens dans la démocratie", icone: "🗳️", couleur: "#00838f", angle: 90,
      mots: [ "*souveraineté nationale|souveraineté", "*le peuple|peuple|appartient au peuple", "*représentants élus|représentants|élus",
        "*référendum", "citoyen|citoyens|citoyenneté", "vote|voter|droit de vote", "élections|élection",
        "*syndicat|syndicats", "salariés|employeurs|défend les droits des salariés", "défendre ses droits|droits et intérêts",
        "grève|droit de grève", "manifester|manifestation", "association|associations", "+18 ans|majorité" ] },

    /* ======================= L'UNION EUROPÉENNE ======================= */
    { nom: "L'Union européenne", icone: "⭐", couleur: "#0b3d91", angle: 150,
      mots: [ "Union européenne|UE", "27 États membres|États membres|27 pays", "+Bruxelles", "+Strasbourg", "euro" ],
      sousThemes: [
        { nom: "Citoyenneté européenne", essentiel: true, reveler: ["citoyen européen", "citoyens européens"],
          mots: [ "*citoyen d'un État membre|être citoyen d'un État membre", "voter et être élu|être élu|voter aux élections européennes",
            "*circuler librement|libre circulation|circuler", "lancer des pétitions|pétitions|initiative citoyenne" ] },
        { nom: "Triangle institutionnel", reveler: ["institutions européennes", "institutions de l'UE", "institutions de l'Union européenne"],
          mots: [ "*Parlement européen|députés européens|720 députés", "*Commission européenne|27 commissaires|commissaires",
            "Conseil de l'UE|Conseil de l'Union européenne|ministres des États membres",
            "propose les lois", "vote les lois et le budget|budget" ] },
        { nom: "Autres institutions européennes", reveler: ["autres institutions"],
          mots: [ "Conseil européen|chefs d'État ou de gouvernement|grandes orientations", "Cour de justice de l'UE|Cour de justice",
            "Banque centrale européenne|BCE|politique monétaire" ] }
      ] }
  ]
};
