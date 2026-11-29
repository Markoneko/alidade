/* ============================================================
   ALIDADE — registre des escales
   Pour ajouter une ressource : copiez un bloc de "resources",
   changez ses champs, et posez son fichier dans ressources/.
   href   : n'importe quel chemin ou adresse, par exemple
            "ressources/canopee/canopee.html" ou "https://…"
   status : "chantier" (en chantier) ou "publie" (en ligne)
   langs  : ["fr"], ["en"] ou ["fr","en"]
   ile    : (facultatif) le nom d'une île pour y poser l'étoile,
            par exemple ile: "Stromboli"
   cote   : (facultatif) "gauche", "droite", "haut" ou "bas" pour
            placer le nom de la ressource de ce côté de son étoile

   PAGE D'ESCALE — un clic sur une étoile ouvre escale.html#<id>,
   la fiche de la ressource. Champs facultatifs pour la remplir :
   court     : code d'adresse courte, par exemple "img" : la fiche
               affiche markoneko.github.io/alidade/img, avec copie et
               QR code. Le dossier img/ du dépôt fait la redirection.
   autonomie : "autoportant", "accompagne" ou "mixte"
   credits   : { fr: "…", en: "…" }  (retours à la ligne : \n)
   liens     : plusieurs ressources du même type, par exemple :
     liens: [
       { titre: { fr: "TP 1 — Prise en main", en: "Lab 1 — Getting started" },
         href: "ressources/supports-firs/tp1.html",
         desc: { fr: "…", en: "…" },          (facultatif)
         status: "publie",                    ("chantier" : affiché sans lien)
         langs: ["fr"], duree: { fr: "2 h", en: "2 h" }, type: { fr: "TP", en: "Lab" } }
     ]
   Sans « liens », une ressource publiée montre un seul lien vers
   son href ; une ressource en chantier affiche « en chantier ».
   Une ressource publiée palpite sur la carte.
   Par défaut, une île = une escale : la première ressource d'un
   archipel va sur la plus grande île, les suivantes sur les îles
   les plus éloignées des précédentes. Quand toutes les îles sont
   prises, les grandes îles accueillent plusieurs étoiles.
   ============================================================ */
window.ALIDADE = {
  archipelagos: [
    { id: "academique", hue: "acad", geo: "saintes", center: [226, 200], size: 312,
      name: { fr: "Archipel académique", en: "Academic archipelago" },
      sub:  { fr: "Master FIRS · Géodata Paris", en: "FIRS master's · Géodata Paris" } },
    { id: "associatif", hue: "asso", geo: "eoliennes", center: [962, 196], size: 400,
      name: { fr: "Archipel associatif", en: "Club archipelago" },
      sub:  { fr: "CNIF · formation croisière", en: "CNIF · cruising school" } },
    { id: "ludo", hue: "ludo", geo: "aleoutiennes", center: [604, 640], size: 1010, label: [250, 554],
      name: { fr: "Archipel ludo-éducatif", en: "Playful learning archipelago" },
      sub:  { fr: "AWA · jeux et récits", en: "AWA · games and stories" } }
  ],

  resources: [
    /* ---------- ARCHIPEL ACADÉMIQUE : 4 ensembles ---------- */

    { id: "imagerie-teledetection", court: "img", arch: "academique", status: "publie", langs: ["fr"],
      href: "ressources/imagerie/Image-Intelligence.html",
      title: { fr: "Enseignement d'imagerie et de télédétection", en: "Imaging and remote sensing courses" },
      short: { fr: "Imagerie et télédétection", en: "Imaging & remote sensing" },
      desc:  { fr: "Les cours d'imagerie et de télédétection.", en: "Imaging and remote sensing courses." },
      audience: { fr: "Étudiants", en: "Students" },
      duration: { fr: "Plusieurs séances", en: "Several sessions" },
      liens: [
        { titre: { fr: "Image & intelligence", en: "Image & intelligence" },
          href: "ressources/imagerie/Image-Intelligence.html",
          status: "publie", type: { fr: "Cours", en: "Course" } },
        { titre: { fr: "Image & application", en: "Image & application" },
          href: "ressources/imagerie/image-Application.html",
          status: "publie", type: { fr: "Cours", en: "Course" } },
        { titre: { fr: "Image Multispectrale", en: "Xspectral Image" },
          href: "ressources/imagerie/TP-Decouverte-2026-formulaire.pdf",
          status: "publie", type: { fr: "Cours-TP", en: "Course" } }
      ] },

    { id: "cartographie-sig", court: "sig", arch: "academique", status: "publie", langs: ["en"],
      href: "ressources/cartographie-sig/Cartography-basics.html",
      title: { fr: "Cartographie et SIG", en: "Cartography and GIS" },
      short: { fr: "Cartographie et SIG", en: "Cartography & GIS" },
      desc:  { fr: "Les cours de cartographie et de SIG.", en: "Cartography and GIS courses." },
      audience: { fr: "Étudiants", en: "Students" },
      duration: { fr: "Plusieurs séances", en: "Several sessions" },
      liens: [
        { titre: { fr: "Cartography basics", en: "Cartography basics" },
          href: "ressources/cartographie-sig/Cartography-Basics-EN.html",
          status: "publie", type: { fr: "Cours", en: "Course" } },
        { titre: { fr: "From Earth to map", en: "Earth to map" },
          href: "ressources/cartographie-sig/From-the-earth-to-the-map-EN.html",
          status: "publie", type: { fr: "Cours", en: "Course" } },
        { titre: { fr: "GIS basics", en: "GIS basics" },
          href: "ressources/cartographie-sig/GIS-Basics-EN.html",
          status: "publie", type: { fr: "Cours", en: "Course" } },
        { titre: { fr: "GIS geoprocessing", en: "GIS geoprocessing" },
          href: "ressources/cartographie-sig/GIS-Geoprocessing-EN.html",
          status: "publie", type: { fr: "Cours", en: "Course" } }
      ] },

    { id: "pedagogie-ia", court: "ia", arch: "academique", status: "publie", langs: ["fr"],
      href: "https://dfi.ensg.eu/BoussoleIA/",
      title: { fr: "Ressources pédagogiques et IA", en: "Teaching resources and AI" },
      short: { fr: "Pédagogie et IA", en: "Teaching & AI" },
      desc:  { fr: "Des outils pour enseigner et apprendre avec l'IA.", en: "Tools for teaching and learning with AI." },
      audience: { fr: "Étudiants et enseignants", en: "Students and teachers" },
      duration: { fr: "Variable", en: "Varies" },
      liens: [
        { titre: { fr: "Boussole IA", en: "AI Compass" },
          href: "https://dfi.ensg.eu/BoussoleIA/",
          desc: { fr: "Déclarer en toute transparence la part de l'IA dans un document produit.",
                  en: "Declare transparently how AI contributed to a piece of work." },
          status: "publie", duree: { fr: "10 min", en: "10 min" }, type: { fr: "Outil", en: "Tool" } }
      ] },

    { id: "approche-competences", court: "apc", arch: "academique", status: "chantier", langs: ["fr"], cote: "bas",
      href: "ressources/canopee/index.html",
      title: { fr: "Approche par compétences", en: "Competency-based approach" },
      short: { fr: "Approche par compétences", en: "Competency-based approach" },
      desc:  { fr: "Outils pour cartographier et suivre les compétences.", en: "Tools to map and track skills." },
      audience: { fr: "Étudiants et équipe FIRS", en: "FIRS students and staff" },
      duration: { fr: "Toute la formation", en: "Whole programme" },
      liens: [
        { titre: { fr: "La Canopée des compétences", en: "The Skills Canopy" },
          desc: { fr: "Une cartographie ludique des compétences du master FIRS : voir où l'on en est, et où l'on va.",
                  en: "A playful map of the FIRS master's skills: see where you stand, and where you are heading." },
          status: "chantier", type: { fr: "Outil", en: "Tool" } }
      ] },

    /* ---------- ARCHIPEL ASSOCIATIF ---------- */
    { id: "lune-et-marees", arch: "associatif", status: "publie", langs: ["fr"],
      href: "ressources/lune-et-marees/Lune_sur_Cherbourg.html",
      title: { fr: "Lune, soleil et marées", en: "Moon, sun and tides" },
      short: { fr: "Lune et marées", en: "Moon and tides" },
      desc:  { fr: "Identifier les phases de la lune et leur relation avec les marées maritimes terrestres.",
               en: "Identify the phases of the moon and their relationship to the tides on Earth." },
      audience: { fr: "Stagiaires voile", en: "Cruising trainees" },
      duration: { fr: "10 à 15 min", en: "10 to 15 min" } },


    { id: "courant-de-bord", arch: "associatif", status: "publie", langs: ["fr"],
      href: "ressources/courant-de-bord/index.html",
      title: { fr: "Courant de bord", en: "Courant de bord: power on board" },
      short: { fr: "Courant de bord", en: "Courant de bord" },
      desc:  { fr: "Câbler pas à pas l'installation électrique d'un voilier de croisière, puis la mettre à l'épreuve.",
               en: "Wire a cruising yacht's electrical system step by step, then put it to the test." },
      audience: { fr: "Stagiaires voile", en: "Cruising trainees" },
      duration: { fr: "30 à 45 min", en: "30 to 45 min" } },

    { id: "mousse-en-herbe", arch: "ludo", status: "publie", langs: ["fr"],
      href: "https://markoneko.github.io/mousse-en-herbe/",
      title: { fr: "Mousse en herbe", en: "Mousse en herbe: budding deckhand" },
      short: { fr: "Mousse en herbe", en: "Budding deckhand" },
      desc:  { fr: "Les fondamentaux de la voile, surtout le vocabulaire, pour les nouveaux membres d'AWA, base par base.",
               en: "Sailing fundamentals for new AWA members, one skill at a time." },
      audience: { fr: "Nouveaux équipiers", en: "New crew" },
      duration: { fr: "À son rythme", en: "Self-paced" } },

    { id: "carnet-de-nuages", arch: "ludo", status: "chantier", langs: ["fr"],
      href: "ressources/carnet-de-nuages/index.html",
      title: { fr: "Carnet de nuages", en: "Cloud notebook" },
      short: { fr: "Carnet de nuages", en: "Cloud notebook" },
      desc:  { fr: "Apprendre à reconnaître les nuages à partir de vraies photos de ciel prises en mer.",
               en: "Learn to identify clouds from real sky photos taken at sea." },
      audience: { fr: "Tous publics", en: "Everyone" },
      duration: { fr: "15 min", en: "15 min" } },

    { id: "ondes-et-radar", arch: "ludo", status: "chantier", langs: ["fr"],
      href: "ressources/ondes-et-radar/index.html",
      title: { fr: "Ondes et radar", en: "Waves and radar" },
      short: { fr: "Ondes et radar", en: "Waves and radar" },
      desc:  { fr: "Un récit interactif pour comprendre en jouant les ondes électromagnétiques et le radar.",
               en: "An interactive story to understand electromagnetic waves and radar by playing." },
      audience: { fr: "Étudiants, curieux", en: "Students, curious minds" },
      duration: { fr: "30 min", en: "30 min" } },


    { id: "vous-etes-le-heros", court: "jdr", arch: "ludo", status: "publie", langs: ["en"],
      href: "ressources/vous-etes-le-heros/IMAGE-AtelierSaumos.html",
      title: { fr: "Enseignement ludique", en: "Ludic teaching" },
      short: { fr: "Enseignement ludique", en: "Ludic teaching" },
      desc:  { fr: "Des compétences transmises par le jeu.", en: "Skills acquired by games." },
      audience: { fr: "Étudiants", en: "Students" },
      duration: { fr: "Plusieurs séances", en: "Several sessions" },
      liens: [
        { titre: { fr: "Atelier Saumos", en: "Saumos Fire" },
          href: "ressources/vous-etes-le-heros/IMAGE-AtelierSaumos.html",
          status: "publie", type: { fr: "Cours pour 3 étudiants", en: "Course for 3 students" } },
        { titre: { fr: "Odysseus", en: "Odysseus" },
          href: "https://markoneko.itch.io/ensg-odysseus",
          status: "publie", type: { fr: "Atelier à 4 joueurs", en: "Practices for 4 players" } }
      ] }
  ]
};
