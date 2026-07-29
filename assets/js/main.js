/* ============================================================
   Nadeem Abu Al-Arayes — Portfolio
   Vanilla JS. No dependencies.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var THEME_KEY = 'na-theme';

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f7f9fc' : '#0b1220');
  }

  // The initial theme is resolved by the inline bootstrap in <head> so there is no
  // flash before first paint. Here we only follow the system if the visitor has
  // never chosen one explicitly.
  var hasChoice = false;
  try { hasChoice = !!localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }

  if (!hasChoice && window.matchMedia) {
    var sysLight = window.matchMedia('(prefers-color-scheme: light)');
    var onSysChange = function (e) { applyTheme(e.matches ? 'light' : 'dark'); };
    if (sysLight.addEventListener) sysLight.addEventListener('change', onSysChange);
    else if (sysLight.addListener) sysLight.addListener(onSysChange);
  }

  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      hasChoice = true;
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- portrait fallback ---------- */
  var avatar = document.getElementById('avatar');
  if (avatar) {
    var markMissing = function () {
      var box = avatar.closest('.photo');
      if (box) box.classList.add('no-img');
    };
    avatar.addEventListener('error', markMissing);
    // catch images that failed before this script ran
    if (avatar.complete && avatar.naturalWidth === 0) markMissing();
  }

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');

  function closeMenu() {
    if (!links) return;
    links.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    // tapping anywhere outside the panel dismisses it
    document.addEventListener('click', function (e) {
      if (!links.classList.contains('is-open')) return;
      if (links.contains(e.target) || burger.contains(e.target)) return;
      closeMenu();
    });
    // rotating or resizing back to the desktop layout must not leave it "open"
    var wide = window.matchMedia('(min-width: 821px)');
    var onWide = function (e) { if (e.matches) closeMenu(); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ---------- sticky nav, scroll progress, back-to-top ---------- */
  var nav = document.getElementById('nav');
  var progress = document.getElementById('progress');
  var toTop = document.getElementById('toTop');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (nav) nav.classList.toggle('is-stuck', y > 8);
    if (toTop) toTop.classList.toggle('is-on', y > 600);
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.style.transitionDelay = Math.min(i * 60, 260) + 'ms';
        el.classList.add('is-in');
        revealObs.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

    revealables.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- animated stat counters ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count')) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1300;
    var start = null;

    if (reduceMotion) { el.textContent = target + suffix; return; }

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        countObs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { countObs.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- active nav section ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navAnchors = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));

  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navAnchors.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- app grid filters ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var appItems = Array.prototype.slice.call(document.querySelectorAll('#appGrid .app'));

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      appItems.forEach(function (item) {
        var cats = (item.getAttribute('data-cat') || '').split(/\s+/);
        var show = key === 'all' || cats.indexOf(key) !== -1;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
