/* ===================================================================
   Toutes les données modifiables du portfolio sont ici.
   Les textes sont fournis en français (fr) et en anglais (en).
   =================================================================== */
window.SITE = {
    /* ---------- Coordonnées ---------- */
    email: "nitheonesteni@gmail.com",
    phone: "+257 62596292",
    phoneHref: "+25762596292",
    whatsapp: "25762596292",            // Numéro WhatsApp (chiffres seuls, indicatif inclus). Laisse "" pour masquer
    github: "https://github.com/NizerImana",
    // Réseaux sociaux : colle ton URL pour afficher l'icône sur l'accueil (vide = masqué)
    socials: {
        linkedin: "https://www.linkedin.com/in/nizerimana/",
        facebook: "https://www.facebook.com/theoneste.nizerimana.3",
        instagram: "https://www.instagram.com/nizera_imana/",
        x: "",
        youtube: "",
        tiktok: "",
        telegram: "",
        threads: ""
    },
    linkedin: "https://www.linkedin.com/in/nizerimana/",                       // Colle ton URL LinkedIn ici pour afficher l'icône
    cvUrl: "assets/cv.pdf",             // Dépose ton CV dans le dossier assets/

    /* ---------- Formulaire de contact ----------
       Crée un formulaire sur https://formspree.io puis colle l'URL ici,
       par exemple "https://formspree.io/f/abcdwxyz".
       Si ce champ reste vide, le formulaire ouvre ta messagerie (mailto). */
    formEndpoint: "",

    /* ---------- Compteur de visites ----------
       Compte une visite par navigateur et par jour.
       enabled  : false pour masquer le compteur
       endpoint : service de comptage hébergé (API compatible Abacus : /hit/<namespace>/<key> et /get/<namespace>/<key>)
       Dans l'aperçu claude.ai, le compteur utilise la base de données de la page à la place. */
    visitors: {
        enabled: true,
        endpoint: "https://abacus.jasoncameron.dev",
        namespace: "nizerimana-portfolio",
        key: "visits"
    },

    /* ---------- Assistant IA (chatbot + copilote) ----------
       La clé API ne doit JAMAIS être mise ici : tout le monde pourrait la lire et l'utiliser.
       Déploie server/assistant-worker.js (voir ce fichier), puis colle l'URL du Worker dans endpoint.
       Si apiKey est renseignée, le navigateur appelle Groq directement (la clé est alors lisible par tout visiteur).
       Tant qu'il n'y a ni endpoint ni apiKey, l'assistant fonctionne seulement dans l'aperçu claude.ai. */
    assistant: {
        enabled: true,
        endpoint: "",
        apiKey: "",
        model: "openai/gpt-oss-120b"
    },

    /* ---------- Chiffres ---------- */
    startPro: "2025-04-01",             // Début chez Asyst Resources (compteur de mois)
    gdgEditions: 3,                     // Éditions de GDG Bujumbura (2023, 2024, 2025)

    /* ---------- Texte animé du hero ---------- */
    typing: {
        fr: ["Ingénieur logiciel", "Développeur frontend", "Développeur mobile", "Analyste programmeur", "Prompt engineer"],
        en: ["Software engineer", "Frontend developer", "Mobile developer", "Analyst programmer", "Prompt engineer"]
    },

    /* ---------- Services ---------- */
    services: [
        {
            icon: "fa-laptop-code",
            title: { fr: "Développement frontend", en: "Frontend development" },
            text: {
                fr: "Architecture frontend, composants réutilisables, performance et accessibilité avec React, TypeScript et Vue.js.",
                en: "Frontend architecture, reusable components, performance and accessibility with React, TypeScript and Vue.js."
            }
        },
        {
            icon: "fa-mobile-screen-button",
            title: { fr: "Applications mobiles", en: "Mobile applications" },
            text: {
                fr: "Applications Flutter pensées pour le terrain : simples, fluides et capables de fonctionner hors ligne.",
                en: "Flutter apps built for real conditions: simple, smooth and able to work offline."
            }
        },
        {
            icon: "fa-cloud",
            title: { fr: "Plateformes SaaS et API", en: "SaaS platforms and APIs" },
            text: {
                fr: "Produits multitenant et services backend avec NestJS, FastAPI et Django, de la base de données à l'interface.",
                en: "Multitenant products and backend services with NestJS, FastAPI and Django, from the database to the interface."
            }
        },
        {
            icon: "fa-diagram-project",
            title: { fr: "Architecture et conception", en: "Architecture and design" },
            text: {
                fr: "Analyse des besoins, choix d\'architecture et spécifications complètes, prêtes à être implémentées par une équipe ou un agent IA.",
                en: "Requirements analysis, architecture decisions and complete specifications, ready to be implemented by a team or an AI agent."
            }
        },
        {
            icon: "fa-wand-magic-sparkles",
            title: { fr: "Ingénierie de prompts et IA", en: "Prompt engineering and AI" },
            text: {
                fr: "Rédaction et évaluation de prompts pour intégrer l'IA dans des produits, et la vérifier avant de lui faire confiance.",
                en: "Writing and evaluating prompts to bring AI into products, and checking it before trusting it."
            }
        },
        {
            icon: "fa-people-group",
            title: { fr: "Communauté et mentorat", en: "Community and mentoring" },
            text: {
                fr: "Formations, ateliers et événements tech pour la communauté locale, avec Kesho et GDG Bujumbura.",
                en: "Training, workshops and tech events for the local community, with Kesho and GDG Bujumbura."
            }
        }
    ],

    /* ---------- Compétences (badges) ---------- */
    skills: [
        { name: "React", brand: "react" },
        { name: "TypeScript", brand: "typescript" },
        { name: "JavaScript", brand: "javascript" },
        { name: "HTML5", brand: "html5" },
        { name: "CSS3", brand: "css3" },
        { name: "Tailwind CSS", brand: "tailwindcss" },
        { name: "Bootstrap", brand: "bootstrap" },
        { name: "Sass", brand: "sass" },
        { name: "Vue.js", brand: "vuedotjs" },
        { name: "Next.js", brand: "nextdotjs" },
        { name: "Redux", brand: "redux" },
        { name: "Vite", brand: "vite" },
        { name: "Flutter", brand: "flutter" },
        { name: "Dart", brand: "dart" },
        { name: "Android", brand: "android" },
        { name: "Android Studio", brand: "androidstudio" },
        { name: "Node.js", brand: "nodedotjs" },
        { name: "Express", brand: "express" },
        { name: "NestJS", brand: "nestjs" },
        { name: "Python", brand: "python" },
        { name: "FastAPI", brand: "fastapi" },
        { name: "Django", brand: "django" },
        { name: "GraphQL", brand: "graphql" },
        { name: "PostgreSQL", brand: "postgresql" },
        { name: "MySQL", brand: "mysql" },
        { name: "SQLite", brand: "sqlite" },
        { name: "MongoDB", brand: "mongodb" },
        { name: "Redis", brand: "redis" },
        { name: "Firebase", brand: "firebase" },
        { name: "Supabase", brand: "supabase" },
        { name: "Solidity", brand: "solidity" },
        { name: "Ethereum", brand: "ethereum" },
        { name: "Arduino", brand: "arduino" },
        { name: "Raspberry Pi", brand: "raspberrypi" },
        { name: "Docker", brand: "docker" },
        { name: "Nginx", brand: "nginx" },
        { name: "Linux", brand: "linux" },
        { name: "Ubuntu", brand: "ubuntu" },
        { name: "GitHub Actions", brand: "githubactions" },
        { name: "Vercel", brand: "vercel" },
        { name: "Netlify", brand: "netlify" },
        { name: "Git", brand: "git" },
        { name: "GitHub", brand: "github" },
        { name: "npm", brand: "npm" },
        { name: "Postman", brand: "postman" },
        { name: "Jest", brand: "jest" },
        { name: "ESLint", brand: "eslint" },
        { name: "Figma", brand: "figma" },
        { name: "Canva", brand: "canva" },
        { name: "Notion", brand: "notion" },
        { name: "Trello", brand: "trello" },
        { name: "Jira", brand: "jira" },
        { name: "OpenAI", brand: "openai" },
        { name: "TensorFlow", brand: "tensorflow" },
        { name: "Prompt engineering", icon: "fa-solid fa-wand-magic-sparkles" }
    ],

    /* ---------- Formation ---------- */
    education: [
        {
            date: { fr: "2026 - Présent", en: "2026 - Present" },
            title: { fr: "Master en génie logiciel", en: "MSc in Software Engineering" },
            place: "Université des Grands Lacs (UGL)",
            text: {
                fr: "Programme interuniversitaire en génie logiciel.",
                en: "Inter-university programme in software engineering."
            }
        },
        {
            date: { fr: "2022 - 2025", en: "2022 - 2025" },
            title: { fr: "Licence en génie logiciel", en: "BSc in Software Engineering" },
            place: "Bujumbura International University",
            text: {
                fr: "Diplôme obtenu avec distinction (71,27 %).",
                en: "Degree obtained with distinction (71.27%)."
            }
        },
        {
            date: { fr: "2018 - 2021", en: "2018 - 2021" },
            title: { fr: "Certificat de fin d'études post-fondamentales", en: "Post-basic education completion certificate" },
            place: "Lycée Rugari",
            text: {
                fr: "École secondaire.",
                en: "Secondary school."
            }
        }
    ],

    /* ---------- Expérience ---------- */
    experience: [
        {
            date: { fr: "Avril 2025 - Aujourd'hui", en: "April 2025 - Present" },
            title: { fr: "Développeur frontend et analyste programmeur", en: "Frontend developer and analyst programmer" },
            place: "Asyst Resources Ltd, Bujumbura",
            text: {
                fr: "Développement de l'interface web d'ITAS, une plateforme multitenant de gestion fiscale et des recettes pour des institutions publiques.",
                en: "Building the web interface of ITAS, a multitenant tax and revenue management platform for public institutions."
            }
        },
        {
            date: { fr: "2023 - Aujourd'hui", en: "2023 - Present" },
            title: { fr: "Cofondateur", en: "Co-founder" },
            place: "Kesho Innovation Center, Burundi",
            text: {
                fr: "Pôle de technologie et d'innovation né d'un cercle d'entraide entre étudiants. Il forme, accompagne des stagiaires et lance des produits comme Ndondera et KISMS.",
                en: "Technology and innovation hub that grew out of a student mutual-support circle. It trains people, hosts interns and launches products such as Ndondera and KISMS."
            }
        },
        {
            date: { fr: "2023 - 2025", en: "2023 - 2025" },
            title: { fr: "Organisateur bénévole", en: "Volunteer organizer" },
            place: "GDG Bujumbura (Google Developer Group)",
            text: {
                fr: "Organisation des trois éditions de l'événement, au sein d'une équipe d'environ 50 bénévoles.",
                en: "Organizing all three editions of the event, within a team of about 50 volunteers."
            }
        }
    ],

    /* ---------- Projets ----------
       category : "web", "mobile", "saas" ou "concept" (prototype ou projet en conception)
       hue      : couleur de la couverture (0 à 360)
       img      : chemin d'une image de couverture (idéalement .webp), sinon une icône est affichée
       demo/repo: liens publics, laisse vide pour les masquer */
    projects: [
        {
            id: "itas",
            category: "saas",
            hue: 215,
            icon: "fa-landmark",
            img: "",
            title: { fr: "ITAS", en: "ITAS" },
            desc: {
                fr: "Plateforme multitenant de gestion fiscale et des recettes pour des institutions publiques.",
                en: "Multitenant tax and revenue management platform for public institutions."
            },
            long: {
                fr: "ITAS est une plateforme multitenant de gestion fiscale et des recettes, utilisée par des institutions publiques. Je travaille sur son interface web chez Asyst Resources.",
                en: "ITAS is a multitenant tax and revenue management platform used by public institutions. I work on its web interface at Asyst Resources."
            },
            tags: ["React", "TypeScript", "SaaS"],
            demo: "",
            repo: ""
        },
        {
            id: "ndondera",
            category: "web",
            hue: 150,
            icon: "fa-handshake",
            img: "",
            title: { fr: "Ndondera", en: "Ndondera" },
            desc: {
                fr: "Marketplace qui met en relation des clients et des prestataires de services qualifiés.",
                en: "Marketplace connecting clients with qualified service providers."
            },
            long: {
                fr: "Ndondera met en relation des clients et des prestataires qualifiés pour tous les besoins en services, avec un esprit communautaire et une attention portée à l'environnement. Je l'ai développée pour Kesho Innovation Center avec Vue.js et Node.js, et je gère son déploiement automatique avec GitHub Actions.",
                en: "Ndondera connects clients with qualified providers for all kinds of services, with a community spirit and attention to the environment. I built it for Kesho Innovation Center with Vue.js and Node.js, and I handle its automated deployment with GitHub Actions."
            },
            tags: ["Vue.js", "Node.js", "GitHub Actions"],
            demo: "",
            repo: ""
        },
        {
            id: "kisms",
            category: "saas",
            hue: 35,
            icon: "fa-school",
            img: "",
            title: { fr: "KISMS", en: "KISMS" },
            desc: {
                fr: "Plateforme de gestion scolaire lancée par Kesho Innovation Center.",
                en: "School management platform launched by Kesho Innovation Center."
            },
            long: {
                fr: "KISMS est la plateforme de gestion scolaire lancée par Kesho Innovation Center, pensée pour les écoles du pays.",
                en: "KISMS is the school management platform launched by Kesho Innovation Center, designed for schools in the country."
            },
            tags: ["Kesho", "Éducation", "SaaS"],
            demo: "",
            repo: ""
        },
        {
            id: "walletwise",
            category: "mobile",
            hue: 275,
            icon: "fa-wallet",
            img: "",
            title: { fr: "WalletWise", en: "WalletWise" },
            desc: {
                fr: "Application mobile de finances personnelles avec des conseils basés sur l'IA.",
                en: "Personal finance mobile app with AI-based advice."
            },
            long: {
                fr: "WalletWise aide à suivre ses revenus, ses dépenses et son épargne, avec des catégories personnalisables, des tableaux de bord et des conseils basés sur les habitudes de l'utilisateur. Elle existe en kirundi, français, anglais et espagnol, et son APK Android (v1.0.0) est disponible en téléchargement.",
                en: "WalletWise helps track income, expenses and savings, with customizable categories, dashboards and advice based on the user's habits. It comes in Kirundi, French, English and Spanish, and its Android APK (v1.0.0) is available to download."
            },
            tags: ["Mobile", "Android", "IA", "Multilingue"],
            demo: "https://nizerimana.github.io/WalletWiseAPK/",
            repo: ""
        },
        {
            id: "patsab",
            category: "mobile",
            hue: 10,
            icon: "fa-layer-group",
            img: "",
            title: { fr: "PATSAB", en: "PATSAB" },
            desc: {
                fr: "Application de microfinance qui fonctionne hors ligne, réalisée pour AUXFIN Burundi.",
                en: "Offline-first microfinance app built for AUXFIN Burundi."
            },
            long: {
                fr: "PATSAB est une application de microfinance conçue pour fonctionner hors ligne d'abord, afin de rester utilisable là où la connexion est instable. Je l'ai réalisée pour AUXFIN Burundi avec Flutter et Django.",
                en: "PATSAB is a microfinance app designed to work offline first, so it stays usable where connectivity is unreliable. I built it for AUXFIN Burundi with Flutter and Django."
            },
            tags: ["Flutter", "Django", "Offline-first"],
            demo: "",
            repo: ""
        },
        {
            id: "barfly",
            category: "mobile",
            hue: 330,
            icon: "fa-microphone",
            img: "",
            title: { fr: "BarFly", en: "BarFly" },
            desc: {
                fr: "Application de gestion de bar avec reconnaissance audio.",
                en: "Bar management app with audio fingerprinting."
            },
            long: {
                fr: "BarFly est une application de gestion de bar développée avec Flutter et Firebase, qui intègre la reconnaissance audio par empreinte sonore.",
                en: "BarFly is a bar management app built with Flutter and Firebase, featuring audio fingerprinting."
            },
            tags: ["Flutter", "Firebase", "Audio"],
            demo: "",
            repo: ""
        },
        {
            id: "firstfast",
            category: "mobile",
            hue: 55,
            icon: "fa-bolt",
            img: "",
            title: { fr: "FirstFast", en: "FirstFast" },
            desc: {
                fr: "Agrégateur d'actualités propulsé par l'IA, connecté aux réseaux sociaux.",
                en: "AI-powered news aggregator connected to social networks."
            },
            long: {
                fr: "FirstFast rassemble l'actualité dans une application Flutter, avec une couche d'IA et une connexion aux réseaux sociaux par OAuth.",
                en: "FirstFast gathers the news in a Flutter app, with an AI layer and social network sign-in through OAuth."
            },
            tags: ["Flutter", "IA", "OAuth"],
            demo: "",
            repo: ""
        },
        {
            id: "ecole",
            category: "web",
            hue: 190,
            icon: "fa-calendar",
            img: "",
            title: { fr: "Gestion d'école secondaire", en: "Secondary school management" },
            desc: {
                fr: "Application complète pour gérer une école, de la maternelle au post-fondamental.",
                en: "Full application to run a school, from nursery to upper secondary."
            },
            long: {
                fr: "Application de gestion d'une école qui couvre la maternelle, le fondamental et le post-fondamental, avec une API FastAPI et une interface en HTML, CSS et JavaScript. Elle prévoit des fonctions avancées comme les examens, les délibérations, le pointage, la cantine, le mode hors ligne et trois langues (français, anglais, kirundi).",
                en: "School management application covering nursery, fundamental and upper secondary levels, with a FastAPI API and an HTML, CSS and JavaScript interface. It plans advanced features such as exams, deliberations, attendance, canteen, offline mode and three languages (French, English, Kirundi)."
            },
            tags: ["FastAPI", "JavaScript", "PostgreSQL"],
            demo: "",
            repo: ""
        },
        {
            id: "savings",
            category: "web",
            hue: 245,
            icon: "fa-cube",
            img: "",
            title: { fr: "Club d'épargne décentralisé", en: "Decentralized savings club" },
            desc: {
                fr: "Contrat intelligent et interface web pour une épargne collective sur la blockchain.",
                en: "Smart contract and web interface for group savings on the blockchain."
            },
            long: {
                fr: "Un club d'épargne décentralisé, avec un contrat intelligent en Solidity et une interface web en React.",
                en: "A decentralized savings club, with a Solidity smart contract and a React web interface."
            },
            tags: ["Solidity", "React", "Blockchain"],
            demo: "",
            repo: ""
        },
        {
            id: "portfoliohub",
            category: "saas",
            hue: 120,
            icon: "fa-id-card",
            img: "",
            title: { fr: "PortfolioHub", en: "PortfolioHub" },
            desc: {
                fr: "SaaS sans code pour créer son portfolio en ligne.",
                en: "No-code SaaS to build an online portfolio."
            },
            long: {
                fr: "PortfolioHub permet de créer son portfolio en ligne sans écrire de code. Le backend est développé avec NestJS.",
                en: "PortfolioHub lets anyone build an online portfolio without writing code. The backend is built with NestJS."
            },
            tags: ["NestJS", "React", "No-code"],
            demo: "",
            repo: ""
        },
        {
            id: "bar-resto",
            category: "saas",
            hue: 20,
            icon: "fa-server",
            img: "",
            title: { fr: "Gestion de bar et restaurant", en: "Bar and restaurant management" },
            desc: {
                fr: "Une seule base de code pour le web, le bureau et le mobile, avec synchronisation hors ligne.",
                en: "One codebase for web, desktop and mobile, with offline sync."
            },
            long: {
                fr: "Application de gestion de bar et de restaurant disponible sur le web, sur ordinateur (.exe) et sur mobile (.apk). Elle repose sur une PWA React et TypeScript, Tauri pour le bureau, Capacitor pour le mobile, et une synchronisation hors ligne.",
                en: "Bar and restaurant management app available on the web, on desktop (.exe) and on mobile (.apk). It relies on a React and TypeScript PWA, Tauri for desktop, Capacitor for mobile, and offline sync."
            },
            tags: ["React", "Tauri", "Capacitor", "Offline-first"],
            demo: "",
            repo: ""
        },
        {
            id: "vote",
            category: "concept",
            hue: 140,
            icon: "fa-check",
            img: "",
            title: { fr: "Vote électronique", en: "Electronic voting" },
            desc: {
                fr: "Prototype de système national de vote, avec application mobile et web.",
                en: "Prototype of a national voting system, with mobile and web apps."
            },
            long: {
                fr: "Prototype d'un système de vote électronique national : inscription des électeurs, vérification de l'éligibilité, vote et décompte selon les paramètres du scrutin. Backend NestJS et application Flutter pour le mobile et le web, avec une identité visuelle inspirée des couleurs du drapeau du Burundi. C'est un démonstrateur, pas un système prévu pour une élection réelle.",
                en: "Prototype of a national electronic voting system: voter registration, eligibility checks, voting and counting according to each ballot's settings. NestJS backend and a Flutter app for mobile and web, with a visual identity inspired by the colors of the Burundian flag. It is a demonstrator, not a system meant for a real election."
            },
            tags: ["NestJS", "Flutter", "Prototype"],
            demo: "",
            repo: ""
        },
        {
            id: "universite",
            category: "concept",
            hue: 195,
            icon: "fa-graduation-cap",
            img: "",
            title: { fr: "Plateforme universitaire", en: "University platform" },
            desc: {
                fr: "Conception d'une plateforme en microservices pour la gestion universitaire.",
                en: "Design of a microservices platform for university management."
            },
            long: {
                fr: "Conception d'une plateforme universitaire en microservices : étudiants, inscriptions, paiements et résultats. Chaque service a sa propre base PostgreSQL sur Neon, et le frontend React et TypeScript est lui aussi découpé en micro-frontends.",
                en: "Design of a microservices university platform: students, enrollments, payments and results. Each service has its own PostgreSQL database on Neon, and the React and TypeScript frontend is also split into micro-frontends."
            },
            tags: ["FastAPI", "PostgreSQL", "React", "Microservices"],
            demo: "",
            repo: ""
        },
        {
            id: "automarket",
            category: "concept",
            hue: 5,
            icon: "fa-briefcase",
            img: "",
            title: { fr: "AutoMarket", en: "AutoMarket" },
            desc: {
                fr: "Place de marché pour acheter et vendre des véhicules, avec commissions.",
                en: "Marketplace to buy and sell vehicles, with commissions."
            },
            long: {
                fr: "AutoMarket est une place de marché pour acheter et vendre des véhicules, avec une commission sur chaque transaction. Elle est en cours de conception avec React, TypeScript, NestJS et MongoDB, et une forte exigence sur l'expérience utilisateur.",
                en: "AutoMarket is a marketplace to buy and sell vehicles, with a commission on each transaction. It is being designed with React, TypeScript, NestJS and MongoDB, with a strong focus on user experience."
            },
            tags: ["React", "NestJS", "MongoDB"],
            demo: "",
            repo: ""
        }
    ],

    /* ---------- Communauté ---------- */
    community: [
        {
            icon: "fa-lightbulb",
            title: { fr: "Kesho Innovation Center", en: "Kesho Innovation Center" },
            role: { fr: "Cofondateur", en: "Co-founder" },
            period: { fr: "2023 - aujourd'hui", en: "2023 - present" },
            text: {
                fr: "Kesho a commencé en 2023 comme un petit cercle d'entraide entre étudiants qui se dépannaient face à leurs difficultés techniques. Il est devenu une entreprise qui forme, accueille des stagiaires et lance des produits.",
                en: "Kesho started in 2023 as a small mutual-support circle of students helping each other with technical problems. It grew into a company that trains people, hosts interns and launches products."
            },
            points: [
                { fr: "Produits lancés : Ndondera, une marketplace de services, et KISMS, une plateforme de gestion scolaire", en: "Products launched: Ndondera, a services marketplace, and KISMS, a school management platform" },
                { fr: "Formations en informatique, en économie et en robotique", en: "Training in computer science, economics and robotics" },
                { fr: "Stages ouverts aux étudiants", en: "Internships open to students" }
            ]
        },
        {
            icon: "fa-people-group",
            title: { fr: "GDG Bujumbura", en: "GDG Bujumbura" },
            role: { fr: "Organisateur bénévole", en: "Volunteer organizer" },
            period: { fr: "2023 - 2025", en: "2023 - 2025" },
            text: {
                fr: "J'ai rejoint l'équipe en répondant à l'appel à bénévoles, puis j'ai participé aux trois éditions de l'événement.",
                en: "I joined the team by answering the call for volunteers, then took part in all three editions of the event."
            },
            points: [
                { fr: "Une équipe d'environ 50 bénévoles", en: "A team of about 50 volunteers" },
                { fr: "Plus de 300 participants et au moins 10 intervenants à chaque édition", en: "300+ attendees and at least 10 speakers at every edition" },
                { fr: "En 2025, avec un budget serré, nous avons revu le plan de restauration, trouvé des partenaires locaux et expliqué la situation aux participants en toute transparence", en: "In 2025, on a tight budget, we reworked the catering plan, found local partners and explained the situation to attendees openly" },
                { fr: "Un engagement pour attirer plus de filles vers la tech, dont on voit aujourd'hui les résultats", en: "A commitment to bring more girls into tech, with results we can see today" }
            ]
        },
        {
            icon: "fa-microphone",
            title: { fr: "How to Evaluate AI Before You Trust It", en: "How to Evaluate AI Before You Trust It" },
            role: { fr: "Talk proposé à DevFest Bujumbura 2026", en: "Talk proposed to DevFest Bujumbura 2026" },
            period: { fr: "19 décembre 2026", en: "December 19, 2026" },
            badge: { fr: "Proposition soumise", en: "Proposal submitted" },
            text: {
                fr: "Une question simple : comment vérifier qu'une IA est fiable avant de lui confier quelque chose d'important ? Le talk part d'exemples concrets et parle d'évaluation, de modèle juge et de suivi en production.",
                en: "A simple question: how do you check that an AI is reliable before giving it something important? The talk starts from concrete examples and covers evaluation, judge models and monitoring in production."
            },
            points: [
                { fr: "Thème de l'édition : Build, Secure, Scale", en: "Edition theme: Build, Secure, Scale" },
                { fr: "En anglais, niveau intermédiaire, 30 minutes maximum", en: "In English, intermediate level, up to 30 minutes" }
            ]
        }
    ],

    /* ---------- Vision ---------- */
    vision: {
        pillars: [
            {
                icon: "fa-wand-magic-sparkles",
                title: { fr: "Intelligence artificielle", en: "Artificial intelligence" },
                text: {
                    fr: "Des produits qui apprennent des usages locaux, et une IA évaluée sérieusement avant d'être mise entre les mains des utilisateurs.",
                    en: "Products that learn from local usage, and AI that is properly evaluated before it reaches users."
                }
            },
            {
                icon: "fa-microchip",
                title: { fr: "Systèmes embarqués", en: "Embedded systems" },
                text: {
                    fr: "Du matériel et du logiciel qui fonctionnent bien là où la connexion est limitée et les conditions sont exigeantes.",
                    en: "Hardware and software that work well where connectivity is limited and conditions are demanding."
                }
            },
            {
                icon: "fa-database",
                title: { fr: "Infrastructure de données", en: "Data infrastructure" },
                text: {
                    fr: "Des bases solides pour collecter, stocker et exploiter les données des services africains en toute confiance.",
                    en: "Solid foundations to collect, store and use the data of African services with confidence."
                }
            }
        ],
        nexus: {
            title: { fr: "Nexus", en: "Nexus" },
            badge: { fr: "Concept en évolution", en: "Concept in progress" },
            text: {
                fr: "Nexus est l'idée d'une seule super-app SaaS qui réunit plus de 20 secteurs pour les marchés africains. Elle repose sur des micro-frontends et des microservices, et elle est pensée pour grandir sans cesse. À terme, ses données serviront à entraîner des modèles d'IA, de machine learning et de deep learning.",
                en: "Nexus is the idea of a single SaaS super-app that brings together more than 20 sectors for African markets. It relies on micro-frontends and microservices, and it is designed to keep growing. In time, its data will be used to train AI, machine learning and deep learning models."
            },
            tags: ["Micro-frontends", "Microservices", { fr: "20+ secteurs", en: "20+ sectors" }, "IA / ML / DL"]
        },
        roadmap: [
            {
                label: { fr: "Aujourd'hui", en: "Today" },
                text: {
                    fr: "Développeur frontend et analyste programmeur chez Asyst Resources, cofondateur de Kesho et organisateur de la communauté tech.",
                    en: "Frontend developer and analyst programmer at Asyst Resources, co-founder of Kesho and organizer in the tech community."
                }
            },
            {
                label: { fr: "Ensuite", en: "Next" },
                text: {
                    fr: "Terminer le master en génie logiciel, livrer plus de produits SaaS et mobiles, et faire avancer Nexus.",
                    en: "Finish the MSc in software engineering, ship more SaaS and mobile products, and move Nexus forward."
                }
            },
            {
                label: { fr: "Objectif", en: "Goal" },
                text: {
                    fr: "Fonder une entreprise technologique centrée sur l'IA, les systèmes embarqués et l'infrastructure de données pour les marchés africains.",
                    en: "Found a technology company focused on AI, embedded systems and data infrastructure for African markets."
                }
            }
        ]
    },

    /* ---------- Témoignages ----------
       Laisse la liste vide tant que tu n'as pas de vrais témoignages : le bloc reste masqué.
       Exemple :
       { name: "Nom Prénom",
         role: { fr: "Fonction, Organisation", en: "Role, Organization" },
         text: { fr: "Citation...", en: "Quote..." } } */
    testimonials: []
};
