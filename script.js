/* =========================================================
   VIRGILE BAUSSET — SCROLL-SCRUBBED FBD, JOURNEY MAP, DOSSIERS & I18N
   ========================================================= */

const TRANSLATIONS = {
  en: {
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.journey': 'Journey',
    'nav.water': 'Sailing & Sport',
    'nav.contact': 'Contact',

    'hero.kicker': 'Lausanne, Switzerland · BSc Mechanical Engineering (2nd year)',
    'hero.lead': 'Mechanical engineering student at <a href="https://www.epfl.ch/" target="_blank" rel="noopener noreferrer" class="org-link">EPFL</a>, driven to connect engineering with my passion for sailing and water sports.',
    'hero.body': 'Building my core foundations in mechanics, structures, materials, and thermodynamics ahead of formal fluid mechanics courses — pairing EPFL engineering rigor with 10+ years of on-water intuition from competitive sailing and wingfoiling. Outside classes, I build CAD and engineering projects, train for endurance races, and use AI tools as a force multiplier to prototype personal software.',
    'hero.ctaProjects': 'Selected Projects',
    'hero.ctaCv': 'Download CV',
    'hero.captionMain': 'Lake Silvaplana · Wingfoil',

    'facts.gpaLabel': 'EPFL 1st year',
    'facts.exchangeLabel': 'Planned exchange',
    'facts.exchangeVal': '<a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–28)',
    'facts.waterLabel': 'On the water',
    'facts.waterVal': '10+ yrs racing · Nacra 15 & Wing',

    'projects.title': 'Selected Projects',
    'projects.ref': 'CAD · Computation · Systems',
    'projects.intro': 'Engineering coursework from EPFL and personal builds.',
    'projects.readMore': 'Details →',

    'p1.title': 'Spiral-Spring Powered Vehicle',
    'p1.desc': 'Full 3D CAD assembly in CATIA V5 for a 4-person mechanical design project: a 4.7 kg vehicle driven solely by a spiral torsion spring (~22 km/h theoretical top speed), using standard bearings and a freewheel clutch.',

    'p2.title': 'Automated Binairo OCR & Solver',
    'p2.desc': 'Multi-language engineering programming project (team of 4): LabVIEW segments grid images into binary cells, a C program runs 32×32 bitmap convolution OCR, and MATLAB solves the puzzle and exports a clean PDF.',

    'p4.meta': 'Personal · AI-Assisted Build',
    'p4.title': 'ATHLETIC.OS — Triathlon Dashboard',
    'p4.desc': 'Personal web & mobile app built heavily with AI coding agents to sync my Garmin data (HRV, sleep, .FIT swim laps, GPS maps) and adapt my training plan for the Cannes L-Distance Triathlon around EPFL exams.',
    'p4.specs': 'AI-Assisted · Garmin .FIT · Python / PWA',

    'p5.meta': 'Personal · Machine Learning',
    'p5.title': 'Flappy Bird AI — Genetic Algorithm vs Deep RL',
    'p5.desc': 'Comparing neuroevolution and Deep RL on a custom Flappy Bird engine with strict fair vision (no velocity input, no off-screen pipes) and progressive difficulty. Includes a playable Human vs AI web build and technical report.',
    'p5.specs': 'Python · NumPy · Colab · Interactive Web',

    'bg.title': 'Background & Tools',
    'bg.ref': 'Education · Field · Methods',
    'bg.intro': 'Academic progress, hands-on experience, and a clear distinction between core EPFL coursework and AI-assisted prototyping.',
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
    'stack.epflNote': 'Tools used directly in courses, labs, and graded projects.',
    'stack.aiTitle': 'AI-Assisted Development & Prototyping',
    'stack.aiNote': 'I work extensively with AI coding agents and LLMs (including local models on Apple Silicon) to build functional personal tools — like ATHLETIC.OS, macOS utilities, and calculation scripts — in Python, JavaScript, and Swift. I am not a full-time software developer; I use AI as a force multiplier to prototype and iterate quickly while keeping engineering checks manual.',
    'stack.aiInline': 'AI Coding Agents · Rapid Prototyping · Python / JS / Swift (via AI) · Git',
    'stack.seaTitle': 'Maritime & Seamanship',
    'stack.seaNote': 'Practical boat-handling and maintenance built over 10+ years of sailing.',
    'stack.seaInline': 'French Coastal License · Sail Trim & Repair · Splicing & Rigging · Marine Weather',
    'stack.langTitle': 'Languages',
    'stack.langInline': 'French (Native) · English (Working / B2)',

    'journey.title': 'Journey & Route',
    'journey.intro': 'Où le vent me mène — from Sainte-Maxime and a year living aboard in the Caribbean to EPFL in Lausanne, and soon Montréal.',

    'water.title': 'Sailing & Endurance',
    'water.intro': 'Where my passion for the water comes from — and what keeps me disciplined outside the lecture hall.',
    'water.sailMeta': '<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> · 10+ years racing',
    'water.sailTitle': 'Competitive Sailing & Wingfoil',
    'water.sailText': 'Started sailing at 5 and competing at 8 out of Sainte-Maxime (<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CNSM</a>) — Optimist, then <strong>Nacra 15</strong> at French Youth and World Championships — plus an entire school year spent living and studying aboard our family sailboat. Over the past few years I’ve focused on <strong>wingfoil freestyle</strong> (including a podium at <a href="https://www.engadinwind.com/" target="_blank" rel="noopener noreferrer" class="org-link">Engadinwing Silvaplana</a>). Spending hundreds of hours riding foils doesn’t replace fluid mechanics theory, but it gives me a clear physical instinct for what actually matters on the water.',
    'water.endMeta': 'Lausanne · Cannes',
    'water.endTitle': 'Endurance Training',
    'water.endText': 'Started running seriously in late 2025, finished the 20 km de Lausanne and the <a href="https://www.lausanne-marathon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Lausanne Marathon</strong></a> in <strong>3h53</strong> (Oct. 2026). I’m now training roughly 7 sessions a week — swimming, cycling around Lake Geneva, and running — toward the <a href="https://www.cannes-international-triathlon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Cannes L-Distance Triathlon</strong></a> in April 2027.',

    'contact.title': 'Contact',
    'contact.text': 'Happy to connect about engineering projects, sailing, sport, or internship opportunities.',
    'contact.copy': 'Copy'
  },

  fr: {
    'nav.projects': 'Projets',
    'nav.background': 'Parcours',
    'nav.journey': 'Itinéraire',
    'nav.water': 'Voile & Sport',
    'nav.contact': 'Contact',

    'hero.kicker': 'Lausanne, Suisse · Bachelor Génie Mécanique (2e année)',
    'hero.lead': 'Étudiant en génie mécanique à l’<a href="https://www.epfl.ch/" target="_blank" rel="noopener noreferrer" class="org-link">EPFL</a>, avec l’envie de croiser l’ingénierie avec ma passion pour la voile et les sports de glisse.',
    'hero.body': 'Je construis actuellement mes bases en mécanique, structures, matériaux et thermodynamique en attendant les cours avancés de mécanique des fluides — en combinant la rigueur de l’EPFL avec plus de 10 ans d’intuition sur l’eau en voile de compétition et en wingfoil. En dehors des cours, je réalise des projets de CAO et d’ingénierie, je m’entraîne en endurance et j’utilise des outils d’IA comme levier pour prototyper des logiciels personnels.',
    'hero.ctaProjects': 'Voir les projets',
    'hero.ctaCv': 'Télécharger le CV',
    'hero.captionMain': 'Lac de Silvaplana · Wingfoil',

    'facts.gpaLabel': 'Propédeutique EPFL',
    'facts.exchangeLabel': 'Échange prévu',
    'facts.exchangeVal': '<a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link">Polytechnique Montréal</a> (2027–28)',
    'facts.waterLabel': 'Sur l’eau',
    'facts.waterVal': '10+ ans de régate · Nacra 15 & Wing',

    'projects.title': 'Projets sélectionnés',
    'projects.ref': 'CAO · Calcul · Systèmes',
    'projects.intro': 'Projets académiques à l’EPFL et réalisations personnelles.',
    'projects.readMore': 'Détails →',

    'p1.title': 'Véhicule à ressort spiral',
    'p1.desc': 'Conception et assemblage 3D complet sous CATIA V5 dans un projet de construction mécanique en équipe de 4 : un véhicule de 4,7 kg propulsé uniquement par un ressort spiral (~22 km/h théorique), avec roulements standard et roue libre.',

    'p2.title': 'OCR & Solveur Binairo automatisé',
    'p2.desc': 'Projet de programmation en équipe de 4 : LabVIEW découpe la grille en cases binaires, un exécutable C reconnaît les chiffres par convolution 2D (32×32), et MATLAB résout la grille puis exporte un PDF propre.',

    'p4.meta': 'Perso · Développé avec l’IA',
    'p4.title': 'ATHLETIC.OS — Suivi Triathlon',
    'p4.desc': 'Application web/mobile personnelle développée en grande partie avec des agents IA pour synchroniser mes données Garmin (VFC, sommeil, laps natation .FIT, traces GPS) et adapter ma prépa Triathlon L de Cannes autour des examens EPFL.',
    'p4.specs': 'Assisté par IA · Garmin .FIT · Python / PWA',

    'p5.meta': 'Perso · Machine Learning',
    'p5.title': 'Flappy Bird AI — Algorithme Génétique vs Deep RL',
    'p5.desc': 'Comparaison entre neuroévolution et Deep RL sur un moteur Flappy Bird maison à vision équitable (zéro vitesse cachée, tuyaux hors écran masqués) et difficulté progressive, avec jeu jouable contre l’IA et rapport technique.',
    'p5.specs': 'Python · NumPy · Colab · Web Interactif',

    'bg.title': 'Parcours & Outils',
    'bg.ref': 'Formation · Terrain · Méthodes',
    'bg.intro': 'Avancement académique, expériences concrètes, et séparation claire entre mes cours EPFL et ce que je prototype avec l’IA.',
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
    'stack.epflNote': 'Ce que j’utilise directement en cours, en TP et en projets notés.',
    'stack.aiTitle': 'Développement & Prototypage assistés par IA',
    'stack.aiNote': 'Je travaille énormément avec des agents IA et des LLM (y compris en local sur Mac) pour créer des outils personnels fonctionnels — comme ATHLETIC.OS, des utilitaires macOS ou des scripts de calcul — en Python, JavaScript et Swift. Je ne suis pas développeur logiciel de métier : l’IA me sert de levier pour prototyper et itérer vite, tout en gardant la vérification technique à la main.',
    'stack.aiInline': 'Agents de code IA · Prototypage rapide · Python / JS / Swift (via IA) · Git',
    'stack.seaTitle': 'Milieu marin & Matelotage',
    'stack.seaNote': 'Pratique concrète du bateau et de son entretien accumulée sur plus de 10 ans de voile.',
    'stack.seaInline': 'Permis mer côtier · Réglage & entretien voiles · Épissures & matelotage · Météo marine',
    'stack.langTitle': 'Langues',
    'stack.langInline': 'Français (Langue maternelle) · Anglais (Opérationnel / B2)',

    'journey.title': 'Parcours & Itinéraire',
    'journey.intro': 'Où le vent me mène — de Sainte-Maxime et une année en bateau aux Caraïbes jusqu’à l’EPFL à Lausanne, et bientôt Montréal.',

    'water.title': 'Voile & Endurance',
    'water.intro': 'D’où vient ma passion pour la mer et la glisse — et ce qui structure mon quotidien hors des amphis.',
    'water.sailMeta': '<a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> · 10+ ans de régate',
    'water.sailTitle': 'Voile de compétition & Wingfoil',
    'water.sailText': 'Voile dès 5 ans et compétition dès 8 ans au <a href="https://club-nautique-sainte-maxime.fr/" target="_blank" rel="noopener noreferrer" class="org-link">CN Sainte-Maxime</a> — Optimist puis <strong>Nacra 15</strong> aux Championnats de France et du Monde — avec aussi une année scolaire entière passée en mer sur le voilier familial. Ces dernières années je me suis mis à fond au <strong>wingfoil freestyle</strong> (avec un podium à l’<a href="https://www.engadinwind.com/" target="_blank" rel="noopener noreferrer" class="org-link">Engadinwing de Silvaplana</a>). Passer des centaines d’heures sur un foil ne remplace pas la théorie de mécanique des fluides, mais ça donne un vrai ressenti de ce qui compte sur l’eau.',
    'water.endMeta': 'Lausanne · Cannes',
    'water.endTitle': 'Sports d’endurance',
    'water.endText': 'Mis à la course à pied fin 2025, finisher des 20 km de Lausanne puis du <a href="https://www.lausanne-marathon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Marathon de Lausanne</strong></a> en <strong>3h53</strong> (oct. 2026). Je m’entraîne aujourd’hui autour de 7 séances par semaine — natation, vélo au bord du Léman et course à pied — pour le <a href="https://www.cannes-international-triathlon.com/" target="_blank" rel="noopener noreferrer" class="org-link"><strong>Triathlon L de Cannes</strong></a> en avril 2027.',

    'contact.title': 'Contact',
    'contact.text': 'Toujours partant pour échanger autour de projets d’ingénierie, de voile, de sport ou d’un futur stage.',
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
        { src: 'assets/catia-spring-exploded.jpg', caption: 'CATIA V5 exploded view of all custom and standard mechanical parts' },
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
        { src: 'assets/catia-spring-exploded.jpg', caption: 'Vue éclatée CATIA V5 de l’ensemble des composants mécaniques' },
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

  'flappy-bird-ai': {
    kicker: 'Personal Project · Machine Learning Benchmark',
    en: {
      title: 'Flappy Bird AI — Genetic Algorithm vs Deep RL',
      lead: 'An ongoing side project comparing two learning paradigms — neuroevolution (genetic algorithm) and Deep Reinforcement Learning — on the exact same custom Flappy Bird environment, with no hidden cheats.',
      links: [
        { label: 'Play vs the AI →', href: 'flappy-bird-ai/', primary: true },
        { label: 'Technical Report (PDF)', href: 'https://virgile2860.github.io/flappy-bird-ai/rapport_flappy_bird_ai.pdf', external: true },
        { label: 'Open in Colab', href: 'https://colab.research.google.com/github/Virgile2860/flappy-bird-ai/blob/main/01_flappy_bird_genetic_algorithm.ipynb', external: true }
      ],
      specs: [
        { label: 'Stage 1', value: 'Genetic Algo (50 birds)' },
        { label: 'Inputs', value: '8 (4 screen coords × 2f)' },
        { label: '10-Seed Test', value: '16.2 ± 6.4 (max 22)' }
      ],
      bullets: [
        'Fair vision rule: after my first prototype trivially hit 100/100 in 2 generations, I removed internal velocity and off-screen pipes. The 8→16→1 network only receives 4 on-screen coordinates stacked across 2 frames (t and t-1) to infer speed on its own.',
        'Progressive difficulty: horizontal speed ramps from 3.2 to 6.2 px/frame while vertical pipe gaps shrink from 145 px down to 96 px, preventing trivial invincible policies.',
        'Interactive browser lab: the exact 60 Hz physics runs locally in HTML5 Canvas with the trained JSON brain pre-loaded so you can play Human vs AI, watch live jump telemetry, and inspect the training curves. Next step: Deep RL (DQN) on the exact same setup.'
      ],
      gallery: [
        { src: 'assets/flappy-bird-ai-preview.jpg', caption: 'Trained Robo-Bird (fair 2-frame vision) alongside the 35-generation training curve and 10-seed benchmark' }
      ]
    },
    fr: {
      title: 'Flappy Bird AI — Algorithme Génétique vs Deep RL',
      lead: 'Projet personnel comparant deux approches d’apprentissage — neuroévolution (algorithme génétique) et Deep Reinforcement Learning — sur exactement le même moteur Flappy Bird maison, sans aucune donnée cachée.',
      links: [
        { label: 'Jouer contre l’IA →', href: 'flappy-bird-ai/', primary: true },
        { label: 'Rapport technique (PDF)', href: 'https://virgile2860.github.io/flappy-bird-ai/rapport_flappy_bird_ai.pdf', external: true },
        { label: 'Ouvrir dans Colab', href: 'https://colab.research.google.com/github/Virgile2860/flappy-bird-ai/blob/main/01_flappy_bird_genetic_algorithm.ipynb', external: true }
      ],
      specs: [
        { label: 'Étape 1', value: 'Algo Génétique (50 oiseaux)' },
        { label: 'Entrées', value: '8 (4 coords écran × 2f)' },
        { label: 'Test 10 seeds', value: '16,2 ± 6,4 (max 22)' }
      ],
      bullets: [
        'Principe de vision équitable : après un premier prototype qui atteignait 100/100 dès la génération 2, j’ai supprimé la vitesse interne et les tuyaux hors champ. Le réseau 8→16→1 ne voit que 4 coordonnées visibles sur 2 images successives (t et t-1) pour déduire la vitesse seul.',
        'Difficulté progressive : la vitesse accélère de 3,2 à 6,2 px/frame et l’ouverture verticale rétrécit de 145 à 96 px pour éviter une IA trivialement imbattable.',
        'Page interactive : la même physique 60 Hz tourne directement dans le navigateur avec le cerveau entraîné pré-chargé (mode Humain vs IA, oscilloscope des actions, sliders de physique et courbes). Prochaine étape : Deep RL (DQN) sur le même protocole.'
      ],
      gallery: [
        { src: 'assets/flappy-bird-ai-preview.jpg', caption: 'Aperçu du Robo-Bird entraîné (vision 2-frames), courbe d’apprentissage sur 35 générations et résultats sur 10 tests' }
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
   SCROLL-EVOLVING ISO TECHNICAL DRAFTING CANVAS (CALQUE)
   Draws fine orthographic grid + evolving mechanical geometry:
   1. Hero: NACA hydrofoil construction & chord/camber lines
   2. Projects: Archimedean spiral spring & gear pitch circles
   3. Journey/Sailing: Nautical compass rose & rhumb arcs
   ========================================================= */
function initDraftingCanvas() {
  const canvas = document.getElementById('draftingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    render();
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function smoothWindow(p, a, b, c, d) {
    const rise = clamp01((p - a) / Math.max(0.001, b - a));
    const fall = 1 - clamp01((p - c) / Math.max(0.001, d - c));
    return rise * fall;
  }

  function getPalette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark
      ? {
          gridMinor: 'rgba(148, 197, 235, 0.065)',
          gridMajor: 'rgba(148, 197, 235, 0.145)',
          cross: 'rgba(148, 197, 235, 0.24)',
          accent: (a) => `rgba(108, 180, 238, ${a.toFixed(3)})`,
          ink: (a) => `rgba(226, 236, 248, ${a.toFixed(3)})`
        }
      : {
          gridMinor: 'rgba(15, 61, 94, 0.065)',
          gridMajor: 'rgba(15, 61, 94, 0.14)',
          cross: 'rgba(15, 61, 94, 0.24)',
          accent: (a) => `rgba(15, 61, 94, ${a.toFixed(3)})`,
          ink: (a) => `rgba(17, 17, 17, ${a.toFixed(3)})`
        };
  }

  function drawGrid(scrollY, pal) {
    const step = 48;
    const major = 4;
    const offsetY = -(scrollY * 0.14) % (step * major);

    ctx.lineWidth = 0.75;
    for (let x = 26; x < w; x += step) {
      const idx = Math.round((x - 26) / step);
      ctx.strokeStyle = idx % major === 0 ? pal.gridMajor : pal.gridMinor;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = offsetY; y < h + step * major; y += step) {
      const idx = Math.round((y - offsetY) / step);
      ctx.strokeStyle = idx % major === 0 ? pal.gridMajor : pal.gridMinor;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Crisp drafting registration crosshairs (+) at major grid intersections
    ctx.strokeStyle = pal.cross;
    ctx.lineWidth = 0.9;
    for (let x = 26; x < w; x += step * major) {
      for (let y = offsetY; y < h + step * major; y += step * major) {
        ctx.beginPath();
        ctx.moveTo(x - 4, y);
        ctx.lineTo(x + 4, y);
        ctx.moveTo(x, y - 4);
        ctx.lineTo(x, y + 4);
        ctx.stroke();
      }
    }
  }

  // Layer 1 (Hero): NACA-like hydrofoil section + construction circles & chord dimension
  function drawHydrofoilDraft(alpha, progress, pal) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(w * 0.76, h * 0.56);
    const rot = -0.06 - progress * 0.22;
    ctx.rotate(rot);

    ctx.strokeStyle = pal.accent(0.24 * alpha);
    ctx.lineWidth = 1.05;
    ctx.setLineDash([14, 6, 3, 6]);
    ctx.beginPath();
    ctx.moveTo(-270, 0);
    ctx.lineTo(270, 0);
    ctx.moveTo(-90, -148);
    ctx.lineTo(-90, 148);
    ctx.stroke();

    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = pal.ink(0.16 * alpha);
    ctx.beginPath();
    ctx.arc(-90, 0, 122, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-180, 0, 28, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = pal.accent(0.34 * alpha);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-205, 0);
    ctx.bezierCurveTo(-205, -36, -120, -68, 10, -52);
    ctx.bezierCurveTo(115, -38, 180, -16, 225, 0);
    ctx.bezierCurveTo(160, 16, 65, 24, -45, 22);
    ctx.bezierCurveTo(-135, 20, -205, 16, -205, 0);
    ctx.stroke();

    ctx.restore();
  }

  // Layer 2 (Projects): Archimedean spiral spring & gear pitch circles
  function drawMechanismDraft(alpha, progress, pal) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(w * 0.14, h * 0.52);
    ctx.rotate(progress * 1.4);

    const rPitch = 172;
    ctx.strokeStyle = pal.accent(0.26 * alpha);
    ctx.lineWidth = 1.2;
    ctx.setLineDash([10, 5, 2, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, rPitch, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.strokeStyle = pal.ink(0.16 * alpha);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (rPitch - 9), Math.sin(a) * (rPitch - 9));
      ctx.lineTo(Math.cos(a) * (rPitch + 9), Math.sin(a) * (rPitch + 9));
      ctx.stroke();
    }

    ctx.strokeStyle = pal.accent(0.32 * alpha);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    const turns = 4.2;
    for (let t = 0; t <= turns * Math.PI * 2; t += 0.12) {
      const r = 18 + t * 4.6;
      const x = Math.cos(t) * r;
      const y = Math.sin(t) * r;
      if (t === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.restore();
  }

  // Layer 3 (Journey & Sailing): Nautical compass rose & heading ticks
  function drawCompassDraft(alpha, progress, pal) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(w * 0.86, h * 0.56);
    ctx.rotate(-progress * 0.65);

    const R = 186;
    ctx.strokeStyle = pal.accent(0.28 * alpha);
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = pal.ink(0.15 * alpha);
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    for (let deg = 0; deg < 360; deg += 10) {
      const rad = (deg * Math.PI) / 180;
      const isCard = deg % 90 === 0;
      const isMajor = deg % 30 === 0;
      const inner = isCard ? R - 28 : isMajor ? R - 15 : R - 7;
      ctx.strokeStyle = isCard ? pal.accent(0.38 * alpha) : pal.ink(0.17 * alpha);
      ctx.lineWidth = isCard ? 1.4 : 0.9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(rad) * inner, Math.sin(rad) * inner);
      ctx.lineTo(Math.cos(rad) * R, Math.sin(rad) * R);
      ctx.stroke();
    }

    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = pal.accent(0.2 * alpha);
    ctx.beginPath();
    ctx.moveTo(-R - 24, 0);
    ctx.lineTo(R + 24, 0);
    ctx.moveTo(0, -R - 24);
    ctx.lineTo(0, R + 24);
    ctx.stroke();

    ctx.restore();
  }

  let ticking = false;
  function render() {
    ticking = false;
    ctx.clearRect(0, 0, w, h);

    const pal = getPalette();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollY = window.scrollY;
    const p = clamp01(scrollY / maxScroll);

    drawGrid(reducedMotion ? 0 : scrollY, pal);

    if (!reducedMotion && w > 720) {
      drawHydrofoilDraft(smoothWindow(p, -0.1, 0.0, 0.22, 0.42), p, pal);
      drawMechanismDraft(smoothWindow(p, 0.16, 0.34, 0.56, 0.74), p, pal);
      drawCompassDraft(smoothWindow(p, 0.48, 0.66, 1.05, 1.2), p, pal);
    }
  }

  window._redrawDraftingCanvas = render;

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  resize();
}

/* =========================================================
   SCROLL-SCRUBBED WINGFOIL FREE-BODY DIAGRAM
   Draws smoothly on scroll down, retracts cleanly on scroll up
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
      const origOpacity = parseFloat(el.getAttribute('opacity') || '1');
      if (!origDash) {
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      } else {
        el.style.opacity = '0';
      }
      return { el, len, hasDash: Boolean(origDash), origOpacity };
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
    const scrollRange = Math.max(240, Math.min(360, window.innerHeight * 0.42));
    const progress = clamp01(window.scrollY / scrollRange);

    if (scrim) {
      scrim.setAttribute('opacity', (progress * 0.42).toFixed(3));
    }

    layers.forEach(({ start, end, paths }) => {
      const local = clamp01((progress - start) / Math.max(0.01, end - start));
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
      desc: 'Spent an entire school year living and studying aboard our family sailboat across the Caribbean islands — offshore passages, trade winds, surfing, and learning self-reliance on the ocean.'
    },
    fr: {
      place: 'Caraïbes',
      title: 'Une année scolaire en mer — Caraïbes',
      desc: 'Une année scolaire complète vécue et étudiée à bord du voilier familial aux Caraïbes : navigations hauturières, alizés, surf et vie quotidienne sur l’eau.'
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
      desc: 'Back home in Sainte-Maxime for middle school. Two grade skips, regional, national, and international-grade Optimist regattas, and an aerospace observation internship at Thales Alenia Space in Cannes (2021).'
    },
    fr: {
      place: 'Collège · Var',
      title: 'Collège à Sainte-Maxime & Régates Optimist',
      desc: 'Retour à Sainte-Maxime pour le collège. Deux sauts de classe, circuit Optimist (régates régionales, nationales et de grade international), et stage d’observation chez Thales Alenia Space à Cannes (2021).'
    }
  },
  {
    id: 3,
    pinStep: 3,
    year: '2022 — 2025',
    shortYear: '2022–25',
    coords: '43°25′N · 6°46′E',
    photo: 'assets/nacra15-worlds-barcelona.jpg',
    credit: '© TORVEO',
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

let activeJourneyIndex = 4;

function renderJourney() {
  const card = document.getElementById('journeyCard');
  const strip = document.getElementById('journeyStrip');
  const mapSvg = document.getElementById('journeyMapSvg');
  if (!card || !strip || !mapSvg) return;

  const step = JOURNEY_STEPS[activeJourneyIndex];
  const data = step[currentLang] || step.en;

  mapSvg.querySelectorAll('.route-leg').forEach((leg) => {
    const legNum = parseInt(leg.dataset.leg, 10);
    leg.classList.toggle('is-active', legNum === activeJourneyIndex);
    leg.classList.toggle('is-passed', legNum < activeJourneyIndex);
  });

  mapSvg.querySelectorAll('.map-pin').forEach((pin) => {
    const pinStep = parseInt(pin.dataset.step, 10);
    pin.classList.toggle('is-active', pinStep === step.pinStep);
  });

  const captionCredit = step.credit ? ` · ${step.credit}` : '';
  const mediaHtml = step.photo
    ? `<div class="journey-photo-wrap" data-src="${step.photo}" data-caption="${data.title} (${step.year})${captionCredit}">
         <img src="${step.photo}" alt="${data.title}" />
       </div>
       ${step.credit ? `<div class="journey-photo-credit">${step.credit}</div>` : ''}`
    : `<div class="journey-future-plate">
         <span class="future-badge mono">${currentLang === 'fr' ? 'PROCHAINE ÉTAPE' : 'UPCOMING EXCHANGE'}</span>
         <div class="future-city"><a href="https://www.polymtl.ca/" target="_blank" rel="noopener noreferrer" class="org-link-title">Polytechnique Montréal <span class="ext-arrow mono">↗</span></a></div>
         <div class="future-coords mono">${step.coords}</div>
       </div>`;

  card.innerHTML = `
    ${mediaHtml}
    <div class="journey-card-body">
      <div class="journey-card-meta num">
        <span>${step.year}</span>
        <span>${step.coords}</span>
      </div>
      <h3 class="journey-card-title">${data.title}</h3>
      <p class="journey-card-desc">${data.desc}</p>
      <div class="journey-nav">
        <span class="journey-counter num">0${activeJourneyIndex + 1} / 0${JOURNEY_STEPS.length}</span>
        <div class="journey-btns">
          <button type="button" class="j-btn" id="jPrev" ${activeJourneyIndex === 0 ? 'disabled' : ''}>←</button>
          <button type="button" class="j-btn" id="jNext" ${activeJourneyIndex === JOURNEY_STEPS.length - 1 ? 'disabled' : ''}>→</button>
        </div>
      </div>
    </div>
  `;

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

  strip.innerHTML = JOURNEY_STEPS.map((s, idx) => {
    const d = s[currentLang] || s.en;
    return `
      <button type="button" class="j-step ${idx === activeJourneyIndex ? 'is-active' : ''}" data-idx="${idx}" role="tab" aria-selected="${idx === activeJourneyIndex}">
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
let currentLang = sessionStorage.getItem('vb_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  sessionStorage.setItem('vb_lang', lang);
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
   GOATCOUNTER EVENT TRACKING (Privacy-friendly, cookie-free)
   ========================================================= */
function trackEvent(path, title) {
  if (window.goatcounter && typeof window.goatcounter.count === 'function') {
    window.goatcounter.count({ path, title, event: true });
  }
}

function initAnalyticsEvents() {
  document.querySelectorAll('a[href*="CV_Virgile_Bausset.pdf"]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('click/cv-pdf', 'CV PDF Click'));
  });
  document.querySelectorAll('a[href*="linkedin.com"]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('click/linkedin', 'LinkedIn Click'));
  });
  document.querySelectorAll('a[href*="github.com/Virgile2860"]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('click/github', 'GitHub Click'));
  });
  document.querySelectorAll('a[href*="instagram.com"]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('click/instagram', 'Instagram Click'));
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
    el.addEventListener('click', () => trackEvent('click/email', 'Email Click'));
  });
  document.getElementById('copyEmailBtn')?.addEventListener('click', () => {
    trackEvent('click/email-copy', 'Email Copied');
  });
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
    trackEvent(`project/${projectId}`, `Project: ${projectId}`);
    const data = dossier[currentLang] || dossier.en;

    modalKicker.textContent = dossier.kicker;
    modalBody.innerHTML = `
      <h3 class="modal-title" id="modalTitle">${data.title}</h3>
      <p class="modal-lead">${data.lead}</p>
      ${
        data.links && data.links.length
          ? `<div style="display:flex; flex-wrap:wrap; gap:10px; margin:16px 0 20px;">
              ${data.links
                .map(
                  (l) =>
                    `<a href="${l.href}" ${l.external ? 'target="_blank" rel="noopener"' : ''} style="display:inline-flex; align-items:center; padding:9px 15px; border-radius:4px; font-size:0.88rem; font-weight:600; text-decoration:none; border:1px solid ${l.primary ? 'var(--accent, #0f3d5e)' : 'var(--border, #d4d4d8)'}; background:${l.primary ? 'var(--accent, #0f3d5e)' : 'transparent'}; color:${l.primary ? '#ffffff' : 'inherit'};">${l.label}</a>`
                )
                .join('')}
            </div>`
          : ''
      }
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

  document.querySelectorAll('.project-item').forEach((card) => {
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
   LIGHT / DARK THEME TOGGLE
   ========================================================= */
let currentTheme = sessionStorage.getItem('vb_theme') || 'light';

function applyTheme(theme) {
  currentTheme = theme;
  sessionStorage.setItem('vb_theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
  if (window._redrawDraftingCanvas) {
    window._redrawDraftingCanvas();
  }
}

function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

/* =========================================================
   UTILITIES
   ========================================================= */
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
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('themeToggleMobile')?.addEventListener('click', toggleTheme);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  applyLanguage(currentLang);
  initDraftingCanvas();
  initScrollFBD();
  initJourneyMap();
  initModal();
  initLightbox();
  initUtilities();
  initAnalyticsEvents();
});
