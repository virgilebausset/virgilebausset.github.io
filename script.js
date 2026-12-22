/* =========================================================
   VIRGILE BAUSSET — PORTFOLIO INTERACTIONS & I18N (EN / FR)
   ========================================================= */

const TRANSLATIONS = {
  en: {
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.performance': 'Performance',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'EPFL MECHANICAL ENGINEERING · LAUSANNE, CH',
    'hero.subtitle': 'Mechanical Engineering Student at EPFL — Focus on Fluid Dynamics, Structural Design & Hydrofoils.',
    'hero.intro': 'Second-year BSc Mechanical Engineering student at EPFL, combining rigorous first-principles analytical modeling with hands-on mechanical design and 15 years of competitive sailing.',
    'hero.ctaProjects': 'View Projects',
    'hero.ctaCv': 'Download CV',
    'hero.schematicSub': 'Move cursor over section to inspect AoA telemetry',

    'telemetry.gpaLabel': 'EPFL PROPAEDEUTIC',
    'telemetry.sailingLabel': 'COMPETITIVE SAILING',
    'telemetry.sailingVal': '15 YRS · NACRA 15 / WING',
    'telemetry.exchangeLabel': 'PLANNED EXCHANGE',
    'telemetry.focusLabel': 'CAREER TRACK',

    'projects.title': 'Engineering Projects',
    'projects.desc': 'Selected academic and personal engineering builds across mechanical CAD, numerical computing, energy systems, and performance telemetry. Click any card for the full technical dossier.',
    'projects.openDossier': 'Inspect Case Study',
    'projects.openTemplate': 'View Research Scope',

    'p1.title': 'Spiral-Spring Powered Vehicle',
    'p1.summary': 'Full 3D CAD modeling and mechanical architecture of an autonomous spiral-spring vehicle. Focus on mass optimization, freewheel drivetrain efficiency, and energy-transfer trade-offs.',

    'p2.title': 'Automated Binairo OCR & Solver',
    'p2.summary': 'End-to-end engineering software pipeline combining LabVIEW image segmentation, a custom C bitmap-convolution OCR engine, and a recursive MATLAB constraint solver with vector PDF export.',

    'p3.title': 'Renewable Desalination & Water Geopolitics',
    'p3.summary': 'Interdisciplinary systems study on solar PV-coupled SWRO desalination, hybrid storage, and decentralized geopolitical resilience in the Middle East, delivered with a LaTeX report and infographic.',

    'p4.title': 'ATHLETIC.OS — Endurance Telemetry Hub',
    'p4.summary': 'Custom carbon-styled web & mobile PWA syncing Garmin biometrics (HRV, sleep, .FIT swim laps, GPS tracks) with an automated adaptive training engine for triathlon preparation.',

    'p5.title': 'Hydrofoil Profile & Fluid Analysis',
    'p5.summary': 'Dedicated research slot for upcoming MATLAB panel-method simulations, lift/drag polar analysis, and cavitation margin studies on high-aspect-ratio wingfoil and racing hydrofoil sections.',

    'background.title': 'Education & Technical Stack',
    'background.eduHeading': 'ACADEMIC PATH',
    'background.expHeading': 'FIELD EXPERIENCE',
    'background.stackHeading': 'TECHNICAL STACK',

    'edu.epflDegree': 'BSc in Mechanical Engineering (Section GM)',
    'edu.epflDetail': 'Propaedeutic year completed with <strong class="mono accent">5.10 / 6.00 GPA</strong> (Analysis I: 5.5, Electrical Eng.: 5.75, Mechanics: 5.25, Mechanical Construction I: 5.25). Currently in BA3: Thermodynamics & Energetics, Structural Mechanics, Electromagnetism, Materials, Engineering Programming.',
    'edu.exchange': '→ Planned 3rd-year exchange: Polytechnique Montréal (2027–2028)',
    'edu.bacDegree': 'French Baccalauréat — Mention Très Bien',
    'edu.bacDetail': 'Mathematics, Physics-Chemistry, and Expert Mathematics option. Graduated at age 16 following two grade skips.',

    'exp.cnsmTitle': 'Club Nautique de Sainte-Maxime — Assistant Sailing Instructor',
    'exp.cnsmDetail': 'Supported summer sailing camps, on-water safety, fleet rigging, and coaching young sailors in Mediterranean conditions.',
    'exp.thalesTitle': 'Thales Alenia Space (Cannes) — Observation Intern',
    'exp.thalesDetail': 'Immersion across satellite control centers, cleanrooms, and aerospace assembly zones, followed by a formal technical internship report.',

    'stack.cad': 'CAD & MECHANICAL DESIGN',
    'stack.code': 'COMPUTATION & CODE',
    'stack.docs': 'DOCUMENTATION & WORKFLOW',
    'stack.maritime': 'MARITIME & SEAMANSHIP',
    'stack.license': 'French Coastal Boating License',
    'stack.sails': 'Sail Trim & Maintenance',
    'stack.rigging': 'Rigging & Splicing',
    'stack.weather': 'Marine Meteorology',
    'stack.languages': 'LANGUAGES',
    'stack.fr': 'French — Native',
    'stack.en': 'English — Fluent (Academic)',

    'perf.title': 'Beyond Engineering',
    'perf.desc': 'Engineering intuition forged on the water and tested through long-distance endurance.',
    'perf.sailingTitle': 'Competitive Sailing & Wingfoil',
    'perf.sailingText': '15 years of competitive sailing (Club Nautique de Sainte-Maxime) across Optimist and <strong>Nacra 15</strong> (French Youth & World Championships), plus an entire school year spent living and studying at sea aboard a family sailboat. Today, advanced <strong>wingfoil freestyle</strong> (backflips, backloops) provides direct, tactile feedback on foil lift, pitch stability, and ventilation on the water.',
    'perf.enduranceTitle': 'Endurance Sports',
    'perf.enduranceText': '<strong>Lausanne Marathon</strong> finisher in <strong>3h53</strong> (23rd in age category, Oct 2026) and 20 km de Lausanne finisher. Currently executing a structured 7-session/week training block toward the <strong>Cannes L-Distance Triathlon</strong> (April 2027), backed by custom biometric tracking via ATHLETIC.OS.',

    'contact.title': 'Get in touch',
    'contact.sub': 'Open to discussions around competitive naval architecture, hydrofoil R&D, fluid dynamics, and engineering internships.',
    'contact.copy': 'COPY'
  },

  fr: {
    'nav.projects': 'Projets',
    'nav.background': 'Parcours',
    'nav.performance': 'Performance',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'GÉNIE MÉCANIQUE EPFL · LAUSANNE, CH',
    'hero.subtitle': 'Étudiant en Génie Mécanique à l’EPFL — Dynamique des fluides, Conception structurelle & Hydrofoils.',
    'hero.intro': 'Étudiant en 2e année de Bachelor en Génie Mécanique à l’EPFL, alliant modélisation analytique rigoureuse, conception mécanique CAO et 15 ans de voile de compétition.',
    'hero.ctaProjects': 'Voir les Projets',
    'hero.ctaCv': 'Télécharger le CV',
    'hero.schematicSub': 'Déplacez le curseur sur le profil pour inspecter l’incidence (AoA)',

    'telemetry.gpaLabel': 'PROPÉDEUTIQUE EPFL',
    'telemetry.sailingLabel': 'VOILE DE COMPÉTITION',
    'telemetry.sailingVal': '15 ANS · NACRA 15 / WING',
    'telemetry.exchangeLabel': 'ÉCHANGE PRÉVU',
    'telemetry.focusLabel': 'OBJECTIF CARRIÈRE',

    'projects.title': 'Projets d’Ingénierie',
    'projects.desc': 'Sélection de projets académiques et personnels en CAO mécanique, calcul numérique, systèmes énergétiques et télémétrie sportive. Cliquez sur une carte pour ouvrir le dossier technique.',
    'projects.openDossier': 'Ouvrir le dossier',
    'projects.openTemplate': 'Voir le périmètre',

    'p1.title': 'Véhicule propulsé par ressort spiral',
    'p1.summary': 'Conception et modélisation 3D complète sous CATIA V5 d’un véhicule autonome à énergie élastique. Optimisation de la masse, du rendement de transmission par roue libre et des compromis cinématiques.',

    'p2.title': 'OCR & Solveur Binairo automatisé',
    'p2.summary': 'Pipeline logiciel complet reliant segmentation d’image sous LabVIEW, moteur OCR en C par convolution 2D sur bitmaps 32×32, et solveur récursif MATLAB avec export PDF vectoriel.',

    'p3.title': 'Dessalement renouvelable & Géopolitique de l’eau',
    'p3.summary': 'Étude systémique sur le dessalement membranaire SWRO couplé au solaire PV, le stockage hybride et la résilience géopolitique au Moyen-Orient, livrée avec rapport LaTeX et infographie.',

    'p4.title': 'ATHLETIC.OS — Hub de Télémétrie Endurance',
    'p4.summary': 'Application web/mobile PWA au design carbone synchronisant biométrie Garmin (VFC, sommeil, laps natation .FIT, traces GPS) avec un moteur d’adaptation automatique pour le triathlon.',

    'p5.title': 'Profil d’Hydrofoil & Analyse Fluide',
    'p5.summary': 'Emplacement dédié aux prochaines simulations numériques MATLAB (méthode des panneaux, polaires portance/traînée et marges de cavitation) sur des profils de wingfoil et hydrofoils de course.',

    'background.title': 'Formation & Compétences Techniques',
    'background.eduHeading': 'PARCOURS ACADÉMIQUE',
    'background.expHeading': 'EXPÉRIENCES DE TERRAIN',
    'background.stackHeading': 'STACK TECHNIQUE',

    'edu.epflDegree': 'Bachelor en Génie Mécanique (Section GM)',
    'edu.epflDetail': 'Année propédeutique validée avec <strong class="mono accent">5,10 / 6,00</strong> (Analyse I : 5,5, Électricité : 5,75, Mécanique : 5,25, Construction mécanique I : 5,25). Actuellement en BA3 : Thermodynamique & Énergétique, Mécanique des structures, Électromagnétisme, Matériaux, Programmation pour ingénieurs.',
    'edu.exchange': '→ Échange 3e année prévu : Polytechnique Montréal (2027–2028)',
    'edu.bacDegree': 'Baccalauréat Général — Mention Très Bien',
    'edu.bacDetail': 'Spécialités Mathématiques, Physique-Chimie et option Maths Expertes. Obtenu à 16 ans après deux sauts de classe.',

    'exp.cnsmTitle': 'Club Nautique de Sainte-Maxime — Aide-Moniteur de Voile',
    'exp.cnsmDetail': 'Encadrement de stages estivaux, sécurité sur l’eau, gréement de flotte et accompagnement de jeunes régatiers en Méditerranée.',
    'exp.thalesTitle': 'Thales Alenia Space (Cannes) — Stagiaire d’observation',
    'exp.thalesDetail': 'Immersion au centre de contrôle, en salles blanches et zones de production spatiale, sanctionnée par la rédaction d’un rapport technique.',

    'stack.cad': 'CAO & CONCEPTION MÉCANIQUE',
    'stack.code': 'CALCUL & PROGRAMMATION',
    'stack.docs': 'DOCUMENTATION & MÉTHODOLOGIE',
    'stack.maritime': 'MILIEU MARIN & MATELOTAGE',
    'stack.license': 'Permis mer côtier français',
    'stack.sails': 'Réglage & entretien de voiles',
    'stack.rigging': 'Matelotage & épissures',
    'stack.weather': 'Météorologie marine',
    'stack.languages': 'LANGUES',
    'stack.fr': 'Français — Langue maternelle',
    'stack.en': 'Anglais — Courant (Académique)',

    'perf.title': 'Au-delà de l’Ingénierie',
    'perf.desc': 'Une intuition physique forgée sur l’eau et éprouvée par les sports d’endurance.',
    'perf.sailingTitle': 'Voile de compétition & Wingfoil',
    'perf.sailingText': '15 ans de voile de compétition (Club Nautique de Sainte-Maxime) en Optimist et <strong>Nacra 15</strong> (Championnats de France et du Monde), complétés par une année scolaire complète vécue en mer sur le voilier familial. Aujourd’hui, le <strong>wingfoil freestyle</strong> (backflips, backloops) offre un ressenti direct de la portance, de la stabilité longitudinale et de la ventilation des foils.',
    'perf.enduranceTitle': 'Sports d’Endurance',
    'perf.enduranceText': 'Finisher du <strong>Marathon de Lausanne</strong> en <strong>3h53</strong> (23e de catégorie, oct. 2026) et des 20 km de Lausanne. Actuellement en préparation structurée (~7 séances/semaine) pour le <strong>Triathlon L de Cannes</strong> (avril 2027), pilotée via ATHLETIC.OS.',

    'contact.title': 'Me contacter',
    'contact.sub': 'Disponible pour échanger autour de l’architecture navale de compétition, la R&D hydrofoils, la dynamique des fluides et les stages d’ingénierie.',
    'contact.copy': 'COPIER'
  }
};

/* =========================================================
   PROJECT DOSSIERS (MODAL DATA)
   ========================================================= */
const PROJECT_DOSSIERS = {
  'spring-vehicle': {
    code: 'ME-102 // EPFL CAD PROJECT',
    en: {
      title: 'Spiral-Spring Powered Vehicle',
      lead: 'Complete 3D mechanical design and kinematics modeling of an autonomous vehicle powered exclusively by a spiral torsion spring (Team of 4: V. Bausset, M. Kons, N. Javet, P. Simon).',
      specs: [
        { label: 'TOTAL MASS', value: '4.7 kg' },
        { label: 'THEORETICAL V_MAX', value: '22 km/h' },
        { label: 'CAD SUITE', value: 'CATIA V5' }
      ],
      bullets: [
        'Full 3D assembly in CATIA V5 including chassis, spiral-spring energy storage housing, transmission shaft, and standard machine elements (6000-series bearings, CSK 15 PP freewheel clutch).',
        'Analytical modeling of stored elastic energy, spring unwinding angle vs. distance, and rolling/aerodynamic resistance trade-offs.',
        'Delivered with complete engineering drawings, technical dossier, and a 20-minute engineering review presentation.'
      ],
      figure: 'assets/spring-vehicle-velocity.png',
      figureChart: true,
      caption: 'FIG. 01 — Simulated vehicle velocity profile during spring unwinding and freewheel coasting phase. (Replace with CATIA V5 render in assets/)'
    },
    fr: {
      title: 'Véhicule propulsé par ressort spiral',
      lead: 'Conception mécanique 3D complète et modélisation cinématique d’un véhicule autonome propulsé uniquement par un ressort spiral (équipe de 4 : V. Bausset, M. Kons, N. Javet, P. Simon).',
      specs: [
        { label: 'MASSE TOTALE', value: '4,7 kg' },
        { label: 'VITESSE THÉORIQUE', value: '22 km/h' },
        { label: 'LOGICIEL CAO', value: 'CATIA V5' }
      ],
      bullets: [
        'Assemblage 3D complet sous CATIA V5 : châssis, logement du ressort spiral, chaîne de transmission et composants normalisés (roulements série 6000, roue libre CSK 15 PP).',
        'Modélisation analytique de l’énergie élastique stockée, de l’angle de déroulement du ressort et des pertes par frottement.',
        'Livré avec plans techniques complets, dossier d’ingénierie et soutenance vidéo de 20 minutes.'
      ],
      figure: 'assets/spring-vehicle-velocity.png',
      figureChart: true,
      caption: 'FIG. 01 — Courbe de vitesse simulée du véhicule durant la détente du ressort et la phase en roue libre. (Remplaçable par un rendu CATIA V5)'
    }
  },

  'binairo-ocr': {
    code: 'ME-213 // ENGINEERING PROGRAMMING',
    en: {
      title: 'Automated Binairo OCR & Recursive Solver',
      lead: 'Multi-language software architecture built for EPFL ME-213 (Team of 4) that ingests raw PNG puzzle grids, recognizes every cell via custom C 2D convolution, and solves & exports vector PDFs in MATLAB.',
      specs: [
        { label: 'ARCHITECTURE', value: 'LabVIEW → C → MATLAB' },
        { label: 'OCR KERNEL', value: '32×32 2D Conv (C)' },
        { label: 'PLATFORM', value: 'macOS ARM64' }
      ],
      bullets: [
        'LabVIEW front-end converts input PNGs to binary bitmaps, detects row/column counts via black-white transition counting, and extracts each cell bounding box to Cell.bin.',
        'Custom C executable (OCR.c) dynamically allocates cell pixels, performs 2D convolution against 32×32 reference bitmaps for digits 0 and 1, and enforces strict POSIX exit codes & threshold margin arbitration.',
        'MATLAB solver combines deterministic constraint propagation (DirectValues) with recursive backtracking and vectorized uniqueness checks, exporting clean solved vector PDFs.'
      ],
      figure: null
    },
    fr: {
      title: 'OCR & Solveur Binairo automatisé',
      lead: 'Architecture logicielle multi-langages réalisée pour le cours EPFL ME-213 (équipe de 4) : lecture d’images PNG, reconnaissance de caractères par convolution 2D en C, puis résolution et export PDF vectoriel sous MATLAB.',
      specs: [
        { label: 'PIPELINE', value: 'LabVIEW → C → MATLAB' },
        { label: 'MOTEUR OCR', value: 'Conv. 2D 32×32 (C)' },
        { label: 'PLATEFORME', value: 'macOS ARM64' }
      ],
      bullets: [
        'LabVIEW binarise l’image PNG, détecte le nombre de lignes/colonnes par comptage de transitions noir/blanc, et découpe chaque case vers Cell.bin.',
        'Programme C dédié (OCR.c) avec allocation dynamique, convolution 2D face aux bitmaps 32×32 des chiffres 0 et 1, arbitrage par marge de seuil et gestion rigoureuse des codes d’erreur.',
        'Solveur MATLAB combinant déduction logique directe (DirectValues), backtracking récursif et vérification vectorisée d’unicité, avec rendu vectoriel PDF.'
      ],
      figure: null
    }
  },

  'desalination-shs': {
    code: 'HUM-293 // EPFL GLOBAL ISSUES (SHS)',
    en: {
      title: 'Renewable Desalination & Water Geopolitics',
      lead: 'Systems-level thermodynamic, economic, and geopolitical analysis of transitioning Middle Eastern desalination from fossil-fired thermal plants to decentralized solar-powered SWRO.',
      specs: [
        { label: 'ENERGY DROP', value: '10–15 → 2.8 kWh/m³' },
        { label: 'UNIT COST', value: '0.45–0.60 $/m³' },
        { label: 'CARBON IMPACT', value: '−90% CO₂' }
      ],
      bullets: [
        'Compared legacy thermal MSF/MED cogeneration (10–15 kWh_eq/m³, 3–6 kg CO₂/m³) against modern PV-coupled SWRO with isobaric energy recovery devices (>95% hydraulic recovery).',
        'Evaluated dynamic load-following (40–100% constant concentrate flow) paired with hybrid storage (BESS, coastal pumped-hydro, aquifer recharge) and Zero Liquid Discharge (ZLD) brine mining.',
        'Analyzed strategic vulnerability of centralized coastal megaplants and proposed decentralized modular micro-plants as a hydro-diplomacy lever.'
      ],
      figure: 'assets/shs-desalination-infographic.jpg',
      figureChart: false,
      caption: 'FIG. 02 — Final project infographic delivered alongside the LaTeX IEEE technical report.'
    },
    fr: {
      title: 'Dessalement renouvelable & Géopolitique de l’eau',
      lead: 'Analyse thermodynamique, économique et géostratégique de la transition du dessalement au Moyen-Orient : passage des centrales thermiques fossiles vers l’osmose inverse solaire décentralisée (PV-SWRO).',
      specs: [
        { label: 'GAIN ÉNERGÉTIQUE', value: '10–15 → 2,8 kWh/m³' },
        { label: 'COÛT UNITAIRE', value: '0,45–0,60 $/m³' },
        { label: 'BILAN CARBONE', value: '−90 % CO₂' }
      ],
      bullets: [
        'Comparaison quantitative entre la filière thermique MSF/MED (10–15 kWh_eq/m³, 3–6 kg CO₂/m³) et le PV-SWRO avec récupérateurs d’énergie isobares (>95 % de récupération hydraulique).',
        'Étude du suivi de charge dynamique (40–100 %), du stockage hybride multi-temporel (BESS, STEP côtières, recharge d’aquifères) et de la valorisation minérale ZLD des saumures.',
        'Analyse de la vulnérabilité tactique des mégasites côtiers et du potentiel géopolitique d’un maillage décentralisé modulaire.'
      ],
      figure: 'assets/shs-desalination-infographic.jpg',
      figureChart: false,
      caption: 'FIG. 02 — Infographie finale réalisée pour le projet SHS EPFL (accompagnée du rapport LaTeX).'
    }
  },

  'athletic-os': {
    code: 'PERSONAL // TELEMETRY & DATA ENGINEERING',
    en: {
      title: 'ATHLETIC.OS — Triathlon Telemetry Hub',
      lead: 'Personal full-carbon web & mobile PWA engineered to turn raw Garmin biometric and activity data into actionable daily training adaptation for the Cannes L-Distance Triathlon.',
      specs: [
        { label: 'DATA PIPELINE', value: 'Python + Garmin API' },
        { label: 'PARSING', value: 'Binary .FIT Laps' },
        { label: 'DEPLOYMENT', value: 'GitHub Actions + PWA' }
      ],
      bullets: [
        'Automated synchronization of Garmin sleep, HRV, training readiness, heart-rate reserve (%HRR) zones, and GPS tracks.',
        'Custom .FIT file parser isolating pool swim intervals from warm-up/cool-down sets for accurate pace telemetry.',
        'Adaptive planning engine balancing high-volume triathlon preparation with EPFL exam and project schedules.'
      ],
      figure: null
    },
    fr: {
      title: 'ATHLETIC.OS — Hub de Télémétrie Triathlon',
      lead: 'Application web/mobile PWA au design carbone développée pour transformer les données biométriques Garmin en pilotage d’entraînement adaptatif vers le Triathlon L de Cannes.',
      specs: [
        { label: 'PIPELINE DATA', value: 'Python + Garmin API' },
        { label: 'ANALYSE', value: 'Laps binaires .FIT' },
        { label: 'DÉPLOIEMENT', value: 'GitHub Actions + PWA' }
      ],
      bullets: [
        'Synchronisation automatique du sommeil, de la VFC, de la préparation à l’entraînement, des zones %FCR et des traces GPS.',
        'Parseur dédié aux fichiers .FIT permettant d’isoler automatiquement les blocs de natation en piscine 25 m.',
        'Moteur d’adaptation conciliant la charge triathlon avec les périodes de projets et d’examens à l’EPFL.'
      ],
      figure: null
    }
  },

  'hydrofoil-study': {
    code: 'RESEARCH TEMPLATE // FLUID DYNAMICS',
    en: {
      title: 'Hydrofoil Profile & Fluid Analysis',
      lead: 'Structured portfolio slot prepared for upcoming numerical aerodynamics/hydrodynamics studies bridging EPFL coursework with wingfoil and AC75 racing hydrofoil design.',
      specs: [
        { label: 'PLANNED TOOLS', value: 'MATLAB / XFOIL / CFD' },
        { label: 'FOCUS', value: 'Lift/Drag & Cavitation' },
        { label: 'STATUS', value: 'Template Ready' }
      ],
      bullets: [
        'Parametric 2D hydrofoil section evaluation: pressure distribution (Cp), lift-to-drag polars, and stall/cavitation inception envelopes.',
        '3D lifting-line and spanwise load distribution modeling for high-aspect-ratio wingfoil front wings.',
        'Direct correlation between numerical predictions and on-water wingfoil ride feel.'
      ],
      figure: null
    },
    fr: {
      title: 'Profil d’Hydrofoil & Analyse Fluide',
      lead: 'Emplacement structuré prêt à accueillir les prochaines études numériques en mécanique des fluides, à l’interface entre le cursus EPFL, le wingfoil et les hydrofoils de course type AC75.',
      specs: [
        { label: 'OUTILS VISÉS', value: 'MATLAB / XFOIL / CFD' },
        { label: 'AXES', value: 'Polaires & Cavitation' },
        { label: 'STATUT', value: 'Modèle prêt' }
      ],
      bullets: [
        'Analyse paramétrique de profils 2D : distribution de pression (Cp), polaires portance/traînée et marges d’apparition de la cavitation.',
        'Modélisation 3D de la répartition de portance en envergure sur des ailes avant de wingfoil à fort allongement.',
        'Corrélation directe entre simulations numériques et ressenti dynamique sur l’eau.'
      ],
      figure: null
    }
  }
};

/* =========================================================
   STATE & INIT
   ========================================================= */
let currentLang = localStorage.getItem('vb_lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('vb_lang', lang);
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-opt').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'fr' : 'en');
}

/* =========================================================
   INTERACTIVE HYDROFOIL TELEMETRY
   ========================================================= */
function initFoilInteraction() {
  const viewport = document.getElementById('foilViewport');
  const foilGroup = document.getElementById('foilGroup');
  const readout = document.getElementById('foilReadout');
  if (!viewport || !foilGroup || !readout) return;

  viewport.addEventListener('mousemove', (e) => {
    const rect = viewport.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / rect.height; // 0..1
    const aoa = Math.max(-2, Math.min(12, (1 - relY) * 14 - 2));
    const ld = Math.max(8, 30.5 - Math.pow(aoa - 4.5, 2) * 0.42);
    foilGroup.setAttribute('transform', `rotate(${(-aoa).toFixed(1)} 210 120)`);
    readout.textContent = `α = ${aoa.toFixed(1)}° · L/D ${ld.toFixed(1)}`;
  });

  viewport.addEventListener('mouseleave', () => {
    foilGroup.setAttribute('transform', 'rotate(-4 210 120)');
    readout.textContent = 'α = 4.0° · L/D 28.4';
  });
}

/* =========================================================
   PROJECT CASE-STUDY MODAL
   ========================================================= */
function initModal() {
  const modal = document.getElementById('projectModal');
  const modalCode = document.getElementById('modalCode');
  const modalContent = document.getElementById('modalContent');
  const closeBtn = document.getElementById('modalCloseBtn');

  function openModal(projectId) {
    const dossier = PROJECT_DOSSIERS[projectId];
    if (!dossier) return;
    const data = dossier[currentLang] || dossier.en;

    modalCode.textContent = dossier.code;
    modalContent.innerHTML = `
      <h3 class="modal-title" id="modalTitle">${data.title}</h3>
      <p class="modal-lead">${data.lead}</p>
      <div class="modal-specs">
        ${data.specs
          .map(
            (s) => `
          <div class="spec-box">
            <div class="spec-label">${s.label}</div>
            <div class="spec-val">${s.value}</div>
          </div>`
          )
          .join('')}
      </div>
      <ul class="modal-list">
        ${data.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
      ${
        data.figure
          ? `<figure class="modal-figure ${data.figureChart ? 'modal-figure-chart' : ''}">
              <img src="${data.figure}" alt="${data.title}" />
              <figcaption class="modal-caption">${data.caption}</figcaption>
            </figure>`
          : ''
      }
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
   MOBILE MENU & COPY EMAIL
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
        copyBtn.textContent = currentLang === 'fr' ? 'COPIÉ ✓' : 'COPIED ✓';
        setTimeout(() => {
          copyBtn.textContent = TRANSLATIONS[currentLang]['contact.copy'];
        }, 1800);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  document.getElementById('langToggle')?.addEventListener('click', toggleLanguage);
  document.getElementById('langToggleMobile')?.addEventListener('click', toggleLanguage);
}

/* =========================================================
   BOOT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);
  initFoilInteraction();
  initModal();
  initUtilities();
});
