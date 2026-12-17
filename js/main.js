/* Osama Roslan — career site. No third-party scripts. */
(function () {
    'use strict';

    // ---------- Nav: border on scroll ----------
    var nav = document.getElementById('nav');
    function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Mobile menu ----------
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('mobileMenu');
    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.style.overflow = open ? 'hidden' : '';
    }
    toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

    // ---------- Active section in nav ----------
    var links = document.querySelectorAll('.nav-links a[href^="#"]');
    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        ['about', 'experience', 'projects', 'credentials', 'life', 'contact'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) spy.observe(el);
        });
    }

    // ---------- Reveal on scroll ----------
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(function (el, i) {
            // small stagger for items that share a row
            el.style.transitionDelay = (i % 4) * 60 + 'ms';
            io.observe(el);
        });
    } else {
        reveals.forEach(function (el) { el.classList.add('visible'); });
    }

    // ---------- Certificate modal ----------
    var modal = document.getElementById('certModal');
    var modalImg = document.getElementById('certImg');
    var closeBtn = document.getElementById('certClose');
    var lastFocus = null;
    function openModal(src, alt) {
        lastFocus = document.activeElement;
        modalImg.src = src;
        modalImg.alt = alt || '';
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
    }
    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }
    document.querySelectorAll('[data-cert]').forEach(function (btn) {
        btn.addEventListener('click', function () { openModal(btn.dataset.cert, btn.dataset.alt); });
    });
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (modal.classList.contains('open')) closeModal();
            if (menu.classList.contains('open')) setMenu(false);
        }
    });

    // ---------- Footer year ----------
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // ---------- Envelope animation → neesha.html ----------
    var link = document.getElementById('neeshaLink');
    var overlay = document.getElementById('envelopeOverlay');
    var hearts = document.getElementById('envelopeHearts');
    var text = document.getElementById('envelopeText');
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (link && overlay && !reduceMotion) {
        var going = false;
        link.addEventListener('click', function (e) {
            // let Cmd/Ctrl-click open in a new tab normally
            if (going || e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            going = true;
            var target = link.getAttribute('href');

            document.body.style.overflow = 'hidden';
            overlay.classList.add('active');
            overlay.setAttribute('aria-hidden', 'false');
            void overlay.offsetWidth;
            setTimeout(function () { overlay.classList.add('animate'); }, 300);

            if (hearts) {
                var glyphs = ['💛', '🌻', '💖', '✨', '🤍', '💫'];
                var count = window.innerWidth < 520 ? 14 : 22;
                for (var i = 0; i < count; i++) {
                    var h = document.createElement('span');
                    h.className = 'envelope-heart';
                    h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
                    var angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
                    var dist = 120 + Math.random() * 180;
                    h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
                    h.style.setProperty('--dy', Math.sin(angle) * dist - 60 + 'px');
                    h.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
                    h.style.animationDelay = (Math.random() * 0.4) + 's';
                    h.style.fontSize = (14 + Math.random() * 18) + 'px';
                    hearts.appendChild(h);
                    (function (node) { setTimeout(function () { node.remove(); }, 2200); })(h);
                }
            }

            setTimeout(function () { if (text) text.textContent = 'Taking you there… 💛'; }, 1400);
            setTimeout(function () { window.location.href = target; }, 2600);
        });

        // If the user comes back with the browser Back button, reset the overlay
        window.addEventListener('pageshow', function (e) {
            if (e.persisted) {
                going = false;
                overlay.classList.remove('active', 'animate');
                overlay.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = '';
                if (text) text.textContent = 'Opening a little surprise…';
            }
        });
    }
})();
