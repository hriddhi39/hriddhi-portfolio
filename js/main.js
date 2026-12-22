/* ==========================================================================
   Shared Multi-Page Engine: Theme Switcher, Nav, Command Palette, Modals & Rooms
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

  /* Center the active pill in mobile top bar so Contact/Resume stay visible */
  const activeMobileLink = $('.mobile-bar a[aria-current="page"]');
  if (activeMobileLink && activeMobileLink.scrollIntoView) {
    safe(() => activeMobileLink.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' }));
  }

  /* ---------- Smooth Page-to-Page Transitions (Zero Glitch) ---------- */
  function revealPage() {
    document.documentElement.classList.remove('page-entering', 'page-leaving');
  }
  requestAnimationFrame(() => requestAnimationFrame(revealPage));
  setTimeout(revealPage, 400);
  addEventListener('pageshow', revealPage);

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href') || '';
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('http://') || raw.startsWith('https://')) return;
    if (!raw.includes('.html')) return;
    const dest = new URL(a.href, location.href);
    if (dest.origin !== location.origin) return;
    if (dest.pathname === location.pathname && dest.search === location.search) return;
    if (RM) return;
    e.preventDefault();
    document.documentElement.classList.add('page-leaving');
    setTimeout(() => { location.href = dest.href; }, 190);
  });

  /* ---------- Smooth Scroll (Lenis) ---------- */
  if (!RM && G && window.Lenis) {
    safe(() => {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        prevent: node => Boolean(node && node.closest && node.closest('[data-lenis-prevent], .modal, .panel, .room, .cmd, .theme-menu'))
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
  $$('[data-go]').forEach(a => a.addEventListener('click', e => {
    const target = a.dataset.go;
    if (document.getElementById(target)) {
      e.preventDefault();
      goTo(target);
    }
  }));

  /* ---------- Universal Background Scroll Lock (Desktop + Mobile) ---------- */
  const modal = $('#modal'), panel = $('#panel'), cmd = $('#cmd');
  function syncScrollLock() {
    const locked = Boolean(
      loaderActive ||
      openKey ||
      (modal && !modal.hidden) ||
      (cmd && !cmd.hidden)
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
            { duration: 620, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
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

  /* ---------- Portrait True-Color Cursor Spotlight (Photo Only) ---------- */
  if (CFG.portraitSrc) {
    const box = $('#portraitBox');
    if (box) {
      box.innerHTML =
        '<img class="p-layer p-bw" src="' + CFG.portraitSrc + '" alt="' + CFG.name + ' portrait" decoding="async">' +
        '<img class="p-layer p-color" src="' + CFG.portraitSrc + '" alt="" aria-hidden="true" decoding="async">' +
        '<span class="p-ring" aria-hidden="true"></span>';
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
      }
    }
  }

  /* ---------- Global Command Palette (⌘K) Across All Pages ---------- */
  const cin = $('#cmdIn'), clist = $('#cmdList');
  const cmdItems = [
    ['Page: Home', 'index.html'],
    ['Page: World (Six Doors)', 'world.html'],
    ['Page: Projects (6 Selected Builds)', 'projects.html'],
    ['Page: Journey & Process', 'journey.html'],
    ['Page: Resume / CV', 'resume.html'],
    ['Page: Contact & Project Brief', 'contact.html'],
    ['Door: Web Developer', 'world.html#web'],
    ['Door: Android Dev', 'world.html#app'],
    ['Door: UI/UX Designer', 'world.html#ux'],
    ['Door: Visual Designer', 'world.html#graphic'],
    ['Door: Systems & Cloud', 'world.html#systems'],
    ['Door: Motion Designer', 'world.html#motion'],
    ['Theme: Cream Editorial', '#theme:cream'],
    ['Theme: Matte Noir', '#theme:noir'],
    ['Theme: Liquid Glass', '#theme:glass'],
    ['Theme: Sandstone', '#theme:sand']
  ];
  let sel = 0, shown = cmdItems;
  function drawCmd() {
    if (!clist) return;
    clist.innerHTML = '';
    shown.forEach((it, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.setAttribute('aria-selected', String(i === sel));
      b.innerHTML = '<span>' + it[0] + '</span><span class="mono" style="opacity:.6">' + it[1].replace('#theme:', 'theme:') + '</span>';
      b.onclick = () => pickCmd(i);
      li.appendChild(b);
      clist.appendChild(li);
    });
  }
  function openCmd() {
    if (!cmd) return;
    cmd.hidden = false; cin.value = ''; shown = cmdItems; sel = 0; drawCmd(); cin.focus();
    syncScrollLock();
  }
  function closeCmd() {
    if (!cmd) return;
    cmd.hidden = true;
    syncScrollLock();
  }
  function pickCmd(i) {
    const it = shown[i];
    if (!it) return;
    closeCmd();
    if (it[1].startsWith('#theme:')) {
      const tid = it[1].split(':')[1];
      applyTheme(tid);
      toast('Theme switched');
    } else if (it[1].startsWith('world.html#') && $('#room') && typeof openRoom === 'function') {
      const k = it[1].split('#')[1];
      if (typeof openRoom === 'function') openRoom(k);
    } else {
      location.href = it[1];
    }
  }
  if (cin) {
    cin.addEventListener('input', () => {
      const q = cin.value.toLowerCase();
      shown = cmdItems.filter(i => i[0].toLowerCase().includes(q) || i[1].toLowerCase().includes(q));
      sel = 0; drawCmd();
    });
    cin.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, Math.max(0, shown.length - 1)); drawCmd(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); drawCmd(); }
      else if (e.key === 'Enter') { e.preventDefault(); pickCmd(sel); }
    });
  }
  if (cmd) cmd.addEventListener('click', e => { if (e.target === cmd) closeCmd(); });
  if ($('#cmdBtn')) $('#cmdBtn').addEventListener('click', openCmd);

  /* ---------- Project Card & Case Study Modal Helper ---------- */
  function artMarkup(p) {
    const media = p.img ? '<img src="' + p.img + '" alt="' + p.t + ' preview" loading="lazy" decoding="async">' : '<i style="background:' + p.art + '"></i>';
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
    if (!activeGal || !activeGal.length) return;
    activeGalIdx = (idx + activeGal.length) % activeGal.length;
    const item = activeGal[activeGalIdx];
    const img = $('#mMainImg');
    const cap = $('#mGalCap');
    const cnt = $('#mGalCnt');
    if (img) img.src = item.src;
    if (img) img.alt = item.cap;
    if (cap) cap.textContent = item.cap;
    if (cnt) cnt.textContent = (activeGalIdx + 1) + ' / ' + activeGal.length;
    $$('.gal-thumb', panel).forEach((b, k) => b.setAttribute('aria-selected', String(k === activeGalIdx)));
  }

  function openModal(i) {
    const p = P[i];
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
    if (G) gsap.fromTo(panel, { y: 50, rotateX: -12, scale: .96, opacity: 0, transformPerspective: 1100 }, { y: 0, rotateX: 0, scale: 1, opacity: 1, duration: .65, ease: 'power3.out', overwrite: true });
    $('#mClose').focus();
    $('#mClose').onclick = closeModal;
    $('#mBts').onclick = function() {
      const b = $('#mBox'); b.hidden = !b.hidden;
      this.setAttribute('aria-expanded', String(!b.hidden));
      if (!b.hidden && G) gsap.fromTo(b, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .32, overwrite: true });
    };
    $$('.gal-thumb', panel).forEach(btn => {
      btn.addEventListener('click', () => setGalShot(+btn.dataset.gidx));
    });
  }
  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    syncScrollLock();
    if (lastFocus) safe(() => lastFocus.focus());
  }
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ---------- Global Keyboard Shortcuts ---------- */
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmd) cmd.hidden ? openCmd() : closeCmd();
    }
    if (e.key === 'Escape') {
      if (themeMenu && !themeMenu.hidden) { themeMenu.hidden = true; themeBtn.setAttribute('aria-expanded', 'false'); }
      else if (cmd && !cmd.hidden) closeCmd();
      else if (modal && !modal.hidden) closeModal();
      else if (openKey && typeof closeRoom === 'function') closeRoom();
    }
    if (modal && !modal.hidden && activeGal && activeGal.length > 1) {
      if (e.key === 'ArrowRight') { e.preventDefault(); setGalShot(activeGalIdx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setGalShot(activeGalIdx - 1); }
    }
  });

  /* ---------- Page-Specific Modules ---------- */
  const page = document.body.dataset.page || 'home';

  /* 1. HOME PAGE */
  if (page === 'home') {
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
      gsap.fromTo('#heroH .line>span', { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: .1, ease: 'power4.out', overwrite: true });
      gsap.fromTo('.hero-foot > *', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .85, stagger: .09, delay: .3, ease: 'power3.out', overwrite: true });
      gsap.fromTo('.portrait', { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, delay: .22, ease: 'power3.out', overwrite: true });
    }
    if (loader) {
      if (seenIntro || !G || RM) {
        finishLoader();
      } else {
        loaderActive = true;
        syncScrollLock();
        try { sessionStorage.setItem('hm-intro-seen', '1'); } catch (_) {}
        const nm = $('#ldName');
        CFG.name.split('').forEach(c => {
          const s = document.createElement('span'), i = document.createElement('i');
          i.textContent = c === ' ' ? '\u00A0' : c; s.appendChild(i); nm.appendChild(s);
        });
        const cnt = { v: 0 };
        const tl = gsap.timeline({ onComplete: finishLoader });
        tl.from('#ldName i', { yPercent: 110, duration: .85, stagger: .04, ease: 'power4.out' })
          .to(cnt, { v: 100, duration: 1.2, ease: 'power2.inOut', onUpdate: () => { $('#ldCount').textContent = String(Math.round(cnt.v)).padStart(3, '0'); } }, .15)
          .to('#ldBar', { scaleX: 1, duration: 1.2, ease: 'power2.inOut' }, .15)
          .to('#ldName i', { yPercent: -110, duration: .48, stagger: .02, ease: 'power3.in' }, '+=.08')
          .to(loader, { yPercent: -100, duration: .78, ease: 'power4.inOut' }, '-=.18');
        setTimeout(() => { if (loaderActive) finishLoader(); }, 5000);
      }
    }
    const hero = $('#top');
    if (hero) {
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect(), s = $('.spot');
        if (s) { s.style.setProperty('--mx', (e.clientX - r.left) + 'px'); s.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
      });
      hero.addEventListener('mouseleave', () => { const s = $('.spot'); if (s) s.style.setProperty('--mx', '-999px'); });
      const por = $('.portrait');
      if (por) por.addEventListener('touchstart', function() { this.classList.toggle('on'); }, { passive: true });
    }
    const fg = $('#featuredGrid');
    if (fg) {
      P.forEach((p, i) => {
        if (!p.featured) return;
        const b = document.createElement('button');
        b.className = 'card'; b.dataset.i = i; b.dataset.cursor = 'View';
        b.innerHTML = artMarkup(p) + '<div class="meta"><strong>' + p.t + '</strong><span class="mono mute">' + CATS[p.c] + ' · ' + p.y + '</span></div>';
        fg.appendChild(b);
      });
      fg.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(+c.dataset.i); });
    }
  }

  /* 2. SIX DOORS & INTERACTIVE ROOMS (Home + World page) */
  if ($('#doors') && $('#rail') && $('#room')) {
    const hall = $('.hall'), rail = $('#rail'), doorsEl = $('#doors'), infoEl = $('#hallInfo'), pop = $('#pop');
    const scenes = {}; let curScene = 'ux', sceneTl = null, cleanups = [];
    function clean() {
      cleanups.forEach(f => safe(f));
      cleanups = [];
      if (sceneTl) { sceneTl.kill(); sceneTl = null; }
      if (G) {
        gsap.killTweensOf(['.door-l', '.door-r', '.shade', '.behind', '.behind > *', '.light', '.frame', '.knob', '#browser', '.page > *', '.tiles div', '#phone', '.app-copy > *', '#shutter', '#flash', '.ph', '#poster', '#sa', '#sb', '#sc', '#moWord i']);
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
      $('#protoBtn').onclick = () => show((idx + 1) % scr.length);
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
      clean(); curScene = k;
      $$('.scene').forEach(s => s.classList.toggle('on', s.dataset.k === k));
      if (G) safe(() => scenes[k]());
    }
    $$('[data-replay]').forEach(b => b.addEventListener('click', () => showScene(curScene)));

    let infoKey = '', busy = false, lastDoor = null, dragged = false, popOn = false, raf2 = 0;
    ORDER.forEach(k => {
      const d = D[k];
      const sl = document.createElement('div'); sl.className = 'slot'; sl.dataset.k = k;
      const b = document.createElement('button'); b.className = 'door-btn'; b.dataset.k = k; b.dataset.cursor = 'Enter'; b.style.setProperty('--c', d.c);
      b.setAttribute('aria-label', 'Enter the ' + d.plate + ' room');
      b.innerHTML = '<span class="arch"></span><span class="glow-in"></span><span class="leaf"><span class="plate">' + d.plate.replace(' ', '<br>') + '</span><i class="lever"></i><i class="keyh"></i></span>';
      sl.appendChild(b); doorsEl.appendChild(sl);
    });
    function markHot(k, slot) {
      $$('.door-btn').forEach(b => b.classList.toggle('hot', b.dataset.k === k));
      hall.style.setProperty('--glow', D[k].c);
      if (slot) { const hr = hall.getBoundingClientRect(), sr = slot.getBoundingClientRect(); hall.style.setProperty('--gx', ((sr.left + sr.width / 2 - hr.left) / hr.width * 100) + '%'); }
    }
    function listHTML(d) { return '<ul class="chk">' + d.list.map(x => '<li>' + x + '</li>').join('') + '</ul>'; }
    function renderInfo(k) {
      const d = D[k];
      infoEl.innerHTML = '<div><span class="mono" style="color:rgba(237,230,216,.55)">' + d.plate + '</span><h3>' + d.n + '</h3><p class="mono">' + d.sub + '</p><button class="btn-s" data-enter="' + k + '">Enter the room →</button></div>' + listHTML(d);
      if (G && !RM) gsap.fromTo('#hallInfo h3,#hallInfo p,#hallInfo .btn-s,#hallInfo li', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .045, overwrite: true });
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
        gsap.fromTo(pop, { autoAlpha: 0, x: -24 * side, rotateY: -20 * side, transformPerspective: 800 }, { autoAlpha: 1, x: 0, rotateY: 0, duration: .48, ease: 'power3.out', overwrite: true });
        gsap.fromTo('#pop li', { x: -10 * side, opacity: 0 }, { x: 0, opacity: 1, duration: .35, stagger: .04, delay: .1, overwrite: true });
      } else { pop.style.opacity = 1; pop.style.visibility = 'visible'; }
    }
    function hidePop() {
      if (!popOn) return; popOn = false;
      if (G && !RM) gsap.to(pop, { autoAlpha: 0, duration: .22, overwrite: true }); else { pop.style.opacity = 0; pop.style.visibility = 'hidden'; }
      if (FINE) $$('.door-btn').forEach(b => b.classList.remove('hot'));
    }
    function update() {
      raf2 = 0; const cw = rail.clientWidth, sc = rail.scrollLeft; let best = null, bd = 9;
      $$('.slot').forEach(sl => {
        const dist = sl.offsetLeft + sl.offsetWidth / 2 - sc - cw / 2;
        let t = dist / (cw * .5); t = Math.max(-1.3, Math.min(1.3, t)); const a = Math.abs(t);
        sl.style.transform = 'perspective(1100px) translateZ(' + (-a * 200) + 'px) rotateY(' + (-t * 32) + 'deg) scale(' + (1 - a * .05) + ')';
        sl.style.setProperty('--dim', String(Math.min(.65, a * .55)));
        if (a < bd) { bd = a; best = sl; }
      });
      if (best && !FINE && best.dataset.k !== infoKey) { infoKey = best.dataset.k; renderInfo(infoKey); markHot(infoKey, best); }
      const sw = rail.scrollWidth, f = $('#rbarFill');
      if (sw > 0 && f) { f.style.width = (cw / sw * 100) + '%'; f.style.marginLeft = (sc / sw * 100) + '%'; }
    }
    rail.addEventListener('scroll', () => { if (!raf2) raf2 = requestAnimationFrame(update); if (FINE) hidePop(); }, { passive: true });
    addEventListener('resize', () => { if (FINE) hidePop(); update(); });
    update(); setTimeout(update, 350);

    function centerSlot(sl) { rail.scrollTo({ left: sl.offsetLeft + sl.offsetWidth / 2 - rail.clientWidth / 2, behavior: RM ? 'auto' : 'smooth' }); }
    function stepW() { const s = $$('.slot'); return s.length > 1 ? s[1].offsetLeft - s[0].offsetLeft : rail.clientWidth * .6; }
    $('#nextBtn').addEventListener('click', () => rail.scrollBy({ left: stepW(), behavior: RM ? 'auto' : 'smooth' }));
    $('#prevBtn').addEventListener('click', () => rail.scrollBy({ left: -stepW(), behavior: RM ? 'auto' : 'smooth' }));
    rail.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); rail.scrollBy({ left: stepW(), behavior: 'smooth' }); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: -stepW(), behavior: 'smooth' }); }
    });
    doorsEl.addEventListener('focusin', e => { const b = e.target.closest('.door-btn'); if (b) centerSlot(b.parentElement); });

    /* Smooth 2-finger touchpad & mouse wheel scrolling for the 6 doors */
    let wheelTarget = rail.scrollLeft, wheelRaf = 0, snapTimer = 0;
    function glideRail() {
      const diff = wheelTarget - rail.scrollLeft;
      if (Math.abs(diff) < 0.6) {
        rail.scrollLeft = wheelTarget;
        wheelRaf = 0;
        clearTimeout(snapTimer);
        snapTimer = setTimeout(() => rail.classList.remove('gliding'), 140);
        return;
      }
      rail.scrollLeft += diff * 0.18;
      wheelRaf = requestAnimationFrame(glideRail);
    }
    rail.addEventListener('wheel', e => {
      if (openKey || (modal && !modal.hidden)) return;
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      if (maxScroll <= 1) return;
      const absX = Math.abs(e.deltaX), absY = Math.abs(e.deltaY);
      // 1) Horizontal 2-finger trackpad swipe: scroll rail natively & stop Lenis from interfering
      if (absX > absY && absX > 0) {
        e.stopPropagation();
        if (FINE) hidePop();
        return;
      }
      // 2) Vertical 2-finger trackpad scroll / mouse wheel over the door hall:
      //    smoothly glide doors horizontally until hitting the first or last door, then seamlessly scroll page
      const delta = e.deltaY;
      if (delta === 0) return;
      const atStart = rail.scrollLeft <= 2 && delta < 0;
      const atEnd = rail.scrollLeft >= maxScroll - 2 && delta > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      e.stopPropagation();
      if (FINE) hidePop();
      if (!wheelRaf) wheelTarget = rail.scrollLeft;
      wheelTarget = Math.max(0, Math.min(maxScroll, wheelTarget + delta * 1.15));
      rail.classList.add('gliding');
      clearTimeout(snapTimer);
      if (!wheelRaf) wheelRaf = requestAnimationFrame(glideRail);
    }, { passive: false });

    let down = false, sx = 0, sl0 = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; dragged = false; sx = e.clientX; sl0 = rail.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { dragged = true; rail.classList.add('drag'); hidePop(); } if (dragged) rail.scrollLeft = sl0 - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; rail.classList.remove('drag'); setTimeout(() => { dragged = false; }, 0); });
    doorsEl.addEventListener('mouseover', e => { if (!FINE || down) return; const b = e.target.closest('.door-btn'); if (b) { markHot(b.dataset.k, b.parentElement); showPop(b.dataset.k, b); } else hidePop(); });
    hall.addEventListener('mouseleave', hidePop);
    doorsEl.addEventListener('click', e => {
      if (dragged) return; const b = e.target.closest('.door-btn'); if (!b) return;
      const sl = b.parentElement, off = sl.offsetLeft + sl.offsetWidth / 2 - rail.scrollLeft - rail.clientWidth / 2;
      if (!FINE && Math.abs(off) > sl.offsetWidth * .4) { centerSlot(sl); setTimeout(() => enter(b.dataset.k, b), 550); } else enter(b.dataset.k, b);
    });
    infoEl.addEventListener('click', e => { const t = e.target.closest('[data-enter]'); if (t) enter(t.dataset.enter, $('.door-btn[data-k="' + t.dataset.enter + '"]')); });

    const doorsIn = () => {
      if (!G || RM) return;
      gsap.fromTo($$('.door-btn'), { x: '40vw', rotateY: -60, transformPerspective: 900, opacity: 0 }, { x: 0, rotateY: 0, opacity: 1, duration: 1.35, stagger: .11, ease: 'power4.out', clearProps: 'transform,opacity', overwrite: true });
    };
    if (G && !RM) {
      if (page === 'world') doorsIn();
      else ScrollTrigger.create({ trigger: '#rail', start: 'top 90%', once: true, onEnter: doorsIn });
    }
    if (!RM) {
      const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.className = 'dust'; cv.setAttribute('aria-hidden', 'true'); hall.prepend(cv);
      let w = 0, h = 0, on = false, raf = 0; const pts = [];
      function size() { const r = hall.getBoundingClientRect(); w = cv.width = Math.max(1, Math.round(r.width)); h = cv.height = Math.max(1, Math.round(r.height)); }
      size(); addEventListener('resize', size);
      for (let i = 0; i < 42; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.8, v: .15 + Math.random() * .4, s: Math.random() * 100, a: .15 + Math.random() * .45 });
      function loop() {
        raf = 0; if (!on) return; cx.clearRect(0, 0, w, h); cx.fillStyle = '#ffe6b0';
        pts.forEach(q => { q.y -= q.v; q.x += Math.sin((q.y + q.s) / 40) * .25; if (q.y < -5) { q.y = h + 5; q.x = Math.random() * w; } cx.globalAlpha = q.a; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fill(); });
        raf = requestAnimationFrame(loop);
      }
      new IntersectionObserver(es => { on = es[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }).observe(hall);
    }

    $('#rmStage').appendChild($('#stage'));
    const rg = $('#rmGrid');
    function fillWork(k) {
      rg.innerHTML = '';
      const list = P.map((p, i) => [p, i]).filter(x => matchesCat(x[0], k));
      if (!list.length) { rg.innerHTML = '<p class="mute">More builds coming soon.</p>'; return; }
      list.forEach(x => {
        const p = x[0], i = x[1];
        const b = document.createElement('button'); b.className = 'card'; b.dataset.i = i; b.dataset.cursor = 'View';
        b.innerHTML = cardInner(p);
        rg.appendChild(b);
      });
    }
    rg.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(+c.dataset.i); });

    function enter(k, btn) {
      if (busy || openKey) return; busy = true; lastDoor = btn;
      if (!G || RM || !btn) { openRoom(k); busy = false; return; }
      const r = btn.getBoundingClientRect(), L = $('#enterLayer');
      const g = btn.cloneNode(true); g.classList.add('ghost'); g.removeAttribute('data-cursor'); g.tabIndex = -1; g.setAttribute('aria-hidden', 'true');
      Object.assign(g.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', aspectRatio: 'auto' });
      L.appendChild(g); L.style.pointerEvents = 'auto';
      gsap.set(g, { transformOrigin: '50% 55%' });
      const sc = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.7;
      const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height * .55);
      gsap.timeline({ onComplete: () => { openRoom(k); gsap.to(L, { opacity: 0, duration: .6, onComplete: () => { L.innerHTML = ''; L.style.cssText = ''; busy = false; } }); } })
        .to(L, { backgroundColor: 'rgba(5,5,4,.96)', duration: .42 }, 0)
        .to($('.leaf', g), { rotateY: -100, duration: .9, ease: 'power3.inOut' }, .1)
        .to(g, { x: dx, y: dy, scale: sc, duration: 1.25, ease: 'power3.in' }, .4)
        .to(L, { backgroundColor: '#f3dfa8', duration: .32, ease: 'power1.in' }, 1.35);
    }

    openRoom = function(k) {
      const d = D[k]; if (!d) return; openKey = k;
      const room = $('#room'), i = ORDER.indexOf(k), nx = ORDER[(i + 1) % ORDER.length];
      room.style.setProperty('--c', d.c);
      $('#rmPlate').textContent = d.plate; $('#rmName').textContent = d.n; $('#rmTag').textContent = d.tag;
      $('#rmCount').textContent = 'Room ' + (i + 1) + ' of ' + ORDER.length;
      $('#rmList').innerHTML = d.list.map(x => '<li>' + x + '</li>').join('');
      $('#rmTools').innerHTML = d.tools.map(x => '<span>' + x + '</span>').join('');
      $('#rmStats').innerHTML = d.stats.map(x => '<div><strong>' + x[0] + '</strong><span class="mono mute">' + x[1] + '</span></div>').join('');
      $('#rmNext').textContent = 'Next door: ' + D[nx].plate + ' →';
      $('#rmNext').onclick = () => openRoom(nx);
      $('#rmContact').onclick = () => { if ($('#contact')) { closeRoom(); setTimeout(() => goTo('contact'), 60); } else { location.href = 'contact.html'; } };
      fillWork(k);
      room.hidden = false; room.scrollTop = 0;
      syncScrollLock();
      showScene(k);
      try { if (location.hash.slice(1) !== k) location.hash = k; } catch (_) {}
      if (G && !RM) {
        gsap.fromTo('.rm-in', { y: 42, rotateX: -10, opacity: 0, transformPerspective: 1000, transformOrigin: '50% 100%' }, { y: 0, rotateX: 0, opacity: 1, duration: .8, stagger: .07, ease: 'power3.out', delay: .08, overwrite: true });
      }
      $('#rmBack').focus({ preventScroll: true });
    };
    closeRoom = function() {
      if (!openKey) return; openKey = null; clean();
      $('#room').hidden = true;
      syncScrollLock();
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      if (lastDoor) safe(() => lastDoor.focus({ preventScroll: true }));
    };
    $('#rmBack').addEventListener('click', closeRoom);
    addEventListener('hashchange', () => { const h = location.hash.slice(1); if (D[h]) { if (openKey !== h) openRoom(h); } else if (openKey) closeRoom(); });
    const h0 = location.hash.slice(1);
    if (D[h0]) openRoom(h0);
  }

  /* 3. PROJECTS FILTERED GRID (Home + Projects page) */
  if ($('#filters') && $('#grid')) {
    const fWrap = $('#filters'), grid = $('#grid'), searchIn = $('#projSearch'), countEl = $('#projCount'), emptyEl = $('#projEmpty');
    let activeCat = new URLSearchParams(location.search).get('cat') || 'all';
    if (!CATS[activeCat]) activeCat = 'all';
    let query = '';

    Object.keys(CATS).forEach(k => {
      const b = document.createElement('button');
      b.className = 'fchip mono'; b.textContent = CATS[k]; b.dataset.k = k;
      b.setAttribute('aria-pressed', String(k === activeCat));
      fWrap.appendChild(b);
    });
    P.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'card'; b.dataset.cat = p.c; b.dataset.i = i; b.dataset.cursor = 'View';
      b.dataset.search = (p.t + ' ' + (p.sub || '') + ' ' + p.tools + ' ' + p.badge + ' ' + p.pr + ' ' + p.pc).toLowerCase();
      b.innerHTML = cardInner(p);
      grid.appendChild(b);
    });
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
      if (animate && G && vis.length) gsap.fromTo(vis, { y: 20, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .48, stagger: .045, ease: 'power3.out', overwrite: true });
      if (G) ScrollTrigger.refresh();
    }
    fWrap.addEventListener('click', e => {
      const b = e.target.closest('.fchip'); if (!b) return;
      activeCat = b.dataset.k;
      $$('.fchip').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      applyFilter(true);
    });
    if (searchIn) searchIn.addEventListener('input', () => { query = searchIn.value.trim().toLowerCase(); applyFilter(false); });
    if ($('#resetProj')) {
      $('#resetProj').addEventListener('click', () => {
        activeCat = 'all'; query = '';
        if (searchIn) searchIn.value = '';
        $$('.fchip').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.k === 'all')));
        applyFilter(true);
      });
    }
    grid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(+c.dataset.i); });
    applyFilter(false);
  }

  /* 4. PROCESS & JOURNEY TIMELINE (Home + Journey page) */
  if ($('#yr') && $('#miles')) {
    const yrEl = $('#yr'), note = $('#yrNote'); let curYear = '2024';
    function setYear(y, n) {
      if (y === curYear) return; curYear = y; yrEl.textContent = y; note.textContent = n;
      if (G) gsap.fromTo(yrEl, { yPercent: 28, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, ease: 'power3.out', overwrite: true });
    }
    if (G) {
      gsap.to('#pfill', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#steps', start: 'top 80%', end: 'bottom 60%', scrub: true } });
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

  /* 5. RESUME PRINT (Resume page) */
  if ($('#printResume')) {
    const printBtn = $('#printResume');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
  }

  /* 6. CONTACT & SCOPE QUIZ (Home + Contact page) */
  if ($('#copyMail') || $('#qOpts')) {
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
      if (G) gsap.fromTo(r, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .42, overwrite: true });
    }
    if ($('#qOpts')) renderQ();
  }

  /* ---------- Global 3D Polish & Scroll Progress ---------- */
  if (G && !RM) {
    if ($('#prog')) gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .2 } });
    $$('[data-reveal]').forEach(el => {
      gsap.fromTo(el, { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 93%', once: true } });
    });
    if ($('.marquee')) {
      const skew = gsap.quickTo('.marquee', 'skewX', { duration: .4, ease: 'power3' });
      ScrollTrigger.create({ onUpdate: s => skew(Math.max(-6, Math.min(6, s.getVelocity() / -400))) });
      ScrollTrigger.addEventListener('scrollEnd', () => skew(0));
    }
    if (FINE) {
      const TILT = '.card,.dir-card,.quiz,.step'; let tEl = null;
      const resetTilt = () => {
        if (!tEl) return;
        gsap.to(tEl, { rotateX: 0, rotateY: 0, duration: .55, ease: 'power3.out', overwrite: 'auto' });
        tEl = null;
      };
      document.addEventListener('mousemove', e => {
        if ((modal && !modal.hidden) || (cmd && !cmd.hidden)) { resetTilt(); return; }
        const el = e.target.closest ? e.target.closest(TILT) : null;
        if (tEl && tEl !== el) resetTilt();
        if (!el) return;
        tEl = el;
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(el, { rotateY: px * 9, rotateX: -py * 9, transformPerspective: 900, duration: .45, ease: 'power2.out', overwrite: 'auto' });
      });
      document.documentElement.addEventListener('mouseleave', resetTilt);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }
})();
