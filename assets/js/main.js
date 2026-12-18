(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s) }, $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)) };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.AOS) AOS.init({ duration: reduce ? 0 : 550, once: false, mirror: true, offset: 40 }); else document.documentElement.classList.add('no-aos');
  var hdr = $('#hdr'), top = $('#toTop');
  function onScroll() { var y = window.scrollY; hdr && hdr.classList.toggle('compact', y > 60); top && top.classList.toggle('show', y > 400) }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top && top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) });
  // mobile sidebar drawer
  var navToggler = $('.site-header .navbar-toggler'), navDrawer = $('#nav');
  if (navToggler && navDrawer) {
    navToggler.removeAttribute('data-bs-toggle');
    navToggler.removeAttribute('data-bs-target');
    var navBackdrop = document.createElement('div');
    navBackdrop.className = 'nav-backdrop';
    navBackdrop.setAttribute('aria-hidden', 'true');
    navDrawer.parentNode.insertBefore(navBackdrop, navDrawer);

    var drawerHeader = document.createElement('div');
    drawerHeader.className = 'nav-drawer-header';
    var brandEl = $('.site-header .navbar-brand');
    if (brandEl) {
      var brandClone = brandEl.cloneNode(true);
      brandClone.classList.remove('navbar-brand');
      drawerHeader.appendChild(brandClone);
    }
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'nav-drawer-close';
    closeBtn.setAttribute('aria-label', 'Close menu');
    closeBtn.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';
    drawerHeader.appendChild(closeBtn);
    navDrawer.insertBefore(drawerHeader, navDrawer.firstChild);

    var activeDropdowns = [];
    var currentPath = new URL(window.location.href).pathname.replace(/\/+$/, '').toLowerCase() || '/';
    $$('.navbar-nav a[href]', navDrawer).forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      var linkUrl = new URL(href, window.location.href);
      var linkPath = linkUrl.pathname.replace(/\/+$/, '').toLowerCase() || '/';
      if (linkUrl.origin !== window.location.origin || linkPath !== currentPath) return;

      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
      var dropdown = link.closest('.nav-item.dropdown');
      if (dropdown && !dropdown.classList.contains('active-page')) {
        dropdown.classList.add('active-page');
        var toggle = dropdown.querySelector('.dropdown-toggle');
        var menu = dropdown.querySelector('.dropdown-menu');
        if (toggle && menu) activeDropdowns.push({ toggle: toggle, menu: menu });
      }
    });

    var mobileNavMq = window.matchMedia('(max-width: 1199.98px)');
    function syncActiveDropdowns(isMobile) {
      activeDropdowns.forEach(function (dropdown) {
        dropdown.toggle.classList.toggle('show', isMobile);
        dropdown.menu.classList.toggle('show', isMobile);
        dropdown.toggle.setAttribute('aria-expanded', String(isMobile));
      });
    }
    syncActiveDropdowns(mobileNavMq.matches);

    function openDrawer() {
      navDrawer.classList.add('mobile-open');
      navBackdrop.classList.add('show');
      document.body.classList.add('nav-drawer-open');
      navToggler.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }
    function closeDrawer(restoreFocus) {
      if (!navDrawer.classList.contains('mobile-open')) return;
      navDrawer.classList.remove('mobile-open');
      navBackdrop.classList.remove('show');
      document.body.classList.remove('nav-drawer-open');
      navToggler.setAttribute('aria-expanded', 'false');
      if (restoreFocus) navToggler.focus();
    }

    navToggler.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (navDrawer.classList.contains('mobile-open')) closeDrawer(true);
      else openDrawer();
    });
    closeBtn.addEventListener('click', function () { closeDrawer(true); });
    navBackdrop.addEventListener('click', function () { closeDrawer(true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navDrawer.classList.contains('mobile-open')) closeDrawer(true);
    });
    $$('a:not(.dropdown-toggle)', navDrawer).forEach(function (link) {
      link.addEventListener('click', function () { closeDrawer(false); });
    });
    var desktopMq = window.matchMedia('(min-width: 1200px)');
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener('change', function (e) { if (e.matches) closeDrawer(false); });
    } else if (desktopMq.addListener) {
      desktopMq.addListener(function (e) { if (e.matches) closeDrawer(false); });
    }
    if (mobileNavMq.addEventListener) {
      mobileNavMq.addEventListener('change', function (e) { syncActiveDropdowns(e.matches); });
    } else if (mobileNavMq.addListener) {
      mobileNavMq.addListener(function (e) { syncActiveDropdowns(e.matches); });
    }
  }
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  // theme
  var picker = $('#themePicker'), themeToggle = $('.theme-toggle');
  var themeOptions = picker ? $$('.theme-option', picker) : [];
  function applyTheme(theme, save) {
    if (theme) document.documentElement.dataset.theme = theme; else delete document.documentElement.dataset.theme;
    themeOptions.forEach(function (option) {
      var selected = option.dataset.themeValue === theme;
      option.setAttribute('aria-pressed', String(selected));
      option.classList.toggle('active', selected);
    });
    if (save) {
      try { localStorage.setItem('theme', theme) } catch (e) { }
    }
  }
  var savedTheme = '';
  try { savedTheme = localStorage.getItem('theme') || '' } catch (e) { }
  if (!themeOptions.some(function (option) { return option.dataset.themeValue === savedTheme })) savedTheme = '';
  applyTheme(savedTheme, false);
  themeOptions.forEach(function (option) {
    option.addEventListener('click', function () {
      applyTheme(option.dataset.themeValue, true);
      picker.hidden = true;
      themeToggle.setAttribute('aria-expanded', 'false');
      themeToggle.focus();
    });
  });
  if (themeToggle && picker) {
    themeToggle.addEventListener('click', function () {
      var isOpen = themeToggle.getAttribute('aria-expanded') === 'true';
      themeToggle.setAttribute('aria-expanded', String(!isOpen));
      picker.hidden = isOpen;
    });
    document.addEventListener('click', function (e) {
      if (!picker.hidden && !picker.contains(e.target) && !themeToggle.contains(e.target)) {
        picker.hidden = true;
        themeToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !picker.hidden) {
        picker.hidden = true;
        themeToggle.setAttribute('aria-expanded', 'false');
        themeToggle.focus();
      }
    });
  }
  // cookie
  var ck = $('#cookie') || $('#ck') || $('.cookie');
  if (ck) {
    try { if (!localStorage.getItem('ck')) ck.hidden = false; else { ck.hidden = true; ck.style.display = 'none' } } catch (e) { }
    function dismissCk(val) {
      ck.hidden = true;
      ck.style.display = 'none';
      try { localStorage.setItem('ck', val || '1') } catch (e) { }
    }
    var ok = $('#cookieOk') || $('#cka') || ck.querySelector('.btn-tp:not(.alt)');
    ok && ok.addEventListener('click', function (e) { e.stopPropagation(); dismissCk('1') });
    var dec = $('#cookieDecline') || $('#ckd') || ck.querySelector('.btn-tp.alt');
    dec && dec.addEventListener('click', function (e) { e.stopPropagation(); dismissCk('0') });
    document.addEventListener('click', function (e) {
      if (!ck.hidden && ck.style.display !== 'none' && !ck.contains(e.target)) {
        dismissCk('0');
      }
    });
  }
  // filter chips
  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.chip').forEach(function (x) { x.classList.remove('on') }); c.classList.add('on');
      var f = c.dataset.f; $$('#artGrid [data-cat]').forEach(function (el) { el.hidden = !(f === 'all' || el.dataset.cat === f) });
      if (window.AOS) setTimeout(function () { AOS.refresh() }, 50);
    })
  });
  // glossary search
  var q = $('#glq'); q && q.addEventListener('input', function () { var v = q.value.toLowerCase(); $$('.gl').forEach(function (g) { g.hidden = g.textContent.toLowerCase().indexOf(v) < 0 }) });
  // form
  var f = $('#cf'); f && f.addEventListener('submit', function (e) {
    e.preventDefault(); var bad = false;
    $$('[required]', f).forEach(function (i) { var inv = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('is-invalid', inv); if (inv) bad = true });
    if (!bad) { $('#ok').hidden = false; f.reset() }
  });
  // GSAP
  if (window.gsap && !reduce) {
    if ($('.hero-t')) {
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-t', { y: 40, opacity: 0, duration: .8 }).from('.hero-p', { y: 24, opacity: 0, duration: .6 }, '-=.4').from('.hero-b', { y: 20, opacity: 0, duration: .5 }, '-=.3').from('.hero-vis>img', { scale: .94, opacity: 0, duration: .9 }, 0.2);
      gsap.utils.toArray('[data-float]').forEach(function (el, i) { gsap.to(el, { y: i % 2 ? 12 : -12, duration: 2.4 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut' }) });
    }
  }
})();
