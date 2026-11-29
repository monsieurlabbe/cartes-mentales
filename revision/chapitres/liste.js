/*
  Liste des chapitres proposés sur la page d'accueil du moteur.
  Pour ajouter un chapitre : créer son fichier dans ce dossier, puis ajouter une ligne ici.
    id       = nom du fichier sans ".js"
    niveau   = "6e", "5e" ou "3e"
    matiere  = "Histoire", "Géographie" ou "EMC"
    titre    = ce qui s'affiche sur le bouton
    sousTitre (facultatif) = petite ligne sous le titre
  Les chapitres s'affichent dans l'ordre de cette liste.
*/
window.LISTE_CHAPITRES = [
  { id: "3e-histoire-ch1-civils-et-militaires", niveau: "3e", matiere: "Histoire",
    titre: "Ch. 1 – Civils et militaires dans la Première Guerre mondiale (1914-1918)",
    sousTitre: "Guerre totale, génocide arménien, révolutions de 1917, traité de Versailles" },
  { id: "3e-histoire-ch2-totalitarismes", niveau: "3e", matiere: "Histoire",
    titre: "Ch. 2 – Démocraties fragilisées et expériences totalitaires dans l'Europe de l'entre-deux-guerres",
    sousTitre: "URSS de Staline, Allemagne nazie" },
  { id: "3e-geographie-ch1-aires-urbaines", niveau: "3e", matiere: "Géographie",
    titre: "Ch. 1 – Les aires urbaines",
    sousTitre: "Ville-centre, périurbanisation, étalement urbain, acteurs" }
];
