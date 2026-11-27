/* ===================================================================
   Contenu détaillé des pages projet.
   Par défaut il est commun à chaque catégorie (web, mobile, saas, concept).
   Pour personnaliser un projet, ajoute dans data.js un objet `details` sur
   le projet avec les mêmes clés (challenge, approach, outcome, features,
   technical, next), chacune au format { fr: ..., en: ... }.
   =================================================================== */
window.PROJECT_DETAILS = {
    steps: [
        { t: { fr: "Cadrage", en: "Discovery" }, d: { fr: "Comprendre les utilisateurs, les besoins et les contraintes avant d'écrire du code.", en: "Understand users, needs and constraints before writing code." } },
        { t: { fr: "Conception", en: "Design" }, d: { fr: "Parcours, maquettes et composants pensés pour rester simples à utiliser.", en: "Flows, mockups and components designed to stay simple to use." } },
        { t: { fr: "Développement", en: "Build" }, d: { fr: "Code propre et testé, livré par petites étapes pour avancer avec des retours réguliers.", en: "Clean, tested code shipped in small steps to move with regular feedback." } },
        { t: { fr: "Livraison", en: "Delivery" }, d: { fr: "Mise en ligne, mesure de l'usage et améliorations continues.", en: "Release, usage tracking and continuous improvement." } }
    ],
    web: {
        challenge: { fr: "Proposer une interface claire et rapide, utilisable sur n'importe quel écran, même avec une connexion limitée.", en: "Deliver a clear, fast interface that works on any screen, even on a limited connection." },
        approach: { fr: "Une interface responsive construite par composants, avec un design cohérent et un soin particulier pour l'accessibilité et les performances.", en: "A responsive, component-based interface with a consistent design and particular care for accessibility and performance." },
        outcome: { fr: "Un site agréable à parcourir, léger, facile à maintenir et prêt à évoluer avec de nouvelles pages.", en: "A pleasant, lightweight site that is easy to maintain and ready to grow with new pages." },
        features: {
            fr: ["Design responsive du mobile au grand écran", "Navigation fluide et animations discrètes", "Thème clair et sombre", "Bonnes pratiques d'accessibilité", "Chargement rapide des pages et des images", "Contenu facile à mettre à jour"],
            en: ["Responsive design from phone to large screens", "Smooth navigation and subtle animations", "Light and dark themes", "Accessibility best practices", "Fast page and image loading", "Content that is easy to update"]
        },
        technical: {
            fr: ["Architecture en composants réutilisables", "Mise en page avec CSS moderne (grid, flexbox, variables)", "Optimisation des images et du chargement", "Déploiement automatisé à chaque mise à jour"],
            en: ["Architecture built from reusable components", "Layout with modern CSS (grid, flexbox, variables)", "Image and loading optimization", "Automated deployment on every update"]
        },
        next: {
            fr: ["Ajouter de vraies captures et vidéos", "Mesurer l'usage pour guider les améliorations", "Étendre le contenu et les langues"],
            en: ["Add real screenshots and videos", "Track usage to guide improvements", "Extend content and languages"]
        }
    },
    mobile: {
        challenge: { fr: "Offrir une application fluide au quotidien, qui reste utile même avec une connexion instable.", en: "Offer a smooth everyday app that stays useful even on an unstable connection." },
        approach: { fr: "Une approche mobile d'abord : écrans simples, gestes naturels et données conservées localement, puis synchronisées dès que le réseau revient.", en: "A mobile-first approach: simple screens, natural gestures and data kept locally, then synced as soon as the network returns." },
        outcome: { fr: "Une application rapide à prendre en main, fiable hors ligne et pensée pour le contexte d'usage local.", en: "An app that is quick to learn, reliable offline and designed for the local context." },
        features: {
            fr: ["Fonctionnement hors ligne avec synchronisation", "Interface tactile pensée pour une main", "Notifications utiles et discrètes", "Saisie rapide en quelques gestes", "Sauvegarde sécurisée des données", "Thème clair et sombre"],
            en: ["Offline mode with synchronization", "Touch interface designed for one hand", "Useful, discreet notifications", "Fast entry in a few taps", "Secure data backup", "Light and dark themes"]
        },
        technical: {
            fr: ["Stockage local et synchronisation différée", "API sécurisée avec authentification", "Gestion d'état prévisible côté application", "Build Android prêt à installer"],
            en: ["Local storage with deferred synchronization", "Secure API with authentication", "Predictable state management in the app", "Installable Android build"]
        },
        next: {
            fr: ["Publier sur les stores", "Ajouter des statistiques et des rappels", "Tester auprès de vrais utilisateurs"],
            en: ["Publish to the app stores", "Add statistics and reminders", "Test with real users"]
        }
    },
    saas: {
        challenge: { fr: "Servir plusieurs organisations sur une même plateforme, avec des rôles, des données et des règles métier bien séparés.", en: "Serve several organizations on one platform, with roles, data and business rules kept clearly separated." },
        approach: { fr: "Une architecture modulaire où chaque fonctionnalité est un module indépendant, avec une gestion fine des droits et une interface cohérente d'un module à l'autre.", en: "A modular architecture where each feature is an independent module, with fine-grained permissions and a consistent interface across modules." },
        outcome: { fr: "Une plateforme robuste, évolutive et agréable à utiliser, où l'ajout d'un nouveau module reste simple.", en: "A robust, scalable and pleasant platform where adding a new module stays simple." },
        features: {
            fr: ["Multi-organisations avec données isolées", "Rôles et permissions détaillés", "Formulaires et tableaux de bord clairs", "Recherche, filtres et exports", "Suivi des actions et historique", "Interface adaptée aux gros volumes de données"],
            en: ["Multi-organization with isolated data", "Detailed roles and permissions", "Clear forms and dashboards", "Search, filters and exports", "Action tracking and history", "Interface built for large data volumes"]
        },
        technical: {
            fr: ["Micro-frontends et modules indépendants", "Typage strict pour limiter les erreurs", "Composants partagés et design system", "Intégration continue et revue de code"],
            en: ["Micro-frontends and independent modules", "Strict typing to limit errors", "Shared components and design system", "Continuous integration and code review"]
        },
        next: {
            fr: ["Nouveaux modules métier", "Tableaux de bord plus avancés", "Amélioration continue des performances"],
            en: ["New business modules", "More advanced dashboards", "Ongoing performance improvements"]
        }
    },
    concept: {
        challenge: { fr: "Transformer une idée encore floue en un produit clair, avec un périmètre réaliste et une base technique solide.", en: "Turn a still-fuzzy idea into a clear product with a realistic scope and a solid technical base." },
        approach: { fr: "Un cahier des charges structuré : parcours utilisateurs, modèle de données, architecture et priorités, pour pouvoir passer vite à la construction.", en: "A structured specification: user flows, data model, architecture and priorities, so building can start quickly." },
        outcome: { fr: "Un concept documenté et prêt à être prototypé, avec une feuille de route claire pour les premières versions.", en: "A documented concept ready to be prototyped, with a clear roadmap for the first versions." }, 
        features: {
            fr: ["Parcours utilisateurs détaillés", "Modèle de données et API pensés en amont", "Gestion des rôles et des accès", "Périmètre découpé en versions", "Prise en compte du contexte africain", "Architecture prête à évoluer"],
            en: ["Detailed user journeys", "Data model and API designed upfront", "Role and access management", "Scope split into versions", "African context taken into account", "Architecture ready to grow"]
        },
        technical: {
            fr: ["Architecture en services bien découpés", "API documentée et versionnée", "Choix techniques justifiés et réversibles", "Plan de tests et de déploiement"],
            en: ["Architecture split into well-defined services", "Documented, versioned API", "Technical choices that are justified and reversible", "Testing and deployment plan"]
        },
        next: {
            fr: ["Prototype cliquable", "Première version fonctionnelle", "Retours d'utilisateurs pilotes"],
            en: ["Clickable prototype", "First working version", "Feedback from pilot users"]
        }
    }
};
