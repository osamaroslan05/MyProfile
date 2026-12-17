/* For Neesha 💛 — page script (no third-party code) */
(function () {
    'use strict';

    /* ---------------- Important dates (edit here) ---------------- */
    var DATES = {
        firstChat: new Date(2023, 7, 16),   // 16 Aug 2023 (months are 0-based)
        confessed: new Date(2023, 10, 19),  // 19 Nov 2023
        engaged:   new Date(2026, 0, 1),    // 1 Jan 2026
        wedding:   new Date(2026, 9, 9),    // 9 Oct 2026
        birthdayMonth: 6, birthdayDay: 2    // 2 July
    };

    var DAY = 86400000;
    function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
    function daysBetween(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / DAY); }
    function fmt(n) { return n.toLocaleString('en-MY'); }
    function $(id) { return document.getElementById(id); }
    var now = new Date();
    var married = startOfDay(now) >= DATES.wedding;

    /* ---------------- Nav ---------------- */
    var siteNav = $('siteNav'), navToggle = $('navToggle'), navMobile = $('navMobile');
    function onScroll() { siteNav.classList.toggle('scrolled', window.scrollY > 30); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    function setMenu(open) {
        navMobile.classList.toggle('open', open);
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    navToggle.addEventListener('click', function () { setMenu(!navMobile.classList.contains('open')); });
    navMobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

    var navItems = document.querySelectorAll('.nav-item');
    if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                navItems.forEach(function (i) { i.classList.toggle('active', i.getAttribute('href') === '#' + e.target.id); });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        ['about', 'story', 'memories', 'letters', 'birthday'].forEach(function (id) { var s = $(id); if (s) spy.observe(s); });
    }

    /* ---------------- Floating hearts ---------------- */
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) {
        var heartsBg = $('heartsBg');
        var glyphs = ['💛', '🌻', '💖', '✨', '🤍', '🌼'];
        var count = window.innerWidth < 520 ? 10 : 18;
        for (var i = 0; i < count; i++) {
            var h = document.createElement('span');
            h.className = 'heart-float';
            h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
            h.style.left = Math.random() * 100 + '%';
            h.style.fontSize = (14 + Math.random() * 14) + 'px';
            h.style.animationDuration = (12 + Math.random() * 12) + 's';
            h.style.animationDelay = (-Math.random() * 20) + 's';
            heartsBg.appendChild(h);
        }
    }

    /* ---------------- Live dates ---------------- */
    var together = daysBetween(DATES.firstChat, now);
    $('heroDays').textContent = fmt(together);
    $('msTogether').textContent = fmt(together);
    $('msEngaged').textContent = fmt(Math.max(0, daysBetween(DATES.engaged, now)));

    if (married) {
        $('msWedding').textContent = fmt(daysBetween(DATES.wedding, now));
        $('msWeddingLabel').textContent = 'days as husband & wife';
        $('statusValue').textContent = 'My Wife 💍';
        var item = $('weddingItem');
        item.classList.remove('upcoming');
        var badge = $('weddingBadge');
        badge.textContent = 'Married 💛';
        badge.classList.add('done');
        $('weddingTitle').textContent = 'The day we became husband & wife';
        $('weddingText').textContent = 'The chapter we wrote towards our whole lives. Now I get to call you my wife — and keep choosing you, every single day after.';
    } else {
        $('msWedding').textContent = fmt(daysBetween(now, DATES.wedding));
    }

    // "x days ago" under each story milestone
    document.querySelectorAll('.tl-item[data-date]').forEach(function (li) {
        var p = li.dataset.date.split('-');
        var d = new Date(+p[0], +p[1] - 1, +p[2]);
        var diff = daysBetween(d, now);
        var out = li.querySelector('.tl-ago');
        if (!out) return;
        if (diff > 1) out.textContent = fmt(diff) + ' days ago';
        else if (diff === 1) out.textContent = 'Yesterday';
        else if (diff === 0) out.textContent = 'Today 💛';
        else out.textContent = 'In ' + fmt(-diff) + ' days';
    });

    /* ---------------- Birthday countdown ---------------- */
    var card = $('countdownCard');
    function isBirthday(d) { return d.getMonth() === DATES.birthdayMonth && d.getDate() === DATES.birthdayDay; }
    function nextBirthday(d) {
        var next = new Date(d.getFullYear(), DATES.birthdayMonth, DATES.birthdayDay);
        if (next <= d) next = new Date(d.getFullYear() + 1, DATES.birthdayMonth, DATES.birthdayDay);
        return next;
    }
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    function tick() {
        var t = new Date();
        if (isBirthday(t)) { card.classList.add('today'); return; }
        card.classList.remove('today');
        var target = nextBirthday(t);
        var diff = Math.max(0, target - t);
        var d = Math.floor(diff / DAY); diff -= d * DAY;
        var hh = Math.floor(diff / 3600000); diff -= hh * 3600000;
        var mm = Math.floor(diff / 60000); diff -= mm * 60000;
        var ss = Math.floor(diff / 1000);
        $('cdDays').textContent = pad(d);
        $('cdHours').textContent = pad(hh);
        $('cdMins').textContent = pad(mm);
        $('cdSecs').textContent = pad(ss);
        $('countdownSub').textContent = 'July 2 — you turn ' + (target.getFullYear() - 2001) + ' 🌻';
    }
    tick();
    setInterval(tick, 1000);

    /* ---------------- Mini calendar: July 2001 ---------------- */
    var calGrid = $('calGrid');
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(function (d) {
        var el = document.createElement('div'); el.className = 'cal-head'; el.textContent = d; calGrid.appendChild(el);
    });
    var firstWeekday = new Date(2001, 6, 1).getDay();
    for (var b = 0; b < firstWeekday; b++) calGrid.appendChild(document.createElement('div'));
    for (var day = 1; day <= 31; day++) {
        var c = document.createElement('div');
        c.textContent = day;
        if (day === 2) { c.className = 'cal-day-highlight'; c.title = "Neesha's Birthday 🎂"; }
        calGrid.appendChild(c);
    }
    if (isBirthday(now)) $('calNote').textContent = '🎉 Happy Birthday, sayang! 🎉';

    /* ---------------- Staggered gallery (masonry) ----------------
       Fills columns top-to-bottom like a scrapbook, using each photo's
       width/height so the layout is ready before the photos load. */
    var gallery = $('gallery');
    var figs = Array.prototype.slice.call(gallery.querySelectorAll('.polaroid'));
    var lastCols = 0;
    function figHeight(f) {
        var im = f.querySelector('img');
        var w = +im.getAttribute('width') || im.naturalWidth || 1;
        var h = +im.getAttribute('height') || im.naturalHeight || 1;
        return h / w + 0.18; // photo + caption strip
    }
    function layoutGallery() {
        var n = window.innerWidth <= 600 ? 2 : 3;
        if (n === lastCols) return;
        lastCols = n;
        gallery.classList.add('masonry');
        gallery.innerHTML = '';
        var cols = [];
        for (var c = 0; c < n; c++) { var col = document.createElement('div'); col.className = 'g-col'; gallery.appendChild(col); cols.push(col); }
        var total = figs.reduce(function (sum, f) { return sum + figHeight(f); }, 0);
        var target = total / n, ci = 0, acc = 0;
        figs.forEach(function (f, i) {
            var hgt = figHeight(f);
            var left = figs.length - i;
            // move to next column once this one is "full", keeping at least one photo per column
            if (ci < n - 1 && acc > 0 && (acc + hgt / 2 > target || left <= n - 1 - ci)) { ci++; acc = 0; }
            cols[ci].appendChild(f);
            acc += hgt;
        });
    }
    layoutGallery();
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layoutGallery, 150); });

    /* ---------------- Letters ---------------- */
    document.querySelectorAll('.letter').forEach(function (letter) {
        function toggle() {
            var open = letter.classList.toggle('open');
            letter.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
        letter.addEventListener('click', toggle);
        letter.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
    });

    /* ---------------- Lightbox with prev/next + swipe ---------------- */
    var lightbox = $('lightbox'), lbImg = $('lightboxImg'), lbCap = $('lightboxCaption'), lbCount = $('lightboxCount');
    var photos = [];
    document.querySelectorAll('#gallery .polaroid').forEach(function (fig) {
        var img = fig.querySelector('img'), cap = fig.querySelector('.polaroid-caption');
        var idx = photos.length;
        photos.push({ src: img.getAttribute('src'), alt: img.alt, caption: cap ? cap.textContent.trim() : '' });
        fig.addEventListener('click', function () { openLb(idx); });
        fig.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(idx); } });
    });
    var current = -1, lastFocus = null, single = false;

    // Fade the new photo in only once it has loaded, so the previous one never flashes
    lbImg.style.transition = 'opacity 0.25s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    lbImg.addEventListener('load', function () { lbImg.style.opacity = '1'; });
    function setImg(src, alt) {
        if (lbImg.getAttribute('src') === src) { lbImg.style.opacity = '1'; return; }
        lbImg.style.opacity = '0';
        lbImg.alt = alt || '';
        lbImg.src = src;
        if (lbImg.complete && lbImg.naturalWidth) lbImg.style.opacity = '1';
    }
    // Preload gallery photos after the page settles so swiping is instant
    window.addEventListener('load', function () {
        setTimeout(function () { photos.forEach(function (p) { var im = new Image(); im.src = p.src; }); }, 1500);
    });
    function show(i) {
        current = (i + photos.length) % photos.length;
        var p = photos[current];
        setImg(p.src, p.alt); lbCap.textContent = p.caption;
        lbCount.textContent = (current + 1) + ' / ' + photos.length;
    }
    function openLb(i, custom) {
        lastFocus = document.activeElement;
        single = !!custom;
        if (custom) { setImg(custom.src, custom.alt); lbCap.textContent = custom.caption; lbCount.textContent = ''; }
        else show(i);
        $('lightboxPrev').hidden = single; $('lightboxNext').hidden = single;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        $('lightboxClose').focus();
    }
    function closeLb() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
    }
    $('lightboxClose').addEventListener('click', closeLb);
    $('lightboxPrev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
    $('lightboxNext').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeLb();
    });
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('open')) {
            if (e.key === 'Escape') { setMenu(false); playlistOpen(false); }
            return;
        }
        if (e.key === 'Escape') closeLb();
        if (!single && e.key === 'ArrowRight') show(current + 1);
        if (!single && e.key === 'ArrowLeft') show(current - 1);
    });
    var touchX = null;
    lightbox.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
        if (touchX === null || single) return;
        var dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
        touchX = null;
    });
    $('heroPhoto').addEventListener('click', function () {
        openLb(0, { src: 'assets/neesha.jpg', alt: 'Nur Khaizatul Neesha', caption: 'Nur Khaizatul Neesha 💛' });
    });

    /* ---------------- Music player ---------------- */
    var playlist = [
        { src: 'assets/our-song.mp3',   title: 'Our First Song 💛' },
        { src: 'assets/our-song-2.mp3', title: 'Our Second Song 🌻' },
        { src: 'assets/our-song-3.mp3', title: 'Our Third Song ✨' }
    ];
    var music = $('bgMusic'), player = $('player'), playBtn = $('musicBtn');
    var titleEl = $('playerTitle'), subEl = $('playerSub'), progress = $('playerProgress');
    var panel = $('playlistPanel'), list = $('playlistList'), plBtn = $('playlistBtn'), shuffleBtn = $('shuffleBtn');
    var toast = $('nowPlayingToast'), toastTimer = null;
    var idx = 0, shuffle = false, failures = 0;
    music.volume = 0.55;

    function showToast(t) {
        toast.textContent = t; toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2800);
    }
    function render() {
        list.innerHTML = '';
        playlist.forEach(function (tr, i) {
            var li = document.createElement('li');
            li.setAttribute('role', 'button'); li.tabIndex = 0;
            var n = document.createElement('span'); n.className = 'pl-num'; n.textContent = i + 1;
            var t = document.createElement('span'); t.textContent = tr.title;
            li.appendChild(n); li.appendChild(t);
            if (i === idx) li.classList.add('active');
            function pick() { load(i, true); playlistOpen(false); }
            li.addEventListener('click', pick);
            li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
            list.appendChild(li);
        });
    }
    function play() {
        var p = music.play();
        if (p && p.catch) p.catch(function () { /* browser blocked autoplay; wait for a tap */ });
    }
    function load(i, autoplay) {
        idx = (i + playlist.length) % playlist.length;
        music.src = playlist[idx].src;
        titleEl.textContent = playlist[idx].title;
        progress.style.width = '0';
        render();
        if (autoplay) play();
    }
    function next() {
        if (shuffle && playlist.length > 1) {
            var n; do { n = Math.floor(Math.random() * playlist.length); } while (n === idx);
            load(n, true);
        } else load(idx + 1, true);
    }
    function prev() {
        if (music.currentTime > 3) { music.currentTime = 0; play(); }
        else load(idx - 1, true);
    }
    function playlistOpen(open) {
        panel.classList.toggle('open', open);
        plBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    playBtn.addEventListener('click', function (e) { e.stopPropagation(); if (music.paused) play(); else music.pause(); });
    $('nextBtn').addEventListener('click', function (e) { e.stopPropagation(); next(); });
    $('prevBtn').addEventListener('click', function (e) { e.stopPropagation(); prev(); });
    shuffleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        shuffle = !shuffle;
        shuffleBtn.classList.toggle('active', shuffle);
        shuffleBtn.setAttribute('aria-pressed', shuffle ? 'true' : 'false');
        showToast(shuffle ? '🔀 Shuffle on' : 'Shuffle off');
    });
    plBtn.addEventListener('click', function (e) { e.stopPropagation(); playlistOpen(!panel.classList.contains('open')); });
    $('playlistClose').addEventListener('click', function (e) { e.stopPropagation(); playlistOpen(false); });
    document.addEventListener('click', function (e) {
        if (!panel.contains(e.target) && !plBtn.contains(e.target)) playlistOpen(false);
    });
    $('playerBar').addEventListener('click', function (e) {
        if (!music.duration) return;
        var r = this.getBoundingClientRect();
        music.currentTime = ((e.clientX - r.left) / r.width) * music.duration;
    });

    music.addEventListener('play', function () {
        failures = 0;
        player.classList.add('playing');
        playBtn.setAttribute('aria-label', 'Pause music');
        subEl.textContent = 'Now playing';
        showToast('♪ ' + playlist[idx].title);
    });
    music.addEventListener('pause', function () {
        player.classList.remove('playing');
        playBtn.setAttribute('aria-label', 'Play music');
        subEl.textContent = 'Paused';
    });
    music.addEventListener('timeupdate', function () {
        if (music.duration) progress.style.width = (music.currentTime / music.duration * 100) + '%';
    });
    music.addEventListener('ended', next);
    music.addEventListener('error', function () {
        failures++;
        if (failures >= playlist.length) { subEl.textContent = 'Song unavailable'; return; }
        next();
    });

    load(0, false);

    // Start our song gently on the first tap/scroll (browsers block true autoplay)
    var started = false;
    function firstInteraction(e) {
        if (started) return;
        if (e && e.target && e.target.closest && e.target.closest('.player, .playlist-panel')) { started = true; cleanup(); return; }
        started = true;
        cleanup();
        if (music.paused) play();
    }
    function cleanup() {
        ['click', 'touchstart', 'keydown'].forEach(function (ev) { document.removeEventListener(ev, firstInteraction); });
        window.removeEventListener('wheel', firstInteraction);
    }
    ['click', 'touchstart', 'keydown'].forEach(function (ev) { document.addEventListener(ev, firstInteraction, { passive: true }); });
    window.addEventListener('wheel', firstInteraction, { passive: true });

    /* ---------------- Reveal on scroll ---------------- */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                var el = e.target;
                el.classList.add('visible');
                io.unobserve(el);
                setTimeout(function () { el.style.transitionDelay = ''; }, 1200); // keep hover snappy
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add('visible'); });
    }
})();
