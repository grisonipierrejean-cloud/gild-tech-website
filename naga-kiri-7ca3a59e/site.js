/* Naga Kiri · programme site. Language, villa picker, WhatsApp links, film, scroll reveal. No trackers. */
(function () {
  'use strict';

  var D = document, R = D.documentElement;
  var NB = '\u00A0';            // no-break space
  var NN = '\u202F';            // narrow no-break space (French ? ! ;)
  var STORE = 'nk-lang';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STR = {
    en: {
      title: 'Naga Kiri · Sixteen pool villas in Lamai, Koh Samui',
      desc: 'Naga Kiri, sixteen pool villas in Lamai, Koh Samui: 3 bedrooms, 275 m² built, from 7.5 M THB. Villa 15 in 3D, price and ownership, and the sales team on WhatsApp.',
      lang_nav: 'Language',
      hero_alt: 'Villa 15 at Naga Kiri from the street at blue hour',
      hero_cap: 'Villa 15 · street side',
      h1: 'Sixteen pool villas in Lamai',
      st_bed: 'Bedrooms', st_built: 'Built', st_from: 'THB from', v_from: '7.5' + NB + 'M',
      film: 'Film · 15 s', explore: 'Explore',
      e01: '01 · Pick your villa', h01: 'Sixteen villas to choose from',
      lede01: 'Tap a plot to see its size, its status and its price. Availability comes straight from the developer\'s sales team.',
      empty01: 'The masterplan and live availability of the 16 villas are coming from the developer.',
      ask_avail: 'Ask which villas are available',
      plan_alt: 'Masterplan of the 16 villas',
      lg_av: 'Available', lg_re: 'Reserved', lg_so: 'Sold',
      s_available: 'Available', s_reserved: 'Reserved', s_sold: 'Sold',
      pi_villa: 'Villa {n}', pi_plot: 'Plot', pi_price: 'Price', on_request: 'On request',
      pi_ask: 'Ask about villa {n}',
      plot_aria: 'Villa {n}, {s}, plot {m}, {p}',
      e02: '02 · Villa 15 in 3D', h02: 'Step inside',
      lede02: 'Fly over the roof, lift it, pick a room and look around inside.',
      tour_alt: 'Villa 15 seen from above with the roof lifted, the rooms and the pool lit at night',
      tour_cta: 'Open the 3D tour',
      e03: '03 · The villa',
      living_alt: 'Living room of villa 15',
      sp_bed: 'Bedrooms', sp_built: 'Built area', sp_plots: 'Plots', sp_out: 'Outside', sp_beach: 'Lamai beach',
      v_plots: '400 to 500' + NB + 'm²', v_out: 'Private pool, rooftop sala', v_beach: '3 minutes',
      gal_label: 'Photos of villa 15',
      pool_alt: 'Pool terrace of villa 15', pool_cap: 'Pool terrace',
      suite_alt: 'Master suite of villa 15', suite_cap: 'Master suite',
      e04: '04 · Price and ownership',
      p_lease_v: '7.5' + NB + 'M', p_lease: 'THB · leasehold, from',
      p_free_v: '11.5' + NB + 'M', p_free: 'THB · freehold, from',
      t_lease: '<b>Leasehold:</b> 30-year lease for foreign buyers, renewal terms set in the contract.',
      t_free: '<b>Freehold:</b> through a Thai company or a Thai national.',
      t_inc: '<b>Included:</b> building permit, VAT, four air conditioners, salt pool system.',
      t_exc: '<b>Not included:</b> kitchen and furniture. Furniture package 1.2&nbsp;M&nbsp;THB.',
      t_res: '<b>Reservation:</b> 500,000&nbsp;THB, then payments by stage of construction.',
      source: 'From the project\'s published sales listing, August 2026. Indicative, to be confirmed by the developer.',
      e05: '05 · The developer',
      logo_alt: 'Samui Paradise Group logo',
      contact_h: 'Ask about villa {n}',
      contact_p: 'The sales team answers on WhatsApp and already knows which villa you looked at.',
      wa_btn: 'WhatsApp the sales team',
      foot: 'Artist\'s impressions made from the developer\'s 3D model. Naga Kiri · Lamai, Koh Samui.',
      film_label: 'Naga Kiri film', film_close: 'Close the film',
      sec_home: 'home', sec_villas: 'villa selection', sec_tour: '3D tour', sec_villa: 'villa details', sec_price: 'price and ownership',
      msg_villa: 'Hello, I\'m on the Naga Kiri page, looking at villa {n} (section: {s}). Could you tell me more?',
      msg_avail: 'Hello, which Naga Kiri villas are still available? (section: villa selection)'
    },
    fr: {
      title: 'Naga Kiri · Seize villas avec piscine à Lamai, Koh Samui',
      desc: 'Naga Kiri, seize villas avec piscine à Lamai, Koh Samui' + NB + ': 3 chambres, 275 m² construits, à partir de 7,5 M THB. La villa 15 en 3D, les prix, la propriété, et l\'équipe commerciale sur WhatsApp.',
      lang_nav: 'Langue',
      hero_alt: 'La villa 15 de Naga Kiri vue de la rue, à l\'heure bleue',
      hero_cap: 'Villa 15 · côté rue',
      h1: 'Seize villas avec piscine à Lamai',
      st_bed: 'Chambres', st_built: 'Construits', st_from: 'THB, à partir de', v_from: '7,5' + NB + 'M',
      film: 'Film · 15 s', explore: 'Explorer',
      e01: '01 · Choisissez votre villa', h01: 'Seize villas au choix',
      lede01: 'Touchez une parcelle pour voir sa surface, sa disponibilité et son prix. Les disponibilités viennent directement de l\'équipe commerciale du promoteur.',
      empty01: 'Le plan de masse et les disponibilités en direct des 16 villas nous seront transmis par le promoteur.',
      ask_avail: 'Demander les disponibilités',
      plan_alt: 'Plan de masse des 16 villas',
      lg_av: 'Disponible', lg_re: 'Réservée', lg_so: 'Vendue',
      s_available: 'Disponible', s_reserved: 'Réservée', s_sold: 'Vendue',
      pi_villa: 'Villa {n}', pi_plot: 'Parcelle', pi_price: 'Prix', on_request: 'Sur demande',
      pi_ask: 'Se renseigner sur la villa {n}',
      plot_aria: 'Villa {n}, {s}, parcelle de {m}, {p}',
      e02: '02 · La villa 15 en 3D', h02: 'Poussez la porte',
      lede02: 'Survolez le toit, levez-le, choisissez une pièce et regardez tout autour.',
      tour_alt: 'La villa 15 vue du dessus, toit levé, avec les pièces et la piscine éclairées de nuit',
      tour_cta: 'Ouvrir la visite 3D',
      e03: '03 · La villa',
      living_alt: 'Le séjour de la villa 15',
      sp_bed: 'Chambres', sp_built: 'Surface construite', sp_plots: 'Parcelles', sp_out: 'Extérieur', sp_beach: 'Plage de Lamai',
      v_plots: '400 à 500' + NB + 'm²', v_out: 'Piscine privée, sala sur le toit', v_beach: '3 minutes',
      gal_label: 'Photos de la villa 15',
      pool_alt: 'La terrasse de la piscine de la villa 15', pool_cap: 'Terrasse de la piscine',
      suite_alt: 'La suite parentale de la villa 15', suite_cap: 'Suite parentale',
      e04: '04 · Prix et propriété',
      p_lease_v: '7,5' + NB + 'M', p_lease: 'THB · bail, à partir de',
      p_free_v: '11,5' + NB + 'M', p_free: 'THB · pleine propriété, à partir de',
      t_lease: '<b>Bail (leasehold)&nbsp;:</b> bail de 30 ans pour les acheteurs étrangers, conditions de renouvellement fixées dans le contrat.',
      t_free: '<b>Pleine propriété (freehold)&nbsp;:</b> via une société thaïlandaise ou un ressortissant thaïlandais.',
      t_inc: '<b>Inclus&nbsp;:</b> permis de construire, TVA, quatre climatiseurs, traitement de la piscine au sel.',
      t_exc: '<b>Non inclus&nbsp;:</b> cuisine et mobilier. Pack mobilier&nbsp;: 1,2&nbsp;M&nbsp;THB.',
      t_res: '<b>Réservation&nbsp;:</b> 500&#8239;000&nbsp;THB, puis paiements échelonnés selon l\'avancement du chantier.',
      source: 'D\'après l\'annonce de vente publiée pour le programme, août 2026. Indicatif, à confirmer par le promoteur.',
      e05: '05 · Le promoteur',
      logo_alt: 'Logo de Samui Paradise Group',
      contact_h: 'La villa {n} vous intéresse' + NN + '?',
      contact_p: 'L\'équipe commerciale vous répond sur WhatsApp et sait déjà quelle villa vous avez regardée.',
      wa_btn: 'Écrire sur WhatsApp',
      foot: 'Images de synthèse réalisées à partir de la maquette 3D du promoteur. Naga Kiri · Lamai, Koh Samui.',
      film_label: 'Film Naga Kiri', film_close: 'Fermer le film',
      sec_home: 'accueil', sec_villas: 'choix de la villa', sec_tour: 'visite 3D', sec_villa: 'détails de la villa', sec_price: 'prix et propriété',
      msg_villa: 'Bonjour, je suis sur la page Naga Kiri et je regarde la villa {n} (rubrique' + NB + ': {s}). Pouvez-vous m\'en dire plus' + NB + '?',
      msg_avail: 'Bonjour, quelles villas de Naga Kiri sont encore disponibles' + NB + '? (rubrique' + NB + ': choix de la villa)'
    }
  };

  var S = { lang: 'en', villa: 15, section: 'home', wa: '61413330087', plots: [], selected: null };

  function qs(s, r) { return (r || D).querySelector(s); }
  function qsa(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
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
    qsa('[data-th]').forEach(function (el) { el.innerHTML = T(el.getAttribute('data-th')); });
    qsa('[data-ta]').forEach(function (el) { el.alt = T(el.getAttribute('data-ta')); });
    qsa('[data-tl]').forEach(function (el) { el.setAttribute('aria-label', T(el.getAttribute('data-tl'))); });
    qsa('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    var logo = qs('.dev-logo img'); if (logo) logo.alt = T('logo_alt');
    labelPlots();
    renderInfo();
    updateWA();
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

    /* phone: sticky WhatsApp bar after the hero, hidden again at the contact block */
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

  /* ---------- photos not delivered yet: hide the frame instead of a broken image ---------- */
  function dropFigure(img) {
    var fig = img.closest('figure');
    if (!fig) return;
    fig.hidden = true;
    var gal = fig.closest('.gallery');
    if (gal && !qsa('figure:not([hidden])', gal).length) gal.hidden = true;
  }
  D.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') dropFigure(e.target);
  }, true);
  qsa('figure img').forEach(function (img) {
    if (img.complete && img.currentSrc && !img.naturalWidth) dropFigure(img);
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
      var p = vid.play(); if (p && p.catch) p.catch(function () {});
    });
    qs('.film-close', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      vid.pause(); vid.removeAttribute('src'); vid.load();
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
    var ch = qs('#h-contact'); if (ch) ch.textContent = T('contact_h');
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
