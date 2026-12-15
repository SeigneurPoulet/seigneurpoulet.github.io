/* main.js – no modules, no fetch: works with a double-click on index.html */
(function () {
  'use strict';

  /* ===== 1. PROJECTS =====
     To add a project: copy one block below, paste it after the last one (add a comma),
     and drop its 4 images in media/ (p9_1.svg … p9_4.svg). Avoid double quotes inside texts.
     All projects appear in the ring and as a stacked box.
     VIDEOS: an entry of imgs can also be a video file (.mp4, .webm, .ogv, .mov, .m4v), e.g.
     imgs: ['media/p2_1.svg', 'media/obsidian-tower.mp4', ...]  - nothing else to change.
     Tip: use MP4 (H.264) for the widest support and keep files light. */
  var PROJECTS = [
    {
      imgs: ['media/Corvidae1.png', 'media/Corvidae2.png', 'media/Corvidae3.png', 'media/Corvidae4.png', 'media/Corvidae5.mp4'],
      cat: { en: 'Creatures', fr: 'Créatures' },
      title: { en: 'The Corvidae and the Butcher', fr: 'Le Corvidae et le Boucher' },
      desc: { en: 'Do you fear crows\? No\? You will soon', fr: 'Avez vous peur des corbeaux \? Non \? C\'est pour bientôt' }
    },
    {
      imgs: ['media/Deathclaw1.png', 'media/Deathclaw2.png', 'media/Deathclaw3.png'],
      cat: { en: 'Creatures', fr: 'Créatures' },
      title: { en: 'Deathclaw', fr: 'Griffemort' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    {
      imgs: ['media/Draco1.png', 'media/Draco2.png', 'media/Draco3.png', 'media/Draco4.png'],
      cat: { en: 'Creatures', fr: 'Créatures' },
      title: { en: 'Dracosuchus Tropicalis', fr: 'Dracosuchus Tropicalis' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    {
      imgs: ['media/Ashe1.mp4', 'media/Ashe2.png', 'media/Ashe3.png', 'media/Ashe4.png'],
      cat: { en: 'Props', fr: 'Props' },
      title: { en: 'Ashe\'s riffle', fr: 'Le fusil de Ashe' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    /*{
      imgs: ['media/p5_1.svg', 'media/p5_2.svg', 'media/p5_3.svg', 'media/p5_4.svg'],
      cat: { en: 'Environments', fr: 'Environnements' },
      title: { en: 'Red Desert', fr: 'Désert rouge' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    {
      imgs: ['media/p6_1.svg', 'media/p6_2.svg', 'media/p6_3.svg', 'media/p6_4.svg'],
      cat: { en: 'Props', fr: 'Accessoires' },
      title: { en: 'Relic', fr: 'Relique' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    {
      imgs: ['media/p7_1.svg', 'media/p7_2.svg', 'media/p7_3.svg', 'media/p7_4.svg'],
      cat: { en: 'Characters', fr: 'Personnages' },
      title: { en: 'Night Witch', fr: 'Sorcière de nuit' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    },
    {
      imgs: ['media/p8_1.svg', 'media/p8_2.svg', 'media/p8_3.svg', 'media/p8_4.svg'],
      cat: { en: 'Environments', fr: 'Environnements' },
      title: { en: 'Sunken Temple', fr: 'Temple englouti' },
      desc: { en: 'Tell the story of this project here.', fr: 'Racontez l\'histoire de ce projet ici.' }
    }
    /* ← paste new projects here */
  ];

  var lang = 'en';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ===== 2. BUILD GALLERY, RING, MENUS from PROJECTS ===== */
  var grid = $('#grid'), ring = $('#ring'), dd = $('#dd'), msub = $('#msub');
  var cats = [];
  function dat(o) { return 'data-en="' + o.en.replace(/"/g, '&quot;') + '" data-fr="' + o.fr.replace(/"/g, '&quot;') + '"'; }
  /* ----- Images AND videos ----- */
  var VIDEO_RE = /\.(mp4|webm|ogv|ogg|mov|m4v)(\?.*)?$/i;
  function isVideo(u) { return VIDEO_RE.test(u); }
  function thumbHTML(u, extra) {             // small previews: a video shows its first frame (paused)
    return isVideo(u) ? '<video src="' + u + '#t=0.1" muted playsinline preload="metadata" disablepictureinpicture tabindex="-1"></video>'
                      : '<img src="' + u + '" alt="" ' + (extra || '') + '>';
  }
  function makeMain(u) {                      // big preview element: <img>, or a muted looping <video>
    var el;
    if (isVideo(u)) {
      el = document.createElement('video'); el.muted = true; el.loop = true; el.autoplay = true; el.playsInline = true;
      el.setAttribute('playsinline', ''); el.setAttribute('muted', ''); el.src = u;
      var p = el.play && el.play(); if (p && p.catch) p.catch(function () {});
    } else { el = document.createElement('img'); el.alt = ''; el.src = u; }
    el.className = 'main'; return el;
  }
  PROJECTS.forEach(function (p, i) {
    if (!cats.some(function (c) { return c.en === p.cat.en; })) cats.push(p.cat);

    // Stacked project box: image left, text right
    var card = document.createElement('div');
    card.className = 'card'; card.id = 'project-' + (i + 1);
    var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
    card.innerHTML = '<div class="media"><div class="pscene" title="Click for full screen">' + makeMain(p.imgs[0]).outerHTML +
      '<button class="arr prev" aria-label="Previous image">' + CHEV_L + '</button><button class="arr next" aria-label="Next image">' + CHEV_R + '</button>' +
      '<span class="count"></span></div>' +
      '<div class="mring" title="Drag to spin, click to preview"><div class="mring-in">' +
      p.imgs.map(function (u, n) { return '<div class="mi' + (isVideo(u) ? ' vid' : '') + '" role="button" tabindex="0" aria-label="Image ' + (n + 1) + '">' + thumbHTML(u, 'draggable="false"') + '</div>'; }).join('') +
      '</div></div></div><div class="info">' +
      '<h3 ' + dat(p.title) + '></h3><p class="cat" ' + dat(p.cat) + '></p><p class="desc" ' + dat(p.desc) + '></p>' +
      '<a class="back" href="#gallery-title" data-en="Back to gallery" data-fr="Retour à la galerie"></a></div>';
    grid.appendChild(card);

    // Ring item (every project)
    var a = document.createElement('a');
    a.href = '#project-' + (i + 1); a.innerHTML = thumbHTML(p.imgs[0]) + '<span class="t" ' + dat(p.title) + '></span>';
    a.addEventListener('click', function () { flash(i + 1); });
    ring.appendChild(a);
    // Mobile sub-menu: every project
    var li = document.createElement('li');
    li.innerHTML = '<a href="#project-' + (i + 1) + '" data-en="' + p.title.en + '" data-fr="' + p.title.fr + '"></a>';
    msub.appendChild(li);
  });
  /* ----- Project image viewer -----
     Big picture = static preview of the image picked in the little carousel below it.
     Click it = full screen, with arrows (and keyboard ← →, or swipe) to move between the project's images. */
  var AUTO_M = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 0.2, drag = null;
  var cards = $$('.card'), minis = [];
  cards.forEach(function (card, i) { minis.push(makeMini(card, PROJECTS[i].imgs)); });

  function setMain(m, src) {                                // show image or video in the big preview
    var old = m.main, el = makeMain(src);
    old.parentNode.replaceChild(el, old); m.main = el;
    if (el.tagName === 'VIDEO') el.controls = document.fullscreenElement === el.parentNode;
  }
  document.addEventListener('fullscreenchange', function () {   // video controls only in full screen
    minis.forEach(function (mm) { if (mm.main.tagName === 'VIDEO') mm.main.controls = document.fullscreenElement === mm.main.parentNode; });
  });
  function makeMini(card, imgs) {
    var m = { card: card, imgs: imgs, n: imgs.length, sel: 0, angle: 0, vel: 0, hover: false, down: false, moved: 0, lastX: 0, vis: false, W: 0, tw: null,
              scene: card.querySelector('.mring'), main: card.querySelector('.main'), count: card.querySelector('.count'),
              its: Array.prototype.slice.call(card.querySelectorAll('.mi')), fade: 0 };
    m.vel = AUTO_M;
    m.show = function (idx, bringFront) {                     // preview image idx (wraps around)
      idx = (idx % m.n + m.n) % m.n;
      m.sel = idx;
      m.its.forEach(function (it, q) { it.classList.toggle('on', q === idx); });
      m.count.textContent = (idx + 1) + ' / ' + m.n;
      var src = m.imgs[idx], tok = ++m.fade;
      m.main.classList.add('sw');
      setTimeout(function () { if (tok !== m.fade) return; setMain(m, src); m.main.classList.remove('sw'); }, 110);
      if (bringFront) {                                       // ease the carousel so this image comes to the front
        var step = 360 / m.n, delta = (((-idx * step - m.angle) % 360) + 540) % 360 - 180;
        m.tw = { a0: m.angle, a1: m.angle + delta, t0: performance.now(), d: 650 };
      }
    };
    m.its.forEach(function (it, q) {
      var go = function () { if (m.moved > 5) return; m.show(q, true); };
      it.addEventListener('click', go);
      it.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); m.show(q, true); } });
    });
    m.scene.addEventListener('pointerdown', function (e) { m.down = true; m.moved = 0; m.lastX = e.clientX; m.tw = null; drag = m; });
    m.scene.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') m.hover = true; });
    m.scene.addEventListener('pointerleave', function () { m.hover = false; });
    m.scene.addEventListener('dragstart', function (e) { e.preventDefault(); });
    card.querySelector('.prev').addEventListener('click', function (e) { e.stopPropagation(); m.show(m.sel - 1, true); });
    card.querySelector('.next').addEventListener('click', function (e) { e.stopPropagation(); m.show(m.sel + 1, true); });
    // swipe inside the full-screen view
    var sx0 = null;
    m.main.parentNode.addEventListener('pointerdown', function (e) {
      var r = e.target.getBoundingClientRect();
      sx0 = (e.target.tagName === 'VIDEO' && e.clientY > r.bottom - 64) ? null : e.clientX;   // leave the video controls alone
    });
    m.main.parentNode.addEventListener('pointerup', function (e) {
      if (sx0 === null) return; var dx = e.clientX - sx0; sx0 = null;
      if (document.fullscreenElement === m.main.parentNode && Math.abs(dx) > 50) { m.swiped = true; m.show(m.sel + (dx < 0 ? 1 : -1), true); }
    });
    m.show(0, false);
    return m;
  }
  grid.addEventListener('click', function (e) {              // big picture: click = full screen
    var s = e.target.closest && e.target.closest('.pscene'); if (!s || e.target.closest('.arr')) return;
    if (document.fullscreenElement && e.target.tagName === 'VIDEO') return;
    var mm = minis[cards.indexOf(s.closest('.card'))]; if (mm && mm.swiped) { mm.swiped = false; return; }
    if (document.fullscreenElement) document.exitFullscreen(); else if (s.requestFullscreen) s.requestFullscreen();
  });
  document.addEventListener('keydown', function (e) {        // ← → in full screen
    var fs = document.fullscreenElement; if (!fs || !fs.classList.contains('pscene')) return;
    var mm = minis[cards.indexOf(fs.closest('.card'))]; if (!mm) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); mm.show(mm.sel - 1, true); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); mm.show(mm.sel + 1, true); }
  });
  window.addEventListener('pointermove', function (e) {
    if (!drag || !drag.down) return;
    var dx = e.clientX - drag.lastX; drag.lastX = e.clientX; drag.moved += Math.abs(dx);
    drag.angle += dx * 0.5; drag.vel = dx * 0.5;
  });
  window.addEventListener('pointerup', function () { if (drag) { drag.down = false; var d = drag; setTimeout(function () { d.moved = 0; }, 0); } drag = null; });
  if ('IntersectionObserver' in window) {                     // only animate carousels that are on screen
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) {
      var mm = minis[cards.indexOf(en.target.closest('.card'))]; mm.vis = en.isIntersecting;
      if (mm.main.tagName === 'VIDEO' && !document.fullscreenElement) { if (en.isIntersecting) { var pp = mm.main.play(); if (pp && pp.catch) pp.catch(function () {}); } else mm.main.pause(); }
    }); });
    minis.forEach(function (mm) { io.observe(mm.scene); });
  } else minis.forEach(function (mm) { mm.vis = true; });
  function layoutMinis() {
    minis.forEach(function (mm) {
      var W = mm.scene.clientWidth; mm.W = W;
      var cw = Math.min(250, W * (W < 460 ? 0.42 : 0.34));
      mm.cw = cw; mm.scene.style.setProperty('--mw', cw + 'px'); mm.scene.style.height = (cw * 9 / 16 + 18) + 'px';
    });
  }
  window.addEventListener('resize', layoutMinis); layoutMinis();
  if (window.ResizeObserver) { var ro = new ResizeObserver(layoutMinis); minis.forEach(function (mm) { ro.observe(mm.scene); }); }
  function spinMinis(now) {
    minis.forEach(function (mm) {
      if (!mm.vis) return;
      if (mm.tw) {
        var t = Math.min(1, (now - mm.tw.t0) / mm.tw.d), k = 1 - Math.pow(1 - t, 3);
        mm.angle = mm.tw.a0 + (mm.tw.a1 - mm.tw.a0) * k; mm.vel = 0;
        if (t >= 1) mm.tw = null;
      } else if (!mm.down) { mm.angle += mm.vel; mm.vel += ((mm.hover ? 0 : AUTO_M) - mm.vel) * 0.05; }
      var step = 360 / mm.n;
      for (var q = 0; q < mm.n; q++) {
        var th = ((q * step + mm.angle) % 360 + 540) % 360 - 180, rad = th * Math.PI / 180, rel = Math.abs(th);
        var x = Math.sin(rad) * mm.W * 0.36, sc = 0.6 + 0.4 * Math.cos(rad);
        var br = rel <= 90 ? 1 - 0.4 * rel / 90 : Math.max(0.06, 0.6 - (rel - 90) / 90 * 0.54);
        var it = mm.its[q];
        it.style.transform = 'translate(-50%,-50%) translateX(' + x + 'px) scale(' + Math.max(sc, 0.2) + ')';
        it.style.zIndex = Math.round(Math.cos(rad) * 100) + 100;
        it.style.opacity = rel <= 90 ? 1 : Math.max(0.1, 1 - (rel - 90) / 70);
        it.style.filter = 'brightness(' + br + ')';
        it.style.pointerEvents = rel <= 100 ? 'auto' : 'none';
      }
    });
    requestAnimationFrame(spinMinis);
  }
  requestAnimationFrame(spinMinis);
  var items = ring.children, N = items.length;   // evenly spread around the circle
  for (var k = 0; k < N; k++) { items[k].style.setProperty('--a', (k * 360 / N) + 'deg'); items[k].setAttribute('draggable', 'false'); }

  // Desktop dropdown: every project individually, under its category title
  cats.forEach(function (c) {
    var h = document.createElement('li');
    h.className = 'dh'; h.setAttribute('data-en', c.en); h.setAttribute('data-fr', c.fr); dd.appendChild(h);
    PROJECTS.forEach(function (p, i) {
      if (p.cat.en !== c.en) return;
      var li = document.createElement('li');
      li.innerHTML = '<a href="#project-' + (i + 1) + '" data-en="' + p.title.en + '" data-fr="' + p.title.fr + '"></a>';
      dd.appendChild(li);
    });
  });
  function flash(n) {                          // briefly outline a project
    var c = $('#project-' + n); if (!c) return;
    c.classList.add('flash'); setTimeout(function () { c.classList.remove('flash'); }, 1500);
  }
  function onProjectLink(e) {
    var h = e.target.getAttribute && e.target.getAttribute('href');
    if (h && h.indexOf('#project-') === 0) flash(h.replace('#project-', ''));
    closeMenu();
  }
  msub.addEventListener('click', onProjectLink);
  dd.addEventListener('click', onProjectLink);

  /* ===== 3. LANGUAGE TOGGLE (EN default; two buttons: header + mobile menu) ===== */
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    $$('[data-' + l + ']').forEach(function (el) { el.textContent = el.getAttribute('data-' + l); });
    $$('.lang b').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === l); });
  }
  $$('.lang').forEach(function (b) { b.addEventListener('click', function () { setLang(lang === 'en' ? 'fr' : 'en'); }); });
  setLang('en');

  /* ===== 4. MOBILE MENU ===== */
  var nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); }
  $('#burger').addEventListener('click', function () { nav.classList.toggle('open'); });
  $$('.nl').forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ===== 5. SCROLL: active link, percentage, back-to-top ===== */
  var secs = $$('.sec'), links = $$('.nl'), pct = $('#pct'), totop = $('#totop');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.round(y / max * 100) : 0;
    pct.textContent = p + '%';
    pct.style.top = 'calc(' + p / 100 + ' * (100vh - 24px))';   // follows the native scrollbar thumb
    totop.classList.toggle('show', y > 400);
    var cur = 0;
    secs.forEach(function (s, i) { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ===== 6. ROTATING RING: constant auto-spin (never stops) + mouse/touch drag ===== */
  var angle = 0, AUTO = 0.13, vel = AUTO, down = false, lastX = 0, moved = 0;
  var rscene = $('.ringscene');
  rscene.addEventListener('pointerdown', function (e) { down = true; moved = 0; lastX = e.clientX; });
  window.addEventListener('pointermove', function (e) {
    if (!down) return;
    var dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
    angle += dx * 0.4; vel = dx * 0.4;         // drag spins the ring
  });
  window.addEventListener('pointerup', function () { down = false; });
  rscene.addEventListener('click', function (e) { if (moved > 5) e.preventDefault(); }, true);  // a drag is not a click
  rscene.addEventListener('dragstart', function (e) { e.preventDefault(); });
  // Card size + carousel width follow the container (5 cards always fit side by side)
  var CW = 300, SW = 1000;
  function layout() {
    SW = rscene.clientWidth; CW = Math.min(330, SW * 0.28);
    ring.style.setProperty('--cw', CW + 'px'); rscene.style.height = (CW * 9 / 16 + 40) + 'px';
  }
  window.addEventListener('resize', layout); layout();
  function spin() {
    if (!down) { angle += vel; vel += (AUTO - vel) * 0.03; }   // inertia eases back to the slow auto speed
    for (var q = 0; q < N; q++) {
      var th = ((q * 360 / N + angle) % 360 + 540) % 360 - 180;  // -180..180, 0 = front
      var rad = th * Math.PI / 180, rel = Math.abs(th);
      var x = Math.sin(rad) * SW * 0.355;                       // spread across the width
      var sc = 0.62 + 0.38 * Math.cos(rad);                     // front biggest, sides smaller, back smallest
      var br = rel <= 112.5 ? 1 - 0.5 * Math.min(rel, 90) / 90 : Math.max(0.06, 0.5 - (rel - 112.5) / 22.5 * 0.44);  // 5 clearly visible, the rest fade to black
      var it = items[q];
      it.style.transform = 'translate(-50%,-50%) translateX(' + x + 'px) scale(' + Math.max(sc, 0.2) + ')';
      it.style.zIndex = Math.round(Math.cos(rad) * 100) + 100;  // cards behind go behind
      it.style.opacity = rel <= 112.5 ? 1 : br / 0.5; it.style.filter = 'brightness(' + br + ')';
      it.style.pointerEvents = br > 0.5 ? 'auto' : 'none';
    }
    requestAnimationFrame(spin);
  }
  spin();

  /* ===== 7. CV picture: mouse tilt + full screen on click ===== */
  var scene = $('#cvscene'), cv = $('#cv');
  scene.addEventListener('mousemove', function (e) {
    if (!scene.querySelector('img')) return;     // tilt only once a picture is in the slot
    var r = scene.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cv.style.animation = 'none';
    cv.style.transform = 'rotateY(' + x * 70 + 'deg) rotateX(' + -y * 30 + 'deg)';
  });
  scene.addEventListener('mouseleave', function () { cv.style.transform = ''; cv.style.animation = ''; });
  scene.addEventListener('click', function () {
    if (!scene.querySelector('img')) return;     // empty slot: nothing to enlarge
    if (document.fullscreenElement) document.exitFullscreen();
    else if (scene.requestFullscreen) scene.requestFullscreen();
  });
  // Zoomed in, the CV can show a different (bigger) picture: <img src="small.jpg" data-zoom="big.jpg">
  document.addEventListener('fullscreenchange', function () {
    var im = scene.querySelector('img'); if (!im || !im.getAttribute('data-zoom')) return;
    if (document.fullscreenElement === scene) { im.setAttribute('data-small', im.getAttribute('src')); im.src = im.getAttribute('data-zoom'); }
    else if (im.getAttribute('data-small')) { im.src = im.getAttribute('data-small'); im.removeAttribute('data-small'); }
  });

  // Middle image / video slot: click = full screen (click again or Esc to leave)
  var mslot = $('.media-slot');
  $$('.media-slot video').forEach(function (v) {            // any video put in the slot plays muted, in a loop, on its own
    v.loop = true; v.muted = true; v.autoplay = true; v.playsInline = true; v.removeAttribute('controls');
    var go = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    go(); v.addEventListener('canplay', go);
  });
  mslot.addEventListener('click', function () {
    if (!mslot.querySelector('img,video')) return;          // empty slot: nothing to enlarge
    if (document.fullscreenElement) document.exitFullscreen();
    else if (mslot.requestFullscreen) mslot.requestFullscreen();
  });

  /* ===== 8. CONTACT MAIL (assembled at runtime: no address in the source) + copy icon ===== */
  var parts = ['tra', 'gnimag', 'ereivuahcm'];   // reversed pieces: edit here (contact / example / com)
  var mail = parts[2].split('').reverse().join('') + '@' + parts[1].split('').reverse().join('') + '.' + parts[0].split('').reverse().join('');
  $('#mailtxt').textContent = mail;
  var copyBtn = $('#copy'), copyIcon = copyBtn.innerHTML;
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>';
  copyBtn.addEventListener('click', function () {
    var done = function () { copyBtn.innerHTML = CHECK; setTimeout(function () { copyBtn.innerHTML = copyIcon; }, 1500); };
    function fallback() {                      // works from file:// too
      var t = document.createElement('textarea'); t.value = mail; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(mail).then(done, fallback); } else fallback();
  });

  /* ===== 9. BACKGROUND TEXTURE: warped triangle mesh that reacts to the cursor ===== */
  var cvs = $('#bg'), ctx = cvs.getContext('2d');
  var mx = -999, my = -999, sx = -999, sy = -999, W, H, S;
  function size() { W = cvs.width = window.innerWidth; H = cvs.height = window.innerHeight; S = Math.max(34, W / 40); }
  window.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });
  window.addEventListener('resize', size); size();
  function drawBg(t) {
    sx += (mx - sx) * 0.12; sy += (my - sy) * 0.12;            // smoothed cursor
    var cols = Math.ceil(W / S) + 2, rows = Math.ceil(H / S) + 2, pts = [], i, j, R = 200;
    for (j = 0; j < rows; j++) { pts[j] = []; for (i = 0; i < cols; i++) {
      var x = i * S + Math.sin(j * .35 + i * .12 + t * .0004) * S * .45 + Math.cos(i * .2) * S * .2;
      var y = j * S + Math.cos(i * .3 + j * .1 + t * .0004) * S * .45 + Math.sin(j * .15) * S * .2;
      var dx = x - sx, dy = y - sy, d = Math.sqrt(dx * dx + dy * dy);
      if (d < R && d > 0) { var f = Math.pow(1 - d / R, 2) * 45 / d; x += dx * f; y += dy * f; }   // cursor pushes the mesh away
      pts[j][i] = [x, y]; } }
    ctx.clearRect(0, 0, W, H); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1; ctx.beginPath();
    for (j = 0; j < rows - 1; j++) for (i = 0; i < cols - 1; i++) {
      var a = pts[j][i], b = pts[j][i + 1], c = pts[j + 1][i];
      ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.moveTo(b[0], b[1]); ctx.lineTo(c[0], c[1]);
    }
    ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (j = 0; j < rows; j += 2) for (i = 0; i < cols; i += 2) ctx.fillRect(pts[j][i][0], pts[j][i][1], 1.5, 1.5);
    requestAnimationFrame(drawBg);
  }
  requestAnimationFrame(drawBg);
  onScroll();
})();
