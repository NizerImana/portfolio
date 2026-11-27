/* ===================================================================
   Réglages d'affichage : thème clair/sombre, couleur et langue
   =================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;
    var I18N = window.i18n;
    var switcher = document.getElementById('style-switcher');
    if (!switcher || !I18N) return;

    var toggler = switcher.querySelector('.style-switcher-toggler');
    var dayNight = switcher.querySelector('.day-night');
    var dayNightIcon = dayNight.querySelector('i');
    var langBtn = switcher.querySelector('.lang-toggle');
    var swatches = Array.prototype.slice.call(switcher.querySelectorAll('.colors button'));

    var store = {
        get: function (key) {
            try { return localStorage.getItem(key); } catch (e) { return null; }
        },
        set: function (key, value) {
            try { localStorage.setItem(key, value); } catch (e) { /* stockage indisponible */ }
        }
    };

    /* ===================== ouverture du panneau ===================== */
    function isOpen() {
        return switcher.classList.contains('open');
    }

    function setOpen(open) {
        switcher.classList.toggle('open', open);
        toggler.setAttribute('aria-expanded', String(open));
    }

    toggler.addEventListener('click', function () {
        setOpen(!isOpen());
    });

    /* Les sections défilent en interne : on écoute le scroll en phase de capture */
    window.addEventListener('scroll', function () {
        if (isOpen()) setOpen(false);
    }, true);

    document.addEventListener('click', function (e) {
        if (isOpen() && !switcher.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen()) {
            setOpen(false);
            toggler.focus();
        }
    });

    /* ===================== couleurs du thème ===================== */
    function setActiveStyle(color, persist) {
        root.setAttribute('data-skin', color);
        swatches.forEach(function (btn) {
            btn.setAttribute('aria-pressed', String(btn.getAttribute('data-color') === color));
        });
        if (persist) store.set('theme-color', color);
    }

    swatches.forEach(function (btn) {
        btn.addEventListener('click', function () {
            setActiveStyle(btn.getAttribute('data-color'), true);
        });
    });

    setActiveStyle(store.get('theme-color') || 'color-7', false);

    /* ===================== mode clair / sombre ===================== */
    var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function currentTheme() {
        var explicit = root.getAttribute('data-theme');
        if (explicit === 'dark' || explicit === 'light') return explicit;
        return media && media.matches ? 'dark' : 'light';
    }

    function refreshThemeButton() {
        var dark = currentTheme() === 'dark';
        dayNightIcon.classList.toggle('fa-sun', dark);
        dayNightIcon.classList.toggle('fa-moon', !dark);
        dayNight.setAttribute('aria-label', I18N.t(dark ? 'switcher.toLight' : 'switcher.toDark'));
    }

    function applyTheme(theme, persist) {
        root.setAttribute('data-theme', theme);
        if (persist) store.set('theme', theme);
        refreshThemeButton();
    }

    dayNight.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
    });

    /* Sans choix enregistré, la page suit la préférence du système (CSS) : on met juste le bouton à jour */
    if (media) {
        var onSystemChange = function () { refreshThemeButton(); };
        if (media.addEventListener) {
            media.addEventListener('change', onSystemChange);
        } else if (media.addListener) {
            media.addListener(onSystemChange);
        }
    }

    /* ===================== langue ===================== */
    function refreshLangButton() {
        var label = langBtn.querySelector('span');
        label.textContent = I18N.lang === 'fr' ? 'EN' : 'FR';
        langBtn.setAttribute('aria-label', I18N.t('switcher.lang'));
    }

    langBtn.addEventListener('click', function () {
        I18N.setLang(I18N.lang === 'fr' ? 'en' : 'fr');
    });

    document.addEventListener('langchange', function () {
        refreshThemeButton();
        refreshLangButton();
    });

    refreshThemeButton();
    refreshLangButton();
})();
