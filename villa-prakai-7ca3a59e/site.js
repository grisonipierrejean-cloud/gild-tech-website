/* Villa Prakai · programme site (a GILD-TECH concept villa). Language, villa picker, WhatsApp links, the films (home flight, roof lifted by the
   scroll), the rooms full screen, the 3D tour over the page, titles that rise. No trackers. */
(function () {
  'use strict';
  window.__nk = true;   // site.js is running: the <head> fail-safe keeps the motion classes

  var D = document, R = D.documentElement;
  var NB = '\u00A0';            // no-break space
  var NN = '\u202F';            // narrow no-break space (French ? ! ;)
  var STORE = 'nk-lang';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var TOUR = '/visite-prakai-7ca3a59e/';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LAND = window.matchMedia ? matchMedia('(min-aspect-ratio: 1/1)') : { matches: false };
  var conn = navigator.connection || {};
  var lowData = !!(conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''));

  var STR = {
    en: {
      title: 'Prakai · Villa 7, a concept pool villa on Koh Samui',
      desc: 'Villa 7 at Prakai, a GILD-TECH concept villa on Koh Samui: a private pool, 3 bedrooms, 280 m² built, from 11.9 M THB. The villa in 3D, price and ownership, and questions on WhatsApp.',
      lang_nav: 'Language',
      hero_alt: 'Villa 7 at Prakai, arriving over the palm trees at blue hour',
      hero_cap: 'Villa 7 · the gate', hero_cap_top: 'Villa 7 · from above',
      vid_pause: 'Pause the video', vid_play: 'Play the video', vid_replay: 'Replay the flight',
      dn_label: 'Blue hour or day', dn_blue: 'Blue hour', dn_day: 'Day',
      h1: 'Behind the gate, your own pool', h1_em: 'pool',
      hero_name: 'Villa 7', hero_place: 'Koh Samui',
      st_bed: 'Bedrooms', st_built: 'Built', st_from: 'THB from', v_from: '11.9' + NB + 'M', st_beach: 'To the beach', v_beach3: '5' + NB + 'min',
      film: 'Film · 15 s', explore: 'Explore',
      e01: '01 · Pick your villa', h01: 'Eight villas to choose from',
      lede01: 'Tap a plot to see its size, its status and its price.',
      empty01: 'A private estate of 8 pool villas. The masterplan and live availability show here.',
      ask_avail: 'Ask which villas are available',
      plan_alt: 'Masterplan of the 8 villas',
      lg_av: 'Available', lg_re: 'Reserved', lg_so: 'Sold',
      s_available: 'Available', s_reserved: 'Reserved', s_sold: 'Sold',
      pi_villa: 'Villa {n}', pi_plot: 'Plot', pi_price: 'Price', on_request: 'On request',
      pi_ask: 'Ask about villa {n}',
      plot_aria: 'Villa {n}, {s}, plot {m}, {p}',
      e02: '02 · Villa 7 in 3D', h02: 'Step inside',
      lede02: 'Fly over the roof, lift it, pick a room and look around inside.',
      roof_1: '3 bedrooms', roof_2: '280' + NB + 'm² built', roof_3: 'Private pool, rooftop sala',
      tour_alt: 'Villa 7 seen from above with the roof lifted, the rooms and the pool lit at night',
      tour_cta: 'Open the 3D tour', tour_direct: 'Open the tour on its own page',
      t3d_label: '3D tour of villa 7', t3d_close: 'Close the 3D tour', t3d_loading: 'Loading the 3D tour',
      e03: '03 · The villa',
      living_alt: 'Living room of villa 7', living_cap: 'Living room',
      sp_bed: 'Bedrooms', sp_built: 'Built area', sp_plots: 'Plot', sp_out: 'Outside', sp_beach: 'Beach',
      v_plots: '440' + NB + 'm²', v_out: 'Private pool, rooftop sala', v_beach: '5 minutes',
      gal_label: 'Photos of villa 7',
      pool_alt: 'Pool terrace of villa 7', pool_cap: 'Pool terrace',
      suite_alt: 'Master suite of villa 7', suite_cap: 'Master suite',
      photo_open: 'View the whole photo', lb_close: 'Close the photos', lb_prev: 'Previous photo', lb_next: 'Next photo',
      e04: '04 · Price and ownership',
      p_lease_v: '11.9' + NB + 'M', p_lease: 'THB · leasehold, from',
      p_free_v: '13.4' + NB + 'M', p_free: 'THB · freehold, from',
      t_lease: '<span class="tk">Leasehold</span> 30-year lease for foreign buyers, renewal terms set in the contract.',
      t_free: '<span class="tk">Freehold</span> Through a Thai company or a Thai national.',
      t_inc: '<span class="tk">Included</span> Building permit, air conditioning in every bedroom, saltwater pool system.',
      t_exc: '<span class="tk">Not included</span> Furniture, offered as an optional package.',
      t_res: '<span class="tk">Reservation</span> A 10% deposit holds the villa, the balance is paid by stage of construction.',
      source: 'Indicative prices, set from new 3-bedroom pool villas listed on Koh Samui in 2026.',
      e05: '05 · The project',
      logo_alt: 'GILD-TECH logo',
      dev_name: 'A GILD-TECH concept project', dev_sub: 'A private estate of 8 pool villas · Koh Samui',
      honest: 'Concept project by GILD-TECH. Fictional villa, shown as an example.',
      contact_h: 'Ask about villa {n}',
      contact_p: 'Ask on WhatsApp: your message already says which villa you looked at.',
      wa_btn: 'Ask on WhatsApp',
      foot: 'Artist\'s impressions made from a 3D model. Prakai · Koh Samui.',
      film_label: 'Prakai film', film_close: 'Close the film',
      sec_home: 'home', sec_villas: 'villa selection', sec_tour: '3D tour', sec_villa: 'villa details', sec_price: 'price and ownership',
      msg_villa: 'Hello, I\'m on the Prakai page, looking at villa {n} (section: {s}). Could you tell me more?',
      msg_avail: 'Hello, which Prakai villas are still available? (section: villa selection)'
    },
    fr: {
      title: 'Prakai · Villa 7, villa concept avec piscine à Koh Samui',
      desc: 'La villa 7 de Prakai, villa concept GILD-TECH à Koh Samui' + NB + ': piscine privée, 3 chambres, 280 m² construits, à partir de 11,9 M THB. La villa en 3D, les prix, la propriété, et vos questions sur WhatsApp.',
      lang_nav: 'Langue',
      hero_alt: 'La villa 7 de Prakai, en arrivant au-dessus des cocotiers, à l\'heure bleue',
      hero_cap: 'Villa 7 · le portail', hero_cap_top: 'Villa 7 · vue du ciel',
      vid_pause: 'Mettre la vidéo en pause', vid_play: 'Lire la vidéo', vid_replay: 'Revoir le vol',
      dn_label: 'Heure bleue ou jour', dn_blue: 'Heure bleue', dn_day: 'Jour',
      h1: 'Passé la porte, votre piscine', h1_em: 'piscine',
      hero_name: 'Villa 7', hero_place: 'Koh Samui',
      st_bed: 'Chambres', st_built: 'Construits', st_from: 'THB', v_from: 'Dès 11,9' + NB + 'M', st_beach: 'De la plage', v_beach3: '5' + NB + 'min',
      film: 'Film · 15 s', explore: 'Explorer',
      e01: '01 · Choisissez votre villa', h01: 'Huit villas au choix',
      lede01: 'Touchez une parcelle pour voir sa surface, sa disponibilité et son prix.',
      empty01: 'Un domaine privé de 8 villas avec piscine. Le plan de masse et les disponibilités en direct s\'affichent ici.',
      ask_avail: 'Demander les disponibilités',
      plan_alt: 'Plan de masse des 8 villas',
      lg_av: 'Disponible', lg_re: 'Réservée', lg_so: 'Vendue',
      s_available: 'Disponible', s_reserved: 'Réservée', s_sold: 'Vendue',
      pi_villa: 'Villa {n}', pi_plot: 'Parcelle', pi_price: 'Prix', on_request: 'Sur demande',
      pi_ask: 'Se renseigner sur la villa {n}',
      plot_aria: 'Villa {n}, {s}, parcelle de {m}, {p}',
      e02: '02 · La villa 7 en 3D', h02: 'Poussez la porte',
      lede02: 'Survolez le toit, levez-le, choisissez une pièce et regardez tout autour.',
      roof_1: '3 chambres', roof_2: '280' + NB + 'm² construits', roof_3: 'Piscine privée, sala sur le toit',
      tour_alt: 'La villa 7 vue du dessus, toit levé, avec les pièces et la piscine éclairées de nuit',
      tour_cta: 'Ouvrir la visite 3D', tour_direct: 'Ouvrir la visite dans sa propre page',
      t3d_label: 'Visite 3D de la villa 7', t3d_close: 'Fermer la visite 3D', t3d_loading: 'Chargement de la visite 3D',
      e03: '03 · La villa',
      living_alt: 'Le séjour de la villa 7', living_cap: 'Séjour',
      sp_bed: 'Chambres', sp_built: 'Surface construite', sp_plots: 'Parcelle', sp_out: 'Extérieur', sp_beach: 'Plage',
      v_plots: '440' + NB + 'm²', v_out: 'Piscine privée, sala sur le toit', v_beach: '5 minutes',
      gal_label: 'Photos de la villa 7',
      pool_alt: 'La terrasse de la piscine de la villa 7', pool_cap: 'Terrasse de la piscine',
      suite_alt: 'La suite parentale de la villa 7', suite_cap: 'Suite parentale',
      photo_open: 'Voir la photo entière', lb_close: 'Fermer les photos', lb_prev: 'Photo précédente', lb_next: 'Photo suivante',
      e04: '04 · Prix et propriété',
      p_lease_v: '11,9' + NB + 'M', p_lease: 'THB · bail, à partir de',
      p_free_v: '13,4' + NB + 'M', p_free: 'THB · pleine propriété, à partir de',
      t_lease: '<span class="tk">Bail (leasehold)</span> Bail de 30 ans pour les acheteurs étrangers, conditions de renouvellement fixées dans le contrat.',
      t_free: '<span class="tk">Pleine propriété (freehold)</span> Via une société thaïlandaise ou un ressortissant thaïlandais.',
      t_inc: '<span class="tk">Inclus</span> Permis de construire, climatisation dans chaque chambre, piscine au sel.',
      t_exc: '<span class="tk">Non inclus</span> Le mobilier, proposé en option.',
      t_res: '<span class="tk">Réservation</span> Un acompte de 10&#8239;% réserve la villa, le solde est payé par étapes selon l\'avancement du chantier.',
      source: 'Prix indicatifs, établis d\'après les villas neuves de 3 chambres avec piscine annoncées à Koh Samui en 2026.',
      e05: '05 · Le projet',
      logo_alt: 'Logo GILD-TECH',
      dev_name: 'Un projet concept GILD-TECH', dev_sub: 'Un domaine privé de 8 villas avec piscine · Koh Samui',
      honest: 'Projet concept GILD-TECH. Villa fictive, présentée à titre d\'exemple.',
      contact_h: 'La villa {n} vous intéresse' + NN + '?',
      contact_p: 'Écrivez sur WhatsApp' + NB + ': votre message précise déjà quelle villa vous avez regardée.',
      wa_btn: 'Écrire sur WhatsApp',
      foot: 'Images de synthèse réalisées à partir d\'une maquette 3D. Prakai · Koh Samui.',
      film_label: 'Film Prakai', film_close: 'Fermer le film',
      sec_home: 'accueil', sec_villas: 'choix de la villa', sec_tour: 'visite 3D', sec_villa: 'détails de la villa', sec_price: 'prix et propriété',
      msg_villa: 'Bonjour, je suis sur la page Prakai et je regarde la villa {n} (rubrique' + NB + ': {s}). Pouvez-vous m\'en dire plus' + NB + '?',
      msg_avail: 'Bonjour, quelles villas de Prakai sont encore disponibles' + NB + '? (rubrique' + NB + ': choix de la villa)'
    }
  };

  var S = { lang: 'en', villa: 7, section: 'home', wa: '447378992318', plots: [], selected: null };

  function qs(s, r) { return (r || D).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function T(key, vars) {
    var s = STR[S.lang][key];
    if (s == null) s = STR.en[key];
    if (s == null) return '';
    vars = vars || {};
    if (vars.n == null) vars.n = S.villa;
    return s.replace(/\{(\w)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function nf(d) { return new Intl.NumberFormat(S.lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: d }); }
  function thb(n) {
    if (typeof n !== 'number' || !isFinite(n) || n <= 0) return T('on_request');
    if (n >= 1e6) return nf(2).format(n / 1e6) + NB + 'M' + NB + 'THB';
    return nf(0).format(n) + NB + 'THB';
  }
  function m2(n) { return (typeof n === 'number' && isFinite(n)) ? nf(0).format(n) + NB + 'm²' : '–'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function onMQ(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else if (mq.addListener) mq.addListener(fn); }
  function playSafe(v) { try { var p = v.play(); if (p && p.catch) p.catch(function () {}); return p; } catch (e) { return null; } }

  /* ---------- language ---------- */
  function pickLang() {
    var q = null, saved = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    try { saved = localStorage.getItem(STORE); } catch (e) {}
    if (q === 'en' || q === 'fr') return q;
    if (saved === 'en' || saved === 'fr') return saved;
    return String(navigator.language || 'en').slice(0, 2).toLowerCase() === 'fr' ? 'fr' : 'en';
  }

  function applyLang(l) {
    S.lang = l;
    R.lang = l;
    D.title = T('title');
    var md = qs('meta[name="description"]'); if (md) md.setAttribute('content', T('desc'));
    qsa('[data-t]').forEach(function (el) { el.textContent = T(el.getAttribute('data-t')); });
    qsa('[data-em]').forEach(fillTitle);
    qsa('[data-th]').forEach(function (el) { el.innerHTML = T(el.getAttribute('data-th')); });
    qsa('[data-ta]').forEach(function (el) { el.alt = T(el.getAttribute('data-ta')); });
    qsa('[data-tl]').forEach(function (el) { el.setAttribute('aria-label', T(el.getAttribute('data-tl'))); });
    qsa('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    var logo = qs('.dev-logo img'); if (logo) logo.alt = T('logo_alt');
    qsa('.room-open').forEach(function (b) {
      var name = qs('.room-name', b.closest('.room'));
      b.setAttribute('aria-label', T('photo_open') + ' · ' + (name ? T(name.getAttribute('data-t')) : ''));
    });
    var fr = qs('#t3d iframe'); if (fr) fr.title = T('t3d_label');
    labelPlots();
    renderInfo();
    updateWA();
    heroToggleLabel();
    qsa('.room').forEach(function (r) { var i = qs('.daynight input', r); if (i) setDay(r, +i.value); });
    riseRefresh();
    tourLang();
  }

  qsa('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      try { localStorage.setItem(STORE, l); } catch (e) {}
      if (l !== S.lang) applyLang(l);
    });
  });

  /* ---------- WhatsApp ---------- */
  function waHref(kind) {
    var msg;
    if (kind === 'availability') msg = T('msg_avail');
    else msg = T('msg_villa', { s: T('sec_' + (kind === 'plot' ? 'villas' : S.section)) });
    return 'https://wa.me/' + S.wa + '?text=' + encodeURIComponent(msg);
  }
  function updateWA() {
    qsa('[data-wa]').forEach(function (a) { a.href = waHref(a.getAttribute('data-wa')); });
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-wa]');
    if (a) a.href = waHref(a.getAttribute('data-wa'));
  }, true);

  /* ---------- current section (what the visitor is looking at) ---------- */
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { S.section = en.target.getAttribute('data-sec'); updateWA(); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    qsa('[data-sec]').forEach(function (el) { secIO.observe(el); });

    /* phone: sticky WhatsApp bar after the home film, hidden again at the contact block */
    var bar = qs('#waBar'), heroOn = true, endOn = false;
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target.id === 'top') heroOn = en.isIntersecting;
        else endOn = en.isIntersecting;
      });
      bar.classList.toggle('show', !heroOn && !endOn);
    });
    barIO.observe(qs('#top'));
    barIO.observe(qs('#contact'));
  }

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduce) {
    R.classList.add('rv');
    var rvIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); rvIO.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    qsa('.reveal').forEach(function (el) { rvIO.observe(el); });
  }

  /* ---------- titles: a curtain that lifts once, line by line ---------- */
  var RISE = R.classList.contains('rise') ? qsa('[data-rise]') : [];
  var fontsOk = false, riseQueue = [];
  // a title may carry one word in italic: data-em names the dictionary key of that word (the last occurrence is set)
  function emWord(el) { var k = el.getAttribute('data-em'); return k ? T(k) : ''; }
  function fillTitle(el) {
    var t = T(el.getAttribute('data-t')), w = emWord(el), i = w ? t.lastIndexOf(w) : -1;
    if (i < 0) { el.textContent = t; return; }
    el.innerHTML = esc(t.slice(0, i)) + '<em>' + esc(w) + '</em>' + esc(t.slice(i + w.length));
  }
  function splitRise(el) {
    var words = el.textContent.trim().split(/[ \t\r\n]+/);   // no-break spaces stay inside a word (French « ? »)
    var w = emWord(el), at = w ? words.lastIndexOf(w) : -1;
    el.innerHTML = words.map(function (x, i) {
      return i === at ? '<span class="rw rw-em"><span><em>' + esc(x) + '</em></span></span>' : '<span class="rw"><span>' + esc(x) + '</span></span>';
    }).join(' ');
    el.classList.add('rs');
    el.classList.remove('up');
  }
  function doRise(el) {
    if (el.__risen || el.__rising) return;
    if (!fontsOk) { if (riseQueue.indexOf(el) < 0) riseQueue.push(el); return; }
    if (!qs('.rw', el)) splitRise(el);
    el.__rising = true;
    var step = parseInt(el.getAttribute('data-step'), 10) || 90;   // delay between two lines, ms
    var line = -1, last = null, ws = qsa('.rw', el);
    ws.forEach(function (w) {
      var top = w.offsetTop;
      if (last === null || Math.abs(top - last) > 4) { line++; last = top; }
      w.firstChild.style.transitionDelay = (line * step) + 'ms';
    });
    var dur = ws.length ? parseFloat(getComputedStyle(ws[0].firstChild).transitionDuration) * 1000 || 740 : 740;
    el.getBoundingClientRect();
    requestAnimationFrame(function () {
      el.classList.add('up');
      var host = el.closest('.hero-body'); if (host) host.classList.add('on');   // the home cover: the rest of the block follows the title
    });
    setTimeout(function () {   // done: back to plain text, exactly what applyLang writes
      el.__risen = true; el.__rising = false;
      fillTitle(el);
      el.classList.remove('up');
    }, dur + 20 + line * step + 160);
  }
  function riseRefresh() { RISE.forEach(function (el) { if (!el.__risen && !el.__rising) splitRise(el); }); }
  if (RISE.length) {
    var fontsGo = function () { if (fontsOk) return; fontsOk = true; riseQueue.splice(0).forEach(doRise); };
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(fontsGo, fontsGo);
    setTimeout(fontsGo, 900);
    var riseIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { riseIO.unobserve(en.target); doRise(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });
    RISE.forEach(function (el) {
      if (el.classList.contains('room-name')) return;   // the rooms lift their name when the room fills the screen
      riseIO.observe(el);
    });
  }

  /* ---------- photos not delivered yet: hide the frame instead of a broken image ---------- */
  D.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var room = img.closest('.room');
    if (room && img.classList.contains('room-img')) room.hidden = true;
  }, true);
  qsa('.room-img').forEach(function (img) {
    if (img.complete && img.currentSrc && !img.naturalWidth) img.closest('.room').hidden = true;
  });

  /* ---------- home: a drone flight over the island that lands in front of the gate ---------- */
  // media/hero-v2.mp4 (phone) and media/hero-h3.mp4 (wide screens) play once (7 s, 4.5 s): view from the air, cross-fade, landing on the gate.
  // The still underneath is the film's first frame; once it has played (or with reduced motion) it is the landing.
  var hero = qs('#top'), heroVid = qs('.hero-vid'), heroImg = qs('.hero-still'), heroCap = qs('.hero-cap'), heroBtn = qs('.vid-toggle');
  var HERO = { v: { src: 'media/hero-v2.mp4', poster: 'img/drone-v3-0.webp', end: 'img/drone-v-end.webp', once: true }, h: { src: 'media/hero-h3.mp4', poster: 'img/drone-h3-0.webp', end: 'img/drone-h-end.webp', once: true } };
  var H = { on: false, user: false, seen: true, hold: false, cap: 'street', done: false };
  function heroKind() { return LAND.matches ? 'h' : 'v'; }
  function heroCaption(state) {
    if (state === H.cap) return;
    H.cap = state;
    if (state === 'none') { heroCap.classList.add('off'); return; }
    heroCap.setAttribute('data-t', state === 'top' ? 'hero_cap_top' : 'hero_cap');
    heroCap.textContent = T(heroCap.getAttribute('data-t'));
    heroCap.classList.remove('off');
  }
  function heroTick() {
    if (!H.on) return;
    // during the flight over the palms the picture speaks alone; the caption comes back as the drone lands
    var c = HERO[heroVid.__k];
    heroCaption(!c || !c.once || H.done || heroVid.currentTime > (heroVid.duration || 8) - 1.2 ? 'street' : 'none');
  }
  function heroLoop() {
    heroTick();
    if (heroVid.requestVideoFrameCallback) heroVid.requestVideoFrameCallback(heroLoop);
  }
  function heroShow() {
    if (H.on) return;
    H.on = true;
    heroVid.classList.add('on');
    heroBtn.hidden = false;
    heroToggleLabel();
    if (heroVid.requestVideoFrameCallback) heroVid.requestVideoFrameCallback(heroLoop);
  }
  function heroLoad() {
    if (reduce || lowData) return;
    var k = heroKind(), c = HERO[k];
    if (heroVid.__k === k) return;
    heroVid.__k = k;
    H.on = false; heroVid.classList.remove('on');
    heroVid.muted = true; heroVid.defaultMuted = true; heroVid.playsInline = true; heroVid.loop = !c.once; H.done = false;
    heroVid.poster = c.poster;
    heroVid.preload = 'auto';
    heroVid.autoplay = !H.user && H.seen && !H.hold;   // the browser starts it as soon as it can play it through
    heroVid.src = c.src;
    heroVid.load();
  }
  function heroPlay() {
    if (!heroVid.__k || H.user || !H.seen || H.hold || H.done) return;
    playSafe(heroVid);
  }
  function heroPause() { if (heroVid.__k) { heroVid.autoplay = false; heroVid.pause(); } }
  function heroToggleLabel() {
    if (!heroBtn) return;
    heroBtn.classList.toggle('paused', H.user || H.done);
    heroBtn.setAttribute('aria-label', T(H.done ? 'vid_replay' : H.user ? 'vid_play' : 'vid_pause'));
  }
  heroVid.addEventListener('playing', function () {
    if (heroVid.requestVideoFrameCallback) heroVid.requestVideoFrameCallback(heroShow);
    else heroShow();
  });
  heroVid.addEventListener('timeupdate', function () { if (!H.on && heroVid.currentTime > 0 && !heroVid.paused) heroShow(); heroTick(); });
  heroVid.addEventListener('seeked', heroTick);
  heroVid.addEventListener('error', function () { H.on = false; heroVid.classList.remove('on'); heroBtn.hidden = true; heroCaption('street'); });
  // the flight plays once and lands on the gate; the button then offers to fly in again
  heroVid.addEventListener('ended', function () {
    var c = HERO[heroVid.__k];
    if (!c || !c.once) return;
    H.done = true;
    if (c.end) heroImg.src = c.end;   // the still under the video is now the landing, same picture
    heroCaption('street');
    heroToggleLabel();
  });
  heroBtn.addEventListener('click', function () {
    if (H.done) {
      H.done = false; H.user = false;
      try { heroVid.currentTime = 0; } catch (e) {}
      heroVid.autoplay = true;
      playSafe(heroVid);
      heroToggleLabel();
      return;
    }
    H.user = !H.user;
    if (H.user) heroPause(); else heroPlay();
    heroToggleLabel();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      H.seen = entries[entries.length - 1].isIntersecting;
      if (H.seen) heroPlay(); else heroPause();
    }).observe(hero);
  }
  D.addEventListener('visibilitychange', function () { if (D.hidden) heroPause(); else heroPlay(); });
  // the film starts once the first screen is drawn (its still is in), never before
  function heroStart() {
    if (reduce || lowData) heroImg.src = HERO[heroKind()].end;   // no flight: show where it lands
    var go = function () { setTimeout(heroLoad, 60); };
    if (heroImg.complete) go(); else { heroImg.addEventListener('load', go, { once: true }); heroImg.addEventListener('error', go, { once: true }); }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', heroStart); else heroStart();
  onMQ(LAND, function () { if (heroVid.__k) heroLoad(); roofKindChange(); });

  /* ---------- pictures below: nothing heavy before the first screen is in ---------- */
  function nearAll() {
    var els = qsa('[data-defer]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('near'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('near'); io.unobserve(en.target); } });
    }, { rootMargin: '120% 0px 120% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  if (D.readyState === 'complete') nearAll(); else addEventListener('load', nearAll, { once: true });

  /* ---------- day / blue hour on the rooms: a wipe between two pictures aligned to the pixel ----------
     data/site.json "day_images" lists them per room; a room without one keeps the control hidden. The day picture
     loads only when its room comes near the screen. */
  var DAY = {};
  function setDay(room, x) {
    var media = qs('.room-media', room), img = qs('.day', room), line = qs('.day-line', room), input = qs('.daynight input', room);
    media.style.setProperty('--x', x + '%');
    line.hidden = img.hidden || x <= 0 || x >= 100;
    input.setAttribute('aria-valuetext', x <= 0 ? T('dn_blue') : x >= 100 ? T('dn_day') : T('dn_day') + ' ' + x + ' %, ' + T('dn_blue') + ' ' + (100 - x) + ' %');
  }
  function dayLoad(room) {
    var key = room.getAttribute('data-room'), url = DAY[key], img = qs('.day', room), ctl = qs('.daynight', room);
    if (!url || room.__day) return;
    room.__day = true;
    var pre = new Image();
    pre.decoding = 'async';
    pre.onload = function () { img.src = url; img.hidden = false; ctl.hidden = false; setDay(room, +qs('input', ctl).value); };
    pre.onerror = function () { ctl.hidden = true; img.hidden = true; };
    pre.src = url;
  }
  qsa('.room').forEach(function (room) {
    var input = qs('.daynight input', room);
    input.addEventListener('input', function () { setDay(room, +input.value); });
  });
  function setupDay(d) {
    if (!d || typeof d !== 'object') return;
    Object.keys(d).forEach(function (k) { if (typeof d[k] === 'string' && d[k].trim()) DAY[k] = d[k].trim(); });
    var near = qsa('.room').filter(function (r) { return DAY[r.getAttribute('data-room')]; });
    if (!near.length) return;
    if (!('IntersectionObserver' in window)) { near.forEach(dayLoad); return; }
    var dayIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { dayIO.unobserve(en.target); dayLoad(en.target); } });
    }, { rootMargin: '100% 0px 100% 0px' });
    near.forEach(function (r) { dayIO.observe(r); });
  }

  /* ---------- 02 · the roof lifts as the visitor scrolls ---------- */
  // The roof is cut out of the evening photo in three pieces (img/roof-*-p*.webp). With the finger they rise toward the
  // camera one after the other, drift apart and fade, their shadow on the house below, while the photo of the roof
  // gives way to the photo of the rooms. Only transform and opacity change: the phone composes it, nothing is redrawn.
  var roof = qs('#tour'), roofStage = qs('.roof-stage', roof), roofLines = qsa('.roof-lines li'), roofCta = qs('.roof-cta');
  var roofArts = qsa('.roof-art', roof).map(function (art) {
    var shs = qsa('.ra-ps', art);
    return { art: art, full: qs('.ra-full', art),
      ps: qsa('.ra-p', art).map(function (el, i) {
        var n = function (a) { return parseFloat(el.getAttribute(a)) || 0; };
        return { el: el, sh: shs[i], dx: n('data-dx'), dy: n('data-dy'), r: n('data-r'), o: n('data-o') };
      }) };
  });
  var RF = { on: R.classList.contains('scrub'), p: -1 };
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function liftOff(t) { return t * t * (2.2 - 1.2 * t); }   // slow to leave the walls, then away
  function roofProgress() {
    var r = roof.getBoundingClientRect(), span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span) : 0;
  }
  function roofPaint(A, p) {
    // the whole view comes down a little toward the house, all layers together, so nothing slips against the rest
    A.art.style.transform = 'translate(-50%,-50%) scale(' + (1 + 0.06 * ease(clamp((p - 0.04) / 0.7))).toFixed(4) + ')';
    // the photo of the roof gives way to the photo of the rooms while the pieces still sit in place over it
    A.full.style.opacity = (1 - clamp((p - 0.03) / 0.07)).toFixed(3);
    A.ps.forEach(function (P) {
      var t = clamp((p - 0.09 - P.o * 0.08) / 0.34), m = liftOff(t);
      P.el.style.transform = 'translate3d(' + (P.dx * m).toFixed(2) + '%,' + (P.dy * m).toFixed(2) + '%,0) rotate(' + (P.r * m).toFixed(2) + 'deg) scale(' + (1 + 0.22 * m).toFixed(4) + ')';
      P.el.style.opacity = (1 - clamp((t - 0.7) / 0.3)).toFixed(3);
      // its shadow stays on the house, drifts away from the light and thins out as the piece goes up
      var s = clamp(t / 0.12) * (1 - clamp((t - 0.15) / 0.6));
      P.sh.style.opacity = (0.8 * s).toFixed(3);
      P.sh.style.transform = 'translate3d(' + (3 * clamp(t / 0.5)).toFixed(2) + '%,' + (5 * clamp(t / 0.5)).toFixed(2) + '%,0)';
    });
  }
  function roofUpdate() {
    var p = roofProgress();
    if (p === RF.p) return;
    RF.p = p;
    roofPaint(roofArts[LAND.matches ? 1 : 0], p);
    roofLines.forEach(function (li) { li.classList.toggle('on', p >= parseFloat(li.getAttribute('data-at'))); });
    var end = p >= parseFloat(roofCta.getAttribute('data-at'));
    roofCta.classList.toggle('on', end);
    roofStage.classList.toggle('cta-on', end);
  }
  function roofKindChange() { RF.p = -1; if (RF.on) roofUpdate(); }
  if (RF.on) {
    var roofTick = false;
    var onRoofScroll = function () {
      if (roofTick) return; roofTick = true;
      requestAnimationFrame(function () { roofTick = false; roofUpdate(); });
    };
    addEventListener('scroll', onRoofScroll, { passive: true });
    addEventListener('resize', function () { RF.p = -1; onRoofScroll(); });
    roofUpdate();
  }

  /* ---------- 03 · the rooms: full screen, held while the next one slides over, a slow push-in ---------- */
  var rooms = qs('.rooms'), roomEls = qsa('.room');
  if (!reduce) {
    var zoomTick = false;
    var zoom = function () {
      zoomTick = false;
      var c = rooms.getBoundingClientRect(), vh = innerHeight;
      if (c.bottom < 0 || c.top > vh) return;
      roomEls.forEach(function (room, i) {
        var h = room.offsetHeight || vh, top = c.top + i * h, p = clamp((h - top) / (2 * h));
        room.style.setProperty('--z', (1 + 0.07 * p).toFixed(4));
      });
    };
    addEventListener('scroll', function () { if (!zoomTick) { zoomTick = true; requestAnimationFrame(zoom); } }, { passive: true });
    zoom();
  }
  if ('IntersectionObserver' in window && RISE.length) {
    var roomIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { roomIO.unobserve(en.target); var n = qs('.room-name', en.target); if (n) doRise(n); }
      });
    }, { threshold: 0.55 });
    roomEls.forEach(function (r) { roomIO.observe(r); });
  }

  /* ---------- a photo full screen (swipe between the three) ---------- */
  var lb = qs('#lb'), lbTrack = qs('.lb-track', lb), lbCap = qs('.lb-cap', lb), lbBack = null, lbY = 0, lbIdx = 0;
  function lbItems() { return roomEls.filter(function (r) { return !r.hidden; }); }
  function lbCaption() {
    var items = lbItems(), r = items[lbIdx];
    if (!r) return;
    lbCap.textContent = T(qs('.room-name', r).getAttribute('data-t')) + ' · ' + (lbIdx + 1) + ' / ' + items.length;
    qs('.lb-prev', lb).disabled = lbIdx === 0;
    qs('.lb-next', lb).disabled = lbIdx === items.length - 1;
  }
  function lbGo(i, smooth) {
    var n = lbItems().length;
    lbIdx = Math.max(0, Math.min(n - 1, i));
    lbTrack.scrollTo({ left: lbIdx * lbTrack.clientWidth, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    lbCaption();
  }
  function lbOpen(i) {
    if (typeof lb.showModal !== 'function') return;
    lbBack = D.activeElement; lbY = scrollY;
    lbTrack.innerHTML = lbItems().map(function (r) {
      var img = qs('.room-img', r);
      return '<figure><img src="' + esc(img.getAttribute('src')) + '" alt="' + esc(img.alt) + '" decoding="async"></figure>';
    }).join('');
    lb.showModal();
    R.classList.add('lock');
    lbGo(i, false);
    qs('.lb-close', lb).focus();
  }
  lbTrack.addEventListener('scroll', function () {
    var i = Math.round(lbTrack.scrollLeft / Math.max(1, lbTrack.clientWidth));
    if (i !== lbIdx) { lbIdx = i; lbCaption(); }
  }, { passive: true });
  qs('.lb-prev', lb).addEventListener('click', function () { lbGo(lbIdx - 1, true); });
  qs('.lb-next', lb).addEventListener('click', function () { lbGo(lbIdx + 1, true); });
  qs('.lb-close', lb).addEventListener('click', function () { lb.close(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); lbGo(lbIdx - 1, true); }
    if (e.key === 'ArrowRight') { e.preventDefault(); lbGo(lbIdx + 1, true); }
  });
  lb.addEventListener('close', function () {
    R.classList.remove('lock');
    window.scrollTo({ top: lbY, behavior: 'instant' });
    if (lbBack && lbBack.focus) lbBack.focus({ preventScroll: true });
  });
  addEventListener('resize', function () { if (lb.open) lbGo(lbIdx, false); });
  qsa('.room-open').forEach(function (b) {
    b.addEventListener('click', function () { lbOpen(lbItems().indexOf(b.closest('.room'))); });
  });

  /* ---------- the 3D tour, full screen over the page ---------- */
  var t3d = qs('#t3d'), t3dStage = qs('.t3d-stage', t3d), t3dWait = qs('.t3d-wait', t3d), frame = null, t3dBack = null, t3dY = 0, t3dPop = false;
  function tourWin() { try { return frame && frame.contentWindow; } catch (e) { return null; } }
  function tourLang() {   // the tour speaks the page's language
    var w = tourWin();
    try {
      if (!w || !w.__villa || w.document.readyState === 'loading' || w.__villa.lang === S.lang) return;
      var b = w.matchMedia('(orientation:portrait) and (pointer:coarse)').matches && w.document.querySelector('.vlang button[data-ml="' + S.lang + '"]');
      if (b) b.click(); else w.__villa.setLang(S.lang);
    } catch (e) {}
  }
  function tourHook() {
    var w = tourWin(), tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (!frame || tries > 300) return clearInterval(iv);
      try {
        if (w !== frame.contentWindow) w = frame.contentWindow;
        if (!w.__villa || w.document.readyState === 'loading') return;
        clearInterval(iv);
        tourLang();
        // Escape: what is open inside the tour closes first (a photo, a card, the sheet), then the tour itself
        w.addEventListener('keydown', function (e) {
          if (e.key !== 'Escape') return;
          var N = w.__villa, sh = w.document.getElementById('vsheet');
          if ((N && N.M && N.M.open) || (N && N.panel) || (sh && !sh.hidden && !sh.classList.contains('off'))) return;
          e.preventDefault(); e.stopImmediatePropagation();
          tourClose();
        }, true);
      } catch (e) { clearInterval(iv); }
    }, 50);
  }
  function tourOpen() {
    if (t3d.open) return;
    t3dBack = D.activeElement; t3dY = scrollY;
    var poster = qs('.t3d-poster', t3d);
    poster.src = heroImg.currentSrc || heroImg.src;
    t3dWait.hidden = false;
    t3d.showModal();
    R.classList.add('lock');
    H.hold = true; heroPause();
    frame = D.createElement('iframe');
    frame.title = T('t3d_label');
    frame.setAttribute('allow', 'fullscreen; autoplay');
    frame.addEventListener('load', function () {
      if (!frame) return;
      frame.classList.add('on'); t3dWait.hidden = true;
      tourHook();
    });
    frame.src = TOUR;
    t3dStage.appendChild(frame);
    tourHook();
    try { if (!(history.state && history.state.nk3d)) history.pushState({ nk3d: 1 }, ''); } catch (e) {}
    qs('.t3d-close', t3d).focus();
  }
  function tourClose() { if (t3d.open) t3d.close(); }
  t3d.addEventListener('cancel', function (e) { e.preventDefault(); tourClose(); });
  qs('.t3d-close', t3d).addEventListener('click', tourClose);
  t3d.addEventListener('close', function () {
    if (frame) { try { frame.src = 'about:blank'; } catch (e) {} frame.remove(); frame = null; }
    R.classList.remove('lock');
    window.scrollTo({ top: t3dY, behavior: 'instant' });
    if (t3dBack && t3dBack.focus) t3dBack.focus({ preventScroll: true });
    H.hold = false; heroPlay();
    // the phone's back gesture closed it, or we take back the step we added
    if (!t3dPop) { try { if (history.state && history.state.nk3d) history.back(); } catch (e) {} }
    t3dPop = false;
  });
  addEventListener('popstate', function () { if (t3d.open) { t3dPop = true; tourClose(); } });
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-tour]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof t3d.showModal !== 'function') return;   // old browser: the link opens the tour page
    e.preventDefault();
    tourOpen();
  });

  /* ---------- data ---------- */
  function getJSON(url) {
    return fetch(url, { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  getJSON('data/site.json').then(function (site) {
    if (!site) return;
    if (typeof site.whatsapp === 'string' && /^\d{6,15}$/.test(site.whatsapp)) { S.wa = site.whatsapp; updateWA(); }
    if (typeof site.film === 'string' && site.film.trim()) setupFilm(site.film.trim());
    if (typeof site.developer_logo === 'string' && site.developer_logo.trim()) {
      var box = qs('.dev-logo'), img = new Image();
      img.width = 72; img.height = 72; img.decoding = 'async'; img.alt = T('logo_alt');
      img.onload = function () { box.hidden = false; };
      img.onerror = function () { box.hidden = true; if (img.parentNode) img.parentNode.removeChild(img); };
      img.src = site.developer_logo.trim();
      box.appendChild(img);
    }
    setupDay(site.day_images);
  });

  /* ---------- film ---------- */
  function setupFilm(url) {
    var btn = qs('#filmBtn'), dlg = qs('#film'), vid = qs('video', dlg), back = null;
    btn.href = url;
    btn.hidden = false;
    var isVideo = /\.(mp4|webm|m4v|mov)(\?|#|$)/i.test(url);
    if (!isVideo || typeof dlg.showModal !== 'function') { btn.target = '_blank'; btn.rel = 'noopener'; return; }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      back = D.activeElement;
      vid.src = url;
      dlg.showModal();
      H.hold = true; heroPause();
      playSafe(vid);
    });
    qs('.film-close', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      vid.pause(); vid.removeAttribute('src'); vid.load();
      H.hold = false; heroPlay();
      if (back && back.focus) back.focus();
    });
  }

  /* ---------- 01 · villa picker (driven by data/villas.json) ---------- */
  function statusOf(p) { return (p.status === 'available' || p.status === 'reserved' || p.status === 'sold') ? p.status : 'sold'; }

  function labelPlots() {
    S.plots.forEach(function (p) {
      p.g.setAttribute('aria-label', T('plot_aria', { n: p.number, s: T('s_' + statusOf(p)).toLowerCase(), m: m2(p.plot_m2), p: thb(p.price_thb) }));
    });
  }

  function renderInfo() {
    var box = qs('.plot-info');
    if (!box) return;
    var sel = S.selected;
    if (!sel) { box.hidden = true; }
    else {
      box.hidden = false;
      qs('.pi-name', box).textContent = T('pi_villa', { n: sel.number });
      qs('.pi-status', box).textContent = T('s_' + statusOf(sel));
      qs('.pi-m2', box).textContent = m2(sel.plot_m2);
      qs('.pi-price', box).textContent = thb(sel.price_thb);
      qs('.pi-ask', box).textContent = T('pi_ask', { n: sel.number });
    }
    var ch = qs('#h-contact');
    if (ch) { ch.textContent = T('contact_h'); if (!ch.__risen && !ch.__rising && RISE.indexOf(ch) >= 0) splitRise(ch); }
  }

  function select(p) {
    S.selected = p;
    S.villa = p.number;
    S.plots.forEach(function (q) { if (q.g.hasAttribute('aria-pressed')) q.g.setAttribute('aria-pressed', String(q === p)); });
    renderInfo();
    updateWA();
    var box = qs('.plot-info');
    if (box && box.scrollIntoView && window.innerWidth < 900) box.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
  }

  function initPlan(v) {
    if (!v || !v.plan || !v.plan.src || !Array.isArray(v.plots) || !v.plots.length) return;
    var w = Number(v.plan.width), h = Number(v.plan.height);
    if (!(w > 0 && h > 0)) return;
    var sec = qs('#villas'), plan = qs('.plan', sec), img = qs('.plan-img', sec), svg = qs('.plan-svg', sec);
    img.width = w; img.height = h; img.src = v.plan.src;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    qs('.plan-empty', sec).hidden = true;
    qs('.plan-lede', sec).hidden = false;
    plan.hidden = false;

    S.plots = v.plots.filter(function (p) { return p && typeof p.path === 'string' && p.path; }).map(function (p) {
      var g = D.createElementNS(SVGNS, 'g'), path = D.createElementNS(SVGNS, 'path'), txt = D.createElementNS(SVGNS, 'text');
      var st = statusOf(p);
      var o = { id: p.id, number: p.number, status: st, plot_m2: p.plot_m2, price_thb: p.price_thb, g: g };
      g.setAttribute('class', 'plot');
      g.setAttribute('data-status', st);
      path.setAttribute('d', p.path);
      txt.textContent = String(p.number);
      g.appendChild(path); g.appendChild(txt);
      if (st === 'available') {
        g.setAttribute('role', 'button');
        g.setAttribute('tabindex', '0');
        g.setAttribute('aria-pressed', 'false');
        g.addEventListener('click', function () { select(o); });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(o); }
        });
      } else {
        g.setAttribute('role', 'img');
        g.setAttribute('aria-disabled', 'true');
      }
      svg.appendChild(g);
      try {
        var bb = path.getBBox();
        txt.setAttribute('x', bb.x + bb.width / 2);
        txt.setAttribute('y', bb.y + bb.height / 2);
        txt.setAttribute('font-size', Math.max(8, Math.min(bb.width, bb.height) * 0.34).toFixed(1));
      } catch (e) {}
      return o;
    });
    labelPlots();
  }

  getJSON('data/villas.json').then(initPlan);

  /* ---------- go ---------- */
  applyLang(pickLang());
})();
