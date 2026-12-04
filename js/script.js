/* ===================================================================
   Script principal : navigation, rendu des données, animations,
   filtre et page de détail des projets, formulaire de contact
   =================================================================== */
(function () {
    'use strict';

    var SITE = window.SITE;
    var I18N = window.i18n;
    if (!SITE || !I18N) return;

    var $ = function (selector, ctx) { return (ctx || document).querySelector(selector); };
    var $$ = function (selector, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(selector)); };
    var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    function esc(value) {
        return String(value).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function delay(i, step) {
        return (i * (step || 0.07)).toFixed(2) + 's';
    }

    /* ===================== navigation entre sections ===================== */
    var aside = $('#aside');
    var navToggler = $('.nav-toggler');
    var navLinks = $$('.aside .nav a');
    var sections = $$('.section[id]');

    function openAside() {
        aside.classList.add('open');
        navToggler.classList.add('open');
        navToggler.setAttribute('aria-expanded', 'true');
    }

    function closeAside() {
        aside.classList.remove('open');
        navToggler.classList.remove('open');
        navToggler.setAttribute('aria-expanded', 'false');
    }

    /* ===================== mobile : une seule page qui défile ===================== */
    var stackedMQ = window.matchMedia ? window.matchMedia('(max-width: 1199px)') : { matches: false };
    var savedScrollY = null;

    function isStacked() {
        return stackedMQ.matches;
    }

    /* rangées de cartes horizontales : téléphones seulement */
    var phoneMQ = window.matchMedia ? window.matchMedia('(max-width: 767px)') : { matches: false };
    function isPhone() {
        return phoneMQ.matches;
    }
    function applyPhone() {
        document.body.classList.toggle('h-mode', isPhone());
    }
    applyPhone();
    if (phoneMQ.addEventListener) phoneMQ.addEventListener('change', applyPhone);

    /* barre d'onglets du bas (téléphones) */
    var tabbar = document.createElement('nav');
    tabbar.className = 'tabbar';
    tabbar.setAttribute('data-i18n-attr', 'aria-label:nav.main');
    tabbar.setAttribute('aria-label', 'Navigation principale');
    ['home', 'about', 'portfolio', 'community', 'contact'].forEach(function (id) {
        var src = $('.aside .nav a[data-section="' + id + '"]');
        if (!src) return;
        var a = src.cloneNode(true);
        a.removeAttribute('aria-current');
        a.classList.remove('active');
        tabbar.appendChild(a);
    });
    var tabSettings = document.createElement('button');
    tabSettings.type = 'button';
    tabSettings.className = 'tab-settings';
    tabSettings.setAttribute('aria-haspopup', 'dialog');
    tabSettings.setAttribute('aria-expanded', 'false');
    tabSettings.innerHTML = '<i class="fa-solid fa-sliders" aria-hidden="true"></i><span data-i18n="tab.settings">Réglages</span>';
    tabSettings.addEventListener('click', function () { toggleSheet(); });
    tabbar.appendChild(tabSettings);
    document.body.appendChild(tabbar);


    /* ===================== feuille de réglages (téléphones) ===================== */
    var sheet = document.createElement('div');
    sheet.className = 'sheet-wrap';
    sheet.hidden = true;
    sheet.innerHTML =
        '<div class="sheet-backdrop" data-sheet-close></div>' +
        '<section class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' +
          '<div class="sheet-grab" aria-hidden="true"></div>' +
          '<header class="sheet-head"><h3 id="sheet-title" data-i18n="sheet.title">Affichage</h3>' +
            '<button type="button" class="sheet-close" data-sheet-close data-i18n-attr="aria-label:sheet.close" aria-label="Fermer"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></header>' +
          '<div class="sheet-group"><span class="sheet-label" data-i18n="sheet.lang">Langue</span>' +
            '<div class="seg" role="group" data-i18n-attr="aria-label:sheet.lang" aria-label="Langue">' +
              '<button type="button" data-set-lang="fr">Français</button><button type="button" data-set-lang="en">English</button></div></div>' +
          '<div class="sheet-group"><span class="sheet-label" data-i18n="sheet.theme">Apparence</span>' +
            '<div class="seg" role="group" data-i18n-attr="aria-label:sheet.theme" aria-label="Apparence">' +
              '<button type="button" data-set-theme="light"><i class="fa-solid fa-sun" aria-hidden="true"></i><span data-i18n="sheet.light">Clair</span></button>' +
              '<button type="button" data-set-theme="dark"><i class="fa-solid fa-moon" aria-hidden="true"></i><span data-i18n="sheet.dark">Sombre</span></button></div></div>' +
          '<div class="sheet-group"><span class="sheet-label" data-i18n="sheet.accent">Couleur d\'accent</span>' +
            '<div class="swatches" role="group" data-i18n-attr="aria-label:sheet.accent" aria-label="Couleur d\'accent"></div>' +
            '<p class="swatch-name" id="swatch-name" aria-live="polite"></p></div>' +
        '</section>';
    document.body.appendChild(sheet);

    var swatchBox = $('.swatches', sheet);
    $$('#style-switcher .colors button').forEach(function (src) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('data-set-color', src.getAttribute('data-color'));
        b.style.background = window.getComputedStyle(src).backgroundColor;
        b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        swatchBox.appendChild(b);
    });

    function syncSheet() {
        var root = document.documentElement;
        var lang = root.lang === 'en' ? 'en' : 'fr';
        var explicit = root.getAttribute('data-theme');
        var dark = explicit ? explicit === 'dark' : !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
        var skin = root.getAttribute('data-skin') || 'color-7';
        $$('[data-set-lang]', sheet).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)); });
        $$('[data-set-theme]', sheet).forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-set-theme') === 'dark') === dark)); });
        $$('[data-set-color]', sheet).forEach(function (b) {
            var on = b.getAttribute('data-set-color') === skin;
            b.setAttribute('aria-pressed', String(on));
            var src = $('#style-switcher .colors [data-color="' + b.getAttribute('data-set-color') + '"]');
            if (src) b.setAttribute('aria-label', src.getAttribute('aria-label') || '');
            if (on) {
                var nm = $('#swatch-name');
                if (nm && src) nm.textContent = src.getAttribute('aria-label') || '';
            }
        });
    }

    var sheetOpener = null;
    function isSheetOpen() { return !sheet.hidden; }

    function openSheet() {
        syncSheet();
        sheet.hidden = false;
        void sheet.offsetWidth;
        sheet.classList.add('open');
        document.documentElement.classList.add('sheet-lock');
        tabSettings.classList.add('on');
        tabSettings.setAttribute('aria-expanded', 'true');
        sheetOpener = document.activeElement;
        var cl = $('.sheet-close', sheet);
        if (cl) cl.focus({ preventScroll: true });
    }

    function closeSheet() {
        if (!isSheetOpen()) return;
        sheet.classList.remove('open');
        document.documentElement.classList.remove('sheet-lock');
        tabSettings.classList.remove('on');
        tabSettings.setAttribute('aria-expanded', 'false');
        setTimeout(function () { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 320);
        if (sheetOpener && sheetOpener.focus) sheetOpener.focus({ preventScroll: true });
    }

    function toggleSheet() {
        if (isSheetOpen() && sheet.classList.contains('open')) closeSheet(); else openSheet();
    }

    sheet.addEventListener('click', function (e) {
        if (e.target.closest('[data-sheet-close]')) { closeSheet(); return; }
        var l = e.target.closest('[data-set-lang]');
        if (l) {
            if (document.documentElement.lang !== l.getAttribute('data-set-lang')) $('#style-switcher .lang-toggle').click();
            return;
        }
        var th = e.target.closest('[data-set-theme]');
        if (th) {
            var wantDark = th.getAttribute('data-set-theme') === 'dark';
            var isDark = document.documentElement.getAttribute('data-theme') === 'dark' ||
                (!document.documentElement.getAttribute('data-theme') && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
            if (wantDark !== isDark) $('#style-switcher .day-night').click();
            return;
        }
        var co = e.target.closest('[data-set-color]');
        if (co) {
            var src = $('#style-switcher .colors [data-color="' + co.getAttribute('data-set-color') + '"]');
            if (src) src.click();
        }
    });

    /* glisser vers le bas pour fermer */
    (function () {
        var panel = $('.sheet', sheet), startY = null, dy = 0;
        function start(e) { if (e.target.closest('.sheet-grab, .sheet-head') && !e.target.closest('button')) { startY = e.touches[0].clientY; dy = 0; panel.style.transition = 'none'; } }
        function move(e) {
            if (startY === null) return;
            dy = Math.max(0, e.touches[0].clientY - startY);
            panel.style.transform = 'translateY(' + dy + 'px)';
        }
        function end() {
            if (startY === null) return;
            panel.style.transition = '';
            panel.style.transform = '';
            if (dy > 70) closeSheet();
            startY = null;
        }
        panel.addEventListener('touchstart', start, { passive: true });
        panel.addEventListener('touchmove', move, { passive: true });
        panel.addEventListener('touchend', end);
        panel.addEventListener('touchcancel', end);
    })();

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isSheetOpen()) closeSheet();
    });

    if ('MutationObserver' in window) {
        new MutationObserver(syncSheet).observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-theme', 'data-skin'] });
    }
    phoneMQ.addEventListener && phoneMQ.addEventListener('change', function () { if (!isPhone()) closeSheet(); });

    function setActiveNav(id) {
        var tabId = id === 'vision' ? 'community' : (id === 'services' ? 'about' : id);
        $$('a', tabbar).forEach(function (a) {
            var on = a.getAttribute('data-section') === tabId;
            a.classList.toggle('active', on);
            if (on) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current');
        });
        navLinks.forEach(function (link) {
            var on = link.getAttribute('data-section') === id;
            link.classList.toggle('active', on);
            if (on) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
    }

    function showStacked(id, opts) {
        var project = document.getElementById('project');
        var onProject = document.body.classList.contains('on-project');
        var target = document.getElementById(id);
        if (id === 'project') {
            if (!onProject) savedScrollY = window.pageYOffset;
            document.body.classList.add('on-project');
            project.classList.add('active');
            project.removeAttribute('inert');
            project.removeAttribute('aria-hidden');
            window.scrollTo(0, 0);
            observeReveals(project, true);
            closeAside();
            return;
        }
        if (onProject) {
            document.body.classList.remove('on-project');
            project.classList.remove('active');
            project.setAttribute('inert', '');
            project.setAttribute('aria-hidden', 'true');
        }
        if (onProject && id === 'portfolio' && savedScrollY !== null) {
            window.scrollTo(0, savedScrollY);
        } else if (id === 'home') {
            window.scrollTo({ top: 0, behavior: reduceMotion.matches || onProject ? 'auto' : 'smooth' });
        } else {
            target.scrollIntoView({ behavior: reduceMotion.matches || onProject ? 'auto' : 'smooth', block: 'start' });
        }
        setActiveNav(id);
        if (opts.updateHash !== false) {
            try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignoré */ }
        }
        closeAside();
    }

    var spyTick = false;
    function spyScroll() {
        if (spyTick || !isStacked() || document.body.classList.contains('on-project')) return;
        spyTick = true;
        requestAnimationFrame(function () {
            spyTick = false;
            var current = 'home';
            sections.forEach(function (sec) {
                if (sec.id === 'project') return;
                if (sec.getBoundingClientRect().top <= 140) current = sec.id;
            });
            setActiveNav(current);
        });
    }
    window.addEventListener('scroll', spyScroll, { passive: true });

    function applyLayout() {
        var stacked = isStacked();
        document.body.classList.toggle('stacked', stacked);
        if (stacked) {
            sections.forEach(function (sec) {
                if (sec.id === 'project') return;
                sec.classList.add('active');
                sec.classList.remove('from-left', 'from-center', 'back-section');
                sec.removeAttribute('inert');
                sec.removeAttribute('aria-hidden');
            });
            observeReveals(document, false);
            spyScroll();
        } else {
            var cur = $('.aside .nav a.active');
            document.body.classList.remove('on-project');
            sections.forEach(function (sec) { sec.classList.remove('active'); });
            showSection(cur ? cur.getAttribute('data-section') : 'home', { force: true, updateHash: false });
        }
    }

    function showSection(id, opts) {
        opts = opts || {};
        var target = document.getElementById(id);
        if (!target || !target.classList.contains('section')) return;
        if (isStacked()) { showStacked(id, opts); return; }

        var previous = $('.section.active');
        if (previous === target && !opts.force) {
            closeAside();
            return;
        }

        sections.forEach(function (s) { s.classList.remove('back-section'); });

        /* Direction : vers un menu situé avant l'actif, la section arrive de la gauche */
        var fromLeft = !!previous && sections.indexOf(target) < sections.indexOf(previous);
        sections.forEach(function (s) { s.classList.remove('from-left', 'from-center'); });
        if (opts.fromCenter) target.classList.add('from-center');
        else if (fromLeft) target.classList.add('from-left');
        if (previous && previous !== target) previous.classList.add('back-section');

        sections.forEach(function (s) {
            var on = s === target;
            s.classList.toggle('active', on);
            if (on) {
                s.removeAttribute('inert');
                s.removeAttribute('aria-hidden');
            } else {
                s.setAttribute('inert', '');
                s.setAttribute('aria-hidden', 'true');
            }
        });

        target.scrollTop = 0;
        document.body.classList.toggle('on-project', id === 'project');

        navLinks.forEach(function (link) {
            var on = link.getAttribute('data-section') === (id === 'project' ? 'portfolio' : id);
            link.classList.toggle('active', on);
            if (on) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });

        observeReveals(target, true);

        if (opts.updateHash !== false) {
            try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignoré */ }
        }

        if (opts.focus) {
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        }

        closeAside();
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest('[data-section]');
        if (!link) return;
        e.preventDefault();
        showSection(link.getAttribute('data-section'), { focus: true });
    });

    window.addEventListener('hashchange', function () {
        var id = window.location.hash.substring(1);
        if (id.indexOf('project-') === 0) { openProject(id.slice(8)); return; }
        if (id && document.getElementById(id) && document.getElementById(id).classList.contains('section')) {
            showSection(id, { updateHash: false });
        }
    });

    navToggler.addEventListener('click', function () {
        if (aside.classList.contains('open')) {
            closeAside();
        } else {
            openAside();
        }
    });

    sections.forEach(function (s) {
        s.addEventListener('click', function () {
            if (aside.classList.contains('open')) closeAside();
        });
    });

    /* ===================== apparition au défilement ===================== */
    var revealObserver = null;

    if ('IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                var sec = el.closest('.section');
                if (sec && !isStacked() && !sec.classList.contains('active')) return;
                el.classList.add('visible');
                revealObserver.unobserve(el);
                if (el.classList.contains('stat')) countUp(el);
            });
        }, { threshold: 0.12 });
    }

    /* force = true : on rejoue l'animation même pour les éléments déjà visibles */
    function observeReveals(scope, force) {
        $$('.reveal', scope).forEach(function (el) {
            if (!revealObserver) {
                el.classList.add('visible');
                if (el.classList.contains('stat') && !el.hasAttribute('data-counted')) countUp(el);
                return;
            }
            if (el.classList.contains('visible') && !force) return;
            revealObserver.unobserve(el);
            el.classList.remove('visible');
            revealObserver.observe(el);
        });
    }

    /* ===================== compteurs ===================== */
    function formatNumber(value, decimals) {
        return value.toLocaleString(I18N.lang === 'fr' ? 'fr-FR' : 'en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    }

    function countUp(el) {
        var out = $('.stat-number', el);
        var target = parseFloat(el.getAttribute('data-value'));
        var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        el.setAttribute('data-counted', 'true');
        if (!out || !isFinite(target)) return;
        if (reduceMotion.matches) {
            out.textContent = formatNumber(target, decimals);
            return;
        }
        var duration = 1400;
        var start = performance.now();
        function tick(now) {
            var p = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            out.textContent = formatNumber(target * eased, decimals);
            if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    function monthsSince(dateString) {
        var start = new Date(dateString);
        var now = new Date();
        var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
        if (now.getDate() < start.getDate()) months -= 1;
        return Math.max(months, 0);
    }

    /* ===================== rendu des données ===================== */
    function renderSiteInfo() {
        function value(key) {
            if (key === 'githubLabel') return (SITE.github || '').replace(/^https?:\/\//, '');
            if (key === 'linkedinLabel') return (SITE.linkedin || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
            return SITE[key] || '';
        }
        $$('[data-site-text]').forEach(function (el) {
            var v = value(el.getAttribute('data-site-text'));
            if (v) el.textContent = v;
        });
        $$('[data-site-href]').forEach(function (el) {
            var key = el.getAttribute('data-site-href');
            var v = SITE[key];
            if (!v) return;
            if (key === 'email') v = 'mailto:' + v;
            if (key === 'phone') v = 'tel:' + (SITE.phoneHref || v);
            if (key === 'whatsapp') v = 'https://wa.me/' + String(v).replace(/\D/g, '');
            el.setAttribute('href', v);
        });
        $$('[data-optional]').forEach(function (row) {
            row.hidden = !SITE[row.getAttribute('data-optional')];
        });
        var year = $('#year');
        if (year) year.textContent = new Date().getFullYear();
    }

    /* Icône de marque en SVG inline (couleur officielle ; les marques très sombres suivent le thème) */
    function brandSvg(slug, colored) {
        var b = window.BRANDS && window.BRANDS[slug];
        if (!b) return '';
        var hex = parseInt(b.h, 16), r = hex >> 16, g = (hex >> 8) & 255, bl = hex & 255;
        var dark = (0.299 * r + 0.587 * g + 0.114 * bl) < 60;
        var cls = 'brand-svg' + (colored && dark ? ' brand-dark' : '');
        var fill = colored && !dark ? ' style="fill:#' + b.h + '"' : '';
        return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + fill +
            '><path d="' + b.p + '"/></svg>';
    }

    function renderSocials() {
        var items = [];
        var S = SITE.socials || {};
        var linkedin = S.linkedin || SITE.linkedin;
        if (SITE.github) items.push({ href: SITE.github, label: 'GitHub', brand: 'github' });
        if (linkedin) items.push({ href: linkedin, label: 'LinkedIn', brand: 'linkedin' });
        if (SITE.whatsapp) items.push({ href: 'https://wa.me/' + String(SITE.whatsapp).replace(/\D/g, ''), label: 'WhatsApp', brand: 'whatsapp' });
        [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['x', 'X'], ['youtube', 'YouTube'],
         ['tiktok', 'TikTok'], ['telegram', 'Telegram'], ['threads', 'Threads']].forEach(function (p) {
            if (S[p[0]]) items.push({ href: S[p[0]], label: p[1], brand: p[0] });
        });
        if (SITE.email) items.push({ href: 'mailto:' + SITE.email, label: 'Email', brand: 'mail', mail: true });
        $$('[data-socials]').forEach(function (list) {
            list.innerHTML = items.map(function (item) {
                var b = item.brand && window.BRANDS && window.BRANDS[item.brand];
                return '<li><a href="' + esc(item.href) + '" aria-label="' + esc(item.label) + '" title="' + esc(item.label) + '"' +
                    (item.mail ? '' : ' target="_blank" rel="noopener noreferrer"') +
                    (b ? ' style="--brand:#' + b.h + '"' : '') + '>' +
                    (b ? brandSvg(item.brand, false) : '<i class="' + esc(item.icon) + '" aria-hidden="true"></i>') +
                    '</a></li>';
            }).join('');
        });
    }

    function renderServices() {
        var list = $('#services-list');
        if (!list) return;
        list.innerHTML = SITE.services.map(function (s, i) {
            return '<div class="service-item padd-15 reveal" style="--d:' + delay(i) + '">' +
                '<div class="service-item-inner">' +
                '<div class="icon"><i class="fa-solid ' + esc(s.icon) + '" aria-hidden="true"></i></div>' +
                '<h3>' + esc(I18N.pick(s.title)) + '</h3>' +
                '<p>' + esc(I18N.pick(s.text)) + '</p>' +
                '</div></div>';
        }).join('');
    }

    function renderSkills() {
        var list = $('#skills-list');
        if (!list) return;
        list.innerHTML = SITE.skills.map(function (s, i) {
            return '<li class="badge reveal" style="--d:' + delay(i, 0.03) + '">' +
                (s.brand ? brandSvg(s.brand, true) : '<i class="' + esc(s.icon) + '" aria-hidden="true"></i>') + esc(s.name) + '</li>';
        }).join('');
    }

    function renderTimeline(selector, items) {
        var box = $(selector);
        if (!box) return;
        box.innerHTML = items.map(function (item, i) {
            var date = I18N.pick(item.date);
            return '<div class="timeline-item reveal" style="--d:' + delay(i, 0.1) + '">' +
                '<div class="circle-dot"></div>' +
                (date ? '<p class="timeline-date"><i class="fa-solid fa-calendar" aria-hidden="true"></i> ' + esc(date) + '</p>' : '') +
                '<h4 class="timeline-title">' + esc(I18N.pick(item.title)) + '</h4>' +
                '<p class="timeline-place">' + esc(item.place) + '</p>' +
                '<p class="timeline-text">' + esc(I18N.pick(item.text)) + '</p>' +
                '</div>';
        }).join('');
    }

    /* ---------- portfolio ---------- */
    var activeFilter = 'all';

    /* ---------- Aperçus de démonstration (en attendant les vraies captures) ----------
       Si p.img est renseigné dans data.js, la vraie image est utilisée à la place. */
    function seeded(str) {
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
        return function () {
            h += 0x6D2B79F5;
            var t = Math.imul(h ^ (h >>> 15), 1 | h);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function demoMockup(p) {
        var rnd = seeded(p.id);
        var hue = p.hue || 215;
        var acc = 'hsl(' + hue + ',72%,48%)';
        var accSoft = 'hsl(' + hue + ',70%,92%)';
        var accDark = 'hsl(' + hue + ',55%,22%)';
        var ink = '#2a2f45', mute = '#c9cfe0', paper = '#ffffff', page = '#f4f6fb';
        var name = String(I18N.pick(p.title));
        if (name.length > 14) name = name.slice(0, 13) + '…';
        var o = [];
        o.push('<svg class="demo-mock" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">');
        o.push('<rect width="640" height="400" fill="hsl(' + hue + ',60%,94%)"/>');
        o.push('<circle cx="560" cy="70" r="150" fill="hsl(' + hue + ',70%,60%)" opacity=".22"/>');
        o.push('<circle cx="70" cy="360" r="130" fill="hsl(' + ((hue + 40) % 360) + ',70%,55%)" opacity=".2"/>');

        if (p.category === 'mobile') {
            [[150, 38, 170, 330, 0], [330, 62, 160, 310, 1]].forEach(function (ph) {
                var x = ph[0], y = ph[1], w = ph[2], h = ph[3], k = ph[4];
                o.push('<rect x="' + (x + 6) + '" y="' + (y + 10) + '" width="' + w + '" height="' + h + '" rx="26" fill="#0b1020" opacity=".18"/>');
                o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="26" fill="#10162b"/>');
                o.push('<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="20" fill="' + page + '"/>');
                o.push('<rect x="' + (x + w / 2 - 22) + '" y="' + (y + 12) + '" width="44" height="9" rx="4.5" fill="#10162b"/>');
                o.push('<rect x="' + (x + 7) + '" y="' + (y + 28) + '" width="' + (w - 14) + '" height="' + (k ? 54 : 72) + '" fill="' + acc + '"/>');
                o.push('<text x="' + (x + 20) + '" y="' + (y + 58) + '" font-family="Poppins,Arial,sans-serif" font-size="14" font-weight="700" fill="#fff">' + esc(name) + '</text>');
                o.push('<rect x="' + (x + 20) + '" y="' + (y + 68) + '" width="' + (60 + rnd() * 40) + '" height="7" rx="3.5" fill="#fff" opacity=".7"/>');
                var top = y + (k ? 92 : 112), n = k ? 4 : 5;
                if (k) {
                    var bw = (w - 52) / 6;
                    for (var b = 0; b < 6; b++) {
                        var bh = 24 + rnd() * 70;
                        o.push('<rect x="' + (x + 20 + b * (bw + 2.4)) + '" y="' + (top + 100 - bh) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + (b === 4 ? acc : accSoft) + '"/>');
                    }
                    top += 112;
                    n = 2;
                }
                for (var r = 0; r < n; r++) {
                    var ry = top + r * 36;
                    o.push('<rect x="' + (x + 16) + '" y="' + ry + '" width="' + (w - 32) + '" height="30" rx="9" fill="' + paper + '"/>');
                    o.push('<circle cx="' + (x + 33) + '" cy="' + (ry + 15) + '" r="8" fill="' + accSoft + '"/>');
                    o.push('<rect x="' + (x + 48) + '" y="' + (ry + 8) + '" width="' + (40 + rnd() * 40) + '" height="6" rx="3" fill="' + ink + '" opacity=".75"/>');
                    o.push('<rect x="' + (x + 48) + '" y="' + (ry + 18) + '" width="' + (28 + rnd() * 30) + '" height="5" rx="2.5" fill="' + mute + '"/>');
                    o.push('<rect x="' + (x + w - 52) + '" y="' + (ry + 11) + '" width="26" height="8" rx="4" fill="' + acc + '" opacity=".85"/>');
                }
                o.push('<rect x="' + (x + 7) + '" y="' + (y + h - 40) + '" width="' + (w - 14) + '" height="33" fill="' + paper + '"/>');
                for (var t = 0; t < 4; t++) {
                    o.push('<circle cx="' + (x + 30 + t * ((w - 60) / 3)) + '" cy="' + (y + h - 23) + '" r="6" fill="' + (t === k ? acc : mute) + '"/>');
                }
            });
        } else {
            var X = 52, Y = 36, W = 536, H = 328;
            o.push('<rect x="' + (X + 5) + '" y="' + (Y + 10) + '" width="' + W + '" height="' + H + '" rx="14" fill="#0b1020" opacity=".16"/>');
            o.push('<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="14" fill="' + paper + '"/>');
            o.push('<path d="M' + X + ' ' + (Y + 14) + 'a14 14 0 0 1 14 -14h' + (W - 28) + 'a14 14 0 0 1 14 14v14h-' + W + 'z" fill="#e9edf6"/>');
            [0, 1, 2].forEach(function (d) { o.push('<circle cx="' + (X + 18 + d * 14) + '" cy="' + (Y + 14) + '" r="4" fill="' + ['#ff6b6b', '#ffd166', '#5bd98b'][d] + '"/>'); });
            o.push('<rect x="' + (X + 74) + '" y="' + (Y + 7) + '" width="220" height="14" rx="7" fill="#fff"/>');
            // barre latérale
            var sx = X, sy = Y + 28, sw = 118, sh = H - 28;
            o.push('<path d="M' + sx + ' ' + sy + 'h' + sw + 'v' + sh + 'h-' + (sw - 14) + 'a14 14 0 0 1 -14 -14z" fill="' + accDark + '"/>');
            o.push('<circle cx="' + (sx + 22) + '" cy="' + (sy + 24) + '" r="9" fill="' + acc + '"/>');
            o.push('<text x="' + (sx + 38) + '" y="' + (sy + 28) + '" font-family="Poppins,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">' + esc(name) + '</text>');
            for (var m = 0; m < 6; m++) {
                var my = sy + 52 + m * 30;
                if (m === 0) o.push('<rect x="' + (sx + 10) + '" y="' + (my - 10) + '" width="' + (sw - 20) + '" height="24" rx="7" fill="' + acc + '"/>');
                o.push('<circle cx="' + (sx + 25) + '" cy="' + (my + 2) + '" r="4.5" fill="#fff" opacity="' + (m === 0 ? 1 : .45) + '"/>');
                o.push('<rect x="' + (sx + 38) + '" y="' + (my - 1) + '" width="' + (36 + rnd() * 26) + '" height="6" rx="3" fill="#fff" opacity="' + (m === 0 ? 1 : .45) + '"/>');
            }
            // contenu
            var cx = X + sw + 16, cw = W - sw - 30, cy = Y + 40;
            o.push('<rect x="' + (X + sw) + '" y="' + sy + '" width="' + (W - sw) + '" height="' + sh + '" fill="' + page + '"/>');
            o.push('<path d="M' + (X + sw) + ' ' + (Y + H - 14) + 'v14h' + (W - sw - 14) + 'a14 14 0 0 0 14 -14v-14z" fill="' + page + '"/>');
            o.push('<rect x="' + cx + '" y="' + cy + '" width="' + (90 + rnd() * 50) + '" height="10" rx="5" fill="' + ink + '" opacity=".8"/>');
            o.push('<circle cx="' + (cx + cw - 12) + '" cy="' + (cy + 5) + '" r="11" fill="' + accSoft + '"/>');
            var cardW = (cw - 20) / 3;
            for (var c = 0; c < 3; c++) {
                var kx = cx + c * (cardW + 10);
                o.push('<rect x="' + kx + '" y="' + (cy + 26) + '" width="' + cardW + '" height="52" rx="10" fill="' + paper + '"/>');
                o.push('<rect x="' + (kx + 10) + '" y="' + (cy + 36) + '" width="' + (28 + rnd() * 20) + '" height="5" rx="2.5" fill="' + mute + '"/>');
                o.push('<rect x="' + (kx + 10) + '" y="' + (cy + 49) + '" width="' + (36 + rnd() * 24) + '" height="12" rx="4" fill="' + (c === 0 ? acc : ink) + '" opacity="' + (c === 0 ? 1 : .8) + '"/>');
                o.push('<rect x="' + (kx + cardW - 30) + '" y="' + (cy + 62) + '" width="20" height="6" rx="3" fill="' + acc + '" opacity=".35"/>');
            }
            var gy = cy + 92, gh = 96, gw = cw * 0.58;
            o.push('<rect x="' + cx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" rx="10" fill="' + paper + '"/>');
            if (rnd() > 0.5) {
                var bars = 9, bw2 = (gw - 28) / bars;
                for (var q = 0; q < bars; q++) {
                    var qh = 18 + rnd() * 58;
                    o.push('<rect x="' + (cx + 14 + q * bw2) + '" y="' + (gy + gh - 12 - qh) + '" width="' + (bw2 - 5) + '" height="' + qh + '" rx="3" fill="' + (q === 6 ? acc : accSoft) + '"/>');
                }
            } else {
                var pts = [], ar = [];
                for (var s = 0; s < 8; s++) { pts.push((cx + 14 + s * ((gw - 28) / 7)).toFixed(1) + ',' + (gy + 16 + rnd() * 56).toFixed(1)); }
                ar = pts.join(' ');
                o.push('<polygon points="' + (cx + 14) + ',' + (gy + gh - 12) + ' ' + ar + ' ' + (cx + gw - 14) + ',' + (gy + gh - 12) + '" fill="' + acc + '" opacity=".14"/>');
                o.push('<polyline points="' + ar + '" fill="none" stroke="' + acc + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>');
            }
            var tx = cx + gw + 10, tw = cw - gw - 10;
            o.push('<rect x="' + tx + '" y="' + gy + '" width="' + tw + '" height="' + gh + '" rx="10" fill="' + paper + '"/>');
            o.push('<circle cx="' + (tx + tw / 2) + '" cy="' + (gy + gh / 2) + '" r="30" fill="none" stroke="' + accSoft + '" stroke-width="12"/>');
            o.push('<circle cx="' + (tx + tw / 2) + '" cy="' + (gy + gh / 2) + '" r="30" fill="none" stroke="' + acc + '" stroke-width="12" stroke-dasharray="' + (60 + rnd() * 80).toFixed(0) + ' 200" transform="rotate(-90 ' + (tx + tw / 2) + ' ' + (gy + gh / 2) + ')"/>');
            for (var rr = 0; rr < 3; rr++) {
                var ty = gy + gh + 10 + rr * 22;
                o.push('<rect x="' + cx + '" y="' + ty + '" width="' + cw + '" height="18" rx="6" fill="' + paper + '"/>');
                o.push('<circle cx="' + (cx + 12) + '" cy="' + (ty + 9) + '" r="4" fill="' + accSoft + '"/>');
                o.push('<rect x="' + (cx + 24) + '" y="' + (ty + 6) + '" width="' + (60 + rnd() * 70) + '" height="5" rx="2.5" fill="' + ink + '" opacity=".6"/>');
                o.push('<rect x="' + (cx + cw - 54) + '" y="' + (ty + 5) + '" width="40" height="8" rx="4" fill="' + acc + '" opacity=".75"/>');
            }
        }
        o.push('<rect x="470" y="372" width="150" height="20" rx="10" fill="#10162b" opacity=".62"/>');
        o.push('<text x="545" y="386" text-anchor="middle" font-family="Poppins,Arial,sans-serif" font-size="10.5" font-weight="500" fill="#fff">' + esc(I18N.t('portfolio.demo')) + '</text>');
        o.push('</svg>');
        return o.join('');
    }

    function projectCover(p) {
        return p.img
            ? '<img src="' + esc(p.img) + '" alt="" loading="lazy" decoding="async" width="640" height="400">'
            : demoMockup(p);
    }

    function renderProjects() {
        var grid = $('#portfolio-grid');
        if (!grid) return;
        grid.innerHTML = SITE.projects.map(function (p, i) {
            var title = I18N.pick(p.title);
            var cover = projectCover(p);
            var tags = p.tags.map(function (tag) { return '<li>' + esc(tag) + '</li>'; }).join('');
            return '<article class="portfolio-item padd-15 reveal" data-category="' + esc(p.category) + '" style="--d:' + delay(i, 0.06) + '">' +
                '<button type="button" class="portfolio-card" data-project="' + esc(p.id) + '">' +
                '<span class="portfolio-cover" style="--h:' + esc(p.hue) + '">' + cover +
                '<span class="portfolio-overlay"><ul class="portfolio-tags">' + tags + '</ul>' +
                '<span class="portfolio-more">' + esc(I18N.t('portfolio.view')) + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></span>' +
                '</span>' +
                '<span class="portfolio-body">' +
                '<span class="portfolio-cat">' + esc(I18N.t('filter.' + p.category)) + '</span>' +
                '<span class="portfolio-title">' + esc(title) + '</span>' +
                '<span class="portfolio-desc">' + esc(I18N.pick(p.desc)) + '</span>' +
                '</span></button></article>';
        }).join('');
        applyFilter(activeFilter, false);
    }

    function applyFilter(filter, animate) {
        activeFilter = filter;
        $$('.filter-btn').forEach(function (btn) {
            var on = btn.getAttribute('data-filter') === filter;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', String(on));
        });
        var shown = 0;
        $$('.portfolio-item').forEach(function (item) {
            var match = filter === 'all' || item.getAttribute('data-category') === filter;
            item.hidden = !match;
            if (match) {
                shown += 1;
                if (animate) {
                    item.classList.add('visible');
                    item.classList.remove('pop');
                    void item.offsetWidth;
                    item.classList.add('pop');
                }
            }
        });
        var empty = $('#portfolio-empty');
        if (empty) empty.hidden = shown > 0;
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (btn) applyFilter(btn.getAttribute('data-filter'), true);
    });

    /* ---------- page de détail d'un projet ----------
       5 captures et 2 vidéos simulées par projet. Pour de vrais médias, renseigner dans data.js :
       images: ["images/p1.webp", ...]  et  videos: [{ src: "videos/demo.mp4", poster: "...", title: {fr, en} }] */
    var ppRoot = $('#pp-root');
    var openProjectId = null;
    var ppShot = 0;
    var ppTimers = [];
    var SHOT_COUNT = 5;

    function shotSvg(p, k) {
        var rnd = seeded(p.id + ':' + k);
        var hue = p.hue || 215;
        var acc = 'hsl(' + hue + ',72%,48%)';
        var accSoft = 'hsl(' + hue + ',70%,92%)';
        var accMid = 'hsl(' + hue + ',65%,76%)';
        var accDark = 'hsl(' + hue + ',55%,22%)';
        var hue2 = (hue + 45) % 360;
        var ink = '#2a2f45', mute = '#d5dae8', page = '#f4f6fb', paper = '#ffffff';
        var name = String(I18N.pick(p.title));
        if (name.length > 18) name = name.slice(0, 17) + '…';
        var o = [];
        var line = function (x, y, w, c, h) { o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h || 7) + '" rx="3.5" fill="' + (c || mute) + '"/>'); };
        o.push('<svg class="demo-mock" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">');
        o.push('<rect width="640" height="400" fill="hsl(' + hue + ',60%,94%)"/>');
        o.push('<circle cx="' + (k % 2 ? 90 : 560) + '" cy="70" r="150" fill="hsl(' + hue + ',70%,60%)" opacity=".2"/>');
        o.push('<circle cx="' + (k % 2 ? 560 : 80) + '" cy="360" r="130" fill="hsl(' + hue2 + ',70%,55%)" opacity=".18"/>');

        if (p.category === 'mobile') {
            for (var j = 0; j < 3; j++) {
                var w = j === 1 ? 170 : 150, h = j === 1 ? 340 : 300;
                var x = 320 - w / 2 + (j - 1) * 190, y = j === 1 ? 30 : 60;
                var t = (k + j * 2) % 5;
                o.push('<rect x="' + (x + 6) + '" y="' + (y + 10) + '" width="' + w + '" height="' + h + '" rx="24" fill="#0b1020" opacity=".18"/>');
                o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="#10162b"/>');
                o.push('<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h - 12) + '" rx="19" fill="' + page + '"/>');
                o.push('<rect x="' + (x + w / 2 - 20) + '" y="' + (y + 11) + '" width="40" height="8" rx="4" fill="#10162b"/>');
                o.push('<rect x="' + (x + 6) + '" y="' + (y + 26) + '" width="' + (w - 12) + '" height="46" fill="' + acc + '"/>');
                o.push('<text x="' + (x + 18) + '" y="' + (y + 54) + '" font-family="Poppins,Arial,sans-serif" font-size="12" font-weight="700" fill="#fff">' + esc(name.slice(0, 14)) + '</text>');
                var top = y + 82, bottom = y + h - 40, i;
                if (t === 0 || t === 3) {
                    for (i = 0; top + i * 46 < bottom - 30; i++) {
                        o.push('<rect x="' + (x + 14) + '" y="' + (top + i * 46) + '" width="' + (w - 28) + '" height="38" rx="9" fill="' + paper + '"/>');
                        o.push('<circle cx="' + (x + 32) + '" cy="' + (top + i * 46 + 19) + '" r="9" fill="' + (i % 2 ? accMid : accSoft) + '"/>');
                        line(x + 48, top + i * 46 + 10, 40 + rnd() * 30, ink, 6);
                        line(x + 48, top + i * 46 + 22, 26 + rnd() * 30);
                    }
                } else if (t === 1 || t === 4) {
                    var bw = (w - 44) / 6;
                    for (i = 0; i < 6; i++) {
                        var bh = 30 + rnd() * 100;
                        o.push('<rect x="' + (x + 16 + i * (bw + 2.4)) + '" y="' + (top + 150 - bh) + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + (i === 3 ? acc : accMid) + '"/>');
                    }
                    line(x + 16, top + 164, w - 60, ink, 6);
                    line(x + 16, top + 178, w - 90);
                } else {
                    o.push('<rect x="' + (x + 14) + '" y="' + top + '" width="' + (w - 28) + '" height="90" rx="12" fill="' + accSoft + '"/>');
                    o.push('<circle cx="' + (x + w / 2) + '" cy="' + (top + 45) + '" r="22" fill="' + acc + '"/>');
                    line(x + 14, top + 104, w - 28, ink, 8);
                    line(x + 14, top + 120, w - 60);
                }
                o.push('<rect x="' + (x + 14) + '" y="' + (y + h - 36) + '" width="' + (w - 28) + '" height="22" rx="11" fill="' + acc + '"/>');
            }
            o.push('</svg>');
            return o.join('');
        }

        /* cadre de navigateur */
        o.push('<rect x="46" y="38" width="560" height="340" rx="14" fill="#0b1020" opacity=".14"/>');
        o.push('<rect x="40" y="30" width="560" height="340" rx="14" fill="' + paper + '"/>');
        o.push('<path d="M40 44a14 14 0 0 1 14-14h532a14 14 0 0 1 14 14v18H40z" fill="#e9edf6"/>');
        ['#ff6b6b', '#ffd166', '#5ee38a'].forEach(function (c, i) { o.push('<circle cx="' + (58 + i * 16) + '" cy="46" r="4.5" fill="' + c + '"/>'); });
        o.push('<rect x="130" y="38" width="300" height="16" rx="8" fill="#fff"/>');
        o.push('<text x="144" y="50" font-family="Poppins,Arial,sans-serif" font-size="9" fill="#7a819c">' + esc(p.id) + '.app</text>');
        var X = 40, Y = 62, W = 560, H = 308, i2;

        if (k === 0) {
            o.push('<rect x="' + X + '" y="' + Y + '" width="' + W + '" height="34" fill="' + paper + '"/>');
            o.push('<circle cx="64" cy="' + (Y + 17) + '" r="8" fill="' + acc + '"/>');
            line(80, Y + 14, 54, ink, 7);
            [330, 380, 430].forEach(function (nx) { line(nx, Y + 14, 34); });
            o.push('<rect x="496" y="' + (Y + 8) + '" width="84" height="20" rx="10" fill="' + acc + '"/>');
            o.push('<text x="64" y="' + (Y + 78) + '" font-family="Poppins,Arial,sans-serif" font-size="24" font-weight="700" fill="' + ink + '">' + esc(name) + '</text>');
            line(64, Y + 92, 230, mute, 8); line(64, Y + 108, 190, mute, 8);
            o.push('<rect x="64" y="' + (Y + 128) + '" width="96" height="26" rx="13" fill="' + acc + '"/>');
            o.push('<rect x="170" y="' + (Y + 128) + '" width="86" height="26" rx="13" fill="' + accSoft + '"/>');
            o.push('<rect x="340" y="' + (Y + 52) + '" width="230" height="124" rx="16" fill="' + accSoft + '"/>');
            o.push('<circle cx="430" cy="' + (Y + 112) + '" r="38" fill="' + acc + '" opacity=".85"/>');
            o.push('<circle cx="500" cy="' + (Y + 90) + '" r="22" fill="hsl(' + hue2 + ',70%,60%)" opacity=".85"/>');
            for (i2 = 0; i2 < 3; i2++) {
                o.push('<rect x="' + (64 + i2 * 172) + '" y="' + (Y + 196) + '" width="158" height="88" rx="12" fill="' + page + '"/>');
                o.push('<rect x="' + (78 + i2 * 172) + '" y="' + (Y + 210) + '" width="26" height="26" rx="8" fill="' + (i2 === 1 ? acc : accMid) + '"/>');
                line(78 + i2 * 172, Y + 248, 80, ink, 7); line(78 + i2 * 172, Y + 262, 110);
            }
        } else if (k === 1) {
            o.push('<rect x="' + X + '" y="' + Y + '" width="104" height="' + H + '" fill="' + accDark + '"/>');
            o.push('<circle cx="64" cy="' + (Y + 22) + '" r="9" fill="' + acc + '"/>');
            for (i2 = 0; i2 < 6; i2++) {
                if (i2 === 1) o.push('<rect x="50" y="' + (Y + 44 + i2 * 26) + '" width="84" height="20" rx="8" fill="#fff" opacity=".16"/>');
                line(60, Y + 50 + i2 * 26, 50 + rnd() * 20, '#fff', 6);
            }
            for (i2 = 0; i2 < 3; i2++) {
                var cx = 160 + i2 * 148;
                o.push('<rect x="' + cx + '" y="' + (Y + 16) + '" width="134" height="62" rx="12" fill="' + page + '"/>');
                line(cx + 12, Y + 28, 50); 
                o.push('<text x="' + (cx + 12) + '" y="' + (Y + 64) + '" font-family="Poppins,Arial,sans-serif" font-size="18" font-weight="700" fill="' + (i2 === 0 ? acc : ink) + '">' + Math.round(120 + rnd() * 880) + '</text>');
            }
            o.push('<rect x="160" y="' + (Y + 92) + '" width="280" height="200" rx="12" fill="' + page + '"/>');
            var bw2 = 24;
            for (i2 = 0; i2 < 8; i2++) {
                var bh2 = 30 + rnd() * 120;
                o.push('<rect x="' + (178 + i2 * 32) + '" y="' + (Y + 276 - bh2) + '" width="' + bw2 + '" height="' + bh2 + '" rx="5" fill="' + (i2 === 5 ? acc : accMid) + '"/>');
            }
            o.push('<rect x="452" y="' + (Y + 92) + '" width="132" height="200" rx="12" fill="' + page + '"/>');
            for (i2 = 0; i2 < 5; i2++) {
                o.push('<circle cx="472" cy="' + (Y + 118 + i2 * 34) + '" r="9" fill="' + (i2 % 2 ? accMid : accSoft) + '"/>');
                line(488, Y + 111 + i2 * 34, 70, ink, 6); line(488, Y + 123 + i2 * 34, 44);
            }
        } else if (k === 2) {
            o.push('<rect x="64" y="' + (Y + 16) + '" width="330" height="26" rx="13" fill="' + page + '"/>');
            line(80, Y + 26, 90);
            o.push('<rect x="404" y="' + (Y + 16) + '" width="70" height="26" rx="13" fill="' + accSoft + '"/>');
            o.push('<rect x="484" y="' + (Y + 16) + '" width="92" height="26" rx="13" fill="' + acc + '"/>');
            for (i2 = 0; i2 < 6; i2++) {
                var ry = Y + 58 + i2 * 40;
                o.push('<rect x="64" y="' + ry + '" width="512" height="34" rx="10" fill="' + (i2 % 2 ? paper : page) + '"/>');
                o.push('<circle cx="86" cy="' + (ry + 17) + '" r="10" fill="' + (i2 % 3 ? accMid : acc) + '"/>');
                line(106, ry + 9, 70 + rnd() * 60, ink, 7); line(106, ry + 21, 40 + rnd() * 50);
                line(330, ry + 14, 60 + rnd() * 30);
                o.push('<rect x="500" y="' + (ry + 8) + '" width="60" height="18" rx="9" fill="' + (i2 % 2 ? accSoft : 'hsl(' + hue2 + ',70%,90%)') + '"/>');
            }
        } else if (k === 3) {
            o.push('<rect x="64" y="' + (Y + 18) + '" width="250" height="220" rx="16" fill="' + accSoft + '"/>');
            o.push('<circle cx="170" cy="' + (Y + 100) + '" r="46" fill="' + acc + '" opacity=".85"/>');
            o.push('<circle cx="236" cy="' + (Y + 150) + '" r="30" fill="hsl(' + hue2 + ',70%,60%)" opacity=".85"/>');
            for (i2 = 0; i2 < 4; i2++) o.push('<rect x="' + (64 + i2 * 64) + '" y="' + (Y + 248) + '" width="54" height="40" rx="8" fill="' + (i2 === 0 ? acc : accMid) + '" opacity="' + (i2 === 0 ? 1 : .7) + '"/>');
            o.push('<text x="340" y="' + (Y + 38) + '" font-family="Poppins,Arial,sans-serif" font-size="18" font-weight="700" fill="' + ink + '">' + esc(name) + '</text>');
            line(340, Y + 52, 190); line(340, Y + 66, 150);
            for (i2 = 0; i2 < 3; i2++) {
                o.push('<rect x="340" y="' + (Y + 90 + i2 * 44) + '" width="236" height="32" rx="9" fill="' + page + '"/>');
                line(352, Y + 102 + i2 * 44, 70 + rnd() * 50, ink, 6);
            }
            o.push('<rect x="340" y="' + (Y + 232) + '" width="236" height="34" rx="17" fill="' + acc + '"/>');
        } else {
            var cxg = 150, cyg = Y + 120, r = 56, circ = 2 * Math.PI * r, off = 0;
            o.push('<circle cx="' + cxg + '" cy="' + cyg + '" r="' + r + '" fill="none" stroke="' + page + '" stroke-width="22"/>');
            [0.42, 0.3, 0.18].forEach(function (f, i) {
                o.push('<circle cx="' + cxg + '" cy="' + cyg + '" r="' + r + '" fill="none" stroke="' + [acc, accMid, 'hsl(' + hue2 + ',70%,60%)'][i] + '" stroke-width="22" stroke-dasharray="' + (circ * f) + ' ' + circ + '" stroke-dashoffset="' + (-off * circ) + '" transform="rotate(-90 ' + cxg + ' ' + cyg + ')"/>');
                off += f;
            });
            [0, 1, 2].forEach(function (i) { o.push('<rect x="96" y="' + (Y + 214 + i * 24) + '" width="12" height="12" rx="3" fill="' + [acc, accMid, 'hsl(' + hue2 + ',70%,60%)'][i] + '"/>'); line(116, Y + 216 + i * 24, 70 + i * 14, ink, 6); });
            o.push('<rect x="260" y="' + (Y + 18) + '" width="316" height="268" rx="14" fill="' + page + '"/>');
            var pts = [], d = '';
            for (i2 = 0; i2 < 9; i2++) { pts.push([282 + i2 * 36, Y + 250 - (30 + rnd() * 150)]); }
            pts.forEach(function (pt, i) { d += (i ? 'L' : 'M') + pt[0].toFixed(0) + ' ' + pt[1].toFixed(0); });
            o.push('<path d="' + d + 'L' + pts[pts.length - 1][0] + ' ' + (Y + 262) + 'L282 ' + (Y + 262) + 'Z" fill="' + acc + '" opacity=".14"/>');
            o.push('<path d="' + d + '" fill="none" stroke="' + acc + '" stroke-width="3" stroke-linejoin="round"/>');
            pts.forEach(function (pt) { o.push('<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3.5" fill="#fff" stroke="' + acc + '" stroke-width="2"/>'); });
        }
        o.push('</svg>');
        return o.join('');
    }

    function shotMarkup(p, k) {
        if (p.images && p.images[k]) {
            return '<img src="' + esc(p.images[k]) + '" alt="" decoding="async">';
        }
        return shotSvg(p, k);
    }

    function fmtTime(s) {
        s = Math.max(0, Math.round(s));
        return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    }

    var VIDEO_LEN = [48, 72];

    function videoMarkup(p, i) {
        var v = (p.videos && p.videos[i]) || {};
        var title = v.title ? I18N.pick(v.title) : I18N.t('pp.video.' + i);
        var inner;
        if (v.src) {
            inner = '<video class="pp-real" controls preload="metadata"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' src="' + esc(v.src) + '"></video>';
        } else {
            inner = '<div class="pp-poster" data-video="' + i + '">' + shotSvg(p, i === 0 ? 0 : 3) +
                '<span class="pp-scan" aria-hidden="true"></span><span class="pp-cursor" aria-hidden="true"></span>' +
                '<button type="button" class="pp-play" data-play="' + i + '" aria-label="' + esc(I18N.t('pp.play')) + ' : ' + esc(title) + '"><i class="fa-solid fa-play" aria-hidden="true"></i></button>' +
                '<div class="pp-controls"><span class="pp-time">0:00</span><span class="pp-top"><span class="pp-bar-fill"></span></span><span class="pp-time-total">' + fmtTime(VIDEO_LEN[i]) + '</span></div>' +
                '</div>';
        }
        return '<figure class="pp-video">' + inner + '<figcaption><strong>' + esc(title) + '</strong><span>' + esc(I18N.t('pp.video.note')) + '</span></figcaption></figure>';
    }

    function stopVideos() {
        ppTimers.forEach(function (t) { clearInterval(t); });
        ppTimers = [];
        $$('.pp-poster.playing', ppRoot).forEach(function (el) {
            el.classList.remove('playing');
            var b = $('.pp-play i', el);
            if (b) b.className = 'fa-solid fa-play';
        });
    }

    function toggleVideo(i) {
        var box = $('.pp-poster[data-video="' + i + '"]', ppRoot);
        if (!box) return;
        var playing = box.classList.contains('playing');
        stopVideos();
        if (playing) return;
        box.classList.add('playing');
        $('.pp-play i', box).className = 'fa-solid fa-pause';
        var fill = $('.pp-bar-fill', box), time = $('.pp-time', box);
        var t0 = parseFloat(box.getAttribute('data-t') || '0');
        var len = VIDEO_LEN[i];
        var start = Date.now() - t0 * 1000;
        ppTimers.push(setInterval(function () {
            var t = (Date.now() - start) / 1000;
            if (t >= len) { box.setAttribute('data-t', '0'); fill.style.width = '0%'; time.textContent = '0:00'; stopVideos(); return; }
            box.setAttribute('data-t', t);
            fill.style.width = (t / len * 100).toFixed(1) + '%';
            time.textContent = fmtTime(t);
        }, 200));
    }

    function setShot(k) {
        ppShot = (k + SHOT_COUNT) % SHOT_COUNT;
        var p = currentProject();
        if (!p) return;
        $('#pp-stage-img', ppRoot).innerHTML = shotMarkup(p, ppShot);
        $('#pp-count', ppRoot).textContent = (ppShot + 1) + ' / ' + SHOT_COUNT;
        $('#pp-caption', ppRoot).textContent = I18N.t('pp.shot.' + ppShot);
        $$('.pp-thumb', ppRoot).forEach(function (t, i) {
            t.classList.toggle('on', i === ppShot);
            t.setAttribute('aria-current', i === ppShot ? 'true' : 'false');
        });
    }

    function currentProject() {
        return SITE.projects.filter(function (x) { return x.id === openProjectId; })[0];
    }

    function detailsFor(p) {
        var base = (window.PROJECT_DETAILS && window.PROJECT_DETAILS[p.category]) || window.PROJECT_DETAILS.web;
        var own = p.details || {};
        var get = function (k) { return own[k] || base[k]; };
        return { get: get };
    }

    function listFor(v) {
        return Array.isArray(v) ? v : I18N.pick(v);
    }

    function extraHtml(p) {
        var d = detailsFor(p), tech = p.tags.slice(0, 4).join(', ');
        var story = [['challenge', 'fa-flag'], ['approach', 'fa-lightbulb'], ['outcome', 'fa-circle-check']].map(function (x, i) {
            return '<article class="pp-card"><span class="pp-num">0' + (i + 1) + '</span><h4>' + esc(I18N.t('pp.story.' + x[0])) + '</h4><p>' + esc(I18N.pick(d.get(x[0]))) + '</p></article>';
        }).join('');
        var feats = listFor(d.get('features')).map(function (f) {
            return '<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>' + esc(f) + '</span></li>';
        }).join('');
        return '<section class="pp-block"><h3>' + esc(I18N.t('pp.story')) + '</h3><div class="pp-story">' + story + '</div></section>' +
            '<section class="pp-block"><h3>' + esc(I18N.t('pp.features')) + '</h3><ul class="pp-features">' + feats + '</ul></section>';
    }

    function processHtml() {
        var steps = window.PROJECT_DETAILS.steps.map(function (s, i) {
            return '<li><span class="pp-step-n">' + (i + 1) + '</span><h4>' + esc(I18N.pick(s.t)) + '</h4><p>' + esc(I18N.pick(s.d)) + '</p></li>';
        }).join('');
        return '<section class="pp-block"><h3>' + esc(I18N.t('pp.process')) + '</h3><ol class="pp-steps">' + steps + '</ol></section>';
    }

    function techHtml(p) {
        var d = detailsFor(p);
        var li = function (arr) { return listFor(arr).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };
        return '<section class="pp-block pp-two"><div><h3>' + esc(I18N.t('pp.technical')) + '</h3><ul class="pp-bullets">' + li(d.get('technical')) + '</ul></div>' +
            '<div><h3>' + esc(I18N.t('pp.next')) + '</h3><ul class="pp-bullets">' + li(d.get('next')) + '</ul></div></section>';
    }

    function fillProjectPage(p) {
        var idx = SITE.projects.indexOf(p);
        var prev = SITE.projects[(idx - 1 + SITE.projects.length) % SITE.projects.length];
        var next = SITE.projects[(idx + 1) % SITE.projects.length];
        var tags = p.tags.map(function (tag) { return '<li>' + esc(tag) + '</li>'; }).join('');
        var links = '';
        if (p.demo) links += '<a class="btn" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> ' + esc(I18N.t('modal.demo')) + '</a>';
        if (p.repo) links += '<a class="btn btn-outline" href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github" aria-hidden="true"></i> ' + esc(I18N.t('modal.repo')) + '</a>';
        if (!links) links = '<span class="pp-nolinks"><i class="fa-solid fa-clock" aria-hidden="true"></i> ' + esc(I18N.t('modal.nolinks')) + '</span>';

        var thumbs = '';
        for (var k = 0; k < SHOT_COUNT; k++) {
            thumbs += '<button type="button" class="pp-thumb" data-shot="' + k + '" aria-label="' + esc(I18N.t('pp.shot.' + k)) + '">' + shotMarkup(p, k) + '</button>';
        }

        var techs = p.tags.map(function (tag) {
            var sk = SITE.skills.filter(function (x) { return x.name.toLowerCase() === String(tag).toLowerCase(); })[0];
            var ic = sk && sk.brand ? brandSvg(sk.brand, true) : '<i class="fa-solid fa-code" aria-hidden="true"></i>';
            return '<li><span class="pp-tech-ic">' + ic + '</span>' + esc(tag) + '</li>';
        }).join('');

        ppRoot.style.setProperty('--h', p.hue);
        ppRoot.innerHTML =
            '<header class="pp-hero">' +
              '<div class="pp-titlerow"><h2 id="pp-title">' + esc(I18N.pick(p.title)) + '</h2>' +
                '<button type="button" class="pp-back" id="pp-back" aria-label="' + esc(I18N.t('pp.back')) + '"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i><span class="pp-back-tx">' + esc(I18N.t('pp.back')) + '</span></button></div>' +
              '<p class="pp-lead">' + esc(I18N.pick(p.desc)) + '</p>' +
              '<div class="pp-actions">' + links + '</div>' +
              '<dl class="pp-meta">' +
                '<div><dt>' + esc(I18N.t('pp.fact.type')) + '</dt><dd>' + esc(I18N.t('filter.' + p.category)) + '</dd></div>' +
                '<div><dt>' + esc(I18N.t('pp.fact.platform')) + '</dt><dd>' + esc(I18N.t('pp.plat.' + p.category)) + '</dd></div>' +
                '<div><dt>' + esc(I18N.t('pp.fact.role')) + '</dt><dd>' + esc(I18N.t('pp.fact.roleval')) + '</dd></div>' +
                '<div><dt>' + esc(I18N.t('pp.fact.media')) + '</dt><dd>' + esc(I18N.t('pp.fact.mediaval')) + '</dd></div>' +
              '</dl>' +
            '</header>' +
            '<div class="pp-gallery" aria-label="' + esc(I18N.t('pp.gallery')) + '">' +
              '<div class="pp-stage"><div id="pp-stage-img" class="pp-stage-img"></div>' +
                '<button type="button" class="pp-nav pp-prev" id="pp-prev" aria-label="' + esc(I18N.t('pp.prev')) + '"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>' +
                '<button type="button" class="pp-nav pp-next" id="pp-next" aria-label="' + esc(I18N.t('pp.next')) + '"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>' +
                '<span class="pp-count" id="pp-count"></span>' +
              '</div>' +
              '<p class="pp-caption" id="pp-caption" aria-live="polite"></p>' +
              '<div class="pp-thumbs">' + thumbs + '</div>' +
            '</div>' +
            '<div class="pp-cols">' +
              '<div class="pp-about"><h3>' + esc(I18N.t('pp.about')) + '</h3><p>' + esc(I18N.pick(p.long)) + '</p></div>' +
              '<aside class="pp-stack"><h3>' + esc(I18N.t('modal.stack')) + '</h3><ul class="pp-techs">' + techs + '</ul></aside>' +
            '</div>' +
            extraHtml(p) +
            '<section class="pp-videos"><h3>' + esc(I18N.t('pp.videos')) + '</h3><div class="pp-video-grid">' + videoMarkup(p, 0) + videoMarkup(p, 1) + '</div></section>' +
            processHtml() + techHtml(p);
        setShot(ppShot);
    }

    function openProject(id) {
        var p = SITE.projects.filter(function (x) { return x.id === id; })[0];
        if (!p) return;
        stopVideos();
        if (openProjectId !== id) ppShot = 0;
        openProjectId = id;
        fillProjectPage(p);
        showSection('project', { updateHash: false, force: true });
        try { history.replaceState(null, '', '#project-' + id); } catch (e) { /* ignoré */ }
        var sec = $('#project');
        if (sec) sec.scrollTop = 0;
        var bk = $('#pp-back'); if (bk) bk.focus({ preventScroll: true });
    }

    function closeProject() {
        stopVideos();
        showSection('portfolio', { focus: false, fromCenter: true });
        var card = openProjectId && $('[data-project="' + openProjectId + '"]');
        if (card) card.focus({ preventScroll: true });
    }

    document.addEventListener('click', function (e) {
        var card = e.target.closest('[data-project]');
        if (card) { openProject(card.getAttribute('data-project')); return; }
        var o = e.target.closest('[data-open]');
        if (o) { openProject(o.getAttribute('data-open')); return; }
        var s = e.target.closest('[data-shot]');
        if (s) { setShot(parseInt(s.getAttribute('data-shot'), 10)); return; }
        var pl = e.target.closest('[data-play]');
        if (pl) { toggleVideo(parseInt(pl.getAttribute('data-play'), 10)); return; }
        if (e.target.closest('#pp-prev')) { setShot(ppShot - 1); return; }
        if (e.target.closest('#pp-next') || e.target.closest('.pp-stage-img')) { setShot(ppShot + 1); return; }
        if (e.target.closest('#pp-back')) closeProject();
    });

    document.addEventListener('keydown', function (e) {
        var onPage = $('#project') && $('#project').classList.contains('active');
        if (e.key === 'Escape') {
            if (onPage) closeProject(); else closeAside();
        } else if (onPage && e.key === 'ArrowRight' && !e.target.closest('video')) {
            setShot(ppShot + 1);
        } else if (onPage && e.key === 'ArrowLeft' && !e.target.closest('video')) {
            setShot(ppShot - 1);
        }
    });

    /* ---------- réalisations ---------- */
    function renderStats() {
        var box = $('#stats');
        if (!box) return;
        var items = [
            { key: 'stat.projects', value: SITE.projects.length, icon: 'fa-diagram-project' },
            { key: 'stat.gdg', value: SITE.gdgEditions || 3, icon: 'fa-people-group' },
            { key: 'stat.attendees', value: 300, suffix: '+', icon: 'fa-users' },
            { key: 'stat.months', value: monthsSince(SITE.startPro), icon: 'fa-briefcase' }
        ];
        box.innerHTML = items.map(function (it, i) {
            var decimals = it.decimals || 0;
            return '<div class="stat reveal" style="--d:' + delay(i, 0.1) + '" data-value="' + it.value + '" data-decimals="' + decimals + '">' +
                '<i class="fa-solid ' + it.icon + '" aria-hidden="true"></i>' +
                '<span class="stat-value grad-text"><span class="stat-number">' + formatNumber(it.value, decimals) + '</span>' + (it.suffix || '') + '</span>' +
                '<span class="stat-label">' + esc(I18N.t(it.key)) + '</span>' +
                '</div>';
        }).join('');
    }

    /* ---------- communauté ---------- */
    function renderCommunity() {
        var list = $('#community-list');
        if (!list) return;
        list.innerHTML = (SITE.community || []).map(function (c, i) {
            var points = (c.points || []).map(function (pt) { return '<li>' + esc(I18N.pick(pt)) + '</li>'; }).join('');
            return '<article class="community-card reveal" style="--d:' + delay(i, 0.1) + '">' +
                '<div class="cc-head">' +
                '<span class="cc-icon"><i class="fa-solid ' + esc(c.icon) + '" aria-hidden="true"></i></span>' +
                '<div class="cc-titles">' +
                '<h3>' + esc(I18N.pick(c.title)) + '</h3>' +
                '<p class="cc-role">' + esc(I18N.pick(c.role)) + '</p>' +
                '</div>' +
                '<div class="cc-side"><span class="cc-period"><i class="fa-solid fa-calendar" aria-hidden="true"></i> ' + esc(I18N.pick(c.period)) + '</span>' +
                (c.badge ? '<span class="cc-badge">' + esc(I18N.pick(c.badge)) + '</span>' : '') + '</div>' +
                '</div>' +
                '<p class="cc-text">' + esc(I18N.pick(c.text)) + '</p>' +
                (points ? '<ul class="cc-points">' + points + '</ul>' : '') +
                '</article>';
        }).join('');
    }

    /* ---------- vision ---------- */
    function renderVision() {
        var v = SITE.vision;
        if (!v) return;
        var pillars = $('#pillars');
        if (pillars) {
            pillars.innerHTML = v.pillars.map(function (p, i) {
                return '<div class="pillar reveal" style="--d:' + delay(i, 0.1) + '">' +
                    '<span class="pillar-icon"><i class="fa-solid ' + esc(p.icon) + '" aria-hidden="true"></i></span>' +
                    '<h4>' + esc(I18N.pick(p.title)) + '</h4>' +
                    '<p>' + esc(I18N.pick(p.text)) + '</p>' +
                    '</div>';
            }).join('');
        }
        var nexus = $('#nexus');
        if (nexus && v.nexus) {
            nexus.innerHTML = '<div class="nexus-head"><h3>' + esc(I18N.pick(v.nexus.title)) + '</h3>' +
                '<span class="cc-badge">' + esc(I18N.pick(v.nexus.badge)) + '</span></div>' +
                '<p>' + esc(I18N.pick(v.nexus.text)) + '</p>' +
                '<ul class="portfolio-tags nexus-tags">' + v.nexus.tags.map(function (t) {
                    return '<li>' + esc(I18N.pick(t)) + '</li>';
                }).join('') + '</ul>';
        }
        var road = $('#roadmap');
        if (road) {
            road.innerHTML = v.roadmap.map(function (r, i) {
                return '<li class="road-step reveal" style="--d:' + delay(i, 0.12) + '">' +
                    '<span class="road-dot" aria-hidden="true"></span>' +
                    '<h4>' + esc(I18N.pick(r.label)) + '</h4>' +
                    '<p>' + esc(I18N.pick(r.text)) + '</p>' +
                    '</li>';
            }).join('');
        }
    }

    function renderTestimonials() {
        var block = $('#testimonials-block');
        var list = $('#testimonials');
        if (!block || !list) return;
        var items = SITE.testimonials || [];
        block.hidden = items.length === 0;
        list.innerHTML = items.map(function (t, i) {
            return '<figure class="testimonial reveal" style="--d:' + delay(i, 0.1) + '">' +
                '<blockquote>' + esc(I18N.pick(t.text)) + '</blockquote>' +
                '<figcaption><strong>' + esc(t.name) + '</strong><span>' + esc(I18N.pick(t.role)) + '</span></figcaption>' +
                '</figure>';
        }).join('');
    }

    /* ===================== animation de frappe ===================== */
    var typed = null;

    function initTyping() {
        var el = $('.typing');
        if (!el) return;
        if (typed) {
            typed.destroy();
            typed = null;
        }
        var strings = (SITE.typing && (SITE.typing[I18N.lang] || SITE.typing.fr)) || [];
        if (!strings.length) return;
        el.textContent = strings[0];
        if (reduceMotion.matches || typeof Typed === 'undefined') return;
        typed = new Typed('.typing', {
            strings: strings,
            typeSpeed: 80,
            backSpeed: 45,
            backDelay: 1400,
            loop: true
        });
    }

    /* ===================== formulaire de contact ===================== */
    var form = $('#contact-form');
    var statusEl = $('#form-status');
    var submitBtn = $('#form-submit');
    var lastStatus = null;

    function markInvalid() {
        var first = null;
        $$('.form-control', form).forEach(function (el) {
            var bad = !el.checkValidity();
            el.classList.toggle('invalid', bad);
            el.setAttribute('aria-invalid', String(bad));
            if (bad && !first) first = el;
        });
        return first;
    }

    function setStatus(key, kind) {
        lastStatus = key ? { key: key, kind: kind } : null;
        statusEl.className = 'form-status' + (kind ? ' ' + kind : '');
        statusEl.textContent = key ? I18N.t(key) : '';
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            /* Champ piège anti-spam : un humain ne le remplit pas */
            if (form.elements.company && form.elements.company.value) return;

            if (!form.checkValidity()) {
                var firstBad = markInvalid();
                if (firstBad) firstBad.focus();
                setStatus('form.invalid', 'error');
                return;
            }

            var data = new FormData(form);
            data.delete('company');

            if (SITE.formEndpoint) {
                setStatus('form.sending', 'info');
                submitBtn.disabled = true;
                fetch(SITE.formEndpoint, {
                    method: 'POST',
                    body: data,
                    headers: { Accept: 'application/json' }
                }).then(function (res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    form.reset();
                    resetFormExtras();
                    setStatus('form.success', 'success');
                }).catch(function () {
                    setStatus('form.error', 'error');
                }).then(function () {
                    submitBtn.disabled = false;
                });
            } else if (window.self !== window.top) {
                setStatus('form.preview', 'info');
            } else {
                var subject = encodeURIComponent(data.get('subject'));
                var body = encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + ' (' + data.get('email') + ')');
                setStatus('form.mailto', 'info');
                window.location.href = 'mailto:' + SITE.email + '?subject=' + subject + '&body=' + body;
            }
        });
    }


    /* ===================== contact : copie, heure locale, sujets, compteur ===================== */
    function resetFormExtras() {
        $$('.topic-btn').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        $$('.form-control', form).forEach(function (el) {
            el.classList.remove('invalid');
            el.removeAttribute('aria-invalid');
        });
        updateCount();
    }

    function updateCount() {
        var area = $('#cf-message');
        var out = $('#msg-count');
        if (area && out) out.textContent = area.value.length + ' / ' + (area.maxLength > 0 ? area.maxLength : 1500);
    }

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        return ok ? Promise.resolve() : Promise.reject(new Error('copy failed'));
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).catch(function () { return fallbackCopy(text); });
        }
        return fallbackCopy(text);
    }

    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-copy]');
        if (!btn) return;
        var value = SITE[btn.getAttribute('data-copy')];
        if (!value) return;
        copyText(value).then(function () {
            var icon = $('i', btn);
            btn.classList.add('copied');
            btn.setAttribute('aria-label', I18N.t('contact.copied'));
            if (icon) { icon.classList.remove('fa-copy'); icon.classList.add('fa-check'); }
            clearTimeout(btn._t);
            btn._t = setTimeout(function () {
                btn.classList.remove('copied');
                btn.setAttribute('aria-label', I18N.t('contact.copy'));
                if (icon) { icon.classList.remove('fa-check'); icon.classList.add('fa-copy'); }
            }, 1600);
        }).catch(function () { /* copie refusée : la valeur reste affichée et sélectionnable */ });
    });

    function tickClock() {
        var el = $('#local-time');
        if (!el) return;
        try {
            el.textContent = new Intl.DateTimeFormat(I18N.lang === 'fr' ? 'fr-FR' : 'en-GB', {
                hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Bujumbura'
            }).format(new Date());
        } catch (err) {
            el.textContent = '';
        }
    }
    setInterval(tickClock, 30000);

    document.addEventListener('click', function (e) {
        var chip = e.target.closest('.topic-btn');
        if (!chip || !form) return;
        var on = chip.getAttribute('aria-pressed') !== 'true';
        $$('.topic-btn').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', String(on));
        var subject = $('#cf-subject');
        if (on) {
            subject.value = I18N.t(chip.getAttribute('data-topic'));
            subject.classList.remove('invalid');
            subject.removeAttribute('aria-invalid');
            $('#cf-message').focus();
        }
    });

    if (form) {
        form.addEventListener('input', function (e) {
            var el = e.target;
            if (el.classList && el.classList.contains('form-control') && el.classList.contains('invalid') && el.checkValidity()) {
                el.classList.remove('invalid');
                el.setAttribute('aria-invalid', 'false');
            }
            if (el.id === 'cf-message') updateCount();
        });
    }

    /* ===================== rendu global et changement de langue ===================== */
    function renderAll() {
        renderSiteInfo();
        renderSocials();
        renderServices();
        renderSkills();
        renderTimeline('#education-timeline', SITE.education);
        renderTimeline('#experience-timeline', SITE.experience);
        renderProjects();
        renderStats();
        renderCommunity();
        renderVision();
        renderTestimonials();
        tickClock();
        updateCount();
    }

    document.addEventListener('langchange', function () {
        renderAll();
        paintVisitors();
        initTyping();
        if (lastStatus) setStatus(lastStatus.key, lastStatus.kind);
        if (openProjectId && $('#project').classList.contains('active')) {
            stopVideos();
            fillProjectPage(currentProject());
        }
        observeReveals($('.section.active'), false);
    });

    /* ===================== décor développeur ===================== */
    function renderDevDecor() {
        var rnd = seeded('dev-decor');

        /* Symboles de code qui flottent dans chaque section */
        var glyphs = ['</>', '{ }', '=>', '[ ]', ';', '//', '( )', '&&', '</', '#', '0 1', '::'];
        $$('.section').forEach(function (sec) {
            if (sec.querySelector('.dev-floaters')) return;
            var box = document.createElement('div');
            box.className = 'dev-floaters';
            box.setAttribute('aria-hidden', 'true');
            var out = '';
            /* Icônes de technologies qui dérivent en arrière-plan */
            var skip = { facebook: 1, instagram: 1, linkedin: 1, whatsapp: 1, mail: 1, x: 1, youtube: 1, tiktok: 1, telegram: 1, threads: 1 };
            var techs = Object.keys(window.BRANDS || {}).filter(function (s) { return !skip[s]; });
            for (var q = techs.length - 1; q > 0; q--) { var r = Math.floor(rnd() * (q + 1)); var tmp = techs[q]; techs[q] = techs[r]; techs[r] = tmp; }
            var cols = 7, rows = 4;
            for (var k = 0; k < cols * rows; k++) {
                var cx = (k % cols) + 0.5 + (rnd() - 0.5) * 0.7, cy = Math.floor(k / cols) + 0.5 + (rnd() - 0.5) * 0.7;
                out += '<i class="fl-icon" style="left:' + (cx / cols * 94 + 1).toFixed(1) + '%;top:' + (cy / rows * 92 + 2).toFixed(1) + '%;--t:' +
                    (8 + rnd() * 10).toFixed(0) + 's;--dl:-' + (rnd() * 10).toFixed(0) + 's;--z:' + (26 + rnd() * 22).toFixed(0) + 'px">' +
                    brandSvg(techs[k % techs.length], true) + '</i>';
            }
            for (var i = 0; i < 12; i++) {
                out += '<span style="left:' + (3 + rnd() * 90).toFixed(0) + '%;top:' + (4 + rnd() * 88).toFixed(0) + '%;--s:' +
                    (18 + rnd() * 30).toFixed(0) + 'px;--t:' + (10 + rnd() * 10).toFixed(0) + 's;--dl:-' + (rnd() * 10).toFixed(0) + 's">' +
                    glyphs[i % glyphs.length] + '</span>';
            }
            box.innerHTML = out;
            sec.insertBefore(box, sec.firstChild);
        });

        /* Code qui défile derrière l'accueil */
        var home = $('#home');
        if (home && !home.querySelector('.code-bg')) {
            var lines = [
                '<span class="cm">// build things that matter</span>',
                '<span class="kw">const</span> dev = {',
                '  name: <span class="st">"Théoneste"</span>,',
                '  role: <span class="st">"Software engineer"</span>,',
                '  stack: [<span class="st">"React"</span>, <span class="st">"TypeScript"</span>, <span class="st">"Flutter"</span>],',
                '  city: <span class="st">"Bujumbura"</span>',
                '};',
                '',
                '<span class="kw">async function</span> ship(idea) {',
                '  <span class="kw">const</span> design = <span class="kw">await</span> think(idea);',
                '  <span class="kw">const</span> build = <span class="kw">await</span> code(design);',
                '  <span class="kw">return</span> deploy(build);',
                '}',
                '',
                '<span class="kw">export default function</span> App() {',
                '  <span class="kw">return</span> &lt;Portfolio dev={dev} /&gt;;',
                '}',
                '',
                '<span class="cm">$ git commit -m "feat: ship it"</span>',
                '<span class="cm">$ npm run build &amp;&amp; npm run deploy</span>',
                '',
                '<span class="kw">SELECT</span> * <span class="kw">FROM</span> projects <span class="kw">WHERE</span> status = <span class="st">\'shipped\'</span>;',
                '',
                '<span class="kw">useEffect</span>(() =&gt; {',
                '  fetch(<span class="st">"/api/tax/declarations"</span>);',
                '}, []);',
                ''
            ].join('\n');
            var bg = document.createElement('div');
            bg.className = 'code-bg';
            bg.setAttribute('aria-hidden', 'true');
            bg.innerHTML = '<pre>' + lines + '\n' + lines + '</pre>';
            home.insertBefore(bg, home.firstChild);
        }
    }

    /* ===================== compteur de visites ===================== */
    var visitorsTotal = null;

    function paintVisitors() {
        var box = $('#visitors');
        if (!box || visitorsTotal === null) return;
        box.hidden = false;
        $('#visitors-count').textContent = new Intl.NumberFormat(I18N.lang === 'en' ? 'en-US' : 'fr-FR').format(visitorsTotal);
        $('#visitors-label').textContent = I18N.t(visitorsTotal === 1 ? 'visitors.one' : 'visitors.label');
    }

    function seenToday(key) {
        try {
            var last = parseInt(localStorage.getItem(key) || '0', 10);
            return Date.now() - last < 24 * 3600 * 1000;
        } catch (e) { return false; }
    }

    function markSeen(key) {
        try { localStorage.setItem(key, String(Date.now())); } catch (e) { /* stockage indisponible */ }
    }

    function visitorsFromApi(cfg) {
        var base = String(cfg.endpoint).replace(/\/$/, '') + '/';
        var path = encodeURIComponent(cfg.namespace) + '/' + encodeURIComponent(cfg.key);
        var flag = 'visit-' + cfg.namespace + '-' + cfg.key;
        var verb = seenToday(flag) ? 'get/' : 'hit/';
        return fetch(base + verb + path).then(function (r) {
            if (!r.ok) throw new Error('compteur');
            return r.json();
        }).then(function (data) {
            var n = typeof data.value === 'number' ? data.value : data.count;
            if (typeof n !== 'number') throw new Error('compteur');
            if (verb === 'hit/') markSeen(flag);
            visitorsTotal = n;
            paintVisitors();
        });
    }

    /* Aperçu claude.ai : un document par visiteur connecté dans la base de la page */
    function visitorsFromDb() {
        if (!window.claude || typeof window.claude.use !== 'function') return Promise.resolve(false);
        return Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function (res) {
            var db = res[0], user = res[1];
            if (!db) return false;
            var col = db.collection('visits');
            col.onSnapshot(function (snap) {
                visitorsTotal = snap.size;
                paintVisitors();
            }, function () {});
            if (user && typeof user.id === 'function') {
                return user.id().then(function (id) {
                    if (!id || seenToday('visit-db')) return true;
                    return col.doc(String(id)).set({ at: Date.now() }).then(function () {
                        markSeen('visit-db');
                        return true;
                    }, function () { return true; });
                });
            }
            return true;
        }).catch(function () { return false; });
    }

    function initVisitors() {
        var cfg = SITE.visitors;
        if (!cfg || cfg.enabled === false) return;
        var useApi = cfg.endpoint && typeof fetch === 'function' && window.self === window.top;
        var chain = useApi
            ? visitorsFromApi(cfg).catch(function () { return visitorsFromDb(); })
            : visitorsFromDb();
        Promise.resolve(chain).catch(function () { /* compteur masqué */ });
    }

    /* ===================== démarrage ===================== */
    renderDevDecor();
    I18N.apply();
    initVisitors();


    /* ===================== mobile : cartes en défilement horizontal automatique ===================== */
    function autoCarousel(track) {
        if (!track) return;
        var paused = false, inView = false, resume = null;

        function pause() { paused = true; clearTimeout(resume); }
        function later() { clearTimeout(resume); resume = setTimeout(function () { paused = false; }, 6000); }
        ['touchstart', 'pointerdown', 'mouseenter', 'focusin'].forEach(function (ev) { track.addEventListener(ev, pause, { passive: true }); });
        ['touchend', 'touchcancel', 'pointerup', 'mouseleave', 'focusout'].forEach(function (ev) { track.addEventListener(ev, later, { passive: true }); });
        track.addEventListener('wheel', function () { pause(); later(); }, { passive: true });

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) { inView = entries[0].isIntersecting; }, { threshold: 0.3 }).observe(track);
        } else {
            inView = true;
        }

        /* pointillés : un par carte visible, celui de la carte active est allongé */
        var dotsBox = document.createElement('div');
        dotsBox.className = 'h-dots';
        dotsBox.setAttribute('aria-hidden', 'true');
        track.parentNode.insertBefore(dotsBox, track.nextSibling);

        function visibleKids() {
            return [].filter.call(track.children, function (k) { return !k.hidden && k.offsetWidth > 0; });
        }

        function goTo(i) {
            var kids = visibleKids(), k = kids[i];
            if (!k) return;
            var max = track.scrollWidth - track.clientWidth;
            var left = k.offsetLeft - (track.clientWidth - k.offsetWidth) / 2;
            track.scrollTo({ left: Math.max(0, Math.min(left, max)), behavior: 'smooth' });
        }

        function buildDots() {
            var n = visibleKids().length;
            dotsBox.innerHTML = '';
            dotsBox.hidden = n < 2;
            for (var i = 0; i < n; i++) {
                var d = document.createElement('button');
                d.type = 'button';
                d.className = 'h-dot';
                d.tabIndex = -1;
                d.setAttribute('data-i', i);
                dotsBox.appendChild(d);
            }
            markDot();
        }

        function markDot() {
            var kids = visibleKids();
            if (!kids.length) return;
            var max = track.scrollWidth - track.clientWidth;
            var best = 0, bestDist = Infinity, mid = track.scrollLeft + track.clientWidth / 2;
            if (track.scrollLeft >= max - 4 && max > 0) {
                best = kids.length - 1;
            } else {
                kids.forEach(function (k, i) {
                    var dist = Math.abs(k.offsetLeft + k.offsetWidth / 2 - mid);
                    if (dist < bestDist) { bestDist = dist; best = i; }
                });
            }
            [].forEach.call(dotsBox.children, function (d, i) { d.classList.toggle('on', i === best); });
        }

        dotsBox.addEventListener('click', function (e) {
            var d = e.target.closest('.h-dot');
            if (!d) return;
            pause(); later();
            goTo(parseInt(d.getAttribute('data-i'), 10));
        });

        var dotTick = false;
        track.addEventListener('scroll', function () {
            if (dotTick) return;
            dotTick = true;
            requestAnimationFrame(function () { dotTick = false; markDot(); });
        }, { passive: true });

        var rebuild = null;
        function scheduleRebuild() { clearTimeout(rebuild); rebuild = setTimeout(buildDots, 80); }
        if ('MutationObserver' in window) {
            new MutationObserver(scheduleRebuild).observe(track, { childList: true, attributes: true, attributeFilter: ['hidden'], subtree: true });
        }
        window.addEventListener('resize', scheduleRebuild);
        phoneMQ.addEventListener && phoneMQ.addEventListener('change', scheduleRebuild);
        setTimeout(buildDots, 0);

        setInterval(function () {
            if (!isPhone() || paused || !inView || document.hidden || reduceMotion.matches) return;
            if (track.scrollWidth <= track.clientWidth + 4) return;
            var kids = [].filter.call(track.children, function (k) { return !k.hidden && k.offsetWidth > 0; });
            if (kids.length < 2) return;
            var x = track.scrollLeft, max = track.scrollWidth - track.clientWidth;
            if (x >= max - 6) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
                return;
            }
            for (var i = 0; i < kids.length; i++) {
                var left = kids[i].offsetLeft - (track.clientWidth - kids[i].offsetWidth) / 2;
                if (left > x + 10) {
                    track.scrollTo({ left: Math.min(left, max), behavior: 'smooth' });
                    return;
                }
            }
            track.scrollTo({ left: max, behavior: 'smooth' });
        }, 3600);
    }

    ['#services-list', '#portfolio-grid', '#stats', '#community-list', '#pillars', '#testimonials'].forEach(function (sel) {
        var el = $(sel);
        if (el) {
            el.classList.add('h-scroll');
            autoCarousel(el);
        }
    });

    applyLayout();
    if (stackedMQ.addEventListener) stackedMQ.addEventListener('change', applyLayout);
    else if (stackedMQ.addListener) stackedMQ.addListener(applyLayout);

    var initial = window.location.hash.substring(1);
    if (initial.indexOf('project-') === 0 && SITE.projects.some(function (x) { return x.id === initial.slice(8); })) {
        openProject(initial.slice(8));
        return;
    }
    var initialEl = initial ? document.getElementById(initial) : null;
    if (!initialEl || !initialEl.classList.contains('section')) initial = 'home';
    showSection(initial, { force: true, updateHash: false });
})();
