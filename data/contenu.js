/* Contenu du site v2.6 (9 novembre 2026). Repris de la v2.3.
   Le parcours est rangé du plus ancien au plus récent (l’ordre du tableau fait foi, comme la frise du PDF) ;
   les périodes figurent uniquement dans l’en-tête des fiches. « bulle » : titre seul des bulles de la spirale et du sommaire.
   « important » : six éléments mis en avant par une teinte plus foncée.
   « apportCourt » : phrase courte affichée sous le résumé (ce qu’Alain apporte) ; « transfert » reste la source, sans affichage.
   « pistes.metiers » : postes visés de la page #/metiers, chacun avec sa justification et ses fiches de preuve.
   « entier: true » sur un média : vignette affichée en entier (document, carte), jamais rognée.
   Les fiches de type « formation » forment l’onglet « Savoir - formations », hors spirale.
   « alias » : anciennes fiches redirigées (Responsable soins adjoint fusionné dans thermes-responsable).
   « retirees » : fiches supprimées en v2.2 (Enfance, Adolescence), redirigées vers le parcours.
   Ajouter une photo : déposer un fichier WebP dans assets/photos/ puis ajouter à la fiche
   galerie: [{src: "assets/photos/nom.webp", alt: "Description précise", legende: "Texte visible"}]
   Une vidéo : {video: "assets/videos/nom.mp4", poster: "assets/videos/nom.webp", alt: "…", legende: "…"}
   Une fiche sans média n'affiche aucune galerie. */
/* v2.7 : « liens » sur une formation = poste ou stage pendant lequel elle a été suivie (carte des liens du site et du PDF). */
/* v2.8 : compétence « creations-ia » en tête (ce qui est créé avec l’IA) ; familles d’outils IA, développement et création rattachées. */
/* v2.5 : périodes issues du parcours consolidé ; affichage dans l’en-tête des fiches uniquement. */
window.CV = {
  "identite": {
    "nom": "Alain Ferro",
    "accroche": "Administration, coordination et relation clients",
    "promesse": "Mon parcours commence dans le commerce : un BAC Sciences et technologies tertiaires, puis un BTS commercial préparé en alternance dans le courtage en vins, au contact des domaines viticoles. Une année à Londres, entre restauration et enquêtes téléphoniques, m’a ensuite appris à m’adapter rapidement à un nouvel environnement.\nJ’ai créé et dirigé pendant sept ans une activité de négoce de truffes auprès de la restauration gastronomique, puis encadré pendant dix ans 30 à 40 agents et kinésithérapeutes aux Thermes de Balaruc-les-Bains. Formé à l’encadrement d’équipe, à la gestion des conflits et à la comptabilité, certifié Tosa Excel avancé (850 / 1000) et habitué aux outils de gestion documentaire et de maintenance (GED, GMAO), j’associe organisation, relation clients et rigueur administrative.\nUtilisateur des modèles de langage (LLM) depuis leur arrivée en 2022, j’orchestre aujourd’hui des assistants IA pour mener des projets complets, du cadrage au contrôle des résultats : applications, sites, logiciel Windows et, avec SkyLivra, des créations pour la simulation de vol. Consignes écrites, rôles répartis et suivi de versions : la même méthode que pour diriger une équipe.\nPilote virtuel depuis plus de vingt ans, je prépare mes vols comme dans la réalité : plan de vol, météo, cartes et navigation, puis pilotage d’Airbus, de Boeing et d’avions légers. Cette passion, comme les trois années passées à rénover un bateau en bois, m’a appris la persévérance, le respect des procédures et une méthode rigoureuse. Curieux de sciences et d’astronomie, j’aime comprendre comment les choses fonctionnent.",
    "ville": "Poussan (34560)",
    "email": "alainferro34@gmail.com",
    "telephone": "06 12 76 10 12",
    "telephoneLien": "+33612761012",
    "permis": "Permis B et Permis côtier",
    "langues": "Français courant · Anglais A1",
    "portrait": {
      "src": "assets/portrait-480.webp",
      "srcPetit": "assets/portrait-240.webp",
      "alt": "Portrait d’Alain Ferro, souriant, chemise bleu clair"
    },
    "cvPdf": "./CV-Interactif-Alain-FERRO.pdf?v=2.71.0",
    "mail": {
      "objet": "Proposition d’entretien",
      "corps": "Bonjour Monsieur Ferro,\n\nVotre CV a retenu toute notre attention et nous souhaiterions vous rencontrer pour un entretien.\n\nPourriez-vous nous indiquer vos disponibilités ? Nous reviendrons vers vous pour fixer la date, en présentiel ou par téléphone.\n\nCordialement,"
    }
  },
  "pistes": {
    "titre": "Postes visés",
    "metiers": [
      {
        "id": "coordinateur-administratif",
        "essentiel": true,
        "titre": "Coordinateur administratif",
        "justification": "Planification des équipes et gestion quotidienne d’une activité de négoce.",
        "preuves": [
          "thermes-responsable",
          "negoce",
          "keyce"
        ]
      },
      {
        "id": "assistant-administratif",
        "titre": "Assistant administratif",
        "justification": "Suivi des dossiers, circulation de l’information et classement des documents.",
        "preuves": [
          "thermes-responsable",
          "ged-gmao",
          "titre-comptable"
        ]
      },
      {
        "id": "assistant-gestion",
        "titre": "Assistant de gestion",
        "justification": "Gestion des achats, stocks, commandes et factures avec EBP.",
        "preuves": [
          "negoce",
          "titre-comptable",
          "tosa"
        ]
      },
      {
        "id": "assistant-comptable",
        "titre": "Assistant comptable (junior)",
        "justification": "Titre professionnel et pratique en cabinet : saisie, rapprochements, lettrage.",
        "preuves": [
          "titre-comptable",
          "stage-cecosud",
          "stage-audit"
        ]
      },
      {
        "id": "assistant-commercial-adv",
        "essentiel": true,
        "titre": "Assistant commercial / ADV",
        "justification": "Prospection B2B et suivi des commandes jusqu’à la facturation.",
        "preuves": [
          "negoce",
          "pailletrice",
          "courtier"
        ]
      },
      {
        "id": "charge-relation-clients",
        "essentiel": true,
        "titre": "Chargé de relation clients",
        "justification": "Accueil, conseil et suivi des clients dans les services et le commerce.",
        "preuves": [
          "immobilier",
          "thermes-agent",
          "londres",
          "skiman"
        ]
      },
      {
        "id": "coordinateur-planning",
        "essentiel": true,
        "titre": "Coordinateur planning",
        "justification": "Organisation des plannings d’une équipe de 30 à 40 personnes.",
        "preuves": [
          "thermes-responsable",
          "keyce"
        ]
      },
      {
        "id": "assistant-rh",
        "titre": "Assistant RH (appui administratif)",
        "justification": "Appui aux entretiens, au suivi d’équipe et à la gestion des tensions.",
        "preuves": [
          "thermes-responsable",
          "comtel",
          "keyce"
        ]
      },
      {
        "id": "gestionnaire-dossiers",
        "titre": "Gestionnaire de dossiers",
        "justification": "Suivi des échéances, classement et traçabilité des dossiers.",
        "preuves": [
          "immobilier",
          "ged-gmao",
          "stage-cecosud"
        ]
      },
      {
        "id": "assistant-approvisionnement",
        "titre": "Assistant achats et approvisionnement",
        "justification": "Achats fournisseurs, gestion de stock et organisation des livraisons.",
        "preuves": [
          "negoce"
        ]
      },
      {
        "id": "assistant-gestion-documentaire",
        "titre": "Assistant gestion documentaire",
        "justification": "Classement en GED, traçabilité et documentation des reprises.",
        "preuves": [
          "ged-gmao",
          "thermes-responsable",
          "outils-ia"
        ]
      },
      {
        "id": "assistant-chef-projet-numerique",
        "essentiel": true,
        "titre": "Assistant chef de projet numérique",
        "justification": "Cadrage des besoins, critères d’acceptation, suivi des versions et coordination de plusieurs assistants IA.",
        "preuves": [
          "skylivra",
          "outils-ia",
          "knockin",
          "barysense"
        ]
      },
      {
        "id": "testeur-recetteur",
        "titre": "Testeur / recetteur logiciel",
        "justification": "Essais de chaque évolution, retours d’usage, tests en vol dans MSFS et contrôles avant publication.",
        "preuves": [
          "cv-interactif",
          "knockin",
          "skylivra",
          "poussepousse"
        ]
      },
      {
        "id": "charge-automatisation",
        "essentiel": true,
        "titre": "Chargé d’automatisation IA / Excel",
        "justification": "Outils Excel (Power Query, VBA) et scripts Python ou PowerShell produits puis vérifiés avec l’IA.",
        "preuves": [
          "excel",
          "tosa",
          "outils-ia",
          "creations-ia"
        ]
      },
      {
        "id": "support-utilisateurs",
        "titre": "Support utilisateurs fonctionnel",
        "justification": "Prise en main d’outils, configuration de postes et retours d’usage.",
        "preuves": [
          "thermes-responsable",
          "pc",
          "knockin"
        ]
      },
      {
        "id": "office-manager",
        "essentiel": true,
        "titre": "Office manager",
        "justification": "Organisation du quotidien d’une structure : administration, coordination des équipes et des fournisseurs, suivi sous Excel.",
        "preuves": [
          "thermes-responsable",
          "negoce",
          "keyce",
          "tosa"
        ]
      },
      {
        "id": "superviseur-service-client",
        "essentiel": true,
        "titre": "Superviseur service client",
        "justification": "Animation d’une équipe au contact du public, gestion des conflits et qualité de la relation clients.",
        "preuves": [
          "thermes-responsable",
          "thermes-agent",
          "comtel",
          "bts"
        ]
      },
      {
        "id": "referent-ia",
        "essentiel": true,
        "titre": "Référent outils IA",
        "justification": "Accompagner une équipe dans l’usage quotidien des assistants IA et des automatisations simples, sans développement informatique.",
        "preuves": [
          "outils-ia",
          "cv-interactif",
          "skylivra",
          "creations-ia"
        ]
      }
    ]
  },
  "chiffres": [
    {
      "valeur": "30 à 40",
      "libelle": "agents et kinés encadrés aux Thermes",
      "lien": "#/parcours/thermes-responsable"
    },
    {
      "valeur": "10 ans",
      "libelle": "d’encadrement d’équipes",
      "lien": "#/parcours/thermes-responsable"
    },
    {
      "valeur": "7 ans",
      "libelle": "à la tête d’une activité de négoce",
      "lien": "#/parcours/negoce"
    },
    {
      "valeur": "Orchestration IA",
      "libelle": "5 projets livrés en pilotant des assistants IA",
      "lien": "#/orchestration-ia",
      "fort": true
    },
    {
      "valeur": "850 / 1000",
      "libelle": "Tosa Excel avancé",
      "lien": "#/parcours/tosa"
    }
  ],
  "competences": [
    {
      "id": "creations-ia",
      "essentiel": true,
      "titre": "Orchestration IA",
      "sousTitre": "Applications, sites, logiciel Windows, add-ons, médias",
      "resume": "Concevoir des applications, des sites et des outils, les faire réaliser par plusieurs assistants IA coordonnés et vérifier chaque livrable jusqu’au produit utilisé.",
      "detail": [
        "Projets menés avec ChatGPT, Codex, Claude et Claude Code : cadrage fonctionnel, rédaction des consignes, retours d’usage, contrôle des livrables, suivi des versions et documentation.",
        "Orchestration de plusieurs assistants IA en parallèle avec Orca : répartition des tâches, revues croisées et synchronisation par des fichiers de coordination communs.",
        "Bibliothèque de compétences réutilisables (skills) et protocoles communs, pour que chaque assistant applique les mêmes règles d’un projet à l’autre.",
        "Architecture fonctionnelle : découper les projets en modules, préciser leurs interfaces et dépendances, puis coordonner la fabrication, les essais et la documentation.",
        "Une méthode de travail fondée sur des objectifs précis, des corrections successives et la vérification du résultat.",
        "Applications web avec base de données : Knockin ever Door (entreprises, contacts, candidatures et relances), BarySense (cafés, machines, extractions et stock), PoussePousse (plan et suivi d’un potager).",
        "Site marchand SkyLivra : catalogue, panier, paiement Stripe, e-mails Brevo et espace d’administration, hébergé sur Netlify.",
        "Logiciel Windows SkyLivra Manager (Tauri) : installation et mise à jour des créations chez les clients, avec des installateurs Inno Setup.",
        "Créations pour Microsoft Flight Simulator : livrées d’avions (textures et matériaux), add-on d’aurores boréales (effets visuels en C++ / WebAssembly) et outils de vues caméra.",
        "Médias : clips de présentation des livrées, GIF animés, musiques composées avec Suno, visuels générés ou retouchés par IA.",
        "Ce CV interactif : site publié sur GitHub Pages, parcours interactif, carte des liens et PDF relié par QR code.",
        "Automatisations et documents : scripts Python et PowerShell, tableaux Excel, documents Word, PDF et présentations produits puis vérifiés avec l’IA."
      ],
      "preuves": [
        "skylivra",
        "knockin",
        "barysense",
        "outils-ia",
        "simulation"
      ],
      "groupes": [
        {
          "titre": "Méthode",
          "points": [
            "Projets menés avec ChatGPT, Codex, Claude et Claude Code : cadrage fonctionnel, rédaction des consignes, retours d’usage, contrôle des livrables, suivi des versions et documentation.",
            "Orchestration de plusieurs assistants IA en parallèle avec Orca : répartition des tâches, revues croisées et synchronisation par des fichiers de coordination communs.",
            "Bibliothèque de compétences réutilisables (skills) et protocoles communs, pour que chaque assistant applique les mêmes règles d’un projet à l’autre.",
            "Architecture fonctionnelle : découper les projets en modules, préciser leurs interfaces et dépendances, puis coordonner la fabrication, les essais et la documentation.",
            "Une méthode de travail fondée sur des objectifs précis, des corrections successives et la vérification du résultat."
          ]
        },
        {
          "titre": "Réalisations",
          "points": [
            "Applications web avec base de données : Knockin ever Door (entreprises, contacts, candidatures et relances), BarySense (cafés, machines, extractions et stock), PoussePousse (plan et suivi d’un potager).",
            "Site marchand SkyLivra : catalogue, panier, paiement Stripe, e-mails Brevo et espace d’administration, hébergé sur Netlify.",
            "Logiciel Windows SkyLivra Manager (Tauri) : installation et mise à jour des créations chez les clients, avec des installateurs Inno Setup.",
            "Créations pour Microsoft Flight Simulator : livrées d’avions (textures et matériaux), add-on d’aurores boréales (effets visuels en C++ / WebAssembly) et outils de vues caméra.",
            "Médias : clips de présentation des livrées, GIF animés, musiques composées avec Suno, visuels générés ou retouchés par IA.",
            "Ce CV interactif : site publié sur GitHub Pages, parcours interactif, carte des liens et PDF relié par QR code.",
            "Automatisations et documents : scripts Python et PowerShell, tableaux Excel, documents Word, PDF et présentations produits puis vérifiés avec l’IA."
          ]
        }
      ],
      "rubrique": "orchestration-ia"
    },
    {
      "id": "encadrement",
      "essentiel": true,
      "titre": "Encadrement d’équipes",
      "sousTitre": "30 à 40 agents et kinésithérapeutes",
      "resume": "Planifier, coordonner, écouter, désamorcer les tensions et accompagner les personnes au quotidien.",
      "detail": [
        "Encadrement direct d’agents de soins et de kinésithérapeutes aux Thermes de Balaruc-les-Bains, d’abord comme adjoint puis comme responsable soins.",
        "Planification de l’activité, coordination quotidienne des soins et accueil des curistes.",
        "Conduite d’entretiens annuels d’évaluation et d’entretiens professionnels (EVA / EP), médiation entre collaborateurs."
      ],
      "preuves": [
        "thermes-responsable",
        "comtel",
        "keyce"
      ]
    },
    {
      "id": "gestion",
      "essentiel": true,
      "titre": "Gestion administrative et comptable",
      "sousTitre": "Dossiers, documents, stocks, commandes, factures",
      "resume": "Tenir des dossiers à jour, traiter des pièces, suivre stocks, commandes et facturation, appliquer les bases comptables.",
      "detail": [
        "Sept ans de gestion d’une entreprise de négoce : achats, stocks, commandes, facturation, encaissements et suivi administratif avec EBP Gestion commerciale.",
        "Titre professionnel Comptable assistant (niveau 4), GRETA de Sète.",
        "Deux stages en cabinet comptable : tri et traitement des pièces, saisie d’écritures, rapprochements bancaires, lettrage, appui à la révision.",
        "Gestion documentaire, traçabilité et suivi de maintenance aux Thermes (GED, GMAO, GLPI)."
      ],
      "preuves": [
        "negoce",
        "titre-comptable",
        "stage-cecosud",
        "stage-audit",
        "ged-gmao",
        "thermes-responsable"
      ]
    },
    {
      "id": "relation",
      "essentiel": true,
      "titre": "Relation clients et commerce",
      "sousTitre": "Accueil, service, prospection, vente B2B",
      "resume": "Accueillir, conseiller, prospecter et fidéliser, du service en salle à la vente aux professionnels.",
      "detail": [
        "Prospection et vente aux professionnels : vins en alternance, truffes et champignons auprès de la restauration gastronomique, vins auprès des restaurants, bars et épiceries.",
        "Prospection de mandats, recherche de biens et suivi de clientèle dans l’immobilier.",
        "Service et relation clients en restauration à Londres, en environnement anglophone.",
        "Accueil et écoute des curistes aux Thermes."
      ],
      "preuves": [
        "courtier",
        "negoce",
        "pailletrice",
        "immobilier",
        "londres",
        "skiman",
        "thermes-agent"
      ]
    },
    {
      "id": "excel",
      "essentiel": true,
      "titre": "Excel avancé et automatisation",
      "sousTitre": "Tosa 850 / 1000 · TCD · Power Query · Power Pivot · VBA",
      "resume": "Construire des tableaux de suivi, croiser des données et automatiser des tâches répétitives.",
      "detail": [
        "Certification Tosa Excel, niveau avancé, score de 850 sur 1000 (GRETA, Sète).",
        "Aux Thermes, conception d’outils Excel, de formulaires et de supports pour faire circuler l’information, en lien avec les services qualité et informatique.",
        "Fonctions utilisées : tableaux croisés dynamiques, Power Query, Power Pivot et VBA."
      ],
      "preuves": [
        "tosa",
        "thermes-responsable",
        "negoce"
      ],
      "galerie": []
    },
    {
      "id": "plateformes",
      "titre": "Git / GitHub et services web",
      "sousTitre": "Supabase · Stripe · Brevo · Git · GitHub · Netlify",
      "resume": "Versionner les projets, organiser leurs données et relier paiement et e-mails : des services pilotés avec l’appui d’assistants IA.",
      "detail": [
        "Git et GitHub : organiser les dépôts, consulter les modifications, suivre les commits et retrouver les versions des projets ; publication de ce site avec GitHub Pages.",
        "Supabase : organisation des données, de l’authentification et du stockage dans SkyLivra et dans l’outil de recherche d’emploi Knockin ever Door.",
        "Stripe : intégration de Checkout et des webhooks pour relier le paiement au traitement des commandes, réalisée par IA sous la direction d’Alain Ferro.",
        "Brevo : modèles, déclencheurs et envoi des e-mails transactionnels du site SkyLivra.",
        "Netlify : hébergement du site SkyLivra et de ses fonctions serveur.",
        "Le code technique est produit par des assistants IA. Je définis le cadrage et les consignes, puis réalise les essais et le contrôle."
      ],
      "preuves": [
        "skylivra",
        "knockin",
        "outils-ia",
        "barysense"
      ]
    },
    {
      "id": "informatique",
      "titre": "Informatique et matériel",
      "sousTitre": "Montage, configuration PC, réseau et périphériques",
      "resume": "Assembler, configurer et mettre en réseau des postes de travail et leurs périphériques.",
      "detail": [
        "Assemblage de deux ordinateurs, dont un poste dédié à la simulation aérienne.",
        "Configuration matérielle et logicielle, postes multi-écrans.",
        "Mise en réseau et paramétrage des périphériques ; programmation de profils SPAD.neXt pour les commandes de vol."
      ],
      "preuves": [
        "pc",
        "spadnext"
      ]
    },
    {
      "id": "manuel",
      "titre": "Travaux manuels",
      "sousTitre": "Bois, plomberie, électricité, préparation et chiffrage",
      "resume": "Préparer un chantier, chiffrer les achats et réaliser soi-même avec l’outillage adapté.",
      "detail": [
        "Rénovation d’un bateau en bois pendant trois ans : menuiserie, résine époxy, plomberie, électricité 220 V / 12 V.",
        "Travaux dans la maison familiale à Poussan : préparation, organisation et chiffrage des achats.",
        "Outillage pratiqué : perceuse à percussion, disqueuse, scie sauteuse, ponceuse, élagueuse, tronçonneuse, tondeuse.",
        "Pratique personnelle développée au fil des chantiers et de l’entretien du matériel."
      ],
      "preuves": [
        "bateau",
        "maison",
        "plein-air"
      ]
    }
  ],
  "plateformes": {
    "titre": "Plateformes pilotées avec l’IA",
    "note": "Pratique des plateformes et outils avec les assistants IA : cadrage, consignes, essais et contrôle des résultats.",
    "items": [
      {
        "nom": "Supabase",
        "role": "Données, authentification, stockage",
        "logo": "assets/logos/supabase.png",
        "fiche": "skylivra"
      },
      {
        "nom": "Stripe",
        "role": "Paiement Checkout et webhooks",
        "logo": "assets/logos/stripe.png",
        "fiche": "skylivra"
      },
      {
        "nom": "Brevo",
        "role": "E-mails transactionnels",
        "logo": "assets/logos/brevo.svg",
        "fiche": "skylivra"
      },
      {
        "nom": "Git",
        "role": "Versions et historique",
        "logo": "assets/logos/git.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "GitHub",
        "role": "Dépôts et GitHub Pages",
        "logo": "assets/logos/github.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Netlify",
        "role": "Hébergement et fonctions serveur",
        "logo": "assets/logos/netlify.svg",
        "fiche": "skylivra"
      },
      {
        "nom": "ChatGPT",
        "role": "Assistant IA",
        "logo": "assets/logos/chatgpt.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Codex",
        "role": "Assistant IA de réalisation",
        "logo": "assets/logos/codex.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Claude Code",
        "role": "Assistant IA de réalisation",
        "logo": "assets/logos/claude.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Visual Studio Code",
        "role": "Édition et suivi des projets",
        "logo": "assets/logos/vscode.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Node.js",
        "role": "Exécution des outils de projets",
        "logo": "assets/logos/nodejs.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Python",
        "role": "Scripts produits avec l’IA",
        "logo": "assets/logos/python.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "PowerShell",
        "role": "Automatisations avec l’IA",
        "logo": "assets/logos/powershell.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Tauri",
        "role": "Application Windows SkyLivra",
        "logo": "assets/logos/tauri.png",
        "fiche": "skylivra"
      },
      {
        "nom": "Inno Setup",
        "role": "Installateurs SkyLivra",
        "logo": "assets/logos/inno.png",
        "fiche": "skylivra"
      },
      {
        "nom": "Next.js",
        "role": "Application BarySense",
        "logo": "assets/logos/nextjs.png",
        "fiche": "barysense"
      },
      {
        "nom": "React",
        "role": "Interfaces des projets personnels",
        "logo": "assets/logos/react.png",
        "fiche": "barysense"
      },
      {
        "nom": "Vite",
        "role": "Projet potager PoussePousse",
        "logo": "assets/logos/vite.png",
        "fiche": "outils-ia"
      },
      {
        "nom": "Google Cloud",
        "role": "Intégration de la connexion Google",
        "logo": "assets/logos/googlecloud.png",
        "fiche": "skylivra"
      }
    ]
  },
  "outils": [
    {
      "famille": "Bureautique et partage",
      "items": [
        "Excel",
        "Word",
        "PowerPoint",
        "Outlook",
        "Publisher",
        "Google Workspace",
        "Microsoft Teams",
        "pCloud",
        "PhotoFiltre"
      ],
      "competence": "excel"
    },
    {
      "famille": "Gestion et comptabilité",
      "items": [
        "EBP Gestion commerciale",
        "Cegid Quadra",
        "DEXT",
        "ACD",
        "GLPI",
        "Moovapps (GED / GMAO)",
        "Horoquartz"
      ],
      "competence": "gestion"
    },
    {
      "famille": "Intelligence artificielle",
      "items": [
        "ChatGPT",
        "Codex",
        "Claude",
        "Claude Code",
        "Orca (plusieurs assistants en parallèle)",
        "Génération d’images par IA",
        "Suno (musique)"
      ],
      "competence": "creations-ia"
    },
    {
      "famille": "Développement et services web",
      "items": [
        "Visual Studio Code",
        "Git",
        "GitHub et GitHub Pages",
        "HTML / CSS / JavaScript",
        "Node.js",
        "Python",
        "PowerShell",
        "React",
        "Next.js",
        "Vite",
        "Tauri / Rust",
        "C++ / WebAssembly",
        "Supabase",
        "Stripe",
        "Brevo",
        "Netlify",
        "Google Cloud",
        "Inno Setup"
      ],
      "competence": "creations-ia"
    },
    {
      "famille": "Création et simulation",
      "items": [
        "Microsoft Flight Simulator",
        "SDK MSFS / SimConnect",
        "SPAD.neXt",
        "OBS Studio",
        "FFmpeg",
        "PhotoFiltre",
        "YouTube"
      ],
      "competence": "creations-ia"
    },
    {
      "famille": "Assistants IA pilotés",
      "items": [
        "ChatGPT",
        "Codex",
        "Claude",
        "Claude Code"
      ],
      "competence": "creations-ia"
    },
    {
      "famille": "Poste de pilotage IA",
      "items": [
        "Orca"
      ],
      "competence": "creations-ia"
    }
  ],
  "interets": [
    {
      "id": "vol",
      "essentiel": true,
      "nom": "Pilotage virtuel",
      "texte": "Plus de vingt ans de simulation de vol, à l’origine des créations SkyLivra.",
      "image": {
        "src": "assets/photos/selection/selection-061.webp",
        "alt": "Installation personnelle de simulation de vol"
      },
      "fiches": [
        "simulation",
        "pilotage-ligne",
        "skylivra",
        "spadnext"
      ],
      "page": {
        "intro": "Plus de vingt ans de simulation de vol sur PC, d’Airbus et Boeing aux avions légers : préparation des vols, navigation, procédures et systèmes avioniques. Cette passion est à l’origine des créations SkyLivra.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-061.webp",
            "alt": "Installation personnelle de simulation de vol"
          },
          {
            "src": "assets/photos/selection/selection-059.webp",
            "alt": "Cockpit d’Airbus dans le simulateur"
          },
          {
            "src": "assets/photos/selection/selection-060.webp",
            "alt": "Avion de ligne dans le simulateur"
          },
          {
            "src": "assets/photos/selection/selection-063.webp",
            "alt": "Poste de pilotage d’un avion léger simulé"
          },
          {
            "src": "assets/photos/selection/selection-064.webp",
            "alt": "Cockpit d’Airbus A320 simulé"
          },
          {
            "src": "assets/photos/selection/selection-065.webp",
            "alt": "Cockpit d’avion léger simulé"
          },
          {
            "src": "assets/photos/selection/selection-073.webp",
            "alt": "Avion de ligne simulé"
          }
        ],
        "liens": [
          "simulation",
          "pilotage-ligne",
          "skylivra",
          "spadnext"
        ]
      }
    },
    {
      "id": "piano",
      "nom": "Piano",
      "texte": "Pratique en amateur.",
      "image": {
        "src": "assets/photos/selection/selection-034.webp",
        "alt": "Piano et mécanique de l’instrument"
      },
      "fiches": [
        "jeunesse"
      ],
      "page": {
        "intro": "Pratique du piano en amateur.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-034.webp",
            "alt": "Piano et mécanique de l’instrument"
          }
        ],
        "liens": []
      }
    },
    {
      "id": "numerique",
      "essentiel": true,
      "nom": "Intelligence artificielle",
      "texte": "Pratique des modèles de langage (LLM) depuis leur sortie en 2022 ; projets menés en orchestrant des assistants IA.",
      "image": {
        "src": "assets/photos/selection/selection-054.webp",
        "alt": "Montage d’un ordinateur sur table"
      },
      "fiches": [
        "outils-ia",
        "knockin",
        "barysense"
      ],
      "lien": "#/orchestration-ia"
    },
    {
      "id": "sciences",
      "essentiel": true,
      "nom": "Sciences et astronomie",
      "texte": "Intérêt durable pour l’astronomie et la physique, prolongé par le projet d’aurores dans le simulateur.",
      "image": {
        "src": "assets/photos/selection/selection-033.webp",
        "alt": "Visite d’un espace de médiation scientifique"
      },
      "fiches": [
        "jeunesse",
        "skylivra"
      ],
      "page": {
        "intro": "Intérêt durable pour l’astronomie et la physique, nourri par des lectures, des visites et des découvertes en voyage. Il se prolonge dans le projet d’aurores boréales et australes créé pour le simulateur.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-031.webp",
            "alt": "Découverte de formations rocheuses"
          },
          {
            "src": "assets/photos/selection/selection-032.webp",
            "alt": "Curiosité et découvertes en voyage"
          },
          {
            "src": "assets/photos/selection/selection-033.webp",
            "alt": "Visite d’un espace de médiation scientifique"
          },
          {
            "src": "assets/photos/aurores-msfs-capture.webp",
            "alt": "Aurores boréales dans le simulateur"
          }
        ],
        "liens": [
          "skylivra"
        ]
      }
    },
    {
      "id": "jardinage",
      "nom": "Jardinage",
      "texte": "Potager et entretien des extérieurs.",
      "image": {
        "src": "assets/photos/selection/selection-035.webp",
        "alt": "Au potager"
      },
      "fiches": [
        "plein-air"
      ],
      "page": {
        "intro": "Potager en bacs construits soi-même, du terrain à la récolte, et entretien des extérieurs à l’élagueuse, à la tronçonneuse et à la tondeuse.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-035.webp",
            "alt": "Au potager"
          },
          {
            "src": "assets/photos/selection/selection-037.webp",
            "alt": "Préparation du terrain"
          },
          {
            "src": "assets/photos/selection/selection-038.webp",
            "alt": "Installation des bacs du potager"
          },
          {
            "src": "assets/photos/selection/selection-041.webp",
            "alt": "Construction d’un bac potager"
          },
          {
            "src": "assets/photos/selection/selection-042.webp",
            "alt": "Potager et paillage"
          },
          {
            "src": "assets/photos/selection/selection-036.webp",
            "alt": "Cultures et tuteurs"
          },
          {
            "src": "assets/photos/selection/selection-039.webp",
            "alt": "Récolte de courgettes"
          },
          {
            "src": "assets/photos/selection/selection-040.webp",
            "alt": "Produits du potager"
          },
          {
            "src": "assets/photos/selection/selection-043.webp",
            "alt": "Préparation des végétaux"
          }
        ],
        "liens": []
      }
    },
    {
      "id": "course",
      "nom": "Course à pied",
      "texte": "Course à pied en amateur.",
      "image": {
        "src": "assets/photos/selection/selection-002.webp",
        "alt": "Sortie à pied"
      },
      "fiches": [
        "plein-air"
      ],
      "page": {
        "intro": "Course à pied et marche en amateur. Auparavant, football en club pendant quinze ans.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-002.webp",
            "alt": "Sortie à pied"
          },
          {
            "src": "assets/photos/selection/selection-004.webp",
            "alt": "Marche en plein air"
          }
        ],
        "liens": []
      }
    },
    {
      "id": "velo",
      "nom": "Vélo",
      "texte": "Sorties à VTT en plein air.",
      "image": {
        "src": "assets/photos/selection/selection-003.webp",
        "alt": "Sortie à vélo"
      },
      "fiches": [
        "plein-air"
      ],
      "page": {
        "intro": "Sorties à VTT en plein air.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-003.webp",
            "alt": "Sortie à vélo"
          }
        ],
        "liens": []
      }
    },
    {
      "id": "randonnee",
      "nom": "Randonnée",
      "texte": "Sorties en montagne et en plein air.",
      "image": {
        "src": "assets/photos/selection/selection-001.webp",
        "alt": "Randonnée en montagne"
      },
      "fiches": [
        "plein-air"
      ],
      "page": {
        "intro": "Randonnée en montagne et sorties en plein air.",
        "photos": [
          {
            "src": "assets/photos/selection/selection-001.webp",
            "alt": "Randonnée en montagne"
          }
        ],
        "liens": []
      }
    }
  ],
  "realisations": {
    "titre": "Réalisations",
    "intro": "Des projets personnels concrets, reliés aux compétences mobilisées et aux étapes du parcours.",
    "groupes": [
      {
        "id": "numerique-ia",
        "titre": "Projets numériques IA",
        "intro": "Applications, site, créations et outils menés avec des assistants IA coordonnés.",
        "ids": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      },
      {
        "id": "simulation",
        "titre": "Simulation aérienne",
        "intro": "Pratique du pilotage virtuel et programmation de profils pour les périphériques de simulation.",
        "ids": [
          "simulation",
          "pilotage-ligne",
          "spadnext"
        ]
      },
      {
        "id": "bateau",
        "titre": "Rénovation bateau",
        "intro": "Un chantier personnel de trois ans sur un bateau en bois.",
        "ids": [
          "bateau"
        ]
      }
    ]
  },
  "parcours": [
    {
      "id": "vendanges",
      "type": "experience",
      "titre": "Vendanges · Muscat",
      "titreCourt": "Vendanges · Muscat",
      "lieu": "Mireval et Frontignan (Hérault)",
      "resume": "Trois saisons de vendanges chez un viticulteur.",
      "apportCourt": "Travail au rythme d’une équipe, dans les délais imposés par la récolte.",
      "contexte": "Premiers emplois saisonniers, pendant les études, dans le vignoble du muscat.",
      "missions": [
        "Récolte du raisin au sécateur au sein d’une équipe.",
        "Portage et manutention des comportes."
      ],
      "competences": [],
      "apports": [
        "Travail en équipe",
        "Rigueur et régularité",
        "Endurance physique"
      ],
      "transfert": "Habitude des cadences collectives et des délais imposés par la saison : la récolte n’attend pas.",
      "bulle": [
        "Vendanges"
      ],
      "periode": "1997–1999"
    },
    {
      "id": "skiman",
      "type": "experience",
      "titre": "Skiman · Station de ski",
      "titreCourt": "Skiman · Bonascre",
      "lieu": "Le Chamois d’Or, Bonascre (Ariège)",
      "resume": "Vente, location et entretien de matériel de ski.",
      "apportCourt": "Conseil aux clients et exécution rapide des tâches en période d’affluence.",
      "contexte": "Saison d’hiver dans un magasin de location et de vente de skis en station.",
      "missions": [
        "Accueil et conseil des clients, vente et location.",
        "Réglage et entretien des skis et des équipements."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Conseil client",
        "Vente",
        "Entretien technique du matériel"
      ],
      "transfert": "Associer un conseil adapté à chaque client et une exécution technique rapide, en période d’affluence.",
      "bulle": [
        "Skiman"
      ],
      "periode": "1998"
    },
    {
      "id": "bac",
      "essentiel": true,
      "type": "formation",
      "titre": "BAC Sciences et technologies tertiaires",
      "titreCourt": "BAC · Sciences et technologies tertiaires",
      "lieu": "Lycée Joliot-Curie, Sète",
      "resume": "Sciences et technologies tertiaires, spécialité action et communication commerciales.",
      "apportCourt": "Bases du commerce et de la communication écrite et orale.",
      "contexte": "Baccalauréat technologique orienté vers le commerce et la communication.",
      "missions": [
        "Enseignements tertiaires : communication, action commerciale, gestion."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Bases du commerce",
        "Communication écrite et orale"
      ],
      "transfert": "Socle commercial qui a conduit directement à la formation en alternance dans le courtage en vins.",
      "bulle": [
        "Baccalauréat STT"
      ],
      "periode": "1997–2000"
    },
    {
      "id": "bts",
      "essentiel": true,
      "liens": [
        "courtier"
      ],
      "type": "formation",
      "titre": "BTS commercial",
      "titreCourt": "BTS · Commercial",
      "important": true,
      "lieu": "Sup’Exup, Montpellier",
      "resume": "Formation suivie en communication commerciale, en alternance avec le courtage en vins.",
      "apportCourt": "Présentation d’une offre et négociation avec une clientèle professionnelle.",
      "contexte": "Deux années de formation en alternance, l’entreprise d’accueil étant un courtier en vins de Saint-Christol.",
      "missions": [
        "Cours de communication et de négociation commerciales.",
        "Participation à des dégustations ONIVIN pour l’appellation Vin de pays, à Montpellier."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Communication commerciale",
        "Connaissance des vins et spiritueux",
        "Analyse sensorielle"
      ],
      "transfert": "Une formation appliquée immédiatement sur le terrain, auprès de producteurs et de négociants.",
      "bulle": [
        "BTS commercial"
      ],
      "periode": "2000–2002"
    },
    {
      "id": "courtier",
      "essentiel": true,
      "type": "experience",
      "titre": "Apprenti courtier · Vins",
      "titreCourt": "Apprenti courtier · Vins",
      "lieu": "Louche, Saint-Christol (Hérault)",
      "resume": "Relation avec les domaines et collecte d’échantillons, en alternance.",
      "apportCourt": "Relation entre les parties et suivi des échantillons tout au long des échanges.",
      "contexte": "Le courtier fait le lien entre les producteurs et les négociants. Poste occupé en alternance avec la formation BTS.",
      "missions": [
        "Prospection auprès de professionnels du vin.",
        "Collecte et suivi des échantillons.",
        "Entretien de la relation avec les clients."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Prospection B2B",
        "Relation clients",
        "Connaissance des vins"
      ],
      "transfert": "Premier apprentissage de l’intermédiation commerciale : écouter les deux parties et assurer un suivi fiable.",
      "bulle": [
        "Apprenti courtier"
      ],
      "periode": "2000–2002"
    },
    {
      "id": "londres",
      "essentiel": true,
      "type": "experience",
      "titre": "Londres · Restauration, sondages",
      "titreCourt": "Londres · Restauration · Sondages",
      "lieu": "Londres, Royaume-Uni",
      "resume": "Expériences en restauration et en enquêtes téléphoniques à Londres.",
      "apportCourt": "Adaptation à de nouvelles équipes et maintien d’un service régulier.",
      "contexte": "Travail à Londres dans des établissements de restauration de styles très différents, complété par une activité freelance.",
      "missions": [
        "Serveur à l’hôtel Le Méridien.",
        "Commis de salle au restaurant Racine : mise en place et aide au service.",
        "Préparation de plats et de sandwichs chez Pret A Manger.",
        "Sondages téléphoniques en freelance : conduite d’entretiens et saisie des réponses."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Service en salle",
        "Relation clients",
        "Adaptabilité",
        "Entretiens téléphoniques"
      ],
      "transfert": "S’adapter vite à des organisations différentes et garder une qualité de service constante.",
      "bulle": [
        "Londres"
      ],
      "periode": "2002–2003"
    },
    {
      "id": "bateau",
      "essentiel": true,
      "type": "personnel",
      "titre": "Rénovation Bateau bois",
      "titreCourt": "Rénovation Bateau bois",
      "important": true,
      "lieu": "",
      "resume": "Rénovation du Wyjume, un bateau en bois à coque à clin : un chantier personnel de trois ans, de la coque jusqu’à l’aménagement intérieur.",
      "apportCourt": "J’ai organisé les travaux et pratiqué directement menuiserie, résine époxy, plomberie, électricité 220 V et 12 V, ponçage et peinture. Ce chantier montre ma capacité à mener un projet long jusqu’au bout en passant d’un métier à l’autre.",
      "contexte": "Rénovation du Wyjume, un bateau en bois à coque à clin. Ce chantier a mobilisé la préparation, l’organisation des travaux et une pratique directe de plusieurs techniques. Les photos personnelles montrent notamment le carénage, les boiseries, le ponçage et le tableau électrique.",
      "missions": [
        "Menuiserie et aménagement intérieur.",
        "Travaux en résine époxy.",
        "Plomberie et tuyauterie.",
        "Électricité 220 V et 12 V.",
        "Mesures, découpe, ponçage, peinture."
      ],
      "competences": [
        "manuel"
      ],
      "apports": [
        "Conduite d’un projet long",
        "Polyvalence technique"
      ],
      "transfert": "Mener un projet de plusieurs années jusqu’au bout, en enchaînant les corps de métier.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-123.webp",
          "legende": "Coque avant rénovation",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-124.webp",
          "legende": "Peinture de la coque",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-126.webp",
          "legende": "Aménagement en cours",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-127.webp",
          "legende": "Intérieur rénové",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-131.webp",
          "legende": "Tableau de bord",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-132.webp",
          "legende": "Le Wyjume au port",
          "entier": false
        }
      ],
      "sections": [
        {
          "titre": "Boiseries · Aménagement"
        },
        {
          "titre": "À bord · Navigation"
        }
      ],
      "bulle": [
        "Rénovation Bateau bois"
      ],
      "periode": "2003–2006",
      "presentation": {
        "titre": "Rénovation d’un bateau",
        "resume": "Rénovation du Wyjume, un bateau en bois à coque à clin : un chantier personnel de trois ans, de la coque jusqu’à l’aménagement intérieur.",
        "role": "J’ai organisé les travaux et pratiqué directement menuiserie, résine époxy, plomberie, électricité 220 V et 12 V, ponçage et peinture. Ce chantier montre ma capacité à mener un projet long jusqu’au bout en passant d’un métier à l’autre.",
        "medias": [
          {
            "src": "assets/photos/selection/selection-123.webp",
            "legende": "Coque avant rénovation",
            "entier": true
          },
          {
            "src": "assets/photos/selection/selection-124.webp",
            "legende": "Peinture de la coque",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-126.webp",
            "legende": "Aménagement en cours",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-127.webp",
            "legende": "Intérieur rénové",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-131.webp",
            "legende": "Tableau de bord",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-132.webp",
            "legende": "Le Wyjume au port",
            "entier": false
          }
        ],
        "liens": []
      }
    },
    {
      "id": "negoce",
      "essentiel": true,
      "type": "experience",
      "titre": "Créateur gérant · Négoce B2B Truffes",
      "titreCourt": "Créateur gérant · Négoce B2B Truffes",
      "important": true,
      "lieu": "Saveurs Européennes Culinaires, Balaruc-les-Bains",
      "resume": "Achat et vente de truffes, champignons et produits dérivés auprès de la restauration gastronomique.",
      "apportCourt": "Suivi complet d’une commande : achat, stock, livraison, facturation et encaissement.",
      "contexte": "Entreprise créée et gérée pendant sept ans : toute la chaîne, de l’achat auprès des fournisseurs à la livraison des restaurants clients.",
      "missions": [
        "Développement d’une clientèle de restaurants gastronomiques par la prospection.",
        "Achats et ventes entre professionnels, gestion des stocks de produits frais.",
        "Distribution et logistique en véhicule frigorifique, planification des tournées avec CartoExploreur.",
        "Gestion commerciale avec EBP : commandes, facturation, encaissements.",
        "Suivi administratif, tableaux de suivi et supports de vente sous Office, retouche de visuels avec PhotoFiltre."
      ],
      "competences": [
        "gestion",
        "relation",
        "excel"
      ],
      "apports": [
        "Achats et ventes B2B",
        "Gestion des stocks",
        "Logistique",
        "Facturation",
        "Suivi administratif"
      ],
      "transfert": "Une vision complète d’une petite entreprise : chaque commande engage les achats, le stock, la livraison et la facture. Cette expérience éclaire aujourd’hui les fonctions d’assistant de gestion, d’ADV ou d’approvisionnement.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-013-v2.4.png",
          "alt": "Support de l’activité de négoce",
          "legende": "Support de l’activité de négoce",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-026.webp",
          "alt": "Huile à la truffe blanche",
          "legende": "Huile à la truffe blanche"
        },
        {
          "src": "assets/photos/selection/selection-027.webp",
          "alt": "Crème de cèpes et truffe blanche",
          "legende": "Crème de cèpes et truffe blanche"
        },
        {
          "src": "assets/photos/selection/selection-028.webp",
          "alt": "Préparation à la truffe",
          "legende": "Préparation à la truffe"
        }
      ],
      "sections": [
        {
          "titre": "Produits",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-015.webp",
              "alt": "Girolles",
              "legende": "Girolles"
            },
            {
              "src": "assets/photos/selection/selection-022.webp",
              "alt": "Produit : jus de truffe",
              "legende": "Produit : jus de truffe"
            },
            {
              "src": "assets/photos/selection/selection-023.webp",
              "alt": "Morilles",
              "legende": "Morilles"
            },
            {
              "src": "assets/photos/selection/selection-024.webp",
              "alt": "Mousserons",
              "legende": "Mousserons"
            },
            {
              "src": "assets/photos/selection/selection-025.webp",
              "alt": "Truffes",
              "legende": "Truffes"
            },
            {
              "src": "assets/photos/selection/selection-029.webp",
              "alt": "Trompettes des Maures",
              "legende": "Trompettes des Maures"
            },
            {
              "src": "assets/photos/selection/selection-030.webp",
              "alt": "Truffes fraîches",
              "legende": "Truffes fraîches"
            }
          ]
        },
        {
          "titre": "Véhicule · Logistique",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-016.webp",
              "alt": "Véhicule utilisé pour l’activité de négoce",
              "legende": "Véhicule utilisé pour l’activité de négoce"
            },
            {
              "src": "assets/photos/selection/selection-017.webp",
              "alt": "Préparation de l’isolation du véhicule",
              "legende": "Préparation de l’isolation du véhicule"
            },
            {
              "src": "assets/photos/selection/selection-018.webp",
              "alt": "Aménagement intérieur isolé",
              "legende": "Aménagement intérieur isolé"
            },
            {
              "src": "assets/photos/selection/selection-019.webp",
              "alt": "Aménagement du véhicule",
              "legende": "Aménagement du véhicule"
            },
            {
              "src": "assets/photos/selection/selection-020.webp",
              "alt": "Véhicule de l’activité de négoce",
              "legende": "Véhicule de l’activité de négoce"
            }
          ]
        },
        {
          "titre": "Supports · Cueillette",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-014.webp",
              "alt": "Verso d’un support commercial",
              "legende": "Verso d’un support commercial"
            },
            {
              "src": "assets/photos/selection/selection-021.webp",
              "alt": "Cueillette de champignons",
              "legende": "Cueillette de champignons"
            }
          ]
        }
      ],
      "bulle": [
        "Créateur gérant · Négoce B2B Truffes"
      ],
      "periode": "2003–2010"
    },
    {
      "id": "simulation",
      "essentiel": true,
      "type": "personnel",
      "titre": "Simulation de vol",
      "titreCourt": "Simulation de vol · Airbus · Boeing · Avions légers",
      "lieu": "",
      "resume": "Plus de vingt ans de simulation de vol sur PC, sur Airbus, Boeing et avions légers : une passion technique pratiquée de façon exigeante, à l’origine de mes créations SkyLivra.",
      "apportCourt": "Je prépare chaque vol, météo et navigation comprises, puis je suis les procédures de l’avion simulé. Cette pratique a ancré chez moi la méthode, la rigueur et le réflexe de vérifier avant d’agir.",
      "contexte": "Une passion technique pratiquée de façon exigeante, qui a ensuite conduit aux créations du projet SkyLivra.",
      "missions": [
        "Préparation des vols, météo et navigation.",
        "Avionique et réglementation simulée.",
        "Configuration des périphériques avec SPAD.neXt."
      ],
      "competences": [
        "informatique"
      ],
      "outils": [
        "Microsoft Flight Simulator",
        "SPAD.neXt",
        "PC multi-écrans"
      ],
      "apports": [
        "Méthode",
        "Respect des procédures",
        "Configuration technique"
      ],
      "transfert": "Préparer, suivre une procédure et vérifier : les réflexes d’une organisation rigoureuse.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-061.webp",
          "legende": "Poste de simulation multi-écrans",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-059.webp",
          "legende": "Cockpit de Boeing 737",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-071.webp",
          "legende": "Cockpit d’Airbus",
          "entier": false
        },
        {
          "src": "assets/photos/selection/selection-063.webp",
          "legende": "Tableau de bord d’avion léger",
          "entier": false
        }
      ],
      "sections": [
        {
          "titre": "Univers simulation"
        },
        {
          "titre": "Défis simulateur",
          "paragraphes": [
            "Attestations internes de Flight Simulator : elles ne constituent pas des qualifications aéronautiques réelles."
          ]
        },
        {
          "titre": "Aviation · Découverte",
          "paragraphes": [
            "Visites et découverte en vol."
          ]
        }
      ],
      "bulle": [
        "Simulation de vol"
      ],
      "periode": "2003–aujourd’hui",
      "important": true,
      "enfants": [
        "pilotage-ligne",
        "spadnext"
      ],
      "enfantsTitre": "Réalisations · pilotage et profils SPAD.neXt",
      "presentation": {
        "titre": "Simulation de vol",
        "resume": "Plus de vingt ans de simulation de vol sur PC, sur Airbus, Boeing et avions légers : une passion technique pratiquée de façon exigeante, à l’origine de mes créations SkyLivra.",
        "role": "Je prépare chaque vol, météo et navigation comprises, puis je suis les procédures de l’avion simulé. Cette pratique a ancré chez moi la méthode, la rigueur et le réflexe de vérifier avant d’agir.",
        "medias": [
          {
            "src": "assets/photos/selection/selection-061.webp",
            "legende": "Poste de simulation multi-écrans",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-059.webp",
            "legende": "Cockpit de Boeing 737",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-071.webp",
            "legende": "Cockpit d’Airbus",
            "entier": false
          },
          {
            "src": "assets/photos/selection/selection-063.webp",
            "legende": "Tableau de bord d’avion léger",
            "entier": false
          }
        ],
        "liens": []
      }
    },
    {
      "id": "pilotage-ligne",
      "type": "personnel",
      "titre": "Pilotage d’avions de ligne",
      "titreCourt": "Pilotage d’avions de ligne · Navigraph",
      "lieu": "",
      "resume": "Dans Microsoft Flight Simulator 2020, je pilote notamment l’Airbus A320 de Fenix en conditions réalistes. Je prépare chaque vol avec un plan de vol SimBrief et des cartes aéronautiques (Navigraph) : départs (SID), arrivées (STAR) et approches.",
      "apportCourt": "Je calcule les performances, programme le calculateur de vol et suis les procédures jusqu’à l’atterrissage : lecture de documents techniques, méthode et rigueur. Loisir, sans qualification aéronautique réelle.",
      "competences": [
        "informatique"
      ],
      "outils": [
        "Microsoft Flight Simulator 2020",
        "Navigraph Charts",
        "SimBrief",
        "Airbus A320 (Fenix)",
        "Boeing 737 (PMDG)"
      ],
      "apports": [
        "Lecture de cartes aéronautiques",
        "Préparation des vols",
        "Respect des procédures"
      ],
      "transfert": "Lire un document technique, préparer, puis appliquer une procédure pas à pas.",
      "bulle": [
        "Pilotage d’avions de ligne"
      ],
      "periode": "Pratique personnelle",
      "parent": "simulation",
      "galerie": [
        {
          "src": "assets/pilotage/simbrief-ofp-copenhague-tromso.webp",
          "legende": "Plan de vol SimBrief Copenhague → Tromsø : départ VEDAR2C, arrivée ATWEG2L, piste 36",
          "entier": true
        },
        {
          "src": "assets/pilotage/efb-masse-centrage-copenhague.webp",
          "legende": "Masse et centrage calculés avant le départ de Copenhague",
          "entier": true
        },
        {
          "src": "assets/pilotage/mcdu-sid-copenhague.webp",
          "legende": "Choix du départ (SID) à Copenhague, Airbus A320",
          "entier": true
        },
        {
          "src": "assets/pilotage/mcdu-star-tromso.webp",
          "legende": "Arrivée (STAR) et approche ILS en cours de sélection pour Tromsø",
          "entier": true
        },
        {
          "src": "assets/pilotage/a320-roulage-copenhague.webp",
          "legende": "Airbus A320 au roulage vers la piste, Copenhague",
          "entier": false
        },
        {
          "src": "assets/pilotage/pfd-nd-croisiere.webp",
          "legende": "Croisière au niveau 350, approche de Tromsø déjà chargée",
          "entier": true
        }
      ],
      "presentation": {
        "titre": "Pilotage d’avions de ligne",
        "resume": "Dans Microsoft Flight Simulator 2020, je pilote notamment l’Airbus A320 de Fenix en conditions réalistes. Je prépare chaque vol avec un plan de vol SimBrief et des cartes aéronautiques (Navigraph) : départs (SID), arrivées (STAR) et approches.",
        "role": "Je calcule les performances, programme le calculateur de vol et suis les procédures jusqu’à l’atterrissage : lecture de documents techniques, méthode et rigueur. Loisir, sans qualification aéronautique réelle.",
        "medias": [
          {
            "src": "assets/pilotage/simbrief-ofp-copenhague-tromso.webp",
            "legende": "Plan de vol SimBrief Copenhague → Tromsø : départ VEDAR2C, arrivée ATWEG2L, piste 36",
            "entier": true
          },
          {
            "src": "assets/pilotage/efb-masse-centrage-copenhague.webp",
            "legende": "Masse et centrage calculés avant le départ de Copenhague",
            "entier": true
          },
          {
            "src": "assets/pilotage/mcdu-sid-copenhague.webp",
            "legende": "Choix du départ (SID) à Copenhague, Airbus A320",
            "entier": true
          },
          {
            "src": "assets/pilotage/mcdu-star-tromso.webp",
            "legende": "Arrivée (STAR) et approche ILS en cours de sélection pour Tromsø",
            "entier": true
          },
          {
            "src": "assets/pilotage/a320-roulage-copenhague.webp",
            "legende": "Airbus A320 au roulage vers la piste, Copenhague",
            "entier": false
          },
          {
            "src": "assets/pilotage/pfd-nd-croisiere.webp",
            "legende": "Croisière au niveau 350, approche de Tromsø déjà chargée",
            "entier": true
          }
        ],
        "liens": []
      }
    },
    {
      "id": "spadnext",
      "type": "personnel",
      "titre": "Profils SPAD.neXt",
      "titreCourt": "Profils SPAD.neXt",
      "lieu": "",
      "resume": "Profils SPAD.neXt programmés pour faire fonctionner mes périphériques de simulation, boutons et panneaux de commandes, avec les avions de Microsoft Flight Simulator.",
      "apportCourt": "J’analyse le fonctionnement de chaque avion, puis j’enchaîne conditions et actions jusqu’à obtenir le comportement voulu. Je traduis ainsi un besoin d’usage en réglages techniques précis, testés et ajustés.",
      "competences": [
        "informatique"
      ],
      "outils": [
        "SPAD.neXt",
        "Microsoft Flight Simulator",
        "Périphériques de simulation"
      ],
      "apports": [
        "Configuration de périphériques",
        "Programmation de profils",
        "Adaptation à un besoin d’usage"
      ],
      "transfert": "Traduire un besoin d’usage en réglages techniques adaptés.",
      "bulle": [
        "Profils SPAD.neXt"
      ],
      "periode": "Projet personnel",
      "parent": "simulation",
      "galerie": [
        {
          "src": "assets/spadnext/programmation-bouton.webp",
          "legende": "Programmation d’un bouton",
          "entier": true
        },
        {
          "src": "assets/spadnext/panneaux-commandes.webp",
          "legende": "Panneaux de commandes",
          "entier": true
        },
        {
          "src": "assets/spadnext/variables-simulateur.webp",
          "legende": "Variables du simulateur",
          "entier": true
        }
      ],
      "presentation": {
        "titre": "Profils SPAD.neXt",
        "resume": "Profils SPAD.neXt programmés pour faire fonctionner mes périphériques de simulation, boutons et panneaux de commandes, avec les avions de Microsoft Flight Simulator.",
        "role": "J’analyse le fonctionnement de chaque avion, puis j’enchaîne conditions et actions jusqu’à obtenir le comportement voulu. Je traduis ainsi un besoin d’usage en réglages techniques précis, testés et ajustés.",
        "medias": [
          {
            "src": "assets/spadnext/programmation-bouton.webp",
            "legende": "Programmation d’un bouton",
            "entier": true
          },
          {
            "src": "assets/spadnext/panneaux-commandes.webp",
            "legende": "Panneaux de commandes",
            "entier": true
          },
          {
            "src": "assets/spadnext/variables-simulateur.webp",
            "legende": "Variables du simulateur",
            "entier": true
          }
        ],
        "liens": []
      }
    },
    {
      "id": "pailletrice",
      "type": "experience",
      "titre": "Agent commercial · Vins",
      "titreCourt": "Agent commercial · Vins",
      "lieu": "Domaine Pailletrice, Pérols / Montpellier",
      "resume": "Prospection et vente de vins auprès des professionnels.",
      "apportCourt": "Organisation autonome d’un secteur commercial et suivi régulier des clients.",
      "contexte": "Commercialisation des vins d’un domaine, notamment en bag-in-box, sur le secteur de Montpellier.",
      "missions": [
        "Prospection des restaurants, bars et épiceries.",
        "Développement et suivi de la clientèle."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Prospection terrain",
        "Développement de clientèle",
        "Autonomie"
      ],
      "transfert": "Organisation autonome d’un secteur et suivi régulier des clients.",
      "bulle": [
        "Agent commercial"
      ],
      "periode": "2010–2011"
    },
    {
      "id": "immobilier",
      "type": "experience",
      "titre": "Négociateur, conseiller immobilier",
      "titreCourt": "Conseiller · Immobilier",
      "lieu": "Carrefour Immobilier (Balaruc / Sète) et Century 21 (Sète)",
      "resume": "Prospection de mandats, recherche de biens, transactions et location.",
      "apportCourt": "Suivi simultané de plusieurs dossiers clients et de leurs échéances.",
      "contexte": "Deux agences successives sur le bassin de Thau, en vente et en location.",
      "missions": [
        "Prospection de mandats de vente.",
        "Recherche de biens adaptés aux demandes.",
        "Accompagnement des transactions et des locations.",
        "Suivi de la clientèle vendeurs et acquéreurs."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Prospection",
        "Suivi de dossiers clients",
        "Connaissance du territoire"
      ],
      "transfert": "Suivre plusieurs dossiers en parallèle, chacun avec ses interlocuteurs et ses échéances.",
      "bulle": [
        "Conseiller immobilier"
      ],
      "periode": "2011–2012"
    },
    {
      "id": "thermes-agent",
      "type": "experience",
      "titre": "Agent qualifié · Soins thermaux",
      "titreCourt": "Agent de soins · Thermaux",
      "lieu": "Thermes de Balaruc-les-Bains",
      "resume": "Soins aux curistes en rhumatologie et phlébologie.",
      "apportCourt": "Accueil du public et connaissance du terrain des soins thermaux.",
      "contexte": "Entrée aux Thermes de Balaruc-les-Bains, établissement thermal recevant des curistes pour des soins de rhumatologie et de phlébologie. Point de départ de dix années d’évolution interne.",
      "missions": [
        "Soins d’hydrothérapie et application de boue.",
        "Accueil et accompagnement des curistes.",
        "Polyvalence en blanchisserie."
      ],
      "competences": [
        "relation"
      ],
      "apports": [
        "Soin à la personne",
        "Accueil du public",
        "Polyvalence"
      ],
      "transfert": "La connaissance du terrain qui a ensuite servi à organiser le travail des équipes.",
      "bulle": [
        "Agent de soins"
      ],
      "periode": "2012–2013"
    },
    {
      "id": "thermes-responsable",
      "essentiel": true,
      "type": "experience",
      "titre": "Responsable équipes soignants",
      "titreCourt": "Responsable équipes soignants",
      "important": true,
      "lieu": "Thermes de Balaruc-les-Bains",
      "resume": "Encadrement de 30 à 40 agents et kinésithérapeutes, planification et suivi de l’activité.",
      "apportCourt": "Organisation du travail de 30 à 40 personnes : plannings, entretiens, médiation et suivi.",
      "contexte": "Évolution interne après un an comme agent de soins : d’abord responsable soins adjoint, en appui du responsable soins, puis responsable soins pendant huit années.",
      "missions": [
        "Encadrement de 30 à 40 agents de soins et kinésithérapeutes.",
        "Planification des équipes et coordination quotidienne des soins.",
        "Entretiens annuels d’évaluation et entretiens professionnels (EVA / EP).",
        "Médiation et résolution des conflits.",
        "Écoute des curistes et traitement de leurs demandes ; suivi de l’activité et des demandes de maintenance.",
        "Création d’outils Excel, de formulaires et de signalétique pour faire circuler l’information, en coopération avec les services qualité (QSE) et informatique."
      ],
      "competences": [
        "encadrement",
        "gestion",
        "excel"
      ],
      "outils": [
        "Excel (TCD, Power Query, Power Pivot, VBA)",
        "Microsoft Office",
        "GED",
        "GMAO",
        "GLPI",
        "Horoquartz"
      ],
      "apports": [
        "Management d’équipe",
        "Planification",
        "Coordination",
        "Entretiens professionnels",
        "Médiation",
        "Écoute",
        "Outils de suivi"
      ],
      "transfert": "Passer du rôle d’équipier à celui de référent, puis organiser le travail de nombreuses personnes, tenir des plannings, faire remonter et circuler l’information : ce sont les bases des postes d’assistant de planification, d’assistant de gestion ou d’appui administratif RH.",
      "bulle": [
        "Responsable équipes soignants"
      ],
      "periode": "2013–2023"
    },
    {
      "id": "pc",
      "type": "personnel",
      "titre": "Montage, configuration PC",
      "titreCourt": "Montage · Informatique",
      "lieu": "",
      "resume": "Assemblage de deux ordinateurs, réseau et postes multi-écrans.",
      "apportCourt": "Montage et configuration de postes de travail, périphériques et réseau.",
      "contexte": "Pratique personnelle liée à la simulation aérienne.",
      "missions": [
        "Assemblage de deux PC.",
        "Configuration matérielle et logicielle.",
        "Mise en réseau et paramétrage des périphériques."
      ],
      "competences": [
        "informatique"
      ],
      "apports": [
        "Autonomie informatique",
        "Diagnostic"
      ],
      "transfert": "À l’aise pour prendre en main un poste de travail et ses outils.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-054.webp",
          "alt": "Montage d’un ordinateur sur table",
          "legende": "Montage d’un ordinateur sur table"
        },
        {
          "src": "assets/photos/selection/selection-055.webp",
          "alt": "Installation des barrettes mémoire",
          "legende": "Installation des barrettes mémoire"
        },
        {
          "src": "assets/photos/selection/selection-056.webp",
          "alt": "Configuration intérieure d’un PC",
          "legende": "Configuration intérieure d’un PC"
        },
        {
          "src": "assets/photos/selection/selection-052.webp",
          "alt": "Assemblage des composants d’un PC",
          "legende": "Assemblage des composants d’un PC"
        },
        {
          "src": "assets/photos/selection/selection-053.webp",
          "alt": "Installation de composants et câblage",
          "legende": "Installation de composants et câblage"
        }
      ],
      "bulle": [
        "Montage PC"
      ],
      "periode": "2017–aujourd’hui"
    },
    {
      "id": "maison",
      "type": "personnel",
      "titre": "Travaux · Habitation",
      "titreCourt": "Travaux · Habitation",
      "lieu": "Poussan",
      "resume": "Préparation, organisation et chiffrage de travaux d’habitation.",
      "apportCourt": "Chiffrage du budget et planification des étapes d’un chantier.",
      "contexte": "Travaux sur son habitation, dans la continuité de nombreux travaux manuels.",
      "missions": [
        "Préparation des projets et organisation des étapes.",
        "Chiffrage des achats.",
        "Réalisation de travaux de bricolage."
      ],
      "competences": [
        "manuel",
        "gestion"
      ],
      "apports": [
        "Préparation de projet",
        "Chiffrage",
        "Organisation"
      ],
      "transfert": "Estimer un budget et organiser des étapes avant d’agir.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-107.webp",
          "alt": "Façade et fenêtre — avant",
          "legende": "Façade et fenêtre — avant"
        },
        {
          "src": "assets/photos/selection/selection-108.webp",
          "alt": "Façade et fenêtre — après",
          "legende": "Façade et fenêtre — après"
        }
      ],
      "sections": [
        {
          "titre": "Agencements · Mobilier",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-112.webp",
              "alt": "Assemblage d’un meuble",
              "legende": "Assemblage d’un meuble"
            },
            {
              "src": "assets/photos/selection/selection-117.webp",
              "alt": "Plan de travail — assemblage",
              "legende": "Plan de travail — assemblage"
            },
            {
              "src": "assets/photos/selection/selection-118.webp",
              "alt": "Plan de travail — résultat",
              "legende": "Plan de travail — résultat"
            },
            {
              "src": "assets/photos/selection/selection-122.webp",
              "alt": "Travaux intérieurs et préparation",
              "legende": "Travaux intérieurs et préparation"
            }
          ]
        },
        {
          "titre": "Portail",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-115.webp",
              "alt": "Portail — avant",
              "legende": "Portail — avant"
            },
            {
              "src": "assets/photos/selection/selection-116.webp",
              "alt": "Portail — après",
              "legende": "Portail — après"
            }
          ]
        },
        {
          "titre": "Entretien · Équipements",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-110.webp",
              "alt": "Unité de climatisation — avant nettoyage",
              "legende": "Unité de climatisation — avant nettoyage"
            },
            {
              "src": "assets/photos/selection/selection-109.webp",
              "alt": "Unité de climatisation — après nettoyage",
              "legende": "Unité de climatisation — après nettoyage"
            },
            {
              "src": "assets/photos/selection/selection-111.webp",
              "alt": "Unité extérieure et raccordements",
              "legende": "Unité extérieure et raccordements"
            },
            {
              "src": "assets/photos/selection/selection-119.webp",
              "alt": "Entretien de l’unité de climatisation",
              "legende": "Entretien de l’unité de climatisation"
            },
            {
              "src": "assets/photos/selection/selection-120.webp",
              "alt": "Nettoyage de la turbine",
              "legende": "Nettoyage de la turbine"
            },
            {
              "src": "assets/photos/selection/selection-121.webp",
              "alt": "Raccordements de plomberie",
              "legende": "Raccordements de plomberie"
            },
            {
              "src": "assets/photos/selection/selection-113.webp",
              "alt": "Préparation d’un équipement",
              "legende": "Préparation d’un équipement"
            },
            {
              "src": "assets/photos/selection/selection-114.webp",
              "alt": "Entretien d’un équipement",
              "legende": "Entretien d’un équipement"
            }
          ],
          "paragraphes": [
            "Travaux et entretien réalisés dans un cadre personnel."
          ]
        }
      ],
      "bulle": [
        "Travaux habitation"
      ],
      "periode": "2018"
    },
    {
      "id": "ged-gmao",
      "essentiel": true,
      "liens": [
        "thermes-responsable"
      ],
      "type": "formation",
      "titre": "Gestion documentaire, maintenance · GED / GMAO",
      "titreCourt": "GED · GMAO · SST · Secours",
      "lieu": "Formation interne, Thermes de Balaruc-les-Bains",
      "resume": "Prise en main des outils de gestion électronique des documents et de gestion de la maintenance.",
      "apportCourt": "Classement, traçabilité et recherche d’informations dans une GED ou une GMAO.",
      "contexte": "Formation interne accompagnant le déploiement d’outils de gestion documentaire et de maintenance dans l’établissement.",
      "missions": [
        "Gestion documentaire et traçabilité.",
        "Suivi des demandes de maintenance."
      ],
      "competences": [
        "gestion"
      ],
      "outils": [
        "GED",
        "GMAO",
        "Moovapps"
      ],
      "apports": [
        "Gestion documentaire",
        "Traçabilité",
        "Suivi de maintenance"
      ],
      "transfert": "Classer, retrouver et tracer l’information : utile à tout poste de gestion de dossiers.",
      "sections": [
        {
          "titre": "SST · Secours",
          "paragraphes": [
            "Formation interne suivie dans le cadre de l’établissement thermal."
          ],
          "points": [
            "Gestes de premiers secours.",
            "Prévention, utilisation des extincteurs."
          ]
        }
      ],
      "bulle": [
        "GED · GMAO"
      ],
      "periode": "2019"
    },
    {
      "id": "sst",
      "liens": [
        "thermes-responsable"
      ],
      "type": "formation",
      "titre": "Sauveteur secouriste du travail · SST",
      "titreCourt": "Sauveteur secouriste · SST",
      "lieu": "Formation interne, Thermes de Balaruc-les-Bains",
      "resume": "Premiers secours et prévention des risques.",
      "apportCourt": "Premiers secours et prévention des risques au sein d’une équipe.",
      "contexte": "Formation interne suivie dans le cadre de l’établissement thermal.",
      "missions": [
        "Gestes de premiers secours.",
        "Prévention, utilisation des extincteurs."
      ],
      "competences": [],
      "apports": [
        "Premiers secours",
        "Prévention"
      ],
      "transfert": "Réflexes de prévention et de sécurité au sein d’une équipe.",
      "bulle": [
        "Sauveteur secouriste"
      ],
      "periode": "2021–2023"
    },
    {
      "id": "plein-air",
      "type": "personnel",
      "titre": "Jardinage, course, randonnée",
      "titreCourt": "Jardinage · Course · Randonnée",
      "lieu": "",
      "resume": "Activités de plein air et entretien des espaces extérieurs.",
      "apportCourt": "Pratique régulière d’activités physiques et entretien d’espaces extérieurs.",
      "contexte": "Activités de plein air pratiquées en loisir.",
      "missions": [
        "Course à pied en amateur.",
        "Marche et randonnée.",
        "Jardinage et entretien des extérieurs : élagueuse, tronçonneuse, tondeuse."
      ],
      "competences": [
        "manuel"
      ],
      "apports": [
        "Régularité",
        "Équilibre"
      ],
      "transfert": "Des activités qui demandent régularité et persévérance.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-001.webp",
          "alt": "Randonnée en montagne",
          "legende": "Randonnée en montagne"
        },
        {
          "src": "assets/photos/selection/selection-002.webp",
          "alt": "Sortie à pied",
          "legende": "Sortie à pied"
        },
        {
          "src": "assets/photos/selection/selection-003.webp",
          "alt": "Sortie à vélo",
          "legende": "Sortie à vélo"
        },
        {
          "src": "assets/photos/selection/selection-004.webp",
          "alt": "Marche en plein air",
          "legende": "Marche en plein air"
        }
      ],
      "sections": [
        {
          "titre": "Potager",
          "galerie": [
            {
              "src": "assets/photos/selection/selection-035.webp",
              "alt": "Au potager",
              "legende": "Au potager"
            },
            {
              "src": "assets/photos/selection/selection-037.webp",
              "alt": "Préparation du terrain",
              "legende": "Préparation du terrain"
            },
            {
              "src": "assets/photos/selection/selection-038.webp",
              "alt": "Installation des bacs du potager",
              "legende": "Installation des bacs du potager"
            },
            {
              "src": "assets/photos/selection/selection-041.webp",
              "alt": "Construction d’un bac potager",
              "legende": "Construction d’un bac potager"
            },
            {
              "src": "assets/photos/selection/selection-042.webp",
              "alt": "Potager et paillage",
              "legende": "Potager et paillage"
            },
            {
              "src": "assets/photos/selection/selection-036.webp",
              "alt": "Cultures et tuteurs",
              "legende": "Cultures et tuteurs"
            },
            {
              "src": "assets/photos/selection/selection-039.webp",
              "alt": "Récolte de courgettes",
              "legende": "Récolte de courgettes"
            },
            {
              "src": "assets/photos/selection/selection-040.webp",
              "alt": "Produits du potager",
              "legende": "Produits du potager"
            },
            {
              "src": "assets/photos/selection/selection-043.webp",
              "alt": "Préparation des végétaux",
              "legende": "Préparation des végétaux"
            }
          ]
        }
      ],
      "bulle": [
        "Jardinage"
      ],
      "periode": "2018–aujourd’hui"
    },
    {
      "id": "keyce",
      "essentiel": true,
      "liens": [
        "thermes-responsable"
      ],
      "type": "formation",
      "titre": "Bloc de compétences · Management",
      "titreCourt": "Formation · Management",
      "lieu": "Keyce Academy, Pérols",
      "resume": "Management opérationnel, organisation de l’activité et des équipes.",
      "apportCourt": "Méthodes de management appliquées à l’organisation de l’activité et des équipes.",
      "contexte": "Bloc de compétences en management, suivi après plusieurs années d’encadrement.",
      "missions": [
        "Management opérationnel.",
        "Organisation de l’activité et des équipes."
      ],
      "competences": [
        "encadrement"
      ],
      "apports": [
        "Management opérationnel",
        "Organisation"
      ],
      "transfert": "Mettre des méthodes sur une pratique d’encadrement de plusieurs années.",
      "bulle": [
        "Management"
      ],
      "periode": "2023"
    },
    {
      "id": "comtel",
      "essentiel": true,
      "liens": [
        "thermes-responsable"
      ],
      "type": "formation",
      "titre": "Management · Gestion des conflits",
      "titreCourt": "Formation · Gestion des conflits",
      "lieu": "Comtel, Castries, pour les Thermes de Balaruc-les-Bains",
      "resume": "Dialogue, prévention et gestion des conflits.",
      "apportCourt": "Prévention et désamorçage des tensions entre collègues ou avec le public.",
      "contexte": "Formation suivie dans le cadre de la fonction de responsable soins.",
      "missions": [
        "Techniques de dialogue.",
        "Prévention et gestion des situations conflictuelles."
      ],
      "competences": [
        "encadrement"
      ],
      "apports": [
        "Dialogue",
        "Gestion des conflits"
      ],
      "transfert": "Savoir désamorcer une tension, avec des collègues comme avec du public.",
      "bulle": [
        "Gestion des conflits"
      ],
      "periode": "2023"
    },
    {
      "id": "stage-audit",
      "type": "experience",
      "titre": "Stage · Cabinet comptable",
      "titreCourt": "Stage comptable · Audit Conseil",
      "lieu": "Audit Conseil & Associés, Saint-Jean-de-Védas",
      "resume": "Une semaine de découverte du travail en cabinet.",
      "apportCourt": "Pratique des outils de cabinet DEXT, ACD et Cegid Quadra.",
      "contexte": "Stage court réalisé pendant la formation de comptable assistant.",
      "missions": [
        "Classement et traitement des pièces comptables.",
        "Travail sur les comptes et lettrage.",
        "Échanges par courriel."
      ],
      "competences": [
        "gestion"
      ],
      "outils": [
        "DEXT",
        "ACD",
        "Cegid Quadra"
      ],
      "apports": [
        "Traitement des pièces",
        "Lettrage",
        "Logiciels de cabinet"
      ],
      "transfert": "Première immersion dans les outils et le rythme d’un cabinet comptable.",
      "bulle": [
        "Stage cabinet comptable"
      ],
      "periode": "2024"
    },
    {
      "id": "stage-cecosud",
      "type": "experience",
      "titre": "Stage · Comptable assistant",
      "titreCourt": "Stage comptable · Cecosud 34",
      "lieu": "Cecosud 34, Agde",
      "resume": "Un mois et demi de pratique comptable en cabinet.",
      "apportCourt": "Saisie comptable, rapprochements bancaires et lettrage sur des dossiers clients réels.",
      "contexte": "Stage de la formation de comptable assistant au GRETA de Sète.",
      "missions": [
        "Tri des pièces et saisie des écritures.",
        "Rapprochements bancaires et lettrage.",
        "Appui à la révision et au suivi des dossiers."
      ],
      "competences": [
        "gestion",
        "excel"
      ],
      "outils": [
        "Cegid Quadra",
        "Excel",
        "Microsoft Office"
      ],
      "apports": [
        "Saisie comptable",
        "Rapprochements bancaires",
        "Lettrage",
        "Révision"
      ],
      "transfert": "Les opérations comptables courantes pratiquées sur des dossiers réels.",
      "bulle": [
        "Stage comptable assistant"
      ],
      "periode": "2025"
    },
    {
      "id": "titre-comptable",
      "liens": [
        "stage-cecosud"
      ],
      "type": "formation",
      "titre": "Titre professionnel · Comptable assistant",
      "titreCourt": "Titre professionnel · Comptable assistant",
      "lieu": "GRETA, Sète · niveau 4",
      "resume": "Reconversion vers la comptabilité et la gestion.",
      "apportCourt": "Application des bases comptables aux opérations courantes d’une petite structure.",
      "contexte": "Formation qualifiante suivie après dix ans aux Thermes, complétée par deux stages en cabinet.",
      "missions": [
        "Bases comptables et opérations courantes.",
        "Mise en pratique lors de deux stages en cabinet."
      ],
      "competences": [
        "gestion"
      ],
      "apports": [
        "Comptabilité courante",
        "Rigueur documentaire"
      ],
      "transfert": "Le cadre comptable qui complète l’expérience de gestion acquise dans le négoce.",
      "bulle": [
        "Titre Comptable assistant"
      ],
      "periode": "2025"
    },
    {
      "id": "tosa",
      "type": "formation",
      "titre": "Tosa Excel avancé · 850 / 1000",
      "titreCourt": "Excel avancé · Tosa · 850/1000",
      "lieu": "GRETA, Sète",
      "resume": "Certification de la maîtrise d’Excel.",
      "apportCourt": "Création de tableaux de suivi et automatisation des tâches répétitives dans Excel.",
      "contexte": "Certification qui valide une pratique d’Excel utilisée depuis de nombreuses années pour le suivi d’activité.",
      "missions": [
        "Tableaux croisés dynamiques.",
        "Power Query et Power Pivot."
      ],
      "competences": [
        "excel"
      ],
      "apports": [
        "Analyse de données",
        "Automatisation"
      ],
      "transfert": "Des tableaux de suivi fiables et des tâches répétitives automatisées.",
      "bulle": [
        "Tosa Excel avancé"
      ],
      "periode": "2025"
    },
    {
      "id": "outils-ia",
      "essentiel": true,
      "type": "personnel",
      "titre": "Orchestration IA",
      "titreCourt": "Orchestration IA",
      "important": true,
      "lieu": "Méthodes de travail et continuité des projets personnels",
      "resume": "Orchestrer des assistants IA dans des projets suivis : consignes communes, dossiers de référence et documents de reprise.",
      "apportCourt": "Consignes écrites, répartition des rôles et traçabilité des versions.",
      "contexte": "La coordination de plusieurs assistants IA sur des projets suivis repose sur des consignes communes et des documents de reprise.",
      "missions": [
        "Rédaction de consignes structurées communes.",
        "Dossiers de référence et documents de reprise entre sessions.",
        "Coordination de plusieurs assistants travaillant en parallèle avec Orca, chacun sur un périmètre défini, puis revue croisée.",
        "Définition du périmètre de chaque intervention et des éléments attendus pour vérifier un résultat.",
        "Suivi des versions avec Git et GitHub."
      ],
      "competences": [
        "creations-ia",
        "gestion",
        "plateformes"
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude",
        "Claude Code",
        "Orca",
        "Git",
        "GitHub"
      ],
      "apports": [
        "Organisation",
        "Documentation",
        "Contrôle des résultats"
      ],
      "transfert": "Les mêmes réflexes que pour une équipe : rôles clairs, consignes écrites, contrôle et traçabilité.",
      "bulle": [
        "Orchestration IA"
      ],
      "periode": "2024–aujourd’hui",
      "enfants": [
        "skylivra",
        "barysense",
        "knockin",
        "poussepousse",
        "cv-interactif"
      ]
    },
    {
      "id": "barysense",
      "type": "personnel",
      "titre": "BarySense · Suivi du café",
      "titreCourt": "BarySense · Suivi du café",
      "lieu": "",
      "resume": "BarySense est une application personnelle de suivi du café : paquets en réserve, machines, réglages d’extraction et cafés à racheter.",
      "apportCourt": "J’ai défini les informations utiles et l’organisation des écrans, puis piloté les évolutions avec des assistants IA. J’y mobilise la structuration des données et la conception d’un outil adapté aux usages.",
      "contexte": "Application issue d’une pratique personnelle du café : suivi des cafés, réglages, extractions, machines et paquets.",
      "missions": [
        "Définition des informations à conserver et des parcours de consultation.",
        "Organisation des écrans et des réglages d’extraction.",
        "Suivi du stock de café, des dépenses et des cafés à racheter.",
        "Pilotage des évolutions avec l’appui des assistants IA."
      ],
      "competences": [
        "creations-ia",
        "gestion",
        "plateformes"
      ],
      "outils": [
        "Next.js",
        "React",
        "Supabase",
        "Assistants IA"
      ],
      "apports": [
        "Structuration des données",
        "Conception d’interfaces",
        "Suivi d’activité"
      ],
      "transfert": "Transformer un besoin concret en un outil organisé, puis contrôler les évolutions.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-009.webp",
          "legende": "Tableau de bord",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-008.webp",
          "legende": "Cafés en réserve",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-010.webp",
          "legende": "Réglages d’extraction",
          "entier": true
        }
      ],
      "sections": [
        {
          "titre": "Identité visuelle"
        }
      ],
      "bulle": [
        "BarySense"
      ],
      "periode": "2026",
      "parent": "outils-ia",
      "presentation": {
        "titre": "BarySense",
        "resume": "BarySense est une application personnelle de suivi du café : paquets en réserve, machines, réglages d’extraction et cafés à racheter.",
        "role": "J’ai défini les informations utiles et l’organisation des écrans, puis piloté les évolutions avec des assistants IA. J’y mobilise la structuration des données et la conception d’un outil adapté aux usages.",
        "medias": [
          {
            "src": "assets/photos/selection/selection-009.webp",
            "legende": "Tableau de bord",
            "entier": true
          },
          {
            "src": "assets/photos/selection/selection-008.webp",
            "legende": "Cafés en réserve",
            "entier": true
          },
          {
            "src": "assets/photos/selection/selection-010.webp",
            "legende": "Réglages d’extraction",
            "entier": true
          }
        ],
        "liens": []
      }
    },
    {
      "id": "knockin",
      "type": "personnel",
      "titre": "Knockin ever Door · Recherche d’emploi",
      "titreCourt": "Knockin ever Door · CRM candidatures",
      "lieu": "",
      "resume": "Knockin ever Door est un outil personnel conçu pour centraliser ma recherche d’emploi : entreprises, contacts, candidatures, rendez-vous, relances et offres collectées.",
      "apportCourt": "J’ai cadré les besoins, organisé les données et contrôlé chaque évolution réalisée avec des assistants IA. Exprimer clairement un besoin puis vérifier qu’un outil y répond me sert pour accompagner tout projet numérique.",
      "contexte": "Projet personnel né d’un besoin concret : centraliser une recherche d’emploi. Le cadrage des besoins et le pilotage de la réalisation s’appuient sur des assistants IA.",
      "missions": [
        "Cadrage fonctionnel : entreprises, contacts, candidatures, rendez-vous, relances.",
        "Agrégation des offres et cohérence des filtres de recherche, y compris géographiques.",
        "Données de l’outil organisées dans Supabase.",
        "Retours d’usage et contrôle des évolutions."
      ],
      "competences": [
        "creations-ia",
        "gestion",
        "plateformes"
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "Supabase"
      ],
      "apports": [
        "Cadrage fonctionnel",
        "Suivi de relances",
        "Contrôle qualité"
      ],
      "transfert": "Exprimer un besoin clairement et vérifier qu’un outil y répond : un atout pour accompagner des projets numériques.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-044.webp",
          "legende": "Suivi des démarches",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-045.webp",
          "legende": "Recherche d’offres",
          "entier": true
        },
        {
          "src": "assets/photos/selection/selection-050.webp",
          "legende": "Nouvelle démarche",
          "entier": true
        }
      ],
      "sections": [
        {
          "titre": "Offres · Recherche, classement"
        },
        {
          "titre": "Connexion"
        },
        {
          "titre": "Suivi Excel",
          "paragraphes": [
            "Tableau de bord personnel de suivi des candidatures."
          ]
        }
      ],
      "bulle": [
        "Knockin ever Door"
      ],
      "periode": "2026–aujourd’hui",
      "parent": "outils-ia",
      "presentation": {
        "titre": "Knockin ever Door",
        "resume": "Knockin ever Door est un outil personnel conçu pour centraliser ma recherche d’emploi : entreprises, contacts, candidatures, rendez-vous, relances et offres collectées.",
        "role": "J’ai cadré les besoins, organisé les données et contrôlé chaque évolution réalisée avec des assistants IA. Exprimer clairement un besoin puis vérifier qu’un outil y répond me sert pour accompagner tout projet numérique.",
        "medias": [
          {
            "src": "assets/photos/selection/selection-044.webp",
            "legende": "Suivi des démarches",
            "entier": true
          },
          {
            "src": "assets/photos/selection/selection-045.webp",
            "legende": "Recherche d’offres",
            "entier": true
          },
          {
            "src": "assets/photos/selection/selection-050.webp",
            "legende": "Nouvelle démarche",
            "entier": true
          }
        ],
        "liens": []
      }
    },
    {
      "id": "skylivra",
      "essentiel": true,
      "type": "personnel",
      "titre": "SkyLivra · Livrées et add-ons",
      "titreCourt": "SkyLivra · Livrées et add-ons",
      "important": true,
      "lieu": "",
      "resume": "Projet de site destiné à vendre mes livrées d’avions et mes add-ons pour Microsoft Flight Simulator 2020. Je crée ces contenus avec l’appui de l’IA et réalise des montages vidéo pour les présenter sur ma chaîne YouTube, qui n’est pas encore publique.",
      "apportCourt": "Concevoir, créer, présenter et distribuer mes propres contenus pour la simulation de vol.",
      "contexte": "Les livrées concernent des avions proposés par différents éditeurs. Le projet vise d’abord Microsoft Flight Simulator 2020 ; une extension à MSFS 2024, puis éventuellement à d’autres simulateurs de vol, est envisagée à plus long terme.",
      "missions": [
        "Définir les besoins, les contraintes techniques et les critères d’acceptation de chaque création.",
        "Structurer l’architecture : rôle des modules, interfaces, dépendances et circulation des données.",
        "Orchestrer plusieurs assistants IA avec des consignes communes, des périmètres de travail et des revues croisées.",
        "Piloter les textures, les effets visuels, le site et les outils d’installation, puis contrôler leur cohérence.",
        "Suivre les versions, documenter les reprises et tester les résultats, notamment en vol dans MSFS."
      ],
      "competences": [
        "creations-ia",
        "gestion",
        "plateformes"
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "Python",
        "C++ / WebAssembly",
        "SDK MSFS 2020 / SimConnect",
        "HTML / CSS / JavaScript",
        "Tauri / Rust",
        "Supabase",
        "Netlify",
        "Inno Setup",
        "Git / GitHub",
        "PhotoFiltre",
        "OBS Studio",
        "Stripe",
        "Brevo"
      ],
      "apports": [
        "Architecture fonctionnelle",
        "Orchestration d’IA",
        "Direction créative",
        "Gestion des dépendances",
        "Tests et diagnostic",
        "Suivi de versions",
        "Documentation"
      ],
      "transfert": "Transformer un besoin en projet structuré, coordonner des intervenants et des outils différents, puis contrôler que le résultat répond aux attentes.",
      "galerie": [
        {
          "src": "assets/photos/selection/skylivra-decollage-boucle.gif",
          "alt": "Découvrir SkyLivra",
          "legende": "Découvrir SkyLivra",
          "attente": "Site marchand non actif : j’attends l’autorisation des éditeurs pour l’ouvrir.",
          "statique": "assets/photos/selection/skylivra-affiche.webp"
        },
        {
          "src": "assets/photos/selection/selection-092.webp",
          "alt": "SkyLivra — écran de l’installateur",
          "legende": "SkyLivra — écran de l’installateur"
        }
      ],
      "sections": [
        {
          "titre": "Sous-projets",
          "ouvert": true,
          "points": [
            "Livrées d’avions pour Microsoft Flight Simulator : textures, matériaux et variantes.",
            "Add-ons : aurores boréales et australes (effets visuels en C++ / WebAssembly), outils de vues caméra.",
            "Site e-commerce : catalogue, panier, paiement Stripe et e-mails Brevo, hébergé sur Netlify.",
            "Site de gestion : espace d’administration du site marchand.",
            "Logiciel Windows SkyLivra Manager : installation et mise à jour des créations chez les clients.",
            "Studios vidéo : outils de montage des clips de présentation des livrées et de cinématiques du simulateur."
          ]
        },
        {
          "titre": "Architecture · Orchestration des IA",
          "paragraphes": [
            "Transformation d’une intention en instructions et en livrables vérifiables, avec une vue d’ensemble du projet et une répartition claire des responsabilités entre outils et assistants."
          ],
          "points": [
            "Découpage en modules : site, catalogue, créations, effets, fabrication et installation.",
            "Définition des interfaces, des données échangées et des dépendances entre les composants.",
            "Consignes et documents partagés pour préserver les décisions entre sessions et répartir les interventions.",
            "Revues croisées, essais, corrections successives et suivi des versions avec Git / GitHub.",
            "Manipulation de Git et GitHub avec l’appui des IA : dépôts, différences entre versions, commits et publication des évolutions."
          ]
        },
        {
          "titre": "Livrées · Textures",
          "paragraphes": [
            "Définition de la direction artistique des livrées, fourniture des références et pilotage des corrections jusqu’au rendu recherché. La fabrication relie les maquettes aux textures utilisées dans le simulateur."
          ],
          "points": [
            "Briefs visuels, maquettes et retouches : motifs, couleurs et continuité entre les différentes pièces de l’avion.",
            "Préparation et contrôle des textures DDS, de leurs alignements et de leur intégration dans les paquets MSFS.",
            "Suivi des variantes, assemblage des paquets et préparation des installateurs Windows.",
            "Contrôle visuel dans le simulateur, puis montage de vidéos pour présenter les livrées et add-ons sur ma chaîne YouTube, qui n’est pas encore publique."
          ]
        },
        {
          "titre": "Site web · Application Windows",
          "paragraphes": [
            "Le projet comprend les outils de présentation des créations et d’installation. Leur conception fonctionnelle et leur cohérence font partie du pilotage d’ensemble."
          ],
          "points": [
            "Site de présentation et catalogue en HTML, CSS et JavaScript, avec des fonctions serveur Netlify et des services Supabase.",
            "Organisation des données du catalogue, de la présentation des produits et du parcours de distribution, dont l’intégration de Stripe Checkout.",
            "Supabase : organisation du catalogue et des données, authentification et stockage ; Brevo : modèles et envoi des e-mails transactionnels.",
            "SkyLivra Manager : application Windows fondée sur Tauri et Rust, avec détection de l’installation MSFS et catalogue des créations.",
            "Contrôle des fichiers par empreinte SHA-256 et suivi des installations, mises à jour et désinstallations."
          ]
        },
        {
          "titre": "Fabrication · Diagnostic · Documentation",
          "paragraphes": [
            "Une chaîne de fabrication structurée et des contrôles à chaque étape rendent les créations reproductibles. Les essais isolés et les vérifications dans le simulateur répondent à des besoins différents."
          ],
          "points": [
            "Scripts Python de génération d’effets, de textures et de préparation des paquets.",
            "Compilation avec le SDK MSFS, audits statiques et tests du module WebAssembly sur un hôte simulé.",
            "Outils de diagnostic pour comprendre les effets invisibles, les états du module ou les problèmes d’intégration.",
            "Installateurs Windows et documentation pour accompagner les créations.",
            "Organisation des sources, configurations et sauvegardes pour conserver la continuité du travail."
          ]
        }
      ],
      "bulle": [
        "SkyLivra"
      ],
      "periode": "2026–aujourd’hui",
      "parent": "outils-ia",
      "enfants": [
        "skylivra-ancient-dragon",
        "skylivra-aurora-borealis-blue",
        "skylivra-phoenix-pristine",
        "skylivra-aurores"
      ],
      "enfantsTitre": "Créations livrées"
    },
    {
      "id": "skylivra-ancient-dragon",
      "type": "personnel",
      "titre": "Ancient Dragon",
      "titreCourt": "Ancient Dragon",
      "lieu": "",
      "resume": "Livrée « dragon » pour le Fenix A320 CFM dans Microsoft Flight Simulator 2020, extérieur et cabine.",
      "apportCourt": "Direction artistique d’une livrée complète, de la tête du dragon aux fresques de cabine.",
      "contexte": "Livrée SkyLivra pour le Fenix A320 CFM de Microsoft Flight Simulator 2020, immatriculation fictive A-DRGN. Alain Ferro définit la direction artistique, approuve les maquettes et contrôle le rendu ; la fabrication est pilotée avec des assistants IA.",
      "missions": [
        "Choix de la tête « Ancien » : armure cuivrée, écailles orientées de l’avant vers l’arrière, regard ambre et vapeur peinte sur le museau.",
        "Respect de la silhouette réelle de l’avion : aucun ajout géométrique, cadres, poignées et signalétique conservés.",
        "Cabine approuvée sur maquette : fresques cuivre et ivoire au plafond, sur les porte-bagages et les parois, sols taupe.",
        "Emblème du dragon sur les 174 sièges passagers et les deux sièges pilotes.",
        "Préparation des textures DDS et de l’installateur Windows, contrôles avant l’essai en vol dans MSFS."
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "Python",
        "Blender",
        "SDK MSFS 2020",
        "OBS Studio"
      ],
      "apports": [
        "Direction artistique",
        "Cohérence extérieur et cabine",
        "Contrôle qualité"
      ],
      "transfert": "Traduire une intention artistique en consignes précises, puis contrôler chaque surface jusqu’au rendu attendu.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-077.webp",
          "alt": "Ancient Dragon — vue extérieure dans MSFS",
          "legende": "Ancient Dragon — vue extérieure dans MSFS"
        },
        {
          "src": "assets/photos/selection/selection-078.webp",
          "alt": "Ancient Dragon — aménagement intérieur",
          "legende": "Ancient Dragon — aménagement intérieur"
        },
        {
          "src": "assets/photos/selection/selection-079.webp",
          "alt": "Ancient Dragon — vue de profil dans MSFS",
          "legende": "Ancient Dragon — vue de profil dans MSFS"
        },
        {
          "video": "assets/videos/ancient-dragon-exterieur.mp4",
          "poster": "assets/videos/ancient-dragon-exterieur.webp",
          "alt": "Ancient Dragon — vues extérieures",
          "legende": "Ancient Dragon — vues extérieures"
        },
        {
          "video": "assets/videos/ancient-dragon-interieur.mp4",
          "poster": "assets/videos/ancient-dragon-interieur.webp",
          "alt": "Ancient Dragon — cockpit et cabine",
          "legende": "Ancient Dragon — cockpit et cabine"
        }
      ],
      "bulle": [
        "Ancient Dragon"
      ],
      "periode": "2026",
      "parent": "skylivra"
    },
    {
      "id": "skylivra-aurora-borealis-blue",
      "type": "personnel",
      "titre": "Aurora Borealis Blue",
      "titreCourt": "Aurora Borealis Blue",
      "lieu": "",
      "resume": "Livrée aux couleurs des aurores boréales pour le Fenix A320 CFM dans Microsoft Flight Simulator 2020 : extérieur, cockpit et cabine.",
      "apportCourt": "Une direction artistique déclinée sur l’extérieur, le cockpit et la cabine.",
      "contexte": "Je définis la direction artistique, teste le rendu dans le simulateur et guide les corrections. Les assistants IA produisent les textures et les installateurs à partir de mes consignes. Le projet comprend aussi une déclinaison pour le PMDG 737-900ER.",
      "missions": [
        "Maquettes extérieure et intérieure approuvées, puis emblème Aurora Borealis décliné sur la dérive, les portes et les appuie-têtes.",
        "Aurore en haute définition et ciel étoilé, avec continuité du motif entre les pièces qui partagent leurs coordonnées de texture.",
        "Alignement des motifs des volets et des becs, contrôlé à chaque cran de sortie.",
        "Cabine et cockpit : voile blanc partagé par six sièges, plafond, sols et poste de pilotage retravaillés.",
        "Essais en vol et retours précis pour ajuster le rendu aux intentions artistiques."
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "Python",
        "SDK MSFS 2020",
        "SPAD.neXt",
        "OBS Studio"
      ],
      "apports": [
        "Direction artistique",
        "Itérations contrôlées",
        "Tests en simulateur"
      ],
      "transfert": "Conduire un livrable par itérations courtes, avec des retours précis, jusqu’à sa validation finale.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-088.webp",
          "alt": "Aurora Borealis Blue — vue extérieure",
          "legende": "Aurora Borealis Blue — vue extérieure"
        },
        {
          "src": "assets/photos/selection/selection-089.webp",
          "alt": "Aurora Borealis Blue — voilure et motifs",
          "legende": "Aurora Borealis Blue — voilure et motifs"
        },
        {
          "src": "assets/photos/selection/selection-091.webp",
          "alt": "Aurora Borealis Blue — vue de profil",
          "legende": "Aurora Borealis Blue — vue de profil"
        },
        {
          "src": "assets/photos/selection/selection-085.webp",
          "alt": "Aurora Borealis Blue — poste de pilotage",
          "legende": "Aurora Borealis Blue — poste de pilotage"
        },
        {
          "src": "assets/photos/selection/selection-086.webp",
          "alt": "Aurora Borealis Blue — sièges du cockpit",
          "legende": "Aurora Borealis Blue — sièges du cockpit"
        },
        {
          "src": "assets/photos/selection/selection-087.webp",
          "alt": "Aurora Borealis Blue — décoration de la cabine",
          "legende": "Aurora Borealis Blue — décoration de la cabine"
        },
        {
          "src": "assets/photos/selection/selection-090.webp",
          "alt": "Aurora Borealis Blue — cabine passagers",
          "legende": "Aurora Borealis Blue — cabine passagers"
        },
        {
          "video": "assets/videos/aurora-blue-exterieur.mp4",
          "poster": "assets/videos/aurora-blue-exterieur.webp",
          "alt": "Aurora Borealis Blue — vues extérieures",
          "legende": "Aurora Borealis Blue — vues extérieures"
        },
        {
          "video": "assets/videos/aurora-blue-interieur.mp4",
          "poster": "assets/videos/aurora-blue-interieur.webp",
          "alt": "Aurora Borealis Blue — cockpit et cabine",
          "legende": "Aurora Borealis Blue — cockpit et cabine"
        }
      ],
      "bulle": [
        "Aurora Borealis Blue"
      ],
      "periode": "2026",
      "parent": "skylivra"
    },
    {
      "id": "skylivra-phoenix-pristine",
      "type": "personnel",
      "titre": "Phoenix — Pristine",
      "titreCourt": "Phoenix — Pristine",
      "lieu": "",
      "resume": "Livrée Phoenix, version neuve, pour le Fenix A320 CFM dans Microsoft Flight Simulator 2020.",
      "apportCourt": "Livrée de référence d’une famille, déclinée ensuite en version usée.",
      "contexte": "Phoenix — Pristine constitue la référence de la famille Phoenix. Sa déclinaison Phoenix — Weathered présente une apparence usée. Un installateur Windows accompagne les créations.",
      "missions": [
        "Direction artistique de la livrée et validation des sources de peinture.",
        "Habillage de l’extérieur et de la cabine : motifs, voilure, sièges, cloisons et décor de plafond.",
        "Base de la variante usée Phoenix — Weathered.",
        "Installateur Windows renforcé : reprise automatique en cas de fichier verrouillé et restauration protégée.",
        "Contrôles du profil, du logo, des dépendances et de la fabrication avant chaque édition."
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "Python",
        "SDK MSFS 2020",
        "OBS Studio"
      ],
      "apports": [
        "Direction artistique",
        "Déclinaison de variantes",
        "Fiabilité de l’installation"
      ],
      "transfert": "Stabiliser une référence avant de la décliner, en contrôlant chaque nouvelle édition.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-098.webp",
          "alt": "Phoenix — Pristine : vue extérieure",
          "legende": "Phoenix — Pristine : vue extérieure"
        },
        {
          "src": "assets/photos/selection/selection-099.webp",
          "alt": "Phoenix — Pristine : motifs et voilure",
          "legende": "Phoenix — Pristine : motifs et voilure"
        },
        {
          "src": "assets/photos/selection/selection-103.webp",
          "alt": "Phoenix — Pristine : vue de profil",
          "legende": "Phoenix — Pristine : vue de profil"
        },
        {
          "src": "assets/photos/selection/selection-096.webp",
          "alt": "Phoenix — Pristine : avion dans le simulateur",
          "legende": "Phoenix — Pristine : avion dans le simulateur"
        },
        {
          "src": "assets/photos/selection/selection-097.webp",
          "alt": "Phoenix — Pristine : sièges et cloisons",
          "legende": "Phoenix — Pristine : sièges et cloisons"
        },
        {
          "src": "assets/photos/selection/selection-100.webp",
          "alt": "Phoenix — Pristine : cabine passagers",
          "legende": "Phoenix — Pristine : cabine passagers"
        },
        {
          "src": "assets/photos/selection/selection-101.webp",
          "alt": "Phoenix — Pristine : décor de plafond",
          "legende": "Phoenix — Pristine : décor de plafond"
        },
        {
          "src": "assets/photos/selection/selection-102.webp",
          "alt": "Phoenix — Pristine : sièges du cockpit",
          "legende": "Phoenix — Pristine : sièges du cockpit"
        },
        {
          "src": "assets/photos/selection/selection-104.webp",
          "alt": "Phoenix — Pristine : ambiance de cabine",
          "legende": "Phoenix — Pristine : ambiance de cabine"
        },
        {
          "video": "assets/videos/phoenix-cabine-court.mp4",
          "poster": "assets/videos/phoenix-cabine-court.webp",
          "alt": "Phoenix — Pristine : ambiance de cabine",
          "legende": "Phoenix — Pristine : ambiance de cabine"
        },
        {
          "video": "assets/videos/phoenix-exterieur.mp4",
          "poster": "assets/videos/phoenix-exterieur.webp",
          "alt": "Phoenix — Pristine : vues extérieures",
          "legende": "Phoenix — Pristine : vues extérieures"
        },
        {
          "video": "assets/videos/phoenix-interieur.mp4",
          "poster": "assets/videos/phoenix-interieur.webp",
          "alt": "Phoenix — Pristine : cockpit et cabine",
          "legende": "Phoenix — Pristine : cockpit et cabine"
        }
      ],
      "bulle": [
        "Phoenix — Pristine"
      ],
      "periode": "2026",
      "parent": "skylivra"
    },
    {
      "id": "skylivra-aurores",
      "type": "personnel",
      "titre": "Aurora Borealis Add-on",
      "titreCourt": "Aurora Borealis Add-on",
      "lieu": "",
      "resume": "Add-on faisant apparaître des aurores boréales et australes pendant les vols de nuit dans Microsoft Flight Simulator 2020.",
      "apportCourt": "Pilotage de la conception d’un effet visuel dynamique, du scénario au panneau de commande.",
      "contexte": "Add-on SkyLivra pour Microsoft Flight Simulator 2020. Alain Ferro définit le rendu recherché à partir de références photographiques, essaie les versions en vol et oriente les corrections ; le code C++ / WebAssembly et les scripts Python sont produits par les assistants IA.",
      "missions": [
        "Définition du comportement : activation de nuit selon la position de l’avion et l’ovale auroral.",
        "Choix de la direction visuelle : lueurs vert-bleu, arcs lumineux, couleurs réparties selon l’altitude.",
        "Conception du panneau de commande dans le simulateur : interrupteur et indication d’état.",
        "Essais en vol, diagnostic et corrections pour obtenir le rendu recherché."
      ],
      "outils": [
        "ChatGPT",
        "Codex",
        "Claude Code",
        "C++ / WebAssembly",
        "SDK MSFS 2020 / SimConnect",
        "Python",
        "Inno Setup"
      ],
      "apports": [
        "Conception fonctionnelle",
        "Tests et diagnostic",
        "Suivi de versions"
      ],
      "transfert": "Décrire un comportement attendu, le faire réaliser par étapes et vérifier le résultat en conditions réelles.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-082.webp",
          "alt": "Aurora Borealis Add-on — mise au point",
          "legende": "Aurora Borealis Add-on — mise au point"
        },
        {
          "video": "assets/videos/aurores-vues-exterieures.mp4",
          "poster": "assets/videos/aurores-vues-exterieures.webp",
          "alt": "Aurores dans le simulateur — vues extérieures",
          "legende": "Aurores dans le simulateur — vues extérieures"
        },
        {
          "video": "assets/videos/aurores-en-vol.mp4",
          "poster": "assets/videos/aurores-en-vol.webp",
          "alt": "Aurores dans le simulateur — en vol",
          "legende": "Aurores dans le simulateur — en vol"
        }
      ],
      "sections": [
        {
          "titre": "Fonctionnement",
          "ouvert": false,
          "paragraphes": [
            "Pilotage de la conception d’un add-on faisant apparaître des aurores pendant les vols de nuit, en fonction de la position de l’avion.",
            "Les captures et vidéos illustrent le rendu des aurores et leur mise au point dans le simulateur."
          ],
          "points": [
            "Activation de nuit lorsque l’avion se trouve à portée de l’ovale auroral de son hémisphère.",
            "Niveau d’activité géomagnétique simulé, tiré à chaque nuit, qui fait varier l’étendue des phénomènes.",
            "Apparition progressive : les lueurs naissent en continu et s’allument en fondu ; le ciel se remplit en une à deux minutes.",
            "Animation par vagues lentes et sursauts, avec extinction en fondu à l’aube ou en quittant la zone visible.",
            "Arcs lumineux suivant la courbure de l’ovale et la rotondité de la Terre, avec des couleurs réparties selon l’altitude.",
            "Panneau de commande dans le simulateur, interrupteur et indication d’état, avec remise en marche automatique à l’entrée dans une zone visible.",
            "Module C++ compilé en WebAssembly, échanges SimConnect et effets VFX ; génération des textures et des graphes d’effets par des scripts Python."
          ]
        }
      ],
      "bulle": [
        "Aurora Borealis Add-on"
      ],
      "periode": "2026",
      "parent": "skylivra"
    },
    {
      "id": "poussepousse",
      "type": "personnel",
      "parent": "outils-ia",
      "competences": [
        "creations-ia",
        "plateformes"
      ],
      "titre": "PoussePousse · Potager",
      "titreCourt": "PoussePousse",
      "lieu": "Projet personnel",
      "resume": "PoussePousse est une application personnelle de plan et de suivi du potager, installable sur Android, utilisable hors connexion sur téléphone, tablette et PC.",
      "apportCourt": "Je l’ai conçue à partir de ma pratique du jardinage : parcelles, semis, arrosages et récoltes. J’ai piloté sa réalisation avec des assistants IA, en soignant une interface simple au quotidien et des données bien organisées.",
      "contexte": "Application installable sur Android depuis Chrome, qui fonctionne aussi hors connexion, née de la pratique du jardinage.",
      "missions": [
        "Plan du jardin au cœur de l’application : emplacements, cultures et état de chaque parcelle.",
        "Suivi des semis, des graines, des arrosages, des récoltes et des dépenses.",
        "Journal du potager et sauvegarde des données sur l’appareil.",
        "Pilotage de la réalisation avec des assistants IA et contrôle des évolutions."
      ],
      "outils": [
        "React",
        "Vite",
        "TypeScript"
      ],
      "apports": [
        "Conception d’interfaces",
        "Structuration des données",
        "Usage mobile"
      ],
      "bulle": [
        "PoussePousse"
      ],
      "periode": "2026",
      "presentation": {
        "titre": "PoussePousse",
        "resume": "PoussePousse est une application personnelle de plan et de suivi du potager, installable sur Android, utilisable hors connexion sur téléphone, tablette et PC.",
        "role": "Je l’ai conçue à partir de ma pratique du jardinage : parcelles, semis, arrosages et récoltes. J’ai piloté sa réalisation avec des assistants IA, en soignant une interface simple au quotidien et des données bien organisées.",
        "medias": [
          {
            "src": "assets/realisations/pousse-plan-demo.png",
            "legende": "Plan du jardin — démo",
            "entier": true
          },
          {
            "src": "assets/realisations/pousse-cultures-demo.png",
            "legende": "Suivi des cultures — démo",
            "entier": true
          },
          {
            "src": "assets/realisations/pousse-mobile-demo.png",
            "legende": "Interface mobile — démo",
            "entier": true
          }
        ],
        "liens": []
      },
      "galerie": [
        {
          "src": "assets/realisations/pousse-plan-demo.png",
          "legende": "Plan du jardin — démo",
          "entier": true
        },
        {
          "src": "assets/realisations/pousse-cultures-demo.png",
          "legende": "Suivi des cultures — démo",
          "entier": true
        },
        {
          "src": "assets/realisations/pousse-mobile-demo.png",
          "legende": "Interface mobile — démo",
          "entier": true
        }
      ]
    },
    {
      "id": "cv-interactif",
      "type": "personnel",
      "parent": "outils-ia",
      "competences": [
        "creations-ia",
        "plateformes"
      ],
      "titre": "CV interactif · Site et PDF",
      "titreCourt": "CV interactif",
      "lieu": "Projet personnel",
      "resume": "Ce CV réunit un site publié et un PDF interactif relié au site, construits à partir d’une seule source de contenu pour rester cohérents.",
      "apportCourt": "Je définis le contenu, l’organisation des pages et le design, et je coordonne deux assistants IA qui se répartissent les tâches et se relisent. J’y mobilise direction de projet, orchestration d’outils IA et contrôle de cohérence.",
      "contexte": "Projet conçu et dirigé par Alain Ferro, réalisé avec deux assistants IA coordonnés (Claude et Codex) qui se répartissent les tâches et se relisent.",
      "missions": [
        "Définition du contenu, de l’organisation des pages et du design.",
        "Site : parcours interactif, compétences, formations, intérêts, carte des liens.",
        "PDF : bulles reliées façon Obsidian, boutons animés et QR code vers la dernière version.",
        "Numéro de version commun au site et au PDF, contrôles automatiques avant chaque publication."
      ],
      "outils": [
        "GitHub",
        "Claude",
        "Codex"
      ],
      "apports": [
        "Orchestration d’IA",
        "Direction créative",
        "Suivi de versions"
      ],
      "site": {
        "url": "https://alcazenway.github.io/cv-alain-ferro/",
        "libelle": "Voir le site"
      },
      "bulle": [
        "CV interactif"
      ],
      "periode": "2026–aujourd’hui",
      "presentation": {
        "titre": "CV interactif",
        "resume": "Ce CV réunit un site publié et un PDF interactif relié au site, construits à partir d’une seule source de contenu pour rester cohérents.",
        "role": "Je définis le contenu, l’organisation des pages et le design, et je coordonne deux assistants IA qui se répartissent les tâches et se relisent. J’y mobilise direction de projet, orchestration d’outils IA et contrôle de cohérence.",
        "medias": [
          {
            "src": "assets/realisations/cv-parcours.png",
            "legende": "Parcours interactif",
            "entier": true
          },
          {
            "src": "assets/realisations/cv-competences.png",
            "legende": "Compétences",
            "entier": true
          },
          {
            "src": "assets/cv/cv-page.webp",
            "legende": "CV PDF interactif",
            "entier": true
          }
        ],
        "liens": []
      },
      "galerie": [
        {
          "src": "assets/realisations/cv-parcours.png",
          "legende": "Parcours interactif",
          "entier": true
        },
        {
          "src": "assets/realisations/cv-competences.png",
          "legende": "Compétences",
          "entier": true
        },
        {
          "src": "assets/cv/cv-page.webp",
          "legende": "CV PDF interactif",
          "entier": true
        }
      ]
    },
    {
      "id": "jeunesse",
      "type": "personnel",
      "titre": "Loisirs actuels",
      "titreCourt": "Loisirs actuels",
      "lieu": "",
      "resume": "Piano, curiosité scientifique et découvertes : des loisirs pratiqués aujourd’hui.",
      "apportCourt": "Loisirs culturels et scientifiques, apprentissage autonome et activités collectives.",
      "contexte": "Piano en amateur et intérêt durable pour l’astronomie et la physique, nourri par des visites et des découvertes en voyage. Auparavant, football pratiqué pendant quinze ans.",
      "missions": [
        "Piano en amateur.",
        "Lectures et contenus scientifiques : astronomie, physique.",
        "Visites et découvertes en voyage.",
        "Football en club pendant quinze ans."
      ],
      "competences": [],
      "apports": [
        "Esprit d’équipe",
        "Persévérance",
        "Curiosité"
      ],
      "transfert": "Le goût d’apprendre par soi-même, et une longue habitude du collectif.",
      "galerie": [
        {
          "src": "assets/photos/selection/selection-031.webp",
          "alt": "Découverte de formations rocheuses"
        },
        {
          "src": "assets/photos/selection/selection-032.webp",
          "alt": "Curiosité et découvertes en voyage"
        },
        {
          "src": "assets/photos/selection/selection-033.webp",
          "alt": "Visite d’un espace de médiation scientifique"
        },
        {
          "src": "assets/photos/selection/selection-034.webp",
          "alt": "Piano et mécanique de l’instrument"
        }
      ],
      "bulle": [
        "Loisirs actuels"
      ],
      "periode": "1993–aujourd’hui"
    }
  ],
  "mentions": {
    "editeur": "Alain Ferro, Poussan (34560), alainferro34@gmail.com.",
    "hebergeur": "GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.",
    "donnees": "Ce site ne dépose aucun cookie et n’utilise aucun outil de mesure d’audience. La page « Proposer un entretien » prépare un message modifiable qui reste dans votre navigateur : rien n’est transmis tant que vous ne l’envoyez pas vous-même depuis votre messagerie (Gmail, Outlook ou logiciel habituel) ; aucun envoi automatique. Comme tout hébergeur, GitHub peut conserver des journaux techniques de connexion.",
    "maj": "17 novembre 2026",
    "version": "2.71.0"
  },
  "alias": {
    "thermes-adjoint": "thermes-responsable"
  },
  "retirees": [
    "enfance",
    "adolescence",
    "blockchain"
  ],
  "aliasCompetences": {
    "ia": "creations-ia"
  },
  "redirections": {
    "/parcours/outils-ia": "/orchestration-ia",
    "/competence/creations-ia": "/orchestration-ia",
    "/competence/ia": "/orchestration-ia",
    "/carte": "/"
  },
  "methode": {
    "titre": "Méthode",
    "intro": "Au centre, je joue le rôle de l’orchestrateur : je cadre, je confie le travail aux assistants IA, je fais relire et je contrôle chaque livrable. Déplacez les bulles, survolez-les pour voir leurs liens, filtrez par application.",
    "actions": [
      {
        "id": "cadrer",
        "titre": "Cadrer le besoin",
        "icone": "cible",
        "texte": "Définir les besoins, les contraintes techniques et les critères d’acceptation de chaque création.",
        "assistants": [
          "ChatGPT",
          "Claude"
        ],
        "projets": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      },
      {
        "id": "consignes",
        "titre": "Rédiger les consignes",
        "icone": "plume",
        "texte": "Consignes structurées communes et bibliothèque de compétences réutilisables (skills), pour que chaque assistant applique les mêmes règles d’un projet à l’autre.",
        "assistants": [
          "ChatGPT",
          "Claude",
          "Codex",
          "Claude Code"
        ],
        "projets": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      },
      {
        "id": "architecture",
        "titre": "Découper en modules",
        "icone": "blocs",
        "texte": "Architecture fonctionnelle : découper les projets en modules, préciser leurs interfaces et dépendances, puis coordonner la fabrication.",
        "assistants": [
          "Claude Code",
          "Codex"
        ],
        "projets": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      },
      {
        "id": "repartir",
        "titre": "Répartir entre assistants",
        "icone": "aiguillage",
        "texte": "Plusieurs assistants travaillent en parallèle avec Orca, chacun sur un périmètre défini.",
        "assistants": [
          "Orca",
          "Claude",
          "Codex"
        ],
        "projets": [
          "skylivra",
          "cv-interactif"
        ]
      },
      {
        "id": "relire",
        "titre": "Faire relire",
        "icone": "oeil",
        "texte": "Revues croisées entre assistants et synchronisation par des fichiers de coordination communs.",
        "assistants": [
          "Claude",
          "Codex"
        ],
        "projets": [
          "skylivra",
          "cv-interactif"
        ]
      },
      {
        "id": "controler",
        "titre": "Tester et contrôler",
        "icone": "coche",
        "texte": "Contrôle des livrables, retours d’usage et corrections successives, jusqu’à la vérification du résultat ; essais en vol dans le simulateur pour SkyLivra.",
        "assistants": [
          "Claude Code",
          "Codex"
        ],
        "projets": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      },
      {
        "id": "versionner",
        "titre": "Versionner et documenter",
        "icone": "branche",
        "texte": "Suivi des versions avec Git et GitHub, dossiers de référence et documents de reprise entre sessions.",
        "assistants": [],
        "outils": [
          "Git",
          "GitHub"
        ],
        "projets": [
          "skylivra",
          "barysense",
          "knockin",
          "poussepousse",
          "cv-interactif"
        ]
      }
    ]
  }
};
