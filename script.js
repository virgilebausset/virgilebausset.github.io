/* =========================================================
   VIRGILE BAUSSET — SCROLL-SCRUBBED FBD, DOSSIERS & I18N
   ========================================================= */

const TRANSLATIONS = {
  en: {
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.journey': 'Journey',
    'nav.water': 'Sailing & Sport',
    'nav.contact': 'Contact',

    'hero.kicker': 'Lausanne, Switzerland · BSc Mechanical Engineering (2nd year)',
    'hero.lead': 'Mechanical engineering student at <a href="https://www.epfl.ch/" target="_blank" rel="noopener noreferrer" class="org-link">EPFL</a>, working toward naval architecture and hydrofoil design.',
    'hero.body': 'I’m currently building my core foundations in mechanics, structures, materials, and thermodynamics — I haven’t taken advanced fluid mechanics courses yet, so most of my hydrofoil intuition still comes from over 10 years of competitive sailing and wingfoiling. Outside classes, I build CAD and engineering projects, train for endurance races, and work heavily with AI tools to prototype personal software and speed up my workflow.',
    'hero.ctaProjects': 'Selected Projects',
    'hero.ctaCv': 'Download CV',
    'hero.captionMain': 'Lake Silvaplana · Wingfoil',

    'facts.gpaLabel': 'EPFL 1st year',
    'facts.exchangeLabel': 'Planned exchange',
    'facts.exchangeVal': '<a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–28)',
    'facts.waterLabel': 'On the water',
    'facts.waterVal': '10+ yrs racing · Nacra 15 & Wing',

    'projects.title': 'Selected Projects',
    'projects.intro': 'Engineering coursework from EPFL and personal builds.',
    'projects.readMore': 'Details →',

    'p1.title': 'Spiral-Spring Powered Vehicle',
    'p1.desc': 'Full 3D CAD assembly in CATIA V5 for a 4-person mechanical design project: a 4.7 kg vehicle driven solely by a spiral torsion spring (~22 km/h theoretical top speed), using standard bearings and a freewheel clutch.',

    'p2.title': 'Automated Binairo OCR & Solver',
    'p2.desc': 'Multi-language engineering programming project (team of 4): LabVIEW segments grid images into binary cells, a C program runs 32×32 bitmap convolution OCR, and MATLAB solves the puzzle and exports a clean PDF.',

    'p3.title': 'Solar Desalination & Water Geopolitics',
    'p3.desc': 'Interdisciplinary study on transitioning Middle Eastern desalination from thermal fossil plants to solar-powered reverse osmosis (SWRO), comparing energy consumption, brine management, and regional resilience.',

    'p4.meta': 'Personal · AI-Assisted Build',
    'p4.title': 'ATHLETIC.OS — Triathlon Dashboard',
    'p4.desc': 'Personal web & mobile app built heavily with AI coding agents to sync my Garmin data (HRV, sleep, .FIT swim laps, GPS maps) and adapt my training plan for the Cannes L-Distance Triathlon around EPFL exams.',
    'p4.aiTag': 'AI-Assisted',

    'bg.title': 'Background & Tools',
    'bg.intro': 'Where I’m at academically, what I practice hands-on, and a clear distinction between my core coursework and what I build with AI.',
    'bg.eduHead': 'Education',
    'bg.expHead': 'Experience',
    'bg.toolsHead': 'Tools & How I Work',

    'edu.epflRole': 'BSc in Mechanical Engineering (currently BA3)',
    'edu.epflText': 'Propaedeutic year completed with <strong>5.10 / 6.00</strong> (Analysis I: 5.5, Electrical Eng.: 5.75, General Mechanics: 5.25, Mechanical Construction I: 5.25). Current BA3 courses cover Thermodynamics &amp; Energetics, Structural Mechanics, Electromagnetism, Materials, and Engineering Programming. Fluid mechanics courses come next.',
    'edu.exchange': 'Planned 3rd-year exchange at <a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–2028).',
    'edu.bacRole': 'French Baccalauréat, Mention Très Bien',
    'edu.bacText': 'Mathematics, Physics-Chemistry, and Expert Mathematics option. Graduated at 16 after two grade skips.',

    'exp.cnsmDate': 'Jul–Aug 2024',
    'exp.cnsmRole': 'Assistant Sailing Instructor',
    'exp.cnsmText': 'Helped run summer sailing camps, fleet rigging, on-water safety, and coaching younger sailors.',
    'exp.thalesDate': 'Oct 2021',
    'exp.thalesRole': 'Observation Intern',
    'exp.thalesText': 'One-week observation across satellite control centers, cleanrooms, and assembly zones, followed by a written report.',

    'stack.epflTitle': 'Core EPFL Tools',
    'stack.epflNote': 'Tools I actually use in courses, labs, and graded projects.',
    'stack.aiTitle': 'AI-Assisted Development & Prototyping',
    'stack.aiNote': 'I work a lot with AI agents and LLMs (including local models on Apple Silicon) to build functional personal tools — like ATHLETIC.OS, macOS utilities, and calculation scripts — in Python, JavaScript, and Swift. I am not a full-time software developer; I use AI as a force multiplier to design, iterate, and test ideas quickly while keeping engineering checks manual.',
    'stack.aiTag1': 'AI Coding Agents',
    'stack.aiTag2': 'Rapid Prototyping',
    'stack.seaTitle': 'Maritime & Seamanship',
    'stack.seaNote': 'Practical boat-handling and maintenance built over more than 10 years of sailing.',
    'stack.license': 'French Coastal License',
    'stack.sails': 'Sail Trim & Repair',
    'stack.rigging': 'Splicing & Rigging',
    'stack.weather': 'Marine Weather',
    'stack.langTitle': 'Languages',
    'stack.fr': 'French (Native)',
    'stack.en': 'English (Working / B2)',

    'journey.title': 'Journey & Route',
    'journey.intro': 'From growing up in Sainte-Maxime and a year living aboard in the Caribbean to EPFL in Lausanne — and soon Montréal.',

    'water.title': 'Sailing & Endurance',
    'water.intro': 'Why I want to work on boats and foils — and what keeps me disciplined outside the lecture hall.',
    'water.sailMeta': '<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> · 10+ years racing',
    'water.sailTitle': 'Competitive Sailing & Wingfoil',
    'water.sailText': 'Started sailing at 5 and competing at 8 out of Sainte-Maxime (<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CNSM</a>) — Optimist, then <strong>Nacra 15</strong> at French Youth and World Championships — plus an entire school year spent living and studying aboard our family sailboat. Over the past few years I’ve focused on <strong>wingfoil freestyle</strong> (including a podium at <a href="https://www.engadinwind.com/" target="_blank" rel="noopener noreferrer" class="org-link">Engadinwing Silvaplana</a>). Spending hundreds of hours riding foils doesn’t replace fluid mechanics theory, but it gives me a clear physical instinct for what actually matters on the water.',
    'water.endMeta': 'Lausanne · Cannes',
    'water.endTitle': 'Endurance Training',
    'water.endText': 'Started running seriously in late 2025, finished the 20 km de Lausanne and the <a href="https://www.lausanne-marathon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Lausanne Marathon</strong></a> in <strong>3h53</strong> (Oct. 2026). I’m now training roughly 7 sessions a week — swimming, cycling around Lake Geneva, and running — toward the <a href="https://www.cannes-international-triathlon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Cannes L-Distance Triathlon</strong></a> in April 2027.',

    'contact.title': 'Contact',
    'contact.text': 'Happy to connect about naval architecture, engineering projects, sailing, or internship opportunities.',
    'contact.copy': 'Copy'
  },

  fr: {
    'nav.projects': 'Projets',
    'nav.background': 'Parcours',
    'nav.journey': 'Itinéraire',
    'nav.water': 'Voile & Sport',
    'nav.contact': 'Contact',

    'hero.kicker': 'Lausanne, Suisse · Bachelor Génie Mécanique (2e année)',
    'hero.lead': 'Étudiant en génie mécanique à l’<a href="https://www.epfl.ch/" target="_blank" rel="noopener noreferrer" class="org-link">EPFL</a>, avec l’envie de m’orienter vers l’architecture navale et les hydrofoils.',
    'hero.body': 'Je construis actuellement mes bases en mécanique, structures, matériaux et thermodynamique — je n’ai pas encore suivi de cours avancé de mécanique des fluides, donc mon intuition sur les foils vient surtout de plus de 10 ans de voile en compétition et de wingfoil. À côté des cours, je réalise des projets de CAO et d’ingénierie, je prépare des courses d’endurance, et je travaille beaucoup avec l’IA pour prototyper des outils personnels et aller plus vite.',
    'hero.ctaProjects': 'Voir les projets',
    'hero.ctaCv': 'Télécharger le CV',
    'hero.captionMain': 'Lac de Silvaplana · Wingfoil',

    'facts.gpaLabel': 'Propédeutique EPFL',
    'facts.exchangeLabel': 'Échange prévu',
    'facts.exchangeVal': '<a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–28)',
    'facts.waterLabel': 'Sur l’eau',
    'facts.waterVal': '10+ ans de régate · Nacra 15 & Wing',

    'projects.title': 'Projets sélectionnés',
    'projects.intro': 'Projets académiques à l’EPFL et réalisations personnelles.',
    'projects.readMore': 'Détails →',

    'p1.title': 'Véhicule à ressort spiral',
    'p1.desc': 'Conception et assemblage 3D complet sous CATIA V5 dans un projet de construction mécanique en équipe de 4 : un véhicule de 4,7 kg propulsé uniquement par un ressort spiral (~22 km/h théorique), avec roulements standard et roue libre.',

    'p2.title': 'OCR & Solveur Binairo automatisé',
    'p2.desc': 'Projet de programmation en équipe de 4 : LabVIEW découpe la grille en cases binaires, un exécutable C reconnaît les chiffres par convolution 2D (32×32), et MATLAB résout la grille puis exporte un PDF propre.',

    'p3.title': 'Dessalement solaire & Géopolitique de l’eau',
    'p3.desc': 'Étude interdisciplinaire sur la transition du dessalement au Moyen-Orient vers l’osmose inverse alimentée par solaire PV (SWRO), comparant coût énergétique, gestion des saumures et résilience régionale.',

    'p4.meta': 'Perso · Développé avec l’IA',
    'p4.title': 'ATHLETIC.OS — Suivi Triathlon',
    'p4.desc': 'Application web/mobile personnelle développée en grande partie avec des agents IA pour synchroniser mes données Garmin (VFC, sommeil, laps natation .FIT, traces GPS) et adapter ma prépa Triathlon L de Cannes autour des examens EPFL.',
    'p4.aiTag': 'Assisté par IA',

    'bg.title': 'Parcours & Outils',
    'bg.intro': 'Où j’en suis dans mes études, ce que je pratique concrètement, et une séparation claire entre mes cours EPFL et ce que je développe avec l’IA.',
    'bg.eduHead': 'Formation',
    'bg.expHead': 'Expériences',
    'bg.toolsHead': 'Outils & Méthode de travail',

    'edu.epflRole': 'Bachelor en Génie Mécanique (actuellement en BA3)',
    'edu.epflText': 'Année propédeutique validée à <strong>5,10 / 6,00</strong> (Analyse I : 5,5, Électricité : 5,75, Mécanique : 5,25, Construction mécanique I : 5,25). Les cours actuels de BA3 portent sur la thermodynamique, la mécanique des structures, l’électromagnétisme, les matériaux et la programmation. La mécanique des fluides arrive ensuite.',
    'edu.exchange': 'Échange de 3e année prévu à <a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–2028).',
    'edu.bacRole': 'Baccalauréat Général, Mention Très Bien',
    'edu.bacText': 'Spécialités Mathématiques, Physique-Chimie et option Maths Expertes. Obtenu à 16 ans après deux sauts de classe.',

    'exp.cnsmDate': 'Juil–Août 2024',
    'exp.cnsmRole': 'Aide-Moniteur de Voile',
    'exp.cnsmText': 'Appui à l’encadrement des stages d’été, préparation de la flotte, sécurité sur l’eau et accompagnement des jeunes.',
    'exp.thalesDate': 'Oct 2021',
    'exp.thalesRole': 'Stagiaire d’observation',
    'exp.thalesText': 'Semaine d’observation dans les centres de contrôle, salles blanches et zones d’assemblage, suivie d’un rapport.',

    'stack.epflTitle': 'Outils cœur EPFL',
    'stack.epflNote': 'Ce que j’utilise réellement en cours, en TP et en projets notés.',
    'stack.aiTitle': 'Développement & Prototypage assistés par IA',
    'stack.aiNote': 'Je travaille énormément avec des agents IA et des LLM (y compris en local sur Mac) pour créer des outils personnels fonctionnels — comme ATHLETIC.OS, des utilitaires macOS ou des scripts de calcul — en Python, JavaScript et Swift. Je ne suis pas développeur logiciel de métier : l’IA me sert de levier pour concevoir, itérer et tester vite, tout en gardant la vérification physique et technique à la main.',
    'stack.aiTag1': 'Agents de code IA',
    'stack.aiTag2': 'Prototypage rapide',
    'stack.seaTitle': 'Milieu marin & Matelotage',
    'stack.seaNote': 'Pratique concrète du bateau et de son entretien accumulée sur plus de 10 ans de voile.',
    'stack.license': 'Permis mer côtier',
    'stack.sails': 'Réglage & entretien voiles',
    'stack.rigging': 'Épissures & matelotage',
    'stack.weather': 'Météo marine',
    'stack.langTitle': 'Langues',
    'stack.fr': 'Français (Langue maternelle)',
    'stack.en': 'Anglais (Opérationnel / B2)',

    'journey.title': 'Parcours & Itinéraire',
    'journey.intro': 'De l’enfance à Sainte-Maxime et une année en bateau aux Caraïbes jusqu’à l’EPFL à Lausanne — et bientôt Montréal.',

    'water.title': 'Voile & Endurance',
    'water.intro': 'Ce qui me donne envie de travailler dans le nautisme et les foils — et ce qui structure mon quotidien hors des amphis.',
    'water.sailMeta': '<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> · 10+ ans de régate',
    'water.sailTitle': 'Voile de compétition & Wingfoil',
    'water.sailText': 'Voile dès 5 ans et compétition dès 8 ans au <a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> — Optimist puis <strong>Nacra 15</strong> aux Championnats de France et du Monde — avec aussi une année scolaire entière passée en mer sur le voilier familial. Ces dernières années je me suis mis à fond au <strong>wingfoil freestyle</strong> (avec un podium à l’<a href="https://www.engadinwind.com/" target="_blank" rel="noopener noreferrer" class="org-link">Engadinwing de Silvaplana</a>). Passer des centaines d’heures sur un foil ne remplace pas la théorie de mécanique des fluides, mais ça donne un vrai ressenti de ce qui compte sur l’eau.',
    'water.endMeta': 'Lausanne · Cannes',
    'water.endTitle': 'Sports d’endurance',
    'water.endText': 'Mis à la course à pied fin 2025, finisher des 20 km de Lausanne puis du <a href="https://www.lausanne-marathon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Marathon de Lausanne</strong></a> en <strong>3h53</strong> (oct. 2026). Je m’entraîne aujourd’hui autour de 7 séances par semaine — natation, vélo au bord du Léman et course à pied — pour le <a href="https://www.cannes-international-triathlon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Triathlon L de Cannes</strong></a> en avril 2027.',

    'contact.title': 'Contact',
    'contact.text': 'Toujours partant pour échanger autour de l’architecture navale, de projets mécaniques, de voile ou d’un futur stage.',
    'contact.copy': 'Copier'
  }
};

/* =========================================================
   PROJECT DOSSIERS
   ========================================================= */
const PROJECT_DOSSIERS = {
  'spring-vehicle': {
    kicker: 'EPFL ME-102 · Mechanical Construction II',
    en: {
      title: 'Spiral-Spring Powered Vehicle',
      lead: 'Second-semester mechanical design project built in a team of four (V. Bausset, M. Kons, N. Javet, P. Simon): designing a complete autonomous vehicle powered solely by a spiral torsion spring.',
      specs: [
        { label: 'Total mass', value: '4.7 kg' },
        { label: 'Theoretical v_max', value: '~22 km/h' },
        { label: 'CAD software', value: 'CATIA V5' }
      ],
      bullets: [
        'Full 3D assembly modeled in CATIA V5: frame, spiral-spring housing, transmission shaft, standard 6000-series bearings, and a CSK 15 PP freewheel clutch so the vehicle coasts after the spring unwinds.',
        'Analytical estimation of stored elastic energy, spring unwinding revolutions, and vehicle speed profile over time.',
        'Delivered with technical drawings, written dossier, and a 20-minute presentation.'
      ],
      gallery: [
        { src: 'assets/catia-spring-vehicle.jpg', caption: 'CATIA V5 isometric assembly (translucent housing showing spiral spring and drivetrain)' },
        { src: 'assets/catia-spring-exploded.jpg', caption: 'CATIA V5 exploded view of all custom and standard parts' },
        { src: 'assets/spring-vehicle-velocity.png', caption: 'Calculated vehicle velocity curve during spring release and freewheel phase', chart: true }
      ]
    },
    fr: {
      title: 'Véhicule à ressort spiral',
      lead: 'Projet de Construction Mécanique II (BA2) réalisé en équipe de 4 (V. Bausset, M. Kons, N. Javet, P. Simon) : conception complète d’un véhicule autonome propulsé uniquement par un ressort spiral.',
      specs: [
        { label: 'Masse totale', value: '4,7 kg' },
        { label: 'Vitesse théorique', value: '~22 km/h' },
        { label: 'CAO', value: 'CATIA V5' }
      ],
      bullets: [
        'Assemblage 3D complet sous CATIA V5 : châssis, carter du ressort spiral, chaîne de transmission, roulements série 6000 et roue libre CSK 15 PP pour laisser le véhicule rouler en roue libre après détente.',
        'Modélisation analytique de l’énergie élastique stockée, du nombre de tours du ressort et de l’évolution de la vitesse.',
        'Rendu accompagné des plans techniques, du dossier d’ingénierie et d’une soutenance vidéo de 20 minutes.'
      ],
      gallery: [
        { src: 'assets/catia-spring-vehicle.jpg', caption: 'Assemblage isométrique CATIA V5 (châssis transparent laissant voir le ressort spiral et la transmission)' },
        { src: 'assets/catia-spring-exploded.jpg', caption: 'Vue éclatée CATIA V5 de l’ensemble des pièces' },
        { src: 'assets/spring-vehicle-velocity.png', caption: 'Courbe de vitesse calculée pendant la détente du ressort puis la phase en roue libre', chart: true }
      ]
    }
  },

  'binairo-ocr': {
    kicker: 'EPFL ME-213 · Engineering Programming',
    en: {
      title: 'Automated Binairo OCR & Solver',
      lead: 'BA3 team programming project (V. Bausset, N. Javet, M. Kons, P. Simon) chaining three tools — LabVIEW, C, and MATLAB — to read a puzzle image, recognize digits without external libraries, solve it, and export a PDF.',
      specs: [
        { label: 'Pipeline', value: 'LabVIEW → C → MATLAB' },
        { label: 'OCR method', value: '32×32 2D Convolution' },
        { label: 'Output', value: 'Vector PDF' }
      ],
      bullets: [
        'LabVIEW binarizes the input PNG, counts grid transitions to infer rows and columns, and dumps each cropped cell to a binary file (Cell.bin).',
        'A standalone C executable (OCR.c) dynamically allocates pixel buffers, runs 2D convolution against 32×32 reference bitmaps for 0 and 1, and handles error codes cleanly.',
        'MATLAB applies deterministic Binairo rules first, then recursive backtracking with uniqueness checks, before exporting the solved grid.'
      ],
      gallery: [
        { src: 'assets/binairo-preview.jpg', caption: 'Excerpt from OCR.c alongside an actual solved 8×8 grid exported by our MATLAB script' }
      ]
    },
    fr: {
      title: 'OCR & Solveur Binairo automatisé',
      lead: 'Projet de programmation BA3 en équipe de 4 (V. Bausset, N. Javet, M. Kons, P. Simon) reliant LabVIEW, C et MATLAB pour lire une image de grille, reconnaître les chiffres sans librairie externe, résoudre le puzzle et exporter un PDF.',
      specs: [
        { label: 'Pipeline', value: 'LabVIEW → C → MATLAB' },
        { label: 'Méthode OCR', value: 'Convolution 2D 32×32' },
        { label: 'Sortie', value: 'PDF vectoriel' }
      ],
      bullets: [
        'LabVIEW binarise l’image PNG, détecte le nombre de lignes et colonnes par transitions noir/blanc, et exporte chaque case dans Cell.bin.',
        'Un programme C dédié (OCR.c) gère l’allocation dynamique, effectue une convolution 2D face aux bitmaps 32×32 des chiffres 0 et 1, et retourne des codes d’erreur explicites.',
        'MATLAB applique d’abord les déductions directes puis un backtracking récursif avec vérification d’unicité, avant d’exporter la grille résolue.'
      ],
      gallery: [
        { src: 'assets/binairo-preview.jpg', caption: 'Extrait d’OCR.c et grille 8×8 réellement résolue et exportée par notre script MATLAB' }
      ]
    }
  },

  'desalination-shs': {
    kicker: 'EPFL HUM-293 · Global Issues (SHS)',
    en: {
      title: 'Solar Desalination & Water Geopolitics',
      lead: 'Group research project (5 students) analyzing the shift from fossil-fueled thermal desalination toward solar-powered reverse osmosis (PV-SWRO) across the Middle East.',
      specs: [
        { label: 'Energy shift', value: '10–15 → ~3 kWh/m³' },
        { label: 'Unit cost', value: '0.45–0.60 $/m³' },
        { label: 'Deliverables', value: 'LaTeX Report & Poster' }
      ],
      bullets: [
        'Compared legacy thermal MSF/MED cogeneration against modern membrane SWRO with energy recovery devices.',
        'Reviewed hybrid storage options (batteries, pumped hydro, aquifer recharge) and Zero Liquid Discharge (ZLD) brine valorization.',
        'Assessed the strategic vulnerability of centralized coastal megaplants versus modular decentralized installations.'
      ],
      gallery: [
        { src: 'assets/shs-desalination-infographic.jpg', caption: 'Final infographic submitted alongside the full LaTeX / IEEE bibliography report' }
      ]
    },
    fr: {
      title: 'Dessalement solaire & Géopolitique de l’eau',
      lead: 'Projet de recherche en groupe (5 étudiants) sur la transition des centrales thermiques fossiles vers l’osmose inverse alimentée au solaire PV (PV-SWRO) au Moyen-Orient.',
      specs: [
        { label: 'Consommation', value: '10–15 → ~3 kWh/m³' },
        { label: 'Coût unitaire', value: '0,45–0,60 $/m³' },
        { label: 'Livrables', value: 'Rapport LaTeX & Poster' }
      ],
      bullets: [
        'Comparaison quantitative entre cogénération thermique (MSF/MED) et osmose inverse membranaire avec récupérateurs d’énergie.',
        'Analyse du stockage hybride (batteries, STEP, recharge d’aquifères) et de la valorisation des saumures (ZLD).',
        'Réflexion géopolitique sur la vulnérabilité des mégasites côtiers face à des installations modulaires décentralisées.'
      ],
      gallery: [
        { src: 'assets/shs-desalination-infographic.jpg', caption: 'Infographie finale rendue avec le rapport LaTeX complet' }
      ]
    }
  },

  'athletic-os': {
    kicker: 'Personal Project · Built with AI Assistance',
    en: {
      title: 'ATHLETIC.OS — Triathlon Dashboard',
      lead: 'A personal training cockpit I designed and built heavily with AI coding agents to turn my Garmin watch data into an adaptive plan for the Cannes L-Distance Triathlon.',
      specs: [
        { label: 'Workflow', value: 'AI-Assisted Dev' },
        { label: 'Data source', value: 'Garmin API & .FIT' },
        { label: 'Format', value: 'Web & iPhone PWA' }
      ],
      bullets: [
        'Transparent note: most of the Python, JavaScript, and CSS implementation was written iteratively with AI coding assistants; my role is defining the architecture, training rules, Garmin data metrics, and UI direction.',
        'Automatically syncs daily sleep, HRV, training readiness, GPS tracks, and parses binary .FIT files to isolate 25 m pool swim intervals.',
        'Adapts weekly volume automatically around EPFL exam and project periods, deployed via GitHub Actions.'
      ],
      gallery: [
        { src: 'assets/athletic-os-preview.jpg', caption: 'Cockpit — Live Garmin readiness, HRV, sleep, weather, and recent Lausanne tracks' },
        { src: 'assets/athletic-os-program.jpg', caption: 'Program — 26-week adaptive Cannes L Triathlon plan with Garmin watch export and EPFL exam weeks' },
        { src: 'assets/athletic-os-map.jpg', caption: 'GPS Map — 295 Garmin tracks (4,049 km, +91,880 m) across Switzerland, Mediterranean, and sailing venues' },
        { src: 'assets/athletic-os-analytics.jpg', caption: 'Analytics — Monthly volume breakdown across cycling, swimming, running, and alpine skiing' }
      ]
    },
    fr: {
      title: 'ATHLETIC.OS — Tableau de bord Triathlon',
      lead: 'Un outil personnel conçu et développé en grande partie avec des agents de code IA pour transformer mes données Garmin en plan d’entraînement adaptatif vers le Triathlon L de Cannes.',
      specs: [
        { label: 'Approche', value: 'Développement IA' },
        { label: 'Données', value: 'API Garmin & .FIT' },
        { label: 'Format', value: 'Web & PWA iPhone' }
      ],
      bullets: [
        'En toute transparence : l’essentiel du code Python, JavaScript et CSS a été écrit en itérant avec des agents IA ; mon rôle porte sur la conception, les règles d’entraînement, les métriques pertinentes et la direction visuelle.',
        'Synchronise automatiquement sommeil, VFC, préparation à l’entraînement, traces GPS et parse les fichiers .FIT pour isoler les blocs de natation en piscine 25 m.',
        'Adapte le volume hebdomadaire autour des périodes de partiels et projets EPFL, avec mise à jour automatique via GitHub Actions.'
      ],
      gallery: [
        { src: 'assets/athletic-os-preview.jpg', caption: 'Cockpit — Disponibilité Garmin, VFC, sommeil, météo et derniers tracés autour de Lausanne' },
        { src: 'assets/athletic-os-program.jpg', caption: 'Programme — Plan adaptatif 26 semaines Triathlon L de Cannes avec export montre Garmin et semaines d’examens EPFL' },
        { src: 'assets/athletic-os-map.jpg', caption: 'Carte GPS — 295 tracés Garmin (4 049 km, +91 880 m D+) entre Léman, Méditerranée et spots de voile' },
        { src: 'assets/athletic-os-analytics.jpg', caption: 'Analytique — Répartition mensuelle du volume entre vélo, natation, course à pied et ski alpin' }
      ]
    }
  }
};

/* =========================================================
   ANALYTICAL POTENTIAL-FLOW STREAMLINES (HERO BACKGROUND)
   Uniform flow + circulation/doublet perturbation + gentle cursor wake
   ========================================================= */
function initFluidCanvas() {
  const canvas = document.getElementById('fluidCanvas');
  const hero = document.getElementById('heroSection');
  if (!canvas || !hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Virtual lifting obstacle (gentle hydrofoil pressure field) + subtle cursor wake
  const pointer = { x: -999, y: -999, active: false };

  function resize() {
    const rect = hero.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });

  hero.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Compute gentle vertical displacement from a lifting foil section + ocean swell
  function streamlineY(x, y0, t) {
    // Slow ocean swell wave
    const swell =
      Math.sin(x * 0.0042 - t * 0.55 + y0 * 0.006) * 7.5 +
      Math.cos(x * 0.0021 - t * 0.32) * 4.0;

    // Gentle potential-flow deflection around a foil centered near right-middle of Hero
    const fx = w * 0.72;
    const fy = h * 0.48;
    const dx = x - fx;
    const dy = y0 - fy;
    const r2 = dx * dx + dy * dy + 14000;
    // Doublet (thickness) + small circulation (lift downwash aft of foil)
    const doublet = (-dy * 240000) / (r2 * 1.15);
    const downwash = dx > 0 ? Math.min(1, dx / 260) * Math.exp(-Math.abs(dy) / 170) * 14 : 0;

    // Subtle cursor flow deflection
    let cursorDeflect = 0;
    if (pointer.active) {
      const cdx = x - pointer.x;
      const cdy = y0 - pointer.y;
      const cr2 = cdx * cdx + cdy * cdy + 6500;
      cursorDeflect = (cdy * 120000) / cr2;
    }

    return y0 + swell + doublet + downwash + cursorDeflect;
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    t += 0.016;

    const lineCount = 11;
    const stepX = 22;

    for (let i = 0; i < lineCount; i++) {
      const ratio = (i + 0.5) / lineCount;
      const y0 = ratio * h;
      const isHighlight = i === 4 || i === 6;

      ctx.beginPath();
      for (let x = -20; x <= w + 20; x += stepX) {
        const y = streamlineY(x, y0, t);
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = isHighlight
        ? 'rgba(75, 163, 227, 0.16)'
        : 'rgba(75, 163, 227, 0.075)';
      ctx.lineWidth = isHighlight ? 1.15 : 0.85;
      ctx.stroke();

      // Subtle traveling fluid tracer dash along highlight streamlines
      if (isHighlight) {
        const tracerX = ((t * 58 + i * 210) % (w + 180)) - 90;
        ctx.beginPath();
        for (let k = 0; k <= 5; k++) {
          const tx = tracerX + k * 14;
          const ty = streamlineY(tx, y0, t);
          if (k === 0) ctx.moveTo(tx, ty);
          else ctx.lineTo(tx, ty);
        }
        ctx.strokeStyle = i === 4 ? 'rgba(125, 211, 252, 0.34)' : 'rgba(229, 154, 75, 0.24)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* =========================================================
   SCROLL-SCRUBBED WINGFOIL FREE-BODY DIAGRAM
   Draws smoothly on scroll down, retracts smoothly on scroll up
   ========================================================= */
function initScrollFBD() {
  const svg = document.getElementById('fbdSvg');
  const scrim = document.getElementById('fbdScrim');
  if (!svg) return;

  const layers = Array.from(svg.querySelectorAll('.fbd-layer')).map((group) => {
    const start = parseFloat(group.dataset.start || '0');
    const end = parseFloat(group.dataset.end || '1');
    const paths = Array.from(group.querySelectorAll('.fbd-draw')).map((el) => {
      let len = 0;
      try {
        len = el.getTotalLength();
      } catch {
        len = 220;
      }
      const origDash = el.getAttribute('stroke-dasharray');
      // If element originally has a dash pattern, animate via opacity + clip/offset cleanly
      if (!origDash) {
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      } else {
        el.style.opacity = '0';
      }
      return { el, len, hasDash: Boolean(origDash), origOpacity: parseFloat(el.getAttribute('opacity') || '1') };
    });
    return { start, end, paths };
  });

  const labels = Array.from(svg.querySelectorAll('.fbd-label')).map((el) => ({
    el,
    start: parseFloat(el.dataset.start || '0'),
    end: parseFloat(el.dataset.end || '1')
  }));

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  let ticking = false;
  function update() {
    ticking = false;
    // Map window.scrollY from 0..340px -> 0..1 (reaches 100% while Hero photo is still framed in view!)
    const scrollRange = Math.max(240, Math.min(380, window.innerHeight * 0.45));
    const progress = clamp01(window.scrollY / scrollRange);

    if (scrim) {
      scrim.setAttribute('opacity', (progress * 0.34).toFixed(3));
    }

    layers.forEach(({ start, end, paths }) => {
      const local = clamp01((progress - start) / Math.max(0.01, end - start));
      // Smooth ease-out curve for crisp mechanical drafting feel
      const eased = 1 - Math.pow(1 - local, 2);
      paths.forEach(({ el, len, hasDash, origOpacity }) => {
        if (hasDash) {
          el.style.opacity = (eased * origOpacity).toFixed(3);
        } else {
          el.style.strokeDashoffset = ((1 - eased) * len).toFixed(2);
        }
      });
    });

    labels.forEach(({ el, start, end }) => {
      const local = clamp01((progress - start) / Math.max(0.01, end - start));
      el.style.opacity = local.toFixed(3);
    });
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* =========================================================
   INTERACTIVE NORTH ATLANTIC JOURNEY TIMELINE
   ========================================================= */
const JOURNEY_STEPS = [
  {
    id: 0,
    pinStep: 0,
    year: '2009 — 2017',
    shortYear: '2009',
    coords: '43°18′N · 6°38′E',
    photo: 'assets/journey-optimist.jpg',
    en: {
      place: 'Sainte-Maxime',
      title: 'Childhood & First Races — Sainte-Maxime',
      desc: 'Born in 2009 and raised in Sainte-Maxime on the Mediterranean coast. Started sailing at age 5 and entered my first Optimist regattas at 8 with Club Nautique de Sainte-Maxime.'
    },
    fr: {
      place: 'Sainte-Maxime',
      title: 'Enfance & Débuts en voile — Sainte-Maxime',
      desc: 'Né en 2009 et grandi à Sainte-Maxime dans le Var. Premiers bords en voile dès 5 ans, puis début de la compétition en Optimist à 8 ans au Club Nautique de Sainte-Maxime.'
    }
  },
  {
    id: 1,
    pinStep: 1,
    year: '2017 — 2018',
    shortYear: '2017–18',
    coords: '16°15′N · 61°33′W',
    photo: 'assets/journey-caribbean.jpg',
    en: {
      place: 'Caribbean Sea',
      title: 'One School Year at Sea — Caribbean',
      desc: 'Spent an entire school year living and studying aboard our family sailboat across the Caribbean islands — offshore passages, trade winds, fishing, and learning self-reliance on the ocean.'
    },
    fr: {
      place: 'Caraïbes',
      title: 'Une année scolaire en mer — Caraïbes',
      desc: 'Une année scolaire complète vécue et étudiée à bord du voilier familial aux Caraïbes : navigations hauturières, alizés, pêche au large et vie quotidienne sur l’eau.'
    }
  },
  {
    id: 2,
    pinStep: 0,
    year: '2018 — 2022',
    shortYear: '2018–22',
    coords: '43°18′N · 6°38′E',
    photo: 'assets/journey-college.jpg',
    en: {
      place: 'Sainte-Maxime',
      title: 'Middle School & Optimist Circuit',
      desc: 'Back home in Sainte-Maxime for middle school. Two grade skips, regional and national Optimist regattas, and an aerospace observation internship at Thales Alenia Space in Cannes (2021).'
    },
    fr: {
      place: 'Collège · Var',
      title: 'Collège à Sainte-Maxime & Régates Optimist',
      desc: 'Retour à Sainte-Maxime pour le collège. Deux sauts de classe, circuit Optimist (régates nationales et podiums), et stage d’observation chez Thales Alenia Space à Cannes (2021).'
    }
  },
  {
    id: 3,
    pinStep: 3,
    year: '2022 — 2025',
    shortYear: '2022–25',
    coords: '43°25′N · 6°46′E',
    photo: 'assets/nacra15-race.jpg',
    en: {
      place: 'Saint-Raphaël',
      title: 'High School (Stanislas) & Nacra 15 Worlds',
      desc: 'Institut Stanislas in Saint-Raphaël — French Baccalauréat Mention Très Bien at age 16 (Maths, Physics-Chemistry, Expert Maths). Competed in Nacra 15 French & World Championships and started wingfoiling.'
    },
    fr: {
      place: 'Saint-Raphaël',
      title: 'Lycée Stanislas & Championnats Nacra 15',
      desc: 'Lycée Institut Stanislas à Saint-Raphaël — Baccalauréat Mention Très Bien obtenu à 16 ans (Maths, Physique-Chimie, Maths Expertes). Championnats de France et du Monde Nacra 15, et débuts en wingfoil.'
    }
  },
  {
    id: 4,
    pinStep: 4,
    year: '2025 — 2027',
    shortYear: '2025–27',
    coords: '46°31′N · 6°34′E',
    photo: 'assets/endurance-lausanne.jpg',
    en: {
      place: 'Lausanne · EPFL',
      title: 'BSc Mechanical Engineering — EPFL',
      desc: 'First two years of Mechanical Engineering in Lausanne (propaedeutic year 5.10/6.00). CAD and programming projects, Lausanne Marathon (3h53), and preparing for the Cannes L-Distance Triathlon.'
    },
    fr: {
      place: 'Lausanne · EPFL',
      title: 'Bachelor Génie Mécanique — EPFL',
      desc: 'Deux premières années de Génie Mécanique à Lausanne (propédeutique 5,10/6,00). Projets CAO et programmation, Marathon de Lausanne en 3h53, et prépa Triathlon L de Cannes.'
    }
  },
  {
    id: 5,
    pinStep: 5,
    future: true,
    year: '2027 — 2028',
    shortYear: '2027–28',
    coords: '45°30′N · 73°37′W',
    photo: null,
    en: {
      place: 'Montréal',
      title: 'Planned Exchange — Polytechnique Montréal',
      desc: 'Upcoming 3rd year of my Mechanical Engineering Bachelor on academic exchange in Québec — deepening fluid mechanics, structural analysis, and exploring North America.'
    },
    fr: {
      place: 'Montréal',
      title: 'Échange prévu — Polytechnique Montréal',
      desc: 'Prochaine étape : 3e année de Bachelor en échange académique au Québec, pour approfondir la mécanique des fluides, les structures et découvrir l’Amérique du Nord.'
    }
  }
];

let activeJourneyIndex = 4; // Start on current chapter (Lausanne EPFL) so the full Atlantic route is visible!

function renderJourney() {
  const card = document.getElementById('journeyCard');
  const strip = document.getElementById('journeyStrip');
  const mapSvg = document.getElementById('journeyMapSvg');
  if (!card || !strip || !mapSvg) return;

  const step = JOURNEY_STEPS[activeJourneyIndex];
  const data = step[currentLang] || step.en;

  // Update map route legs
  mapSvg.querySelectorAll('.route-leg').forEach((leg) => {
    const legNum = parseInt(leg.dataset.leg, 10);
    leg.classList.toggle('is-active', legNum === activeJourneyIndex);
    leg.classList.toggle('is-passed', legNum < activeJourneyIndex);
  });

  // Update map pins
  mapSvg.querySelectorAll('.map-pin').forEach((pin) => {
    const pinStep = parseInt(pin.dataset.step, 10);
    pin.classList.toggle('is-active', pinStep === step.pinStep);
  });

  // Render chapter card
  const mediaHtml = step.photo
    ? `<div class="journey-photo-wrap" data-src="${step.photo}" data-caption="${data.title} (${step.year})">
         <img src="${step.photo}" alt="${data.title}" />
       </div>`
    : `<div class="journey-future-plate">
         <span class="future-badge mono">${currentLang === 'fr' ? 'PROCHAINE ÉTAPE' : 'UPCOMING EXCHANGE'}</span>
         <div class="future-city"><a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link-title">Polytechnique Montréal <span class="ext-arrow mono">↗</span></a></div>
         <div class="future-coords mono">${step.coords}</div>
       </div>`;

  card.innerHTML = `
    ${mediaHtml}
    <div class="journey-card-body">
      <div class="journey-card-meta mono">
        <span>${step.year}</span>
        <span>${step.coords}</span>
      </div>
      <h3 class="journey-card-title">${data.title}</h3>
      <p class="journey-card-desc">${data.desc}</p>
      <div class="journey-nav">
        <span class="journey-counter mono">0${activeJourneyIndex + 1} / 0${JOURNEY_STEPS.length}</span>
        <div class="journey-btns">
          <button type="button" class="j-btn" id="jPrev" ${activeJourneyIndex === 0 ? 'disabled' : ''}>←</button>
          <button type="button" class="j-btn" id="jNext" ${activeJourneyIndex === JOURNEY_STEPS.length - 1 ? 'disabled' : ''}>→</button>
        </div>
      </div>
    </div>
  `;

  // Wire lightbox on journey photo
  const photoWrap = card.querySelector('.journey-photo-wrap');
  if (photoWrap && window._openLightbox) {
    photoWrap.addEventListener('click', () => {
      window._openLightbox(photoWrap.dataset.src, photoWrap.dataset.caption);
    });
  }

  card.querySelector('#jPrev')?.addEventListener('click', () => {
    if (activeJourneyIndex > 0) {
      activeJourneyIndex--;
      renderJourney();
    }
  });
  card.querySelector('#jNext')?.addEventListener('click', () => {
    if (activeJourneyIndex < JOURNEY_STEPS.length - 1) {
      activeJourneyIndex++;
      renderJourney();
    }
  });

  // Render horizontal chronological strip
  strip.innerHTML = JOURNEY_STEPS.map((s, idx) => {
    const d = s[currentLang] || s.en;
    return `
      <button type="button" class="j-step ${idx === activeJourneyIndex ? 'is-active' : ''} ${s.future ? 'is-future' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === activeJourneyIndex}">
        <span class="j-step-year">${s.shortYear}</span>
        <span class="j-step-place">${d.place}</span>
      </button>
    `;
  }).join('');

  strip.querySelectorAll('.j-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeJourneyIndex = parseInt(btn.dataset.idx, 10);
      renderJourney();
    });
  });
}

function initJourneyMap() {
  const landEl = document.getElementById('atlanticLand');
  if (landEl && window.ATLANTIC_LAND_PATH) {
    landEl.setAttribute('d', window.ATLANTIC_LAND_PATH);
  }

  document.querySelectorAll('.map-pin').forEach((pin) => {
    const activate = () => {
      activeJourneyIndex = parseInt(pin.dataset.step, 10);
      renderJourney();
    };
    pin.addEventListener('click', activate);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  renderJourney();
}

/* =========================================================
   I18N
   ========================================================= */
let currentLang = localStorage.getItem('vb_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('vb_lang', lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll('.lang-opt').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });

  if (document.getElementById('journeyCard')) {
    renderJourney();
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'fr' : 'en');
}

/* =========================================================
   PROJECT MODAL
   ========================================================= */
function initModal() {
  const modal = document.getElementById('projectModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');

  function openModal(projectId) {
    const dossier = PROJECT_DOSSIERS[projectId];
    if (!dossier) return;
    const data = dossier[currentLang] || dossier.en;

    modalKicker.textContent = dossier.kicker;
    modalBody.innerHTML = `
      <h3 class="modal-title" id="modalTitle">${data.title}</h3>
      <p class="modal-lead">${data.lead}</p>
      <div class="modal-specs">
        ${data.specs
          .map(
            (s) => `
          <div class="spec-cell">
            <div class="spec-label">${s.label}</div>
            <div class="spec-value">${s.value}</div>
          </div>`
          )
          .join('')}
      </div>
      <ul class="modal-list">
        ${data.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      <div class="modal-gallery">
        ${(data.gallery || [])
          .map(
            (g) => `
          <figure class="modal-fig ${g.chart ? 'modal-fig-chart' : ''}">
            <img src="${g.src}" alt="${g.caption}" />
            <figcaption>${g.caption}</figcaption>
          </figure>`
          )
          .join('')}
      </div>
    `;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.project);
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

/* =========================================================
   PHOTO LIGHTBOX
   ========================================================= */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  if (!lb || !lbImg) return;

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbImg.alt = caption || '';
    lbCap.textContent = caption || '';
    lb.hidden = false;
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  window._openLightbox = openLightbox;

  function closeLightbox() {
    lb.hidden = true;
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.lightbox-trigger').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.src, el.dataset.caption);
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lb.hidden) closeLightbox();
  });
}

/* =========================================================
   REVEAL & UTILITIES
   ========================================================= */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

function initUtilities() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = !drawer.hidden;
      drawer.hidden = open;
      menuBtn.setAttribute('aria-expanded', String(!open));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = currentLang === 'fr' ? 'Copié' : 'Copied';
        setTimeout(() => {
          copyBtn.textContent = TRANSLATIONS[currentLang]['contact.copy'];
        }, 1600);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('langToggleMobile')?.addEventListener('click', toggleLanguage);
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  initFluidCanvas();
  initScrollFBD();
  initJourneyMap();
  initModal();
  initLightbox();
  initReveal();
  initUtilities();
});
