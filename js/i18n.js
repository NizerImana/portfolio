/* ===================================================================
   Traductions FR / EN et gestion de la langue
   Usage dans le HTML :
     data-i18n="cle"                 remplace le texte
     data-i18n-html="cle"            remplace le HTML (textes statiques de confiance)
     data-i18n-attr="aria-label:cle" remplace des attributs (séparés par ;)
   =================================================================== */
(function () {
    'use strict';

    var dict = {
        fr: {
            'meta.title': 'Théoneste Nizerimana | Ingénieur logiciel',
            'meta.desc': 'Portfolio de Théoneste Nizerimana, ingénieur logiciel à Bujumbura (Burundi), spécialisé en frontend et mobile. React, TypeScript, Flutter, architecture SaaS, cofondateur de Kesho Innovation Center.',
            'skip': 'Aller au contenu principal',

            'nav.home': 'Accueil',
            'nav.about': 'À propos',
            'nav.services': 'Expertise',
            'nav.portfolio': 'Portfolio',
            'nav.community': 'Communauté',
            'nav.vision': 'Vision',
            'nav.contact': 'Contact',
            'nav.menu': 'Ouvrir ou fermer le menu',
            'nav.main': 'Navigation principale',
            'logo.aria': 'Retour à l\'accueil',

            'home.available': 'Ouvert aux opportunités',
            'home.hello': 'Bonjour, je suis',
            'home.im': 'Je suis',
            'home.role.sr': 'Ingénieur logiciel, frontend et mobile',
            'home.lead': 'Ingénieur logiciel, je conçois et je construis des interfaces web, des applications mobiles et des plateformes SaaS fiables, rapides et accessibles. Je travaille chez Asyst Resources, je cofonde Kesho Innovation Center et je développe des produits pour les marchés africains.',
            'home.cta.projects': 'Voir mes projets',
            'home.cta.contact': 'Me contacter',
            'home.img.alt': 'Portrait de Théoneste Nizerimana',
            'home.socials': 'Réseaux et contact',
            'visitors.label': 'visites',
            'visitors.one': 'visite',

            'about.title': 'À propos',
            'about.heading': 'Je suis Théoneste Nizerimana, <span>ingénieur logiciel</span>',
            'about.p1': 'Je suis ingénieur logiciel, frontend et analyste programmeur chez Asyst Resources, à Bujumbura. Je construis l\'interface web d\'ITAS, une plateforme multitenant de gestion fiscale et des recettes pour des institutions publiques.',
            'about.p2': 'Je suis aussi cofondateur de Kesho Innovation Center. Tout a commencé en 2023 par un cercle d\'entraide entre étudiants, et c\'est devenu une entreprise qui forme, accueille des stagiaires et lance des produits. J\'ai aussi organisé les trois éditions de GDG Bujumbura, de 2023 à 2025.',
            'about.p3': 'Mon objectif à long terme : fonder une entreprise technologique centrée sur l\'IA, les systèmes embarqués et l\'infrastructure de données pour les marchés africains.',
            'info.email': 'E-mail',
            'info.phone': 'Téléphone',
            'info.city': 'Ville',
            'info.degree': 'Diplôme',
            'info.degree.value': 'Licence en génie logiciel, avec distinction',
            'info.github': 'GitHub',
            'info.employer': 'Employeur',
            'info.cofounder': 'Cofondateur de',
            'about.cv': 'Télécharger mon CV',
            'about.skills': 'Compétences',
            'about.education': 'Formation',
            'about.experience': 'Expérience',

            'services.title': 'Expertise',

            'portfolio.title': 'Portfolio',
            'portfolio.heading': 'Mes projets',
            'filter.aria': 'Filtrer les projets par catégorie',
            'filter.all': 'Tous',
            'filter.web': 'Web',
            'filter.mobile': 'Mobile',
            'filter.saas': 'SaaS',
            'filter.concept': 'Concepts',
            'portfolio.view': 'Voir le détail',
            'pp.back': 'Retour',
            'tab.settings': 'Réglages',
            'sheet.title': 'Affichage',
            'sheet.close': 'Fermer',
            'sheet.lang': 'Langue',
            'sheet.theme': 'Apparence',
            'sheet.light': 'Clair',
            'sheet.dark': 'Sombre',
            'sheet.accent': 'Couleur d\'accent',

            'pp.gallery': 'Galerie du projet',
            'pp.prev': 'Image précédente',
            'pp.next': 'Image suivante',
            'pp.shot.0': 'Page d\'accueil',
            'pp.shot.1': 'Tableau de bord',
            'pp.shot.2': 'Liste et recherche',
            'pp.shot.3': 'Fiche détaillée',
            'pp.shot.4': 'Statistiques et suivi',
            'pp.about': 'À propos du projet',
            'pp.fact.type': 'Type',
            'pp.fact.role': 'Rôle',
            'pp.fact.roleval': 'Conception et développement',
            'pp.fact.platform': 'Plateforme',
            'pp.plat.web': 'Navigateur, responsive',
            'pp.plat.mobile': 'Mobile (Android)',
            'pp.plat.saas': 'Web, multi-utilisateurs',
            'pp.plat.concept': 'Concept et prototype',
            'pp.story': 'Du défi au résultat',
            'pp.story.challenge': 'Le défi',
            'pp.story.approach': 'L\'approche',
            'pp.story.outcome': 'Le résultat',
            'pp.features': 'Fonctionnalités clés',
            'pp.process': 'Démarche de travail',
            'pp.technical': 'Points techniques',
            'pp.next': 'Prochaines étapes',

            'pp.fact.media': 'Aperçus',
            'pp.fact.mediaval': '5 images, 2 vidéos',
            'pp.videos': 'Vidéos de démonstration',
            'pp.video.0': 'Présentation du produit',
            'pp.video.1': 'Parcours utilisateur',
            'pp.video.note': 'Aperçu simulé, en attendant la vraie vidéo',
            'pp.play': 'Lancer la vidéo',
            'pp.more': 'Autres projets',
            'pp.prevp': 'Projet précédent',
            'pp.nextp': 'Projet suivant',
            'portfolio.demo': 'Aperçu démo',
            'portfolio.empty': 'Aucun projet dans cette catégorie pour le moment.',
            'modal.stack': 'Technologies',
            'modal.demo': 'Voir la démo',
            'modal.repo': 'Code source',
            'modal.nolinks': 'Les liens publics de ce projet seront bientôt disponibles.',

            'community.title': 'Communauté',
            'community.heading': 'Construire avec les autres',
            'community.lead': 'Ce que je fais en dehors du code : partager, former et faire grandir la communauté tech au Burundi.',
            'community.testimonials': 'Témoignages',
            'stat.projects': 'Projets présentés',
            'stat.gdg': 'Éditions de GDG Bujumbura',
            'stat.attendees': 'Participants par édition',
            'stat.months': 'Mois chez Asyst Resources',

            'vision.title': 'Vision',
            'vision.heading': 'Là où je veux aller',
            'vision.lead': 'Je construis aujourd\'hui des produits et une communauté. Demain, je veux fonder une entreprise qui compte pour les marchés africains.',
            'vision.pillars': 'Trois domaines clés',
            'vision.roadmap': 'Mon chemin',

            'contact.title': 'Contact',
            'contact.heading': 'Travaillons ensemble',
            'contact.lead': 'Une opportunité, une collaboration ou une question technique ? Écrivez-moi, je lis chaque message et je réponds dès que possible.',
            'contact.localtime': 'Heure à Bujumbura',
            'contact.whatsapp': 'Écrire sur WhatsApp',
            'contact.copy': 'Copier',
            'contact.copied': 'Copié',
            'contact.langs': 'Langues',
            'contact.langs.value': 'Français, English',
            'contact.tz': 'Fuseau horaire',
            'contact.topics': 'Je vous écris pour',
            'topic.project': 'Un projet à construire ensemble',
            'topic.job': 'Une opportunité d\'emploi',
            'topic.collab': 'Une collaboration',
            'topic.speaking': 'Une invitation à intervenir',
            'topic.other': 'Autre chose',
            'contact.call': 'Appelez-moi',
            'contact.location': 'Localisation',
            'contact.email': 'E-mail',
            'contact.github': 'GitHub',
            'contact.send': 'Envoyez-moi un message',
            'contact.send.sub': 'Je réponds dès que possible.',
            'form.name': 'Nom',
            'form.email': 'E-mail',
            'form.subject': 'Sujet',
            'form.message': 'Message',
            'form.submit': 'Envoyer le message',
            'form.sending': 'Envoi en cours...',
            'form.success': 'Merci, votre message a bien été envoyé.',
            'form.error': 'L\'envoi a échoué. Réessayez ou écrivez-moi directement par e-mail.',
            'form.invalid': 'Merci de remplir tous les champs correctement.',
            'form.preview': 'Aperçu : le formulaire fonctionnera une fois l\'URL Formspree ajoutée dans data.js.',
            'form.mailto': 'Votre messagerie va s\'ouvrir pour finaliser l\'envoi.',
            'footer.rights': 'Tous droits réservés.',

            'switcher.toggle': 'Ouvrir les réglages d\'affichage',
            'switcher.toDark': 'Activer le mode sombre',
            'switcher.toLight': 'Activer le mode clair',
            'switcher.lang': 'Passer le site en anglais',
            'switcher.colors': 'Couleurs du thème',
            'color.red': 'Rouge',
            'color.orange': 'Orange',
            'color.green': 'Vert',
            'color.blue': 'Bleu',
            'color.pink': 'Rose',
            'color.navy': 'Bleu marine',
            'color.sky': 'Bleu ciel',
            'color.teal': 'Turquoise',
            'color.amber': 'Jaune',
            'color.violet': 'Violet'
        },

        en: {
            'meta.title': 'Théoneste Nizerimana | Software engineer',
            'meta.desc': 'Portfolio of Théoneste Nizerimana, software engineer in Bujumbura, Burundi, focused on frontend and mobile. React, TypeScript, Flutter, SaaS architecture, co-founder of Kesho Innovation Center.',
            'skip': 'Skip to main content',

            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.services': 'Expertise',
            'nav.portfolio': 'Portfolio',
            'nav.community': 'Community',
            'nav.vision': 'Vision',
            'nav.contact': 'Contact',
            'nav.menu': 'Open or close the menu',
            'nav.main': 'Main navigation',
            'logo.aria': 'Back to home',

            'home.available': 'Open to opportunities',
            'home.hello': 'Hello, I\'m',
            'home.im': 'I\'m a',
            'home.role.sr': 'Software engineer, frontend and mobile',
            'home.lead': 'I\'m a software engineer. I design and build reliable, fast and accessible web interfaces, mobile apps and SaaS platforms. I work at Asyst Resources, I co-founded Kesho Innovation Center and I build products for African markets.',
            'home.cta.projects': 'See my projects',
            'home.cta.contact': 'Contact me',
            'home.img.alt': 'Portrait of Théoneste Nizerimana',
            'home.socials': 'Social links and contact',
            'visitors.label': 'visits',
            'visitors.one': 'visit',

            'about.title': 'About me',
            'about.heading': 'I\'m Théoneste Nizerimana, <span>software engineer</span>',
            'about.p1': 'I\'m a software engineer and analyst programmer at Asyst Resources in Bujumbura. I build the web interface of ITAS, a multitenant tax and revenue management platform for public institutions.',
            'about.p2': 'I\'m also a co-founder of Kesho Innovation Center. It started in 2023 as a mutual-support circle among students, and it became a company that trains people, hosts interns and launches products. I also helped organize all three editions of GDG Bujumbura, from 2023 to 2025.',
            'about.p3': 'My long-term goal: found a technology company focused on AI, embedded systems and data infrastructure for African markets.',
            'info.email': 'Email',
            'info.phone': 'Phone',
            'info.city': 'City',
            'info.degree': 'Degree',
            'info.degree.value': 'BSc in Software Engineering, with distinction',
            'info.github': 'GitHub',
            'info.employer': 'Employer',
            'info.cofounder': 'Co-founder of',
            'about.cv': 'Download my CV',
            'about.skills': 'Skills',
            'about.education': 'Education',
            'about.experience': 'Experience',

            'services.title': 'Expertise',

            'portfolio.title': 'Portfolio',
            'portfolio.heading': 'My projects',
            'filter.aria': 'Filter projects by category',
            'filter.all': 'All',
            'filter.web': 'Web',
            'filter.mobile': 'Mobile',
            'filter.saas': 'SaaS',
            'filter.concept': 'Concepts',
            'portfolio.view': 'View details',
            'pp.back': 'Back',
            'tab.settings': 'Settings',
            'sheet.title': 'Display',
            'sheet.close': 'Close',
            'sheet.lang': 'Language',
            'sheet.theme': 'Appearance',
            'sheet.light': 'Light',
            'sheet.dark': 'Dark',
            'sheet.accent': 'Accent color',

            'pp.gallery': 'Project gallery',
            'pp.prev': 'Previous image',
            'pp.next': 'Next image',
            'pp.shot.0': 'Home page',
            'pp.shot.1': 'Dashboard',
            'pp.shot.2': 'List and search',
            'pp.shot.3': 'Detail view',
            'pp.shot.4': 'Stats and tracking',
            'pp.about': 'About the project',
            'pp.fact.type': 'Type',
            'pp.fact.role': 'Role',
            'pp.fact.roleval': 'Design and development',
            'pp.fact.platform': 'Platform',
            'pp.plat.web': 'Browser, responsive',
            'pp.plat.mobile': 'Mobile (Android)',
            'pp.plat.saas': 'Web, multi-user',
            'pp.plat.concept': 'Concept and prototype',
            'pp.story': 'From challenge to result',
            'pp.story.challenge': 'The challenge',
            'pp.story.approach': 'The approach',
            'pp.story.outcome': 'The outcome',
            'pp.features': 'Key features',
            'pp.process': 'How I work',
            'pp.technical': 'Technical highlights',
            'pp.next': 'Next steps',

            'pp.fact.media': 'Previews',
            'pp.fact.mediaval': '5 images, 2 videos',
            'pp.videos': 'Demo videos',
            'pp.video.0': 'Product overview',
            'pp.video.1': 'User journey',
            'pp.video.note': 'Simulated preview until the real video is added',
            'pp.play': 'Play video',
            'pp.more': 'More projects',
            'pp.prevp': 'Previous project',
            'pp.nextp': 'Next project',
            'portfolio.demo': 'Demo preview',
            'portfolio.empty': 'No projects in this category yet.',
            'modal.stack': 'Technologies',
            'modal.demo': 'Live demo',
            'modal.repo': 'Source code',
            'modal.nolinks': 'Public links for this project will be available soon.',

            'community.title': 'Community',
            'community.heading': 'Building with others',
            'community.lead': 'What I do beyond code: sharing, training and growing the tech community in Burundi.',
            'community.testimonials': 'Testimonials',
            'stat.projects': 'Featured projects',
            'stat.gdg': 'GDG Bujumbura editions',
            'stat.attendees': 'Attendees per edition',
            'stat.months': 'Months at Asyst Resources',

            'vision.title': 'Vision',
            'vision.heading': 'Where I\'m heading',
            'vision.lead': 'Today I build products and a community. Tomorrow I want to found a company that matters for African markets.',
            'vision.pillars': 'Three key areas',
            'vision.roadmap': 'My path',

            'contact.title': 'Contact',
            'contact.heading': 'Let\'s work together',
            'contact.lead': 'An opportunity, a collaboration or a technical question? Write to me. I read every message and reply as soon as I can.',
            'contact.localtime': 'Local time in Bujumbura',
            'contact.whatsapp': 'Chat on WhatsApp',
            'contact.copy': 'Copy',
            'contact.copied': 'Copied',
            'contact.langs': 'Languages',
            'contact.langs.value': 'Français, English',
            'contact.tz': 'Time zone',
            'contact.topics': 'I\'m writing about',
            'topic.project': 'A project to build together',
            'topic.job': 'A job opportunity',
            'topic.collab': 'A collaboration',
            'topic.speaking': 'A speaking invitation',
            'topic.other': 'Something else',
            'contact.call': 'Call me',
            'contact.location': 'Location',
            'contact.email': 'Email',
            'contact.github': 'GitHub',
            'contact.send': 'Send me a message',
            'contact.send.sub': 'I reply as soon as I can.',
            'form.name': 'Name',
            'form.email': 'Email',
            'form.subject': 'Subject',
            'form.message': 'Message',
            'form.submit': 'Send message',
            'form.sending': 'Sending...',
            'form.success': 'Thank you, your message has been sent.',
            'form.error': 'Sending failed. Please try again or email me directly.',
            'form.invalid': 'Please fill in all fields correctly.',
            'form.preview': 'Preview: the form will work once the Formspree URL is added in data.js.',
            'form.mailto': 'Your email app will open to finish sending.',
            'footer.rights': 'All rights reserved.',

            'switcher.toggle': 'Open display settings',
            'switcher.toDark': 'Switch to dark mode',
            'switcher.toLight': 'Switch to light mode',
            'switcher.lang': 'Switch the site to French',
            'switcher.colors': 'Theme colors',
            'color.red': 'Red',
            'color.orange': 'Orange',
            'color.green': 'Green',
            'color.blue': 'Blue',
            'color.pink': 'Pink',
            'color.navy': 'Navy blue',
            'color.sky': 'Sky blue',
            'color.teal': 'Teal',
            'color.amber': 'Yellow',
            'color.violet': 'Violet'
        }
    };

    var lang = document.documentElement.lang === 'en' ? 'en' : 'fr';

    function t(key) {
        return (dict[lang] && dict[lang][key]) || dict.fr[key] || key;
    }

    /* Choisit la bonne langue dans un objet { fr: "...", en: "..." } */
    function pick(obj) {
        if (!obj) return '';
        if (typeof obj === 'string') return obj;
        return obj[lang] || obj.fr || '';
    }

    function setMeta(selector, attr, value) {
        var el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
    }

    function apply() {
        document.documentElement.lang = lang;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
                var parts = pair.split(':');
                if (parts.length === 2) {
                    el.setAttribute(parts[0].trim(), t(parts[1].trim()));
                }
            });
        });

        document.title = t('meta.title');
        setMeta('meta[name="description"]', 'content', t('meta.desc'));
        setMeta('meta[property="og:title"]', 'content', t('meta.title'));
        setMeta('meta[property="og:description"]', 'content', t('meta.desc'));
        setMeta('meta[name="twitter:title"]', 'content', t('meta.title'));
        setMeta('meta[name="twitter:description"]', 'content', t('meta.desc'));
        setMeta('meta[property="og:locale"]', 'content', lang === 'fr' ? 'fr_FR' : 'en_US');

        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
    }

    function setLang(next, persist) {
        lang = next === 'en' ? 'en' : 'fr';
        if (persist !== false) {
            try { localStorage.setItem('lang', lang); } catch (e) { /* stockage indisponible */ }
        }
        apply();
    }

    window.i18n = {
        t: t,
        pick: pick,
        apply: apply,
        setLang: setLang,
        get lang() { return lang; }
    };
})();
