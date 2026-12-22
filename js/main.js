/* ==========================================================================
   Shared Multi-Page Engine: Liquid-Glass Nav Pill, Seamless PJAX Router,
   Theme Switcher, Modals & Glitch-Free Six Doors Hall
   ========================================================================== */
(function(){
  const CFG = window.HM_CONFIG;
  const CATS = window.HM_CATS;
  const P = window.HM_PROJECTS;
  const D = window.HM_DOORS;
  const ORDER = window.HM_DOOR_ORDER;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = !!window.gsap;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const safe = fn => { try { fn(); } catch (e) { console.warn(e); } };

  let lenis = null;
  let openKey = null;
  let openRoom = null;
  let closeRoom = null;
  let loaderActive = false;
  let pageCleanups = [];
  let isNavigating = false;
  const pageCache = new Map();

  if (G) {
    gsap.registerPlugin(ScrollTrigger);
    if (RM) gsap.globalTimeline.timeScale(60);
  }

  /* ---------- Keep --nav-h Pixel-Accurate Across All Screen Sizes ---------- */
  const navEl = $('.nav');
  function syncNavHeight() {
    if (!navEl) return;
    document.documentElement.style.setProperty('--nav-h', Math.round(navEl.getBoundingClientRect().height) + 'px');
  }
  syncNavHeight();
  if (navEl && window.ResizeObserver) {
    new ResizeObserver(syncNavHeight).observe(navEl);
  } else {
    addEventListener('resize', syncNavHeight);
  }

  /* ---------- Smooth Scroll (Lenis) ---------- */
  if (!RM && G && window.Lenis) {
    safe(() => {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        prevent: node => Boolean(node && node.closest && node.closest('[data-lenis-prevent], .modal, .panel, .room, .theme-menu, .lightbox, .pd-thumbs'))
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    });
  }

  function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const navH = navEl ? Math.round(navEl.getBoundingClientRect().height) : 64;
    if (lenis) lenis.scrollTo(el, { offset: id === 'top' ? 0 : -(navH + 8) });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  }

  /* ---------- Universal Background Scroll Lock ---------- */
  function syncScrollLock() {
    const modal = $('#modal'), lb = $('#lightbox');
    const locked = Boolean(
      loaderActive ||
      openKey ||
      (modal && !modal.hidden) ||
      (lb && !lb.hidden)
    );
    document.documentElement.classList.toggle('locked', locked);
    document.body.classList.toggle('locked', locked);
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
  }

  /* ==========================================================================
     Liquid-Glass Sliding Nav Pill (Desktop .nav-links + Mobile .mobile-bar)
     ========================================================================== */
  const PILL_STORE = 'hm-pill-prev';

  function createPillController(container) {
    if (!container) return null;
    const pill = document.createElement('span');
    pill.className = 'nav-pill';
    pill.setAttribute('aria-hidden', 'true');
    container.prepend(pill);

    let lastX = null, lastW = null;

    function getActiveLink() {
      return container.querySelector('a[aria-current="page"]') || container.querySelector('a');
    }

    function measure(link) {
      if (!link) return null;
      return {
        x: link.offsetLeft,
        y: link.offsetTop,
        w: link.offsetWidth,
        h: link.offsetHeight
      };
    }

    function place(link, animate, fromOverride) {
      const m = measure(link);
      if (!m || m.w <= 0) return;

      container.classList.add('has-pill');
      pill.classList.add('ready');

      const startX = fromOverride ? fromOverride.x : lastX;
      const startW = fromOverride ? fromOverride.w : lastW;

      if (!animate || RM || startX === null || !G) {
        if (G) gsap.killTweensOf(pill);
        pill.style.width = m.w + 'px';
        pill.style.height = m.h + 'px';
        pill.style.transform = 'translate3d(' + m.x + 'px,' + m.y + 'px,0)';
        if (G) gsap.set(pill, { x: m.x, y: m.y, width: m.w, height: m.h, scaleX: 1, scaleY: 1 });
      } else {
        gsap.killTweensOf(pill);
        if (fromOverride) {
          gsap.set(pill, { x: startX, y: m.y, width: startW, height: m.h, scaleX: 1, scaleY: 1 });
        }
        const dist = Math.abs(m.x - startX);
        const stretch = Math.min(1.12, 1 + dist / 900);
        const squash = Math.max(0.9, 1 - dist / 1800);
        pill.classList.add('gliding');

        const tl = gsap.timeline({
          onComplete: () => pill.classList.remove('gliding')
        });
        tl.to(pill, {
          x: m.x,
          y: m.y,
          width: m.w,
          height: m.h,
          duration: 0.46,
          ease: 'back.out(1.22)'
        }, 0);
        if (dist > 14) {
          tl.to(pill, { scaleX: stretch, scaleY: squash, duration: 0.16, ease: 'power2.out' }, 0)
            .to(pill, { scaleX: 1, scaleY: 1, duration: 0.32, ease: 'elastic.out(1, 0.65)' }, 0.14);
        }
      }

      lastX = m.x;
      lastW = m.w;

      if (container.classList.contains('mobile-bar') && link.scrollIntoView) {
        safe(() => link.scrollIntoView({ inline: 'center', block: 'nearest', behavior: animate && !RM ? 'smooth' : 'instant' }));
      }
    }

    function sync(animate) {
      const link = getActiveLink();
      if (link) place(link, animate);
    }

    function saveState() {
      const link = getActiveLink();
      const m = measure(link);
      if (!m || m.w <= 0) return;
      try {
        sessionStorage.setItem(PILL_STORE + ':' + (container.classList.contains('mobile-bar') ? 'm' : 'd'), JSON.stringify({ x: m.x, w: m.w }));
      } catch (_) {}
    }

    let prevSaved = null;
    try {
      const raw = sessionStorage.getItem(PILL_STORE + ':' + (container.classList.contains('mobile-bar') ? 'm' : 'd'));
      if (raw) {
        prevSaved = JSON.parse(raw);
        sessionStorage.removeItem(PILL_STORE + ':' + (container.classList.contains('mobile-bar') ? 'm' : 'd'));
      }
    } catch (_) {}

    const active0 = getActiveLink();
    if (prevSaved && active0 && Math.abs(prevSaved.x - active0.offsetLeft) > 2) {
      place(active0, true, prevSaved);
    } else {
      place(active0, false);
    }

    if (window.ResizeObserver) {
      new ResizeObserver(() => sync(false)).observe(container);
    }

    return { sync, place, saveState, container };
  }

  const desktopPill = createPillController($('.nav-links'));
  const mobilePill = createPillController($('.mobile-bar'));

  function syncAllPills(animate) {
    if (desktopPill) desktopPill.sync(animate);
    if (mobilePill) mobilePill.sync(animate);
  }

  function updateNavCurrent(pathname, animate) {
    const file = (pathname.split('/').pop() || 'index.html').toLowerCase();
    const matchName = (file === '' ? 'index.html' : file === 'project.html' ? 'projects.html' : file);
    $$('.nav-links a, .mobile-bar a').forEach(a => {
      const href = (a.getAttribute('href') || '').split('#')[0].split('?')[0].toLowerCase();
      if (href === matchName) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    syncAllPills(animate);
  }

  addEventListener('resize', () => syncAllPills(false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncAllPills(false);
      if (G) ScrollTrigger.refresh();
    });
  }

  /* ---------- Multi-Theme Switcher (Persists Across All Pages) ---------- */
  const THEME_KEY = 'hm-theme';
  const root = document.documentElement;
  function getTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (saved && CFG.themes.some(t => t.id === saved)) return saved;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'noir' : 'cream';
  }
  function applyTheme(id, evt) {
    const set = () => {
      root.dataset.theme = id;
      try { localStorage.setItem(THEME_KEY, id); } catch (_) {}
      updateThemeUI(id);
    };
    if (document.startViewTransition && !RM && evt && typeof evt.clientX === 'number') {
      const x = evt.clientX, y = evt.clientY;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      try {
        root.classList.add('theme-anim');
        const vt = document.startViewTransition(set);
        vt.ready.then(() => {
          root.animate(
            { clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] },
            { duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
          );
        }).catch(() => {});
        vt.finished.finally(() => root.classList.remove('theme-anim'));
        return;
      } catch (_) { root.classList.remove('theme-anim'); }
    }
    set();
  }
  function updateThemeUI(id) {
    const t = CFG.themes.find(x => x.id === id) || CFG.themes[0];
    const dot = $('#themeDot');
    const lbl = $('#themeLabel');
    if (dot) dot.style.background = t.c2;
    if (lbl) lbl.textContent = t.name.split(' ')[0];
    $$('.theme-opt').forEach(btn => btn.setAttribute('aria-checked', String(btn.dataset.tid === id)));
  }

  const themeMenu = $('#themeMenu');
  const themeBtn = $('#themeBtn');
  if (themeMenu && themeBtn) {
    themeMenu.innerHTML = '<div class="mono theme-menu-head">Choose Theme</div>' + CFG.themes.map(t =>
      '<button class="theme-opt" role="menuitemradio" aria-checked="false" data-tid="' + t.id + '">' +
        '<span class="theme-opt-left">' +
          '<span class="swatch-pair"><i style="background:' + t.c1 + '"></i><i style="background:' + t.c2 + '"></i></span>' +
          '<span><strong>' + t.name + '</strong><small>' + t.desc + '</small></span>' +
        '</span>' +
        '<span class="mono">●</span>' +
      '</button>'
    ).join('');

    themeBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = themeMenu.hidden;
      themeMenu.hidden = !open;
      themeBtn.setAttribute('aria-expanded', String(open));
    });
    themeMenu.addEventListener('click', e => {
      const opt = e.target.closest('.theme-opt');
      if (!opt) return;
      applyTheme(opt.dataset.tid, e);
      themeMenu.hidden = true;
      themeBtn.setAttribute('aria-expanded', 'false');
      toast('Theme: ' + opt.querySelector('strong').textContent);
    });
    document.addEventListener('click', e => {
      if (!themeMenu.hidden && !themeMenu.contains(e.target) && e.target !== themeBtn && !themeBtn.contains(e.target)) {
        themeMenu.hidden = true;
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  updateThemeUI(getTheme());

  /* Pull Cord Quick-Cycle across themes */
  const cord = $('#cord');
  if (cord) {
    cord.addEventListener('click', e => {
      if (G && !RM) gsap.fromTo(cord, { y: 0 }, { y: 22, duration: .18, yoyo: true, repeat: 1, ease: 'power2.out' });
      const cur = getTheme();
      const idx = CFG.themes.findIndex(t => t.id === cur);
      const next = CFG.themes[(idx + 1) % CFG.themes.length];
      const r = e.currentTarget.getBoundingClientRect();
      applyTheme(next.id, { clientX: r.left + 11, clientY: r.bottom });
      toast('Theme: ' + next.name);
    });
  }

  /* ---------- True Dhaka (Asia/Dhaka) Live Clock ---------- */
  const clk = $('#clock');
  if (clk) {
    const tick = () => {
      const n = new Date();
      try {
        const tm = n.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Dhaka' }).toLowerCase().replace(' ', '');
        const dt = n.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Dhaka' });
        clk.innerHTML = 'Dhaka <b>' + tm + '</b> · ' + dt;
      } catch (_) {
        const tm = n.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
        const dt = n.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        clk.innerHTML = 'Dhaka <b>' + tm + '</b> · ' + dt;
      }
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Native Cursor (No X-Ray Circle) ---------- */
  const cursor = $('#cursor');
  if (cursor) cursor.style.display = 'none';

  /* ---------- Project Card & Case Study Modal Helper ---------- */
  function artMarkup(p) {
    const media = p.img ? '<img src="' + p.img + '" alt="' + p.t + ' preview" width="800" height="1000" loading="lazy" decoding="async">' : '<i style="background:' + p.art + '"></i>';
    return '<div class="art">' + media + '<span class="art-badge mono">' + p.badge + '</span></div>';
  }
  function cardInner(p) {
    return artMarkup(p) +
      '<div class="meta"><strong>' + p.t + '</strong><span class="mono mute">' + CATS[p.c] + ' · ' + p.y + '</span></div>' +
      (p.sub ? '<p class="card-sub">' + p.sub + '</p>' : '');
  }
  function matchesCat(p, k) {
    if (k === 'all') return true;
    return p.c === k || (Array.isArray(p.cats) && p.cats.includes(k));
  }

  let lastFocus = null;
  let activeGal = null, activeGalIdx = 0;

  function setGalShot(idx) {
    const panel = $('#panel');
    if (!activeGal || !activeGal.length || !panel) return;
    activeGalIdx = (idx + activeGal.length) % activeGal.length;
    const item = activeGal[activeGalIdx];
    const img = $('#mMainImg');
    const cap = $('#mGalCap');
    const cnt = $('#mGalCnt');
    if (img) { img.src = item.src; img.alt = item.cap; }
    if (cap) cap.textContent = item.cap;
    if (cnt) cnt.textContent = (activeGalIdx + 1) + ' / ' + activeGal.length;
    $$('.gal-thumb', panel).forEach((b, k) => b.setAttribute('aria-selected', String(k === activeGalIdx)));
  }

  function openModal(i) {
    const p = P[i];
    const modal = $('#modal'), panel = $('#panel');
    if (!p || !modal || !panel) return;
    lastFocus = document.activeElement;
    activeGal = (p.gallery && p.gallery.length) ? p.gallery : null;
    activeGalIdx = 0;

    let mediaHtml = '';
    if (activeGal) {
      const first = activeGal[0];
      const thumbs = activeGal.length > 1
        ? '<div class="gal-thumbs" role="tablist" aria-label="Project screenshots">' +
            activeGal.map((g, idx) =>
              '<button class="gal-thumb" role="tab" aria-selected="' + String(idx === 0) + '" data-gidx="' + idx + '" title="' + g.cap + '">' +
                '<img src="' + g.src + '" alt="' + g.cap + '" loading="lazy" decoding="async">' +
              '</button>'
            ).join('') +
          '</div>'
        : '';
      mediaHtml =
        '<div class="panel-media">' +
          '<div class="art"><img id="mMainImg" src="' + first.src + '" alt="' + first.cap + '" decoding="async"><span class="art-badge mono">' + p.badge + '</span></div>' +
          '<div class="gal-cap"><span id="mGalCap">' + first.cap + '</span><span class="mono" id="mGalCnt">1 / ' + activeGal.length + '</span></div>' +
          thumbs +
        '</div>';
    } else {
      mediaHtml = artMarkup(p);
    }

    let extLinks = '';
    if (p.live) extLinks += '<a class="btn" style="padding:10px 16px;font-size:.88rem" href="' + p.live + '" target="_blank" rel="noopener">Visit live site ↗</a>';
    if (p.repo) extLinks += '<a class="btn ghost" style="padding:10px 16px;font-size:.88rem" href="' + p.repo + '" target="_blank" rel="noopener">GitHub ↗</a>';
    panel.innerHTML =
      mediaHtml +
      '<div class="pbody">' +
        '<button class="xbtn chip-btn mono" id="mClose">Close ✕</button>' +
        '<span class="mono mute">' + CATS[p.c] + ' · ' + p.y + '</span>' +
        '<h3 id="mTitle">' + p.t + '</h3>' +
        '<dl>' +
          '<div><dt>Role</dt><dd>' + p.role + '</dd></div>' +
          '<div><dt>Problem</dt><dd>' + p.pr + '</dd></div>' +
          '<div><dt>Process</dt><dd>' + p.pc + '</dd></div>' +
          '<div><dt>Result</dt><dd>' + p.rs + ' <b>' + p.m + '</b></dd></div>' +
        '</dl>' +
        (extLinks ? '<div class="p-actions">' + extLinks + '</div>' : '') +
        '<button class="chip-btn mono" id="mBts" aria-expanded="false" style="justify-self:start">Stack &amp; palette</button>' +
        '<div class="bts" id="mBox" hidden>' +
          '<div class="sw">' + p.pal.map(c => '<i style="background:' + c + '" title="' + c + '"></i>').join('') + '</div>' +
          '<span class="mono">Type: ' + p.fonts + '</span>' +
          '<span class="mono">Tools: ' + p.tools + '</span>' +
        '</div>' +
      '</div>';
    modal.hidden = false;
    syncScrollLock();
    if (G) gsap.fromTo(panel, { y: 40, scale: .97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .45, ease: 'power3.out', overwrite: true });
    $('#mClose').focus();
    $('#mClose').onclick = closeModal;
    $('#mBts').onclick = function() {
      const b = $('#mBox'); b.hidden = !b.hidden;
      this.setAttribute('aria-expanded', String(!b.hidden));
      if (!b.hidden && G) gsap.fromTo(b, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .28, overwrite: true });
    };
    $$('.gal-thumb', panel).forEach(btn => {
      btn.addEventListener('click', () => setGalShot(+btn.dataset.gidx));
    });
  }

  function closeModal() {
    const modal = $('#modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    syncScrollLock();
    if (lastFocus && document.body.contains(lastFocus)) safe(() => lastFocus.focus());
  }

  document.addEventListener('click', e => {
    const modal = $('#modal');
    if (modal && !modal.hidden && e.target === modal) closeModal();
  });

  /* ---------- Global Keyboard Shortcuts (Escape & Gallery Arrows) ---------- */
  addEventListener('keydown', e => {
    const modal = $('#modal'), lb = $('#lightbox');
    if (e.key === 'Escape') {
      if (lb && !lb.hidden) closeLightbox();
      else if (themeMenu && !themeMenu.hidden) { themeMenu.hidden = true; themeBtn.setAttribute('aria-expanded', 'false'); }
      else if (modal && !modal.hidden) closeModal();
      else if (openKey && typeof closeRoom === 'function') closeRoom();
    }
    if (lb && !lb.hidden && lbItems.length > 1) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(lbIdx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(lbIdx - 1); }
      return;
    }
    if (modal && !modal.hidden && activeGal && activeGal.length > 1) {
      if (e.key === 'ArrowRight') { e.preventDefault(); setGalShot(activeGalIdx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setGalShot(activeGalIdx - 1); }
    }
  });

  /* ---------- Global Hover 3D Tilt (Registered Once) ---------- */
  if (G && !RM && FINE) {
    const TILT = '.card,.dir-card,.quiz,.step';
    let tEl = null;
    const resetTilt = () => {
      if (!tEl) return;
      if (document.body.contains(tEl)) {
        gsap.to(tEl, { rotateX: 0, rotateY: 0, duration: .5, ease: 'power3.out', overwrite: 'auto' });
      }
      tEl = null;
    };
    document.addEventListener('mousemove', e => {
      const modal = $('#modal');
      if (modal && !modal.hidden) { resetTilt(); return; }
      const el = e.target.closest ? e.target.closest(TILT) : null;
      if (tEl && tEl !== el) resetTilt();
      if (!el) return;
      tEl = el;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      gsap.to(el, { rotateY: px * 8, rotateX: -py * 8, transformPerspective: 900, duration: .42, ease: 'power2.out', overwrite: 'auto' });
    });
    document.documentElement.addEventListener('mouseleave', resetTilt);
  }

  /* ==========================================================================
     PAGE MODULES (Teardown + Re-Init cleanly on every PJAX route change)
     ========================================================================== */
  function registerCleanup(fn) {
    pageCleanups.push(fn);
  }

  function teardownPage() {
    closeModal();
    closeLightbox();
    if (openKey && typeof closeRoom === 'function') closeRoom(true);
    pageCleanups.forEach(fn => safe(fn));
    pageCleanups = [];
    openRoom = null;
    closeRoom = null;
    openKey = null;
    if (G && window.ScrollTrigger) {
      ScrollTrigger.getAll().forEach(st => st.kill());
    }
    syncScrollLock();
  }

  function initPortraitSpotlight() {
    if (!CFG.portraitSrc) return;
    const box = $('#portraitBox');
    if (!box) return;
    if (!box.querySelector('.p-layer')) {
      box.innerHTML =
        '<img class="p-layer p-bw" src="' + CFG.portraitSrc + '" alt="' + CFG.name + ' — Full-Stack Web &amp; Android Developer portrait" width="960" height="1423" fetchpriority="high" decoding="async">' +
        '<img class="p-layer p-color" src="' + CFG.portraitSrc + '" alt="" aria-hidden="true" width="960" height="1423" decoding="async">' +
        '<span class="p-ring" aria-hidden="true"></span>';
    }
    const capLeft = $('.portrait figcaption span:first-child');
    const capRight = $('.portrait figcaption span:last-child');
    if (capLeft) capLeft.textContent = CFG.name + ' · Dhaka';
    if (capRight) capRight.textContent = FINE ? 'Move cursor to reveal color' : 'Tap for color';

    if (FINE) {
      let tx = 0, ty = 0, cx = 0, cy = 0, active = false, spotRaf = 0;
      const stepSpot = () => {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        box.style.setProperty('--px', cx.toFixed(1) + 'px');
        box.style.setProperty('--py', cy.toFixed(1) + 'px');
        if (active || Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
          spotRaf = requestAnimationFrame(stepSpot);
        } else {
          spotRaf = 0;
        }
      };
      box.addEventListener('pointerenter', e => {
        const r = box.getBoundingClientRect();
        tx = cx = e.clientX - r.left;
        ty = cy = e.clientY - r.top;
        box.style.setProperty('--px', cx.toFixed(1) + 'px');
        box.style.setProperty('--py', cy.toFixed(1) + 'px');
        active = true;
        box.classList.add('spot-on');
        if (!spotRaf) spotRaf = requestAnimationFrame(stepSpot);
      });
      box.addEventListener('pointermove', e => {
        const r = box.getBoundingClientRect();
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        if (!active) { active = true; box.classList.add('spot-on'); }
        if (!spotRaf) spotRaf = requestAnimationFrame(stepSpot);
      });
      box.addEventListener('pointerleave', () => {
        active = false;
        box.classList.remove('spot-on');
      });
      registerCleanup(() => { if (spotRaf) cancelAnimationFrame(spotRaf); });
    }
  }

  function initHomePage(isInitialLoad) {
    const greet = $('#greet');
    if (greet) {
      const h = new Date().getHours();
      greet.textContent = (h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 21 ? 'Good evening' : 'Good night') + ' · welcome to the studio';
    }
    const loader = $('#loader');
    let seenIntro = null;
    try { seenIntro = sessionStorage.getItem('hm-intro-seen'); } catch (_) {}
    let heroDone = false;
    function finishLoader() {
      if (loader) loader.style.display = 'none';
      loaderActive = false;
      syncScrollLock();
      heroIn();
    }
    function heroIn() {
      if (heroDone || !G) return;
      heroDone = true;
      gsap.fromTo('#heroH .line>span', { yPercent: 110 }, { yPercent: 0, duration: .9, stagger: .08, ease: 'power4.out', overwrite: true });
      gsap.fromTo('.hero-foot > *', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .75, stagger: .07, delay: .2, ease: 'power3.out', overwrite: true });
      gsap.fromTo('.portrait', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay: .15, ease: 'power3.out', overwrite: true });
    }
    if (loader) {
      if (!isInitialLoad || seenIntro || !G || RM) {
        finishLoader();
      } else {
        loaderActive = true;
        syncScrollLock();
        try { sessionStorage.setItem('hm-intro-seen', '1'); } catch (_) {}
        const nm = $('#ldName');
        nm.innerHTML = '';
        CFG.name.split('').forEach(c => {
          const s = document.createElement('span'), i = document.createElement('i');
          i.textContent = c === ' ' ? '\u00A0' : c; s.appendChild(i); nm.appendChild(s);
        });
        const cnt = { v: 0 };
        const tl = gsap.timeline({ onComplete: finishLoader });
        tl.from('#ldName i', { yPercent: 110, duration: .8, stagger: .035, ease: 'power4.out' })
          .to(cnt, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { const cEl = $('#ldCount'); if (cEl) cEl.textContent = String(Math.round(cnt.v)).padStart(3, '0'); } }, .12)
          .to('#ldBar', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, .12)
          .to('#ldName i', { yPercent: -110, duration: .44, stagger: .018, ease: 'power3.in' }, '+=.06')
          .to(loader, { yPercent: -100, duration: .72, ease: 'power4.inOut' }, '-=.16');
        const safety = setTimeout(() => { if (loaderActive) finishLoader(); }, 4600);
        registerCleanup(() => { clearTimeout(safety); tl.kill(); });
      }
    }
    const hero = $('#top');
    if (hero) {
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect(), s = $('.spot', hero);
        if (s) { s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
      });
      hero.addEventListener('mouseleave', () => { const s = $('.spot', hero); if (s) s.style.setProperty('--mx', '-999px'); });
      const por = $('.portrait', hero);
      if (por) por.addEventListener('touchstart', function() { this.classList.toggle('on'); }, { passive: true });
    }
  }

  /* ==========================================================================
     SIX DOORS HALL — Glitch-Free Touchpad Swipe + Working ← / → Controls
     ========================================================================== */
  function initWorldHall(page) {
    if (!$('#doors') || !$('#rail') || !$('#room')) return;
    const hall = $('.hall'), rail = $('#rail'), doorsEl = $('#doors'), infoEl = $('#hallInfo'), pop = $('#pop');
    const prevBtn = $('#prevBtn'), nextBtn = $('#nextBtn');
    const scenes = {}; let curScene = 'ux', sceneTl = null, cleanups = [];

    function cleanScene() {
      cleanups.forEach(f => safe(f));
      cleanups = [];
      if (sceneTl) { sceneTl.kill(); sceneTl = null; }
      if (G) {
        gsap.killTweensOf(['.door-l', '.door-r', '.shade', '.behind', '.behind > *', '.light', '.frame', '.knob', '#browser', '.page > *', '.tiles div', '.web-shot', '#phone', '.app-copy > *', '#shutter', '#flash', '.ph', '#poster', '#sa', '#sb', '#sc', '#moWord i']);
      }
    }

    scenes.ux = () => {
      gsap.set('.door-l', { rotateY: 0 }); gsap.set('.door-r', { rotateY: 0 }); gsap.set('.shade', { opacity: 0 });
      gsap.set('.behind', { scale: .88, opacity: .6 }); gsap.set('.light', { opacity: 0, scaleX: .05 }); gsap.set('.frame', { scale: .9 }); gsap.set('.knob', { rotate: 0 });
      gsap.set('.behind > *', { y: 18, opacity: 0 });
      sceneTl = gsap.timeline({ delay: .3 });
      sceneTl.to('.knob', { rotate: 35, duration: .25, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0)
        .to('.door-l', { rotateY: 104, duration: 1.9, ease: 'power3.inOut' }, .45)
        .to('.door-r', { rotateY: -104, duration: 1.9, ease: 'power3.inOut' }, .45)
        .to('.shade', { opacity: .7, duration: 1.9, ease: 'power2.in' }, .45)
        .to('.light', { opacity: 1, scaleX: 1, duration: .85, ease: 'power2.out' }, .5)
        .to('.light', { opacity: 0, duration: 1.1, ease: 'power1.in' }, 1.4)
        .to('.behind', { scale: 1, opacity: 1, duration: 1.6, ease: 'power2.out' }, .55)
        .to('.frame', { scale: 1.02, duration: 2.6, ease: 'power2.inOut' }, 0)
        .to('.behind > *', { y: 0, opacity: 1, stagger: .11, duration: .65, ease: 'power3.out' }, 1.55);
    };
    scenes.web = () => {
      gsap.set('#browser', { scale: .28, y: 50, rotateX: 25, transformPerspective: 900, opacity: 0 });
      gsap.set('.page > *', { y: 20, opacity: 0 });
      gsap.set('.tiles div, .web-shot', { scale: .94, opacity: 0 });
      sceneTl = gsap.timeline({ delay: .18 });
      sceneTl.to('#browser', { opacity: 1, duration: .4 }, 0)
        .to('#browser', { scale: 1, y: 0, rotateX: 0, duration: 1.35, ease: 'expo.out' }, 0)
        .to('.page > *', { y: 0, opacity: 1, stagger: .11, duration: .65, ease: 'power3.out' }, .75)
        .to('.tiles div, .web-shot', { scale: 1, opacity: 1, stagger: .09, duration: .6, ease: 'power3.out' }, .95);
    };
    scenes.app = () => {
      const phone = $('#phone'), scr = $$('.scr'); let idx = 0;
      const show = i => { scr.forEach((s, k) => s.classList.toggle('on', k === i)); idx = i; };
      show(0);
      gsap.set(phone, { rotateY: -80, rotateX: 8, y: 60, opacity: 0 });
      gsap.set('.app-copy > *', { x: 30, opacity: 0 });
      sceneTl = gsap.timeline({ delay: .18 });
      sceneTl.to(phone, { opacity: 1, y: 0, rotateY: -22, rotateX: 4, duration: 1.35, ease: 'expo.out' })
        .to('.app-copy > *', { x: 0, opacity: 1, stagger: .11, duration: .65, ease: 'power3.out' }, .45);
      const stage = $('#stage');
      const mv = e => {
        const r = stage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(phone, { rotateY: -22 + px * 50, rotateX: 4 - py * 24, duration: .8, ease: 'power2.out', overwrite: 'auto' });
      };
      stage.addEventListener('mousemove', mv);
      const auto = setInterval(() => show((idx + 1) % scr.length), 2800);
      if ($('#protoBtn')) $('#protoBtn').onclick = () => show((idx + 1) % scr.length);
      cleanups.push(() => { stage.removeEventListener('mousemove', mv); clearInterval(auto); });
    };
    scenes.systems = () => {
      gsap.set('#shutter', { '--r': '0%' }); gsap.set('#flash', { opacity: 0 }); gsap.set('.ph', { scale: 1.08 });
      sceneTl = gsap.timeline({ delay: .4 });
      sceneTl.to('#flash', { opacity: .9, duration: .08 }).to('#flash', { opacity: 0, duration: .5 })
        .to('#shutter', { '--r': '101%', duration: 1.45, ease: 'power3.inOut' }, .05)
        .to('.ph', { scale: 1, duration: 1.5, stagger: .09, ease: 'power2.out' }, .1);
    };
    scenes.graphic = () => {
      const p = $('#poster');
      gsap.set(p, { rotateY: -60, opacity: 0 });
      sceneTl = gsap.timeline();
      sceneTl.to(p, { opacity: 1, duration: .5 }, 0).to(p, { rotateY: -28, duration: 1, ease: 'power3.out' }, 0)
        .to(p, { rotateY: 28, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true });
      const r = $('#baRange'), ba = $('#ba');
      if (r && ba) {
        ba.style.setProperty('--p', r.value + '%');
        r.oninput = () => ba.style.setProperty('--p', r.value + '%');
      }
    };
    scenes.motion = () => {
      const words = ['BUILD', 'GLASS', 'FLOW', 'SHIP']; let i = 0, timer = 0;
      const wd = $('#moWord');
      gsap.set(['#sa', '#sb', '#sc'], { x: 0, y: 0, rotation: 0, scale: 1, borderRadius: '0%' });
      const put = () => {
        if (!wd) return;
        wd.innerHTML = '';
        words[i].split('').forEach(ch => { const s = document.createElement('span'), n = document.createElement('i'); n.textContent = ch; s.appendChild(n); wd.appendChild(s); });
        gsap.fromTo('#moWord i', { yPercent: 115, rotate: 8 }, { yPercent: 0, rotate: 0, duration: .75, stagger: .055, ease: 'power4.out' });
        gsap.to('#moWord i', { yPercent: -115, duration: .48, stagger: .035, ease: 'power3.in', delay: 1.5 });
        i = (i + 1) % words.length; timer = setTimeout(put, 2200);
      };
      put();
      cleanups.push(() => { clearTimeout(timer); });
      sceneTl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.2, ease: 'power2.inOut' } });
      sceneTl.to('#sa', { borderRadius: '50%', rotation: 180, x: 60, scale: 1.15 }, 0)
        .to('#sb', { borderRadius: '50%', rotation: -120, y: -50, scale: 1.5 }, 0)
        .to('#sc', { borderRadius: '50%', x: -80, y: 60, scale: 2 }, 0);
    };

    function showScene(k) {
      cleanScene(); curScene = k;
      $$('.scene').forEach(s => s.classList.toggle('on', s.dataset.k === k));
      if (G) safe(() => scenes[k]());
    }
    $$('[data-replay]').forEach(b => b.addEventListener('click', () => showScene(curScene)));

    doorsEl.innerHTML = '';
    ORDER.forEach(k => {
      const d = D[k];
      const sl = document.createElement('div'); sl.className = 'slot'; sl.dataset.k = k;
      const b = document.createElement('button'); b.className = 'door-btn'; b.dataset.k = k; b.dataset.cursor = 'Enter'; b.style.setProperty('--c', d.c);
      b.setAttribute('aria-label', 'Enter the ' + d.plate + ' room');
      b.innerHTML = '<span class="arch"></span><span class="glow-in"></span><span class="leaf"><span class="plate">' + d.plate.replace(' ', '<br>') + '</span><i class="lever"></i><i class="keyh"></i></span>';
      sl.appendChild(b); doorsEl.appendChild(sl);
    });

    const slots = $$('.slot', doorsEl);
    const doorBtns = $$('.door-btn', doorsEl);
    let infoKey = '', busy = false, lastDoor = null, dragged = false, popOn = false, raf2 = 0;
    let railTween = null, navIndex = 0;

    function slotCenter(idx) {
      const sl = slots[idx];
      if (!sl) return 0;
      const maxS = Math.max(0, rail.scrollWidth - rail.clientWidth);
      const raw = sl.offsetLeft + sl.offsetWidth / 2 - rail.clientWidth / 2;
      return Math.max(0, Math.min(maxS, raw));
    }

    function nearestIndex() {
      const center = rail.scrollLeft + rail.clientWidth / 2;
      let bestIdx = 0, bestDist = Infinity;
      for (let i = 0; i < slots.length; i++) {
        const d = Math.abs(slots[i].offsetLeft + slots[i].offsetWidth / 2 - center);
        if (d < bestDist) { bestDist = d; bestIdx = i; }
      }
      return bestIdx;
    }

    function syncArrows(forcedIdx) {
      const idx = typeof forcedIdx === 'number' ? forcedIdx : nearestIndex();
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= slots.length - 1;
    }

    function stopRailTween() {
      if (railTween) {
        railTween.kill();
        railTween = null;
      }
    }

    function markHot(k, slot) {
      doorBtns.forEach(b => b.classList.toggle('hot', b.dataset.k === k));
      hall.style.setProperty('--glow', D[k].c);
      if (slot) {
        const hr = hall.getBoundingClientRect(), sr = slot.getBoundingClientRect();
        if (hr.width > 0) hall.style.setProperty('--gx', ((sr.left + sr.width / 2 - hr.left) / hr.width * 100) + '%');
      }
    }
    function listHTML(d) { return '<ul class="chk">' + d.list.map(x => '<li>' + x + '</li>').join('') + '</ul>'; }
    function renderInfo(k) {
      const d = D[k];
      infoEl.innerHTML = '<div><span class="mono" style="color:rgba(237,230,216,.55)">' + d.plate + '</span><h3>' + d.n + '</h3><p class="mono">' + d.sub + '</p><button class="btn-s" data-enter="' + k + '">Enter the room →</button></div>' + listHTML(d);
      if (G && !RM) gsap.fromTo('#hallInfo h3,#hallInfo p,#hallInfo .btn-s,#hallInfo li', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .42, stagger: .04, overwrite: true });
    }
    function showPop(k, btn) {
      const d = D[k], hr = hall.getBoundingClientRect(), br = btn.getBoundingClientRect();
      pop.style.setProperty('--c', d.c);
      pop.innerHTML = '<span class="mono" style="color:rgba(237,230,216,.55)">' + d.plate + '</span><h4>' + d.n + '</h4><p class="mono">' + d.sub + '</p>' + listHTML(d) + '<span class="mono pop-go">Click to enter →</span>';
      const pw = Math.min(310, hr.width - 24), ph = pop.offsetHeight;
      let left = br.right - hr.left + 22, side = 1;
      if (left + pw > hr.width - 12) { left = br.left - hr.left - pw - 22; side = -1; }
      left = Math.max(12, Math.min(left, hr.width - pw - 12));
      let top = br.top - hr.top + 40; top = Math.max(56, Math.min(top, hr.height - ph - 44));
      pop.style.left = left + 'px'; pop.style.top = top + 'px'; popOn = true;
      if (G && !RM) {
        gsap.fromTo(pop, { autoAlpha: 0, x: -20 * side }, { autoAlpha: 1, x: 0, duration: .34, ease: 'power3.out', overwrite: true });
      } else { pop.style.opacity = 1; pop.style.visibility = 'visible'; }
    }
    function hidePop() {
      if (!popOn) return; popOn = false;
      if (G && !RM) gsap.to(pop, { autoAlpha: 0, duration: .18, overwrite: true });
      else { pop.style.opacity = 0; pop.style.visibility = 'hidden'; }
      if (FINE) doorBtns.forEach(b => b.classList.remove('hot'));
    }

    function update() {
      raf2 = 0;
      const cw = rail.clientWidth, sc = rail.scrollLeft;
      if (!cw) return;
      let bestIdx = 0, bestAbs = 9;
      for (let i = 0; i < slots.length; i++) {
        const sl = slots[i];
        const dist = sl.offsetLeft + sl.offsetWidth / 2 - sc - cw / 2;
        let t = dist / (cw * 0.5);
        t = Math.max(-1.25, Math.min(1.25, t));
        const a = Math.abs(t);
        sl.style.transform = 'perspective(1100px) translate3d(0,0,' + (-a * 175).toFixed(1) + 'px) rotateY(' + (-t * 28).toFixed(2) + 'deg) scale(' + (1 - a * 0.045).toFixed(3) + ')';
        sl.style.setProperty('--dim', Math.min(0.62, a * 0.52).toFixed(3));
        if (a < bestAbs) { bestAbs = a; bestIdx = i; }
      }
      if (!railTween) {
        navIndex = bestIdx;
        syncArrows(bestIdx);
      }
      const best = slots[bestIdx];
      if (best && !FINE && best.dataset.k !== infoKey) {
        infoKey = best.dataset.k;
        renderInfo(infoKey);
        markHot(infoKey, best);
      }
      const sw = rail.scrollWidth, f = $('#rbarFill');
      if (sw > 0 && f) {
        f.style.width = (cw / sw * 100) + '%';
        f.style.marginLeft = (sc / sw * 100) + '%';
      }
    }

    function scheduleUpdate() {
      if (!raf2) raf2 = requestAnimationFrame(update);
    }

    function goToDoor(idx) {
      const clamped = Math.max(0, Math.min(slots.length - 1, idx));
      navIndex = clamped;
      syncArrows(clamped);
      if (FINE) hidePop();
      stopRailTween();
      const target = slotCenter(clamped);
      if (G && !RM) {
        railTween = gsap.to(rail, {
          scrollLeft: target,
          duration: 0.55,
          ease: 'power3.out',
          overwrite: true,
          onUpdate: scheduleUpdate,
          onComplete: () => { railTween = null; scheduleUpdate(); syncArrows(clamped); }
        });
      } else {
        rail.scrollLeft = target;
        scheduleUpdate();
      }
    }

    if (nextBtn) nextBtn.addEventListener('click', () => {
      const base = railTween ? navIndex : nearestIndex();
      goToDoor(base + 1);
    });
    if (prevBtn) prevBtn.addEventListener('click', () => {
      const base = railTween ? navIndex : nearestIndex();
      goToDoor(base - 1);
    });

    rail.addEventListener('scroll', () => {
      scheduleUpdate();
      if (FINE) hidePop();
    }, { passive: true });

    rail.addEventListener('wheel', e => {
      if (openKey) return;
      const absX = Math.abs(e.deltaX), absY = Math.abs(e.deltaY);
      if (absX > absY && absX > 0.5) {
        stopRailTween();
        e.stopPropagation();
        if (FINE) hidePop();
      } else if (e.shiftKey && absY > 0) {
        stopRailTween();
        e.preventDefault();
        e.stopPropagation();
        rail.scrollLeft += e.deltaY;
        if (FINE) hidePop();
      }
    }, { passive: false });

    rail.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goToDoor((railTween ? navIndex : nearestIndex()) + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goToDoor((railTween ? navIndex : nearestIndex()) - 1); }
    });
    doorsEl.addEventListener('focusin', e => {
      const b = e.target.closest('.door-btn');
      if (b) {
        const idx = slots.indexOf(b.parentElement);
        if (idx >= 0) goToDoor(idx);
      }
    });

    let down = false, sx = 0, sl0 = 0;
    rail.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      stopRailTween();
      down = true; dragged = false; sx = e.clientX; sl0 = rail.scrollLeft;
    });
    const onPtrMove = e => {
      if (!down) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 6) { dragged = true; rail.classList.add('drag'); hidePop(); }
      if (dragged) rail.scrollLeft = sl0 - dx;
    };
    const onPtrUp = () => {
      if (!down) return;
      down = false; rail.classList.remove('drag');
      setTimeout(() => { dragged = false; }, 0);
    };
    const onWinResize = () => { if (FINE) hidePop(); scheduleUpdate(); };
    addEventListener('pointermove', onPtrMove);
    addEventListener('pointerup', onPtrUp);
    addEventListener('resize', onWinResize);

    doorsEl.addEventListener('mouseover', e => {
      if (!FINE || down || railTween) return;
      const b = e.target.closest('.door-btn');
      if (b) { markHot(b.dataset.k, b.parentElement); showPop(b.dataset.k, b); }
      else hidePop();
    });
    hall.addEventListener('mouseleave', hidePop);
    doorsEl.addEventListener('click', e => {
      if (dragged) return;
      const b = e.target.closest('.door-btn');
      if (!b) return;
      const idx = slots.indexOf(b.parentElement);
      const sl = b.parentElement, off = sl.offsetLeft + sl.offsetWidth / 2 - rail.scrollLeft - rail.clientWidth / 2;
      if (!FINE && Math.abs(off) > sl.offsetWidth * 0.4 && idx >= 0) {
        goToDoor(idx);
        setTimeout(() => enter(b.dataset.k, b), 520);
      } else {
        enter(b.dataset.k, b);
      }
    });
    infoEl.addEventListener('click', e => {
      const t = e.target.closest('[data-enter]');
      if (t) enter(t.dataset.enter, $('.door-btn[data-k="' + t.dataset.enter + '"]', doorsEl));
    });

    update();
    const initTimer = setTimeout(update, 260);

    const doorsIn = () => {
      if (!G || RM) return;
      gsap.fromTo(doorBtns, { x: 80, rotateY: -36, opacity: 0 }, { x: 0, rotateY: 0, opacity: 1, duration: 1.0, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', overwrite: true });
    };
    if (G && !RM) {
      if (page === 'world') doorsIn();
      else ScrollTrigger.create({ trigger: '#rail', start: 'top 90%', once: true, onEnter: doorsIn });
    }

    let dustObs = null, dustRaf = 0;
    if (!RM) {
      const cv = document.createElement('canvas'), cx = cv.getContext('2d');
      cv.className = 'dust'; cv.setAttribute('aria-hidden', 'true'); hall.prepend(cv);
      let w = 0, h = 0, on = false; const pts = [];
      function sizeDust() { const r = hall.getBoundingClientRect(); w = cv.width = Math.max(1, Math.round(r.width)); h = cv.height = Math.max(1, Math.round(r.height)); }
      sizeDust();
      addEventListener('resize', sizeDust);
      for (let i = 0; i < 34; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.6, v: .14 + Math.random() * .34, s: Math.random() * 100, a: .14 + Math.random() * .4 });
      function loopDust() {
        dustRaf = 0; if (!on) return;
        cx.clearRect(0, 0, w, h); cx.fillStyle = '#ffe6b0';
        for (let i = 0; i < pts.length; i++) {
          const q = pts[i];
          q.y -= q.v; q.x += Math.sin((q.y + q.s) / 40) * .22;
          if (q.y < -5) { q.y = h + 5; q.x = Math.random() * w; }
          cx.globalAlpha = q.a; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fill();
        }
        dustRaf = requestAnimationFrame(loopDust);
      }
      dustObs = new IntersectionObserver(es => { on = es[0].isIntersecting; if (on && !dustRaf) dustRaf = requestAnimationFrame(loopDust); });
      dustObs.observe(hall);
      registerCleanup(() => {
        on = false;
        if (dustRaf) cancelAnimationFrame(dustRaf);
        if (dustObs) dustObs.disconnect();
        removeEventListener('resize', sizeDust);
      });
    }

    const rmStage = $('#rmStage'), stageEl = $('#stage');
    if (rmStage && stageEl) rmStage.appendChild(stageEl);
    const rg = $('#rmGrid');
    function fillWork(k) {
      if (!rg) return;
      rg.innerHTML = '';
      const list = P.map((p, i) => [p, i]).filter(x => matchesCat(x[0], k));
      if (!list.length) { rg.innerHTML = '<p class="mute">More builds coming soon.</p>'; return; }
      list.forEach(x => {
        const p = x[0], i = x[1];
        const a = document.createElement('a');
        a.className = 'card'; a.href = 'project.html?id=' + encodeURIComponent(p.slug); a.dataset.i = i;
        a.innerHTML = cardInner(p);
        rg.appendChild(a);
      });
    }

    function enter(k, btn) {
      if (busy || openKey) return; busy = true; lastDoor = btn;
      if (!G || RM || !btn) { openRoom(k); busy = false; return; }
      const r = btn.getBoundingClientRect(), L = $('#enterLayer');
      if (!L) { openRoom(k); busy = false; return; }
      const g = btn.cloneNode(true); g.classList.add('ghost'); g.removeAttribute('data-cursor'); g.tabIndex = -1; g.setAttribute('aria-hidden', 'true');
      Object.assign(g.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', aspectRatio: 'auto' });
      L.appendChild(g); L.style.pointerEvents = 'auto';
      gsap.set(g, { transformOrigin: '50% 55%' });
      const sc = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.7;
      const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height * .55);
      gsap.timeline({ onComplete: () => { openRoom(k); gsap.to(L, { opacity: 0, duration: .55, onComplete: () => { L.innerHTML = ''; L.style.cssText = ''; busy = false; } }); } })
        .to(L, { backgroundColor: 'rgba(5,5,4,.96)', duration: .38 }, 0)
        .to($('.leaf', g), { rotateY: -100, duration: .85, ease: 'power3.inOut' }, .08)
        .to(g, { x: dx, y: dy, scale: sc, duration: 1.15, ease: 'power3.in' }, .36)
        .to(L, { backgroundColor: '#f3dfa8', duration: .28, ease: 'power1.in' }, 1.25);
    }

    openRoom = function(k) {
      const d = D[k], room = $('#room');
      if (!d || !room) return;
      openKey = k;
      const i = ORDER.indexOf(k), nx = ORDER[(i + 1) % ORDER.length];
      room.style.setProperty('--c', d.c);
      $('#rmPlate').textContent = d.plate; $('#rmName').textContent = d.n; $('#rmTag').textContent = d.tag;
      $('#rmCount').textContent = 'Room ' + (i + 1) + ' of ' + ORDER.length;
      $('#rmList').innerHTML = d.list.map(x => '<li>' + x + '</li>').join('');
      $('#rmTools').innerHTML = d.tools.map(x => '<span>' + x + '</span>').join('');
      $('#rmStats').innerHTML = d.stats.map(x => '<div><strong>' + x[0] + '</strong><span class="mono mute">' + x[1] + '</span></div>').join('');
      $('#rmNext').textContent = 'Next door: ' + D[nx].plate + ' →';
      $('#rmNext').onclick = () => openRoom(nx);
      $('#rmContact').onclick = () => {
        if ($('#contact')) { closeRoom(); setTimeout(() => goTo('contact'), 60); }
        else { closeRoom(true); navigateTo('contact.html'); }
      };
      fillWork(k);
      room.hidden = false; room.scrollTop = 0;
      syncScrollLock();
      showScene(k);
      try { if (location.hash.slice(1) !== k) history.replaceState(null, '', location.pathname + location.search + '#' + k); } catch (_) {}
      if (G && !RM) {
        gsap.fromTo('.rm-in', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: .72, stagger: .06, ease: 'power3.out', delay: .06, overwrite: true });
      }
      $('#rmBack').focus({ preventScroll: true });
    };

    closeRoom = function(silent) {
      if (!openKey) return;
      openKey = null; cleanScene();
      const room = $('#room');
      if (room) room.hidden = true;
      syncScrollLock();
      if (!silent) {
        try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
        if (lastDoor && document.body.contains(lastDoor)) safe(() => lastDoor.focus({ preventScroll: true }));
      }
    };

    const rmBack = $('#rmBack');
    if (rmBack) rmBack.onclick = () => closeRoom();

    const onHash = () => {
      const h = location.hash.slice(1);
      if (D[h]) { if (openKey !== h) openRoom(h); }
      else if (openKey) closeRoom();
    };
    addEventListener('hashchange', onHash);
    const h0 = location.hash.slice(1);
    if (D[h0]) openRoom(h0);

    registerCleanup(() => {
      clearTimeout(initTimer);
      stopRailTween();
      cleanScene();
      if (raf2) cancelAnimationFrame(raf2);
      removeEventListener('pointermove', onPtrMove);
      removeEventListener('pointerup', onPtrUp);
      removeEventListener('resize', onWinResize);
      removeEventListener('hashchange', onHash);
    });
  }

  function initProjectsGrid() {
    if (!$('#filters') || !$('#grid')) return;
    const fWrap = $('#filters'), grid = $('#grid'), searchIn = $('#projSearch'), countEl = $('#projCount'), emptyEl = $('#projEmpty');
    fWrap.innerHTML = '';
    const existingCards = $$('#grid .card');
    if (!existingCards.length) {
      grid.innerHTML = '';
    }

    let activeCat = new URLSearchParams(location.search).get('cat') || 'all';
    if (!CATS[activeCat]) activeCat = 'all';
    let query = '';

    Object.keys(CATS).forEach(k => {
      const b = document.createElement('button');
      b.className = 'fchip mono'; b.textContent = CATS[k]; b.dataset.k = k;
      b.setAttribute('aria-pressed', String(k === activeCat));
      fWrap.appendChild(b);
    });
    if (!existingCards.length) {
      P.forEach((p, i) => {
        const a = document.createElement('a');
        a.className = 'card'; a.href = 'project.html?id=' + encodeURIComponent(p.slug);
        a.dataset.cat = p.c; a.dataset.i = i;
        a.dataset.search = (p.t + ' ' + (p.sub || '') + ' ' + p.tools + ' ' + p.badge + ' ' + p.pr + ' ' + p.pc).toLowerCase();
        a.innerHTML = cardInner(p);
        grid.appendChild(a);
      });
    }
    function applyFilter(animate) {
      const vis = [];
      $$('#grid .card').forEach(c => {
        const p = P[+c.dataset.i];
        const catOk = matchesCat(p, activeCat);
        const qOk = !query || c.dataset.search.includes(query);
        const on = catOk && qOk;
        c.style.display = on ? '' : 'none';
        if (on) vis.push(c);
      });
      if (countEl) countEl.textContent = vis.length + ' of ' + P.length + ' builds shown';
      if (emptyEl) emptyEl.hidden = vis.length > 0;
      if (animate && G && vis.length) gsap.fromTo(vis, { y: 18, opacity: 0, scale: .98 }, { y: 0, opacity: 1, scale: 1, duration: .42, stagger: .04, ease: 'power3.out', overwrite: true });
      if (G) ScrollTrigger.refresh();
    }
    fWrap.addEventListener('click', e => {
      const b = e.target.closest('.fchip'); if (!b) return;
      activeCat = b.dataset.k;
      $$('.fchip', fWrap).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      applyFilter(true);
    });
    if (searchIn) searchIn.addEventListener('input', () => { query = searchIn.value.trim().toLowerCase(); applyFilter(false); });
    if ($('#resetProj')) {
      $('#resetProj').addEventListener('click', () => {
        activeCat = 'all'; query = '';
        if (searchIn) searchIn.value = '';
        $$('.fchip', fWrap).forEach(x => x.setAttribute('aria-pressed', String(x.dataset.k === 'all')));
        applyFilter(true);
      });
    }

    applyFilter(false);
  }

  function initJourneyTimeline() {
    if (!$('#yr') || !$('#miles')) return;
    const yrEl = $('#yr'), note = $('#yrNote'); let curYear = '2024';
    function setYear(y, n) {
      if (y === curYear) return; curYear = y; yrEl.textContent = y; note.textContent = n;
      if (G) gsap.fromTo(yrEl, { yPercent: 24, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, ease: 'power3.out', overwrite: true });
    }
    if (G) {
      if ($('#steps') && $('#pfill')) {
        gsap.to('#pfill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 80%', end: 'bottom 60%', scrub: true } });
      }
      const items = $$('#miles li');
      items.forEach(li => {
        ScrollTrigger.create({
          trigger: li,
          start: 'top 62%',
          end: 'bottom 42%',
          onEnter: () => setYear(li.dataset.year, li.dataset.note),
          onEnterBack: () => setYear(li.dataset.year, li.dataset.note)
        });
      });
      if (items.length) {
        const last = items[items.length - 1];
        ScrollTrigger.create({
          trigger: '#miles',
          start: 'bottom bottom',
          onEnter: () => setYear(last.dataset.year, last.dataset.note)
        });
      }
    }
  }

  function initResumePrint() {
    const printBtn = $('#printResume');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  function initContactQuiz() {
    if (!$('#copyMail') && !$('#qOpts')) return;
    const copyBtn = $('#copyMail');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const t = $('#mailTxt').textContent;
        const done = () => toast('Email copied: ' + t);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(t).then(done).catch(() => toast(t));
        } else {
          toast(t);
        }
      });
    }
    const Q = [
      { q: 'What are you building?', o: ['A Next.js web platform', 'A native Android app', 'Liquid Glass UI/UX', 'Brand, logo or card art', 'Motion & interactive site'] },
      { q: 'When do you want to launch?', o: ['Within a month', 'In 1 to 3 months', 'Flexible timeline'] }
    ];
    const rec = {
      'A Next.js web platform': 'Full-stack Next.js & Supabase build',
      'A native Android app': 'Kotlin & Jetpack Compose Android build',
      'Liquid Glass UI/UX': 'UI/UX design & interactive prototype',
      'Brand, logo or card art': 'Visual identity & bespoke vector craft',
      'Motion & interactive site': 'GSAP / Framer Motion interactive experience'
    };
    let qi = 0, ans = [];
    function renderQ() {
      const q = Q[qi];
      $('#qStep').textContent = 'Pick your project · ' + (qi + 1) + ' of 2';
      $('#qText').textContent = q.q;
      const o = $('#qOpts'); o.innerHTML = ''; $('#qRes').hidden = true; o.hidden = false;
      q.o.forEach(t => {
        const b = document.createElement('button'); b.className = 'opt'; b.textContent = t;
        b.onclick = () => { ans[qi] = t; qi++; qi < Q.length ? renderQ() : finishQ(); };
        o.appendChild(b);
      });
    }
    function finishQ() {
      const r = $('#qRes'); $('#qOpts').hidden = true; $('#qStep').textContent = 'Suggested scope'; $('#qText').textContent = rec[ans[0]];
      const mailHref = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent(rec[ans[0]]) + '&body=' + encodeURIComponent('Hi Hriddhi,\n\nI want to discuss: ' + ans[0] + '\nTimeline: ' + ans[1] + '\n\nProject details:\n');
      r.innerHTML = '<p style="margin:0 0 12px" class="mute">Timeline: ' + ans[1].toLowerCase() + '. Click below to open a pre-filled email brief directly to ' + CFG.email + '.</p><div style="display:flex;flex-wrap:wrap;gap:8px"><a class="chip-btn mono" href="' + mailHref + '">Email brief ↗</a><button class="chip-btn mono" id="qAgain">Start over</button></div>';
      r.hidden = false;
      $('#qAgain').onclick = () => { qi = 0; ans = []; renderQ(); };
      if (G) gsap.fromTo(r, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .38, overwrite: true });
    }
    if ($('#qOpts')) renderQ();
  }

  function initScrollEffects() {
    $$('[data-go]').forEach(a => a.addEventListener('click', e => {
      const target = a.dataset.go;
      if (document.getElementById(target)) {
        e.preventDefault();
        goTo(target);
      }
    }));

    if (G && !RM) {
      if ($('#prog')) {
        gsap.set('#prog', { scaleX: 0 });
        gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .2 } });
      }
      $$('[data-reveal]').forEach(el => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .72, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 93%', once: true } });
      });
      if ($('.marquee')) {
        const skew = gsap.quickTo('.marquee', 'skewX', { duration: .4, ease: 'power3' });
        ScrollTrigger.create({ onUpdate: s => skew(Math.max(-5, Math.min(5, s.getVelocity() / -420))) });
        const onEnd = () => skew(0);
        ScrollTrigger.addEventListener('scrollEnd', onEnd);
        registerCleanup(() => ScrollTrigger.removeEventListener('scrollEnd', onEnd));
      }
    }
  }


  /* ==========================================================================
     GLOBAL FULLSCREEN LIGHTBOX (Created Once, Works Across All PJAX Routes)
     ========================================================================== */
  let lbItems = [], lbIdx = 0;

  function ensureLightbox() {
    let lb = $('#lightbox');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.id = 'lightbox';
    lb.setAttribute('data-lenis-prevent', '');
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Full-screen image viewer');
    lb.hidden = true;
    lb.innerHTML =
      '<div class="lb-top">' +
        '<span class="mono" id="lbCnt"></span>' +
        '<button class="chip-btn mono lb-close" id="lbClose" type="button">Close ✕</button>' +
      '</div>' +
      '<div class="lb-body">' +
        '<button class="pd-arrow pd-prev" id="lbPrev" type="button" aria-label="Previous image">‹</button>' +
        '<img id="lbImg" alt="" decoding="async">' +
        '<button class="pd-arrow pd-next" id="lbNext" type="button" aria-label="Next image">›</button>' +
      '</div>' +
      '<p class="lb-cap" id="lbCap"></p>';
    document.body.appendChild(lb);

    $('#lbClose', lb).addEventListener('click', closeLightbox);
    $('#lbPrev', lb).addEventListener('click', () => stepLightbox(lbIdx - 1));
    $('#lbNext', lb).addEventListener('click', () => stepLightbox(lbIdx + 1));
    lb.addEventListener('click', e => {
      if (e.target === lb || e.target === $('.lb-body', lb)) closeLightbox();
    });

    // Touch swipe inside Lightbox
    let sx = 0, sy = 0;
    lb.addEventListener('touchstart', e => {
      if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (!e.changedTouches.length || lbItems.length <= 1) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        stepLightbox(dx < 0 ? lbIdx + 1 : lbIdx - 1);
      }
    }, { passive: true });

    return lb;
  }

  function stepLightbox(idx) {
    if (!lbItems.length) return;
    lbIdx = (idx + lbItems.length) % lbItems.length;
    const item = lbItems[lbIdx];
    const lb = ensureLightbox();
    const img = $('#lbImg', lb), cap = $('#lbCap', lb), cnt = $('#lbCnt', lb);
    const prev = $('#lbPrev', lb), next = $('#lbNext', lb);
    if (img) { img.src = item.src; img.alt = item.cap || ''; }
    if (cap) cap.textContent = item.cap || '';
    if (cnt) cnt.textContent = lbItems.length > 1 ? (lbIdx + 1) + ' / ' + lbItems.length : 'Preview';
    const multi = lbItems.length > 1;
    if (prev) prev.hidden = !multi;
    if (next) next.hidden = !multi;
  }

  function openLightbox(items, startIdx) {
    if (!items || !items.length) return;
    lbItems = items;
    const lb = ensureLightbox();
    stepLightbox(startIdx || 0);
    lb.hidden = false;
    syncScrollLock();
    const closeBtn = $('#lbClose', lb);
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    syncScrollLock();
  }

  /* ==========================================================================
     DEDICATED PROJECT DETAIL PAGE (project.html?id=<slug>)
     ========================================================================== */
  function initProjectDetail() {
    const rootEl = $('#projectDetail');
    if (!rootEl) return;

    const params = new URLSearchParams(location.search);
    const slug = params.get('id') || (P[0] && P[0].slug);
    let idx = P.findIndex(x => x.slug === slug);
    if (idx < 0) idx = 0;
    const p = P[idx];
    if (!p) return;

    document.title = p.t + ' — Hriddhi Madhu';
    $('#pdMeta').textContent = CATS[p.c] + ' · ' + p.y + ' · ' + p.badge;
    $('#pdTitle').textContent = p.t;
    $('#pdSub').textContent = p.sub || p.pr;

    // Header actions
    let actHtml = '<span class="pd-metric-pill mono">' + p.m + '</span>';
    if (p.live) actHtml += '<a class="btn" href="' + p.live + '" target="_blank" rel="noopener">Visit Live Site ↗</a>';
    if (p.repo) actHtml += '<a class="btn ghost" href="' + p.repo + '" target="_blank" rel="noopener">GitHub ↗</a>';
    $('#pdActions').innerHTML = actHtml;

    // Gallery state & group filters
    const allShots = (p.gallery && p.gallery.length)
      ? p.gallery
      : [{ src: p.img, kind: 'square', cap: p.t }];
    const groupsEl = $('#pdGroups');
    const stageEl = $('#pdStage');
    const mainImg = $('#pdMainImg');
    const activeFrame = $('#pdActiveFrame');
    const capEl = $('#pdCap');
    const countEl = $('#pdCount');
    const thumbsEl = $('#pdThumbs');
    const prevBtn = $('#pdPrev');
    const nextBtn = $('#pdNext');
    const zoomBtn = $('#pdZoomBtn');
    const peekPrev = $('#pdPeekPrev'), peekPrevImg = $('#pdPeekPrevImg');
    const peekNext = $('#pdPeekNext'), peekNextImg = $('#pdPeekNextImg');

    let activeGroup = 'all';
    let filtered = allShots.slice();
    let curIdx = 0;
    let swapTimer = 0;

    function buildGroups() {
      if (!p.groups || !p.groups.length) {
        groupsEl.hidden = true;
        groupsEl.innerHTML = '';
        return;
      }
      groupsEl.hidden = false;
      groupsEl.innerHTML = p.groups.map(g => {
        const n = g.id === 'all' ? allShots.length : allShots.filter(s => s.group === g.id).length;
        return '<button class="fchip mono" type="button" data-grp="' + g.id + '" aria-pressed="' + String(g.id === activeGroup) + '">' + g.label + ' (' + n + ')</button>';
      }).join('');
    }

    function buildThumbs() {
      if (filtered.length <= 1) {
        thumbsEl.hidden = true;
        thumbsEl.innerHTML = '';
        return;
      }
      thumbsEl.hidden = false;
      thumbsEl.innerHTML = filtered.map((s, i) =>
        '<button class="pd-thumb" type="button" role="tab" data-kind="' + (s.kind || 'square') + '" data-idx="' + i + '" aria-selected="' + String(i === curIdx) + '" title="' + (s.cap || '') + '">' +
          '<img src="' + s.src + '" alt="' + (s.cap || '') + '" loading="lazy" decoding="async">' +
        '</button>'
      ).join('');
    }

    function showShot(nextIndex, animate) {
      if (!filtered.length) return;
      curIdx = (nextIndex + filtered.length) % filtered.length;
      const item = filtered[curIdx];
      const multi = filtered.length > 1;
      const mode = multi ? (item.kind || 'square') : 'single';

      const apply = () => {
        stageEl.dataset.mode = mode;
        mainImg.src = item.src;
        mainImg.alt = item.cap || p.t;
        capEl.textContent = item.cap || p.t;
        countEl.textContent = multi ? ('Screen ' + (curIdx + 1) + ' of ' + filtered.length) : 'Single Preview';
        prevBtn.hidden = !multi;
        nextBtn.hidden = !multi;

        // Flanking neighbor peeks on desktop for mobile / square multi-shot galleries
        const allowPeeks = multi && filtered.length >= 2 && (mode === 'mobile' || mode === 'square');
        if (allowPeeks) {
          const prevItem = filtered[(curIdx - 1 + filtered.length) % filtered.length];
          const nextItem = filtered[(curIdx + 1) % filtered.length];
          const showPrev = prevItem && prevItem.kind === item.kind && filtered.length > 2;
          const showNext = nextItem && nextItem.kind === item.kind;
          if (showPrev) {
            peekPrevImg.src = prevItem.src;
            peekPrevImg.alt = prevItem.cap || '';
            peekPrev.hidden = false;
          } else {
            peekPrev.hidden = true;
          }
          if (showNext) {
            peekNextImg.src = nextItem.src;
            peekNextImg.alt = nextItem.cap || '';
            peekNext.hidden = false;
          } else {
            peekNext.hidden = true;
          }
        } else {
          peekPrev.hidden = true;
          peekNext.hidden = true;
        }

        // Sync thumbnail strip
        const thumbBtns = $$('.pd-thumb', thumbsEl);
        thumbBtns.forEach((b, k) => {
          const on = k === curIdx;
          b.setAttribute('aria-selected', String(on));
          if (on && animate && b.scrollIntoView) {
            safe(() => b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: RM ? 'auto' : 'smooth' }));
          }
        });
      };

      if (animate && !RM) {
        clearTimeout(swapTimer);
        activeFrame.classList.add('swapping');
        swapTimer = setTimeout(() => {
          apply();
          requestAnimationFrame(() => activeFrame.classList.remove('swapping'));
        }, 110);
      } else {
        activeFrame.classList.remove('swapping');
        apply();
      }
    }

    function applyGroup(grp) {
      activeGroup = grp;
      filtered = grp === 'all' ? allShots.slice() : allShots.filter(s => s.group === grp);
      if (!filtered.length) filtered = allShots.slice();
      curIdx = 0;
      $$('.fchip', groupsEl).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.grp === activeGroup)));
      buildThumbs();
      showShot(0, false);
    }

    buildGroups();
    buildThumbs();
    showShot(0, false);

    groupsEl.addEventListener('click', e => {
      const b = e.target.closest('.fchip');
      if (b) applyGroup(b.dataset.grp);
    });
    thumbsEl.addEventListener('click', e => {
      const b = e.target.closest('.pd-thumb');
      if (b) showShot(+b.dataset.idx, true);
    });
    prevBtn.addEventListener('click', () => showShot(curIdx - 1, true));
    nextBtn.addEventListener('click', () => showShot(curIdx + 1, true));
    peekPrev.addEventListener('click', () => showShot(curIdx - 1, true));
    peekNext.addEventListener('click', () => showShot(curIdx + 1, true));
    activeFrame.addEventListener('click', () => openLightbox(filtered, curIdx));
    zoomBtn.addEventListener('click', () => openLightbox(filtered, curIdx));

    // Touch swipe on the stage
    let tsx = 0, tsy = 0;
    stageEl.addEventListener('touchstart', e => {
      if (e.touches.length === 1) { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }
    }, { passive: true });
    stageEl.addEventListener('touchend', e => {
      if (!e.changedTouches.length || filtered.length <= 1) return;
      const dx = e.changedTouches[0].clientX - tsx, dy = e.changedTouches[0].clientY - tsy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        showShot(dx < 0 ? curIdx + 1 : curIdx - 1, true);
      }
    }, { passive: true });

    // Keyboard ← / → when viewing project page (and not inside an input or lightbox)
    const onProjectKey = e => {
      const lb = $('#lightbox');
      if (lb && !lb.hidden) return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (filtered.length > 1) {
        if (e.key === 'ArrowRight') { e.preventDefault(); showShot(curIdx + 1, true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); showShot(curIdx - 1, true); }
      }
    };
    addEventListener('keydown', onProjectKey);
    registerCleanup(() => {
      clearTimeout(swapTimer);
      closeLightbox();
      removeEventListener('keydown', onProjectKey);
    });

    // Populate Case Study Story Cards
    $('#pdStory').innerHTML =
      '<div class="pd-story-card"><span class="mono mute">01 · Problem</span><h3>The Challenge</h3><p>' + p.pr + '</p></div>' +
      '<div class="pd-story-card"><span class="mono mute">02 · Process</span><h3>How It Was Built</h3><p>' + p.pc + '</p></div>' +
      '<div class="pd-story-card"><span class="mono mute">03 · Result</span><h3>Shipped Outcome</h3><p>' + p.rs + ' <strong>' + p.m + '.</strong></p></div>';

    // Highlights, Specs, Palette & Tools
    const hl = (p.highlights && p.highlights.length) ? p.highlights : [p.pr, p.pc, p.rs];
    $('#pdHighlights').innerHTML = hl.map(x => '<li>' + x + '</li>').join('');
    $('#pdSpecs').innerHTML =
      '<div><dt>Role</dt><dd>' + p.role + '</dd></div>' +
      '<div><dt>Typography</dt><dd>' + p.fonts + '</dd></div>';
    $('#pdPalette').innerHTML = (p.pal || []).map(c => '<i style="background:' + c + '" title="' + c + '"></i>').join('');
    $('#pdTools').innerHTML = (p.tools || '').split(',').map(t => '<span>' + t.trim() + '</span>').join('');

    // Previous / Next Project Pager
    const prevP = P[(idx - 1 + P.length) % P.length];
    const nextP = P[(idx + 1) % P.length];
    $('#pdPrevProj').href = 'project.html?id=' + encodeURIComponent(prevP.slug);
    $('#pdPrevProjName').textContent = prevP.t;
    $('#pdNextProj').href = 'project.html?id=' + encodeURIComponent(nextP.slug);
    $('#pdNextProjName').textContent = nextP.t;
  }

  function initPage(isInitialLoad) {
    const page = document.body.dataset.page || 'home';
    initPortraitSpotlight();
    if (page === 'home') initHomePage(isInitialLoad);
    initWorldHall(page);
    initProjectsGrid();
    initProjectDetail();
    initJourneyTimeline();
    initResumePrint();
    initContactQuiz();
    initScrollEffects();
    if (G) ScrollTrigger.refresh();
  }

  /* ==========================================================================
     SEAMLESS PJAX ROUTER (Zero Reload Flash + Liquid Pill Glides Continuously)
     ========================================================================== */
  function isInternalHtmlUrl(rawHref, fullHref) {
    if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('http://') || rawHref.startsWith('https://')) return false;
    if (!rawHref.includes('.html')) return false;
    try {
      const dest = new URL(fullHref, location.href);
      return dest.origin === location.origin;
    } catch (_) { return false; }
  }

  function fetchPageHtml(url) {
    const key = url.split('#')[0].split('?')[0];
    if (pageCache.has(key)) return Promise.resolve(pageCache.get(key));
    return fetch(key, { credentials: 'same-origin' }).then(res => {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.text().then(html => {
        pageCache.set(key, html);
        return html;
      });
    });
  }

  if (location.protocol !== 'file:') {
    document.addEventListener('pointerover', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank') return;
      const raw = a.getAttribute('href') || '';
      if (!isInternalHtmlUrl(raw, a.href)) return;
      const key = new URL(a.href, location.href).href.split('#')[0].split('?')[0];
      if (!pageCache.has(key)) fetchPageHtml(key).catch(() => {});
    }, { passive: true });
  }

  async function navigateTo(targetHref, opts = {}) {
    const dest = new URL(targetHref, location.href);
    const sameDoc = dest.pathname === location.pathname && dest.search === location.search;

    if (sameDoc) {
      if (dest.hash && dest.hash.length > 1) {
        const h = dest.hash.slice(1);
        if (D[h] && typeof openRoom === 'function') openRoom(h);
        else goTo(h);
      } else {
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
      }
      return;
    }

    if (location.protocol === 'file:') {
      if (desktopPill) desktopPill.saveState();
      if (mobilePill) mobilePill.saveState();
      location.href = dest.href;
      return;
    }

    if (isNavigating) return;
    isNavigating = true;

    updateNavCurrent(dest.pathname, true);

    const mainEl = $('main');
    if (themeMenu && !themeMenu.hidden) {
      themeMenu.hidden = true;
      if (themeBtn) themeBtn.setAttribute('aria-expanded', 'false');
    }

    try {
      const htmlPromise = fetchPageHtml(dest.href);
      if (mainEl && !RM) {
        mainEl.classList.add('pjax-out');
        await new Promise(r => setTimeout(r, 145));
      }
      const html = await htmlPromise;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const newMain = doc.querySelector('main');
      if (!newMain || !mainEl) throw new Error('Missing <main>');

      teardownPage();

      document.title = doc.title || document.title;
      document.body.dataset.page = doc.body.dataset.page || 'home';
      mainEl.innerHTML = newMain.innerHTML;

      const oldRoom = $('#room'), oldEnter = $('#enterLayer');
      if (oldRoom) oldRoom.remove();
      if (oldEnter) oldEnter.remove();
      const newRoom = doc.querySelector('#room'), newEnter = doc.querySelector('#enterLayer');
      const modalNode = $('#modal');
      if (newRoom && modalNode) modalNode.parentNode.insertBefore(newRoom, modalNode);
      if (newEnter && modalNode) modalNode.parentNode.insertBefore(newEnter, modalNode);

      if (!opts.fromPop) {
        history.pushState({ pjax: true }, '', dest.pathname + dest.search + dest.hash);
      }

      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);

      initPage(false);

      mainEl.classList.remove('pjax-out');
      if (G && !RM) {
        gsap.fromTo(mainEl,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity', onComplete: () => ScrollTrigger.refresh() }
        );
      } else {
        mainEl.style.opacity = '';
      }

      if (dest.hash && dest.hash.length > 1) {
        const h = dest.hash.slice(1);
        if (D[h] && typeof openRoom === 'function') openRoom(h);
        else setTimeout(() => goTo(h), 80);
      }
    } catch (err) {
      console.warn('PJAX fallback:', err);
      if (desktopPill) desktopPill.saveState();
      if (mobilePill) mobilePill.saveState();
      location.href = dest.href;
    } finally {
      isNavigating = false;
    }
  }

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href') || '';
    if (!isInternalHtmlUrl(raw, a.href)) return;
    e.preventDefault();
    navigateTo(a.href);
  });

  addEventListener('popstate', () => {
    navigateTo(location.href, { fromPop: true });
  });

  initPage(true);
})();
