// Prakai Villa 7 (a GILD-TECH concept villa) · the live page. The clips and the photos where the camera stops are drawn on a canvas,
// everything else (buttons, the dots of the rooms, the room cards) is HTML. Change ROOMS below for your villa.
(function () {
  'use strict';
  const UPRIGHT = matchMedia('(orientation:portrait) and (pointer:coarse)');
  const W = 1920, H = 1080;
  const PHONE = !!window.__PHONE;
  let LANG = (navigator.language || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en';
  const TX = {
    en: { tabRes: 'The villa', tabRoof: 'From above', tabArr: 'Arrival', tabIn: 'Inside', contact: 'Price and contact', heroP: 'A single-storey pool villa with a rooftop sala, in a quiet lane on Koh Samui. Lift the roof, pick a room and look around inside.', pick: 'Pick a room', s1: 'bedrooms,<br>one level', s2: 'private pool<br>and rooftop sala', s3: 'THB, starting price<br>of Prakai villas', lvRoof: 'Roof', lvOpen: 'Rooms', backRooms: '← The rooms', book: 'Ask about this villa', note: "Computer-generated images from a 3D model: an artist's impression, not contractual. Final finishes may differ.",
      vl: 'Loading the villa', rt: 'Turn your phone', rs: 'This villa is best seen in landscape', allRooms: 'All rooms', theVilla: 'The villa', roof: 'Roof', roofT: 'Hip roofs and rooftop sala', roofD: 'Lift the roof to see every room', openVilla: 'Lift the roof', walk: 'Look around', details: 'Details', room: 'Room', level: 'Level', ground: 'Ground floor', inside: 'Inside', view: '° view', photo: 'Photo and plan', what: 'What you see', rooms: 'Rooms', tapOpen: 'Tap again to open', clickOpen: 'Click to open', drag: 'Drag to look around', dragF: 'Drag with your finger to look around', of: 'of', live: 'look around', tapIn: 'Tap again to go in', tapStep: 'Tap again to step inside', clickStep: 'Click to step inside', villaSub: 'One level · 3 bedrooms · pool', arrival: 'Arrival', insideT: 'Inside', stepIn: 'Step inside', backArr: '← Arrival', inT: 'Living and dining', inD: 'Through the glass doors, to the pool' },
    fr: { tabRes: 'La villa', tabRoof: 'Vue du ciel', tabArr: 'Arrivée', tabIn: 'Intérieur', contact: 'Prix et contact', heroP: 'Une villa de plain-pied avec piscine privée et sala sur le toit, dans une rue calme de Koh Samui. Levez le toit, choisissez une pièce et regardez autour de vous.', pick: 'Choisir une pièce', s1: 'chambres,<br>de plain-pied', s2: 'piscine privée<br>et sala sur le toit', s3: 'THB, prix de départ<br>des villas Prakai', lvRoof: 'Toit', lvOpen: 'Pièces', backRooms: '← Les pièces', book: 'Se renseigner sur cette villa', note: "Images de synthèse réalisées à partir d'une maquette 3D : rendu d'intention, non contractuel. Les finitions réelles peuvent différer.",
      vl: 'Chargement de la villa', rt: 'Tournez votre téléphone', rs: 'Cette villa se regarde à l’horizontale', allRooms: 'Toutes les pièces', theVilla: 'La villa', roof: 'Toit', roofT: 'Toits à quatre pans et sala', roofD: 'Levez le toit pour voir chaque pièce', openVilla: 'Lever le toit', walk: 'Regarder autour', details: 'Détails', room: 'Pièce', level: 'Niveau', ground: 'Rez-de-chaussée', inside: 'À l’intérieur', view: '° de vue', photo: 'Photo et plan', what: 'Ce que vous voyez', rooms: 'Pièces', tapOpen: 'Touchez encore pour ouvrir', clickOpen: 'Cliquez pour ouvrir', drag: 'Faites glisser pour regarder autour', dragF: 'Glissez le doigt pour regarder autour', of: 'sur', live: 'vue à 240°', tapIn: 'Touchez encore pour entrer', tapStep: 'Touchez encore pour entrer', clickStep: 'Cliquez pour entrer', villaSub: 'Plain-pied · 3 chambres · piscine', arrival: 'Arrivée', insideT: 'Intérieur', stepIn: 'Entrer', backArr: '← Arrivée', inT: 'Séjour et salle à manger', inD: 'Par les baies vitrées, jusqu’à la piscine' },
  };
  // a phone held upright gets the quieter page: words in sentence case, not capitals
  const TXU = {
    en: { book: 'Ask about this villa', dragF: 'Drag to look around', drag: 'Drag to look around', of: 'of', live: 'look around', room: 'Room', contact: 'Price and contact' },
    fr: { book: 'Se renseigner sur cette villa', dragF: 'Glissez pour regarder autour', drag: 'Glissez pour regarder autour', of: 'sur', live: 'regarder autour', room: 'Pièce', contact: 'Prix et contact' }
  };
  // what a buyer asks first. Prakai is a fictional concept villa: prices set from new 3-bedroom pool villas listed on Koh Samui in 2026
  const INFO = {
    en: { k: 'Prakai · Koh Samui', t: 'Villa 7',
      tiles: [['3', 'bedrooms on one level'], ['280 m²', 'built area'], ['11.9 M', 'THB leasehold, from'], ['13.4 M', 'THB freehold, from']],
      rows: [['Plot', '440 m²'], ['Outside', 'Private pool, garden and rooftop sala'], ['Leasehold', '30 years for foreign buyers, renewal terms set in the contract'], ['Freehold', 'For a Thai company or a Thai national'], ['Reservation', 'A 10% deposit, then payments in stages as the works progress'], ['Project', 'A GILD-TECH concept project · a private estate of 8 pool villas'], ['Beach', '5 minutes away']],
      ask: 'Ask on WhatsApp for the availability and exact price of villa 7, and the completion date.',
      src: "Concept project by GILD-TECH. Fictional villa, shown as an example. Prices are indicative, set from new pool villas listed on Koh Samui in 2026. Images: an artist's impression from a 3D model, not contractual." },
    fr: { k: 'Prakai · Koh Samui', t: 'Villa 7',
      tiles: [['3', 'chambres de plain-pied'], ['280 m²', 'construits'], ['11,9 M', 'THB en bail longue durée, dès'], ['13,4 M', 'THB en pleine propriété, dès']],
      rows: [['Terrain', '440 m²'], ['Extérieur', 'Piscine privée, jardin et sala sur le toit'], ['Bail', '30 ans pour un acheteur étranger, conditions de renouvellement fixées dans le contrat'], ['Pleine propriété', 'Pour une société thaïe ou un ressortissant thaï'], ['Réservation', 'Un acompte de 10 %, puis paiements échelonnés selon l’avancement des travaux'], ['Projet', 'Un projet concept GILD-TECH · un domaine privé de 8 villas avec piscine'], ['Plage', 'À 5 minutes']],
      ask: 'Demandez sur WhatsApp la disponibilité et le prix exact de la villa 7, ainsi que la date de livraison.',
      src: 'Projet concept GILD-TECH. Villa fictive, présentée à titre d’exemple. Prix indicatifs, établis d’après les villas neuves avec piscine annoncées à Koh Samui en 2026. Images de synthèse réalisées à partir d’une maquette 3D : vue d’artiste, non contractuelle.' }
  };
  // on gild-tech.com itself the tour is GILD-TECH's showcase: the questions come to GILD-TECH, not to the villa
  const HOME = !!window.GT_HOME;
  if (HOME) {
    TX.en.book = TXU.en.book = 'Get this tour for your project'; TX.fr.book = TXU.fr.book = 'La même visite pour votre projet';
    INFO.en.ask = 'This tour is a GILD-TECH demo of a concept villa. Want the same for your project?';
    INFO.fr.ask = 'Cette visite est une démo GILD-TECH d’une villa concept. Vous voulez la même pour votre projet ?';
    // on the home page the visitor is told whose work this is: one quiet line, above the title and under the wordmark
    TX.en.by = '3D tour by GILD-TECH'; TX.fr.by = 'Visite 3D par GILD-TECH';
    const h1 = document.querySelector('.hero h1'); if (h1) h1.insertAdjacentHTML('beforebegin', '<p class="by" data-t="by">3D tour by GILD-TECH</p>');
    const wm = document.querySelector('#vtopbar b'); if (wm) wm.insertAdjacentHTML('beforeend', '<small data-t="by">3D tour by GILD-TECH</small>');
  }
  // a title that rises word by word, like the titles of a film
  const riseHTML = t => String(t).split(' ').map((w, i) => `<i class="rw"><i style="--d:${(0.08 + i * 0.09).toFixed(2)}s">${w}</i></i>`).join(' ');
  const t_ = k => (UPRIGHT.matches && TXU[LANG][k]) || TX[LANG][k] || TX.en[k] || k;
  const L2 = (en, fr) => LANG === 'fr' ? fr : en;
  const ROOT = 'a/', DIR = ROOT + 'd/';
  const $ = id => document.getElementById(id);
  const cv = $('c'), g = cv.getContext('2d');
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ss = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const s5 = x => { x = clamp(x); return x * x * x * (x * (6 * x - 15) + 10); };
  const lerp = (a, b, u) => a + (b - a) * u;
  const now = () => performance.now() / 1000;

  // ------------------------------------------------------------------ data
  const LV = { gr: 'Ground floor' };
  // pins: positions on the plan with the roof lifted (GR, 1920x1080)
  const ROOMS = {
    living: { lv: 'gr', nome: ['Living and dining', 'Séjour et salle à\u00a0manger'], det: ['Glass walls on both sides, long dining table', 'Baies vitrées des deux côtés, grande table'], p: [1005, 640], foto: 'c_salon', turn: 'pano_salon', deg: 240 },
    master: { lv: 'gr', nome: ['Master suite', 'Suite parentale'], det: ['Opens onto the pool, en-suite bathroom', 'Ouverte sur la piscine, salle de bain attenante'], p: [1310, 225], foto: 'c_suite', turn: 'pano_suite', deg: 240 },
    pool: { lv: 'gr', nome: ['Pool terrace', 'Terrasse de la piscine'], det: ['Private pool, loungers, outdoor shower', 'Piscine privée, transats, douche extérieure'], p: [990, 410], foto: 'c_piscine', turn: 'pano_piscine', deg: 240 },
    bed1: { lv: 'gr', nome: ['Bedroom two', 'Chambre deux'], det: ['Front wing', 'Aile côté rue'], p: [1300, 750] },
    bed2: { lv: 'gr', nome: ['Bedroom three', 'Chambre trois'], det: ['Next to the pool', 'À côté de la piscine'], p: [590, 185] },
    entry: { lv: 'gr', nome: ['Entrance', 'Entrée'], det: ['Teak gate and planted courtyard', 'Portail en teck et cour plantée'], p: [942, 845], foto: 'c_entree' },
  };
  const NM = r => LANG === 'fr' ? r.nome[1] : r.nome[0];
  const DT = r => LANG === 'fr' ? r.det[1] : r.det[0];
  const KEYS = { gr: [] };
  for (const k in ROOMS) { const r = ROOMS[k]; KEYS[r.lv].push(k); r.n = KEYS[r.lv].length; }
  const FIRST = { gr: 'living' };
  const ARRIVO = [
    { n: '1', nome: ['Step inside', 'Entrer'], det: ['Through the gate to the living room', 'Du portail jusqu’au séjour'], foto: 'IN', p: [926, 560], go: 'in' },
    { n: '2', nome: ['Front garden', 'Jardin avant'], det: ['Teak gate, lit planters, stone wall', 'Portail en teck, jardinières éclairées, mur en pierre'], foto: 'c_entree', p: [1450, 690] },
    { n: '3', nome: ['Pool terrace', 'Terrasse'], det: ['Behind the house: look around the pool', 'Derrière la maison : regarder autour de la piscine'], foto: 'c_piscine', p: [520, 330], walk: 'pool' },
  ];
  // the house in the first frame (a click on it steps inside)
  const HOUSE = [[130, 190], [720, 180], [1760, 330], [1760, 700], [1100, 1000], [100, 1040]];

  // ------------------------------------------------------------------ the chain
  const STILL = { hero: 'H0', roof: 'R0', gr: 'GR', arr: 'AR', in: 'IN' };
  const FLOORS = ['roof', 'gr'];
  const DUR = { K1: 3.04, K1r: 3.04, L: 3.04, Lr: 3.04, V: 3.04, Vr: 3.04, E: 6.0, Er: 6.0 };
  const END = { K1: 'R0', K1r: 'H0', L: 'GR', Lr: 'R0', V: 'AR', Vr: 'GR', E: 'IN', Er: 'AR' };
  const PUSH = { hero: [960, 640], roof: [960, 520], gr: [960, 540], arr: [960, 600], in: [960, 560] };
  const BACK = { roof: 'hero', gr: 'roof', arr: 'gr', in: 'arr' };
  // a move is a list of clips (each starts where the last one ends), however far: three clips or more play twice as fast
  const CH = ['hero', 'roof', 'gr', 'arr', 'in'], FW = ['K1', 'L', 'V', 'E'], BW = ['K1r', 'Lr', 'Vr', 'Er'], AT = ['H0', 'R0', 'GR', 'AR', 'IN'];
  function route(a, b) {
    const i = CH.indexOf(a), j = CH.indexOf(b); if (i < 0 || j < 0 || i === j) return null;
    const out = [];
    if (j > i) for (let k = i; k < j; k++) out.push({ c: FW[k], at: AT[k] });
    else for (let k = i; k > j; k--) out.push({ c: BW[k - 1], at: AT[k] });
    return out;
  }
  // ------------------------------------------------------------------ units
  function stats() {
    $('st3').innerHTML = (LANG === 'fr' ? '11,9' : '11.9') + '<sup>M</sup>';
    for (const s of $('lang').querySelectorAll('span')) s.classList.toggle('on', s.dataset.l === LANG);
    document.documentElement.lang = LANG;
    for (const e of document.querySelectorAll('[data-t]')) e.innerHTML = t_(e.dataset.t);
    $('vl').textContent = t_('vl'); $('rt').textContent = t_('rt'); $('rs').textContent = t_('rs');
  }

  // ------------------------------------------------------------------ loading (the veil counts the bytes of everything the tour plays)
  // The veil stays until every clip and every shot of the tour is in memory: 100 % means all of it. Its number is the
  // real share of those bytes (each file's expected size below is replaced by the real one as soon as the file answers).
  // A phone held upright never loads any of this: it has its own film (mob.js).
  const VEIL = { H0: 229144, R0: 208604, GR: 194966, AR: 180816, IN: 151186, K1: 2666446, L: 1507061, V: 2488034, E: 3865487, K1r: 2629980, Lr: 1462375, Vr: 2451757, Er: 3903104 };
  const IMG = {}, VID = {}, prog = new Map();
  let lastByte = Date.now(), pctShown = -1;
  const showPct = () => {
    let a = 0, b = 0;
    for (const k in VEIL) { const v = prog.get(k), tot = (v && v[1]) || VEIL[k]; a += v ? Math.min(v[0], tot) : 0; b += tot; }
    const p = Math.min(99, Math.floor(a / b * 100)); if (p !== pctShown) { pctShown = p; $('pct').textContent = p; }
  };
  // What you are waiting for always comes first: while something is wanted now (urgent > 0) the files loading for later
  // stop reading, and at most two of them load at once, so a connection is always free for what you asked for.
  let urgent = 0, bgOn = 0;
  const nap = ms => new Promise(r => setTimeout(r, ms));
  function needNow(pr) { urgent++; const done = () => { urgent--; }; pr.then(done, done); return pr; }
  async function grab(key, url, type, ref) {
    let slot = false;
    while (ref && ref.bg && bgOn >= 2) await nap(150);
    if (ref && ref.bg) { bgOn++; slot = true; }
    try {
      const r = await fetch(url, { priority: !ref || !ref.bg ? 'high' : 'low' }); if (!r.ok || !r.body) throw new Error(url);
      const tot = +r.headers.get('content-length') || VEIL[key] || 2e6, rd = r.body.getReader(), parts = [];
      prog.set(key, [0, tot]);
      for (;;) {
        while (ref && ref.bg && urgent > 0) await nap(120);
        const { done, value } = await rd.read(); if (done) break; parts.push(value); prog.get(key)[0] += value.length; lastByte = Date.now(); showPct();
      }
      prog.get(key)[1] = prog.get(key)[0]; showPct();
      return URL.createObjectURL(new Blob(parts, { type }));
    } finally { if (slot) bgOn--; }
  }
  function still(k) {
    if (IMG[k]) return IMG[k].p;
    const im = new Image(); im.decoding = 'async'; im.fetchPriority = 'high'; im.src = DIR + k + '.webp';
    IMG[k] = { im, p: needNow(im.decode().then(() => im, () => im).then(im => { lastByte = Date.now(); if (VEIL[k]) { prog.set(k, [VEIL[k], VEIL[k]]); showPct(); } dirty = true; return im; })) };
    return IMG[k].p;
  }
  // a clip is ready once its bytes are in memory and the browser has read it (its first frame, or at least its header:
  // an iPhone decodes a frame only once the clip plays; until a frame shows, the shot it starts from stays drawn)
  function clip(k, need, now_) {
    if (VID[k]) { if (now_ || need) VID[k].bg = false; return VID[k].p; }
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    VID[k] = { v, ok: false, p: null, bg: !(now_ || need) };
    VID[k].p = grab(k, DIR + k + '.mp4', 'video/mp4', VID[k]).then(u => new Promise(res => {
      let t = 0; const ok = () => { if (VID[k].ok) return; VID[k].ok = true; clearTimeout(t); res(v); };
      v.addEventListener('loadeddata', ok, { once: true });
      v.addEventListener('loadedmetadata', () => { t = setTimeout(ok, 1500); }, { once: true });
      setTimeout(ok, 6000);
      v.src = u; v.load();
    }));
    return VID[k].p;
  }
  // the panoramas: one 240° cylinder per room, cut from the 3D model then dressed with light and materials
  const PANO = {};
  function turn(n) {
    if (PANO[n]) return PANO[n];
    const P = PANO[n] = { im: null, ok: false, p: null };
    P.p = new Promise(res => { const im = new Image(); im.decoding = 'async'; im.src = `${ROOT}p/${n}.webp?v=2`; im.decode().then(() => { P.im = im; P.ok = true; res(P); }, () => res(P)); });
    return P;
  }

  // ------------------------------------------------------------------ canvas size and the camera
  let VW = 0, VH = 0, DPR = 1, FK = 1, FX = 0, FY = 0;
  function resize() {
    VW = innerWidth; VH = innerHeight; DPR = Math.min(devicePixelRatio || 1, PHONE ? 2 : 1.6);
    cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
    const ar = VW / VH;
    FK = ar < 1.25 ? Math.min(VW / W, VH / H) : Math.max(VW / W, VH / H);
    FX = (VW - W * FK) / 2; FY = (VH - H * FK) / 2;
    dirty = true;
  }
  const cam = { z: 1, cx: 960, cy: 540 };
  const toScreen = p => [(cam.cx + (p[0] - cam.cx) * cam.z) * FK + FX, (cam.cy + (p[1] - cam.cy) * cam.z) * FK + FY];
  const toScene = (x, y) => [((x - FX) / FK - cam.cx) / cam.z + cam.cx, ((y - FY) / FK - cam.cy) / cam.z + cam.cy];
  function sceneT() { const k = FK * cam.z * DPR; g.setTransform(k, 0, 0, k, DPR * (FX + FK * cam.cx * (1 - cam.z)), DPR * (FY + FK * cam.cy * (1 - cam.z))); }
  function dentroPoly(p, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c; } return c; }

  // ------------------------------------------------------------------ state
  let stop = 'hero', moving = null, dirty = true, stopT = now(), shown = 'H0';   // (dirty is also set by still() when a picture is ready)
  const sel = { gr: FIRST.gr };
  let lastTap = null, lastPT = 'mouse';
  document.addEventListener('pointerdown', e => { lastPT = e.pointerType; }, true);
  const touchy = () => PHONE || lastPT === 'touch';
  const isFloor = s => s === 'gr';

  // ------------------------------------------------------------------ moves
  async function go(to) {
    if (moving || to === stop || !STILL[to]) return;
    closeModal(true); closePanel(true);
    const from = stop, steps = route(from, to);
    lastTap = null; ui(null); body.dataset.stop = 'moving'; tip.classList.remove('on');
    moving = { kind: 'wait', from, to, z0: cam.z };
    body.classList.add('moving');
    const clips = (steps || []).filter(s => s.c), stills = (steps || []).map(s => s.f || s.at).filter(Boolean).concat([STILL[to]]);
    let film = !!steps;
    if (film && clips.length && !clips.every(s => VID[s.c] && VID[s.c].ok)) {
      // on a slow line the move never hangs: the clip if it is here within 1.2 s, otherwise the soft dissolve
      urgent++;
      const all = Promise.all(clips.map(s => clip(s.c, false, true)).concat(stills.map(still))).then(() => true, () => false);
      film = await Promise.race([all, nap(1200).then(() => false)]);
      urgent--;
      if (!film) for (const s of clips) if (VID[s.c] && !VID[s.c].ok) VID[s.c].bg = true;
    }
    if (film) {
      await Promise.all(stills.map(still));
      moving = { kind: 'steps', list: steps.slice(), from, to, z0: cam.z, rate: clips.length > 2 ? 2 : 1 };
      nextStep();
    } else {
      await still(STILL[to]);
      moving = { kind: 'fade', a: shown, b: STILL[to], blur: true, t0: now(), d: 1.2, from, to, z0: cam.z, last: true };
    }
    dirty = true;
  }
  function nextStep() {
    if (!moving.list.length) return arrive();
    const s = moving.list.shift();
    moving.t0 = now(); moving.z0 = cam.z;
    if (s.f) { moving.kind = 'fade'; moving.a = shown; moving.b = s.f; moving.blur = false; moving.d = s.d; return; }
    const v = VID[s.c].v; moving.kind = 'clip'; moving.v = v; moving.k = s.c; moving.at = s.at;
    try { v.currentTime = 0; } catch (e) {}
    v.playbackRate = moving.rate || 1;
    const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
    v.onended = () => { if (moving && moving.v === v) endClip(); };
  }
  function endClip() {
    const v = moving.v; v.onended = null; moving.v = null; moving.pv = v;   // its last frame stays drawn until the next clip moves
    shown = END[moving.k];   // the clip's last frame, as a still (the next dissolve starts from it)
    nextStep();
  }
  function arrive() {
    const to = moving.to; if (moving.v) moving.v.onended = null;
    moving = null; stop = to; shown = STILL[to]; stopT = now(); cam.z = 1; cam.cx = PUSH[to][0]; cam.cy = PUSH[to][1];
    body.classList.remove('moving');
    body.dataset.stop = stop; ui(stop); dirty = true;
    // what comes next, in the background
    const i = CH.indexOf(stop);
    if (FW[i]) clip(FW[i]); if (i > 0) clip(BW[i - 1]);
    for (const s of CH) still(STILL[s]);
  }

  // ------------------------------------------------------------------ drawing
  function cover(src, a) { g.globalAlpha = a; sceneT(); g.drawImage(src, 0, 0, W, H); g.globalAlpha = 1; }
  const imOf = k => IMG[k] && IMG[k].im;
  function frame() {
    const t = now();
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none';
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    if (moving && moving.kind === 'clip' && moving.v && (moving.v.ended || t - moving.t0 > (DUR[moving.k] || 3) / (moving.rate || 1) + 2.5)) endClip();
    if (!moving || moving.kind === 'wait') {
      if (moving) { const im = imOf(shown); if (im) cover(im, 1); placePins(); return; }
      const z = 1 + 0.028 * s5((t - stopT) / 14);
      if (Math.abs(z - cam.z) > 1e-5) { cam.z = z; dirty = true; }
      const im = imOf(STILL[stop]); if (im && im.complete) cover(im, 1);
    } else if (moving.kind === 'clip') {
      cam.z = lerp(moving.z0, 1, ss((t - moving.t0) / 0.6));
      const v = moving.v;
      if (v && v.readyState >= 2 && !v.seeking && v.currentTime > 0.001) cover(v, 1);
      else if (moving.pv && moving.pv.readyState >= 2) cover(moving.pv, 1);   // between two clips: the last frame of the one before, never a still
      else cover(imOf(moving.at), 1);
      dirty = true;
    } else if (moving.kind === 'fade') {
      const u = s5((t - moving.t0) / moving.d);
      cam.z = lerp(moving.z0, 1, u);
      const blur = moving.blur ? Math.sin(Math.PI * u) * 12 * FK * DPR : 0;
      if (blur > 0.5) g.filter = `blur(${blur}px)`;
      cover(imOf(moving.a), 1); cover(imOf(moving.b), u);
      g.filter = 'none';
      if (u >= 1) { shown = moving.b; if (moving.last) arrive(); else nextStep(); }
      dirty = true;
    }
    placePins();
  }
  function loop() { if (dirty || moving) { dirty = false; frame(); } requestAnimationFrame(loop); }

  // ------------------------------------------------------------------ HTML on top
  const body = document.body, hc = $('hc'), hcv = $('hcv'), hg = hcv.getContext('2d');
  function show(el, on) { el.classList.toggle('off', !on); }
  function copri(ctx, img, w, h, crop) {
    if (!img || !img.naturalWidth) return; const iw = img.naturalWidth, ih = img.naturalHeight, k = crop[2] || 1;
    let sw = iw * k, sh = sw * h / w; if (sh > ih * k) { sh = ih * k; sw = sh * w / h; }
    if (sh > ih) { sh = ih; sw = sh * w / h; }
    const sx = clamp(iw * crop[0] - sw / 2, 0, iw - sw), sy = clamp(ih * crop[1] - sh / 2, 0, ih - sh);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    return [sx, sy, sw, sh, iw, ih];
  }
  // a room without its own photo: the plan around it, with its pin where it really is
  function planCrop(ctx, img, w, h, key, k) {
    const r = ROOMS[key], p = r.p, res = copri(ctx, img, w, h, [p[0] / W, p[1] / H, k]); if (!res) return;
    const [sx, sy, sw, sh, iw, ih] = res, x = (p[0] / W * iw - sx) * w / sw, y = (p[1] / H * ih - sy) * h / sh, R = Math.max(12, h * 0.075);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = R * 0.8; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - R * 0.32, y + R * 0.8); ctx.lineTo(x + R * 0.32, y + R * 0.8); ctx.lineTo(x, y + R * 1.42); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = 'rgb(12,13,17)'; ctx.font = `600 ${Math.round(R * 0.78)}px SFP, -apple-system, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(r.n), x, y + R * 0.04); ctx.restore();
  }
  const T_ = (en, fr) => L2(en, fr);
  let rollPrev = '';
  function card(k, k2, n, t, d, btns, goKey) {
    $('ck').innerHTML = k; $('ck2').textContent = k2; const cn = $('cn');
    if (n !== rollPrev) { cn.innerHTML = n ? `<span class="roll">${n}</span>` : ''; rollPrev = n; }
    $('ct').innerHTML = riseHTML(t); $('cd').textContent = d;
    const m = $('cm'); m.classList.toggle('go', !!goKey); if (goKey) m.dataset.r = goKey; else delete m.dataset.r;
    $('cb').innerHTML = btns.map(([s, act, fill]) => `<button class="pill${fill ? ' fill' : ''}" data-act="${act}">${s}</button>`).join('');
  }
  function cardRoom(key) {
    const r = ROOMS[key];
    card(`<button data-act="list">← ${t_('allRooms')}</button>`, L2('Ground floor', 'Rez-de-chaussée'), String(r.n).padStart(2, '0'), NM(r), DT(r),
      r.turn ? [[t_('walk'), 'walk:' + key, true], [t_('book'), 'book']] : [[t_('details'), 'det:' + key, true], [t_('book'), 'book']], key);
  }
  function cardRoof() {
    card(`<button data-act="back">← ${t_('theVilla')}</button>`, t_('roof'), '', t_('roofT'), t_('roofD'), [[t_('openVilla'), 'go:gr', true], [t_('book'), 'book']]);
  }
  function cardIn() {
    card(`<button data-act="back">${t_('backArr')}</button>`, t_('insideT').toUpperCase(), '', t_('inT'), t_('inD'), [[t_('walk'), 'walk:living', true], [t_('book'), 'book']]);
  }
  function ui(s) {
    show($('hero'), s === 'hero');
    show($('card'), (isFloor(s) || s === 'roof' || s === 'in') && !panel);
    show($('levels'), (isFloor(s) || s === 'roof') && !(panel && panel.side === 'r'));
    show($('stt'), s === 'arr'); show($('arr'), s === 'arr');
    show($('lbl'), false); show(hc, false); body.classList.remove('hot');
    for (const b of $('tabs').children) b.setAttribute('aria-current', String(b.dataset.go === s));
    for (const b of $('levels').children) b.classList.toggle('on', b.dataset.go === s);
    pins(s);
    if (isFloor(s)) cardRoom(sel[s]);
    if (s === 'roof') cardRoof();
    if (s === 'arr') arrivo();
    if (s === 'in') cardIn();
  }

  // pins
  function pins(s) {
    const box = $('pins'); box.innerHTML = '';
    if (isFloor(s)) for (const k of KEYS[s]) { const r = ROOMS[k], b = document.createElement('button'); b.className = 'pin' + (k === sel[s] ? ' on' : '') + (r.turn ? ' tr' : ''); b.textContent = r.n; b.dataset.r = k; b.dataset.p = JSON.stringify(r.p); b.setAttribute('aria-label', NM(r)); box.appendChild(b); }
    if (s === 'arr') ARRIVO.forEach((q, i) => { const b = document.createElement('button'); b.className = 'pin st'; b.textContent = q.n; b.dataset.s = i; b.dataset.p = JSON.stringify(q.p); b.setAttribute('aria-label', q.nome[0]); box.appendChild(b); });
    placePins();
  }
  function placePins() { for (const b of $('pins').children) { const [x, y] = toScreen(JSON.parse(b.dataset.p)); b.style.left = x + 'px'; b.style.top = y + 'px'; } }
  function setSel(key) {
    const lv = ROOMS[key].lv; if (key === sel[lv]) return; sel[lv] = key;
    for (const b of document.querySelectorAll('.pin[data-r]')) b.classList.toggle('on', b.dataset.r === key);
    if (stop === lv) cardRoom(key);
  }

  // hover card next to a pin: photo, name, what it is, CLICK TO OPEN
  let hcTok = 0, hcKey = null;
  async function hoverRoom(key) {
    const tok = ++hcTok; hcKey = key;
    if (!key) { show(hc, false); return; }
    const r = ROOMS[key];
    $('hct').textContent = NM(r); $('hcs').textContent = DT(r);
    $('hce').textContent = (touchy() ? t_('tapOpen') : t_('clickOpen')) + (r.turn ? ` · ${r.deg}°` : '');
    const cr = hcv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round((cr.width || 284) * d), hh = Math.round((cr.height || 190) * d);
    if (hcv.width !== w || hcv.height !== hh) { hcv.width = w; hcv.height = hh; }
    const im = await still(r.foto || STILL[r.lv]); if (tok !== hcTok) return;
    hg.clearRect(0, 0, w, hh); if (r.foto) copri(hg, im, w, hh, [0.5, 0.5, 1]); else planCrop(hg, im, w, hh, key, 0.2);
    const [px, py] = toScreen(r.p), rc = hc.getBoundingClientRect(), cw = rc.width || 300, ch = rc.height || 290;
    const pr = (document.querySelector(`.pin[data-r="${key}"]`) || {}).offsetHeight || 52;
    let x = clamp(px - cw / 2, 12, VW - cw - 12), y = py + pr / 2 + 18;
    const c = $('card').classList.contains('off') ? null : $('card').getBoundingClientRect();
    const hitsCard = c && x < c.right && x + cw > c.left && y + ch > c.top;
    if (y + ch > VH - 12 || hitsCard) y = py - pr / 2 - 22 - ch;
    if (y < 10) y = py + pr / 2 + 18;
    hc.style.transform = `translate(${x}px,${y}px)`;
    show(hc, true);
  }

  // ------------------------------------------------------------------ the room panel (photo, facts) and the list of the level
  const hp = $('hp'); let panel = null;
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" aria-hidden="true"><path d="M3.5 14a8.5 8.5 0 0 1 17 0"/><path d="M17 11.5l3.5 2.5 2-3.8"/><circle cx="12" cy="14" r="1.6" fill="#fff" stroke="none"/></svg>';
  function openPanel(key) {
    const r = ROOMS[key]; setSel(key); hoverRoom(null);
    const pw = Math.min(600, Math.max(360, innerWidth * 0.31)), [px] = toScreen(r.p);
    const side = PHONE ? (px < innerWidth * 0.55 ? 'r' : 'l') : (px < pw + 140 ? 'r' : 'l');
    panel = { mode: 'room', key, side }; document.body.classList.remove('info');
    hp.className = 'ui hp glass off' + (side === 'r' ? ' r' : '');
    hp.innerHTML = `<div class="media${r.turn ? ' turn' : ''}"${r.turn ? ` data-act="walk:${key}" role="button" aria-label="${t_('walk')}"` : ''}>${r.foto ? `<img src="${DIR}${r.foto}.webp" alt="${NM(r)}">` : '<canvas></canvas>'}${r.turn ? `<span class="badge">${ICON}${r.deg}°</span>` : ''}</div>
      <button class="x" data-act="close" aria-label="Close">×</button>
      <div class="in"><div class="k">${L2('Ground floor', 'Rez-de-chaussée')} · ${t_('room')} ${String(r.n).padStart(2, '0')}</div><h3>${NM(r)}</h3>
      <div class="facts"><div><small>${t_('level')}</small><b>${t_('ground')}</b></div><div><small>${t_('inside')}</small><b>${r.turn ? r.deg + t_('view') : t_('photo')}</b></div><div class="w"><small>${t_('what')}</small><b>${DT(r)}</b></div></div>
      <div class="acts">${r.turn ? `<button class="pill fill" data-act="walk:${key}">${t_('walk')}</button><button class="pill" data-act="book">${t_('book')}</button>` : `<button class="pill fill" data-act="book">${t_('book')}</button>`}</div></div>`;
    if (!r.foto) still(STILL[r.lv]).then(im => { const c = hp.querySelector('.media canvas'); if (!c) return; const b = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = Math.round(b.width * d); c.height = Math.round(b.height * d); planCrop(c.getContext('2d'), im, c.width, c.height, key, 0.3); });
    if (r.turn) turn(r.turn);
    hp.scrollTop = 0; requestAnimationFrame(() => show(hp, true));
    show($('card'), false); show($('levels'), side !== 'r');
  }
  function openList() {
    hoverRoom(null); const lv = stop;
    panel = { mode: 'list', side: 'l' }; document.body.classList.remove('info');
    hp.className = 'ui hp glass off';
    hp.innerHTML = `<button class="x" data-act="close" aria-label="Close">×</button><div class="in list"><div class="k">${KEYS[lv].length} ${t_('rooms')}</div><h3>Prakai · Villa 7</h3>
      ${KEYS[lv].map(k => { const r = ROOMS[k]; return `<button class="rowh" data-row="${k}"><b>${String(r.n).padStart(2, '0')}</b><span><b>${NM(r)}</b><small>${DT(r)}</small></span>${r.turn ? `<i>${r.deg}°</i>` : '<i hidden></i>'}</button>`; }).join('')}</div>`;
    hp.scrollTop = 0; requestAnimationFrame(() => show(hp, true));
    show($('card'), false);
  }
  function openInfo() {
    hoverRoom(null); const I = INFO[LANG] || INFO.en;
    panel = { mode: 'info', side: 'r' }; document.body.classList.add('info');
    hp.className = 'ui hp glass off r info';
    hp.innerHTML = `<button class="x" data-act="close" aria-label="Close">×</button><div class="in"><div class="k">${I.k}</div><h3>${I.t}</h3>
      <div class="tl">${I.tiles.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <p class="ask">${I.ask}</p>
      <div class="acts"><button class="pill fill" data-act="book">${t_('book')}</button></div>
      <div class="rw">${I.rows.map(f => `<div><small>${f[0]}</small><span>${f[1]}</span></div>`).join('')}</div>
      <p class="src">${I.src}</p>${HOME ? `<a class="agl" href="${L2('/agencies/', '/index-fr.html')}">${L2('GILD-TECH for estate agencies', 'GILD-TECH pour les agences immobilières')}</a>` : ''}</div>`;
    hp.scrollTop = 0; requestAnimationFrame(() => show(hp, true));
    show($('card'), false);
  }
  function closePanel(quick) {
    if (!panel) return; panel = null; show(hp, false); document.body.classList.remove('info');
    for (const b of document.querySelectorAll('.pin.hv')) b.classList.remove('hv');
    if (isFloor(stop)) { show($('card'), true); show($('levels'), true); cardRoom(sel[stop]); }
    if (quick) hp.innerHTML = '';
  }

  // ------------------------------------------------------------------ arrival (the reel's three cards and pins 1 2 3)
  function arrivo() {
    $('sth').textContent = t_('arrival');
    $('arr').innerHTML = ARRIVO.map((q, i) => `<button class="glass" data-s="${i}"><i style="background-image:url(${DIR}${q.foto}.webp)"></i><span><b>${L2(q.nome[0], q.nome[1])}</b><span>${L2(q.det[0], q.det[1])}</span></span></button>`).join('');
  }
  function arrHL(i) {
    for (const e of document.querySelectorAll('.arr [data-s]')) e.classList.toggle('on', e.dataset.s === String(i));
    for (const e of document.querySelectorAll('.pin.st')) e.classList.toggle('hv', e.dataset.s === String(i));
  }
  function arrAct(i) { const q = ARRIVO[i]; if (q.go) return go(q.go); if (q.walk) return openTurn(q.walk); openPhoto(q.foto, L2('Prakai · Arrival', 'Prakai · Arrivée'), L2(q.nome[0], q.nome[1]), L2(q.det[0], q.det[1])); }

  // ------------------------------------------------------------------ the room: the turn you drag (and the photos)
  const modal = $('modal'), view = $('view'), tv = $('tv');
  // M.pos: 0..1 across the angles the window can face; the panorama itself spans SPAN degrees
  const M = { open: false, kind: null, key: null, T: null, deg: 240, pos: 0.5, target: 0.5, drag: null, moved: false, v: 0 };
  const SPAN = 240 * Math.PI / 180;
  // ---- WebGL: each pixel of the window looks up its direction on the cylinder, so walls stay straight
  let gl = null, glProg = null, glTex = null, glTexOf = null;
  function glInit() {
    if (gl) return true;
    gl = tv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false }); if (!gl) return false;
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = 'precision highp float;uniform sampler2D tex;uniform vec2 res;uniform float yaw,tV,tH,span,tmax;' +
      'void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;float x=n.x*tH,y=n.y*tV;float a=yaw+atan(x);float t=y/sqrt(1.+x*x);' +
      'gl_FragColor=texture2D(tex,vec2(a/span+.5,.5-t/(2.*tmax)));}';
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    glProg = gl.createProgram(); gl.attachShader(glProg, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(glProg, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(glProg); gl.useProgram(glProg);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(glProg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    glTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, glTex);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return true;
  }
  // the window: taller on a phone held upright, wider on a screen
  function lens(w, h) { const asp = w / h, tV = Math.min(0.84, 0.66 / Math.pow(asp, 0.35)), tH = tV * asp; return { tV, tH, lim: SPAN / 2 - Math.atan(tH) }; }
  const yawOf = (L, p) => (p * 2 - 1) * L.lim;
  function compass(L) {
    const frac = (yawOf(L, M.pos) + SPAN / 2) / SPAN, half = Math.atan(L.tH) * 180 / Math.PI;
    const a = (-90 - 240 * (frac - 0.5)) * Math.PI / 180, r = 36, c = 46, a0 = a - half * Math.PI / 180, a1 = a + half * Math.PI / 180;
    const P = an => `${(c + r * Math.cos(an)).toFixed(2)} ${(c + r * Math.sin(an)).toFixed(2)}`;
    $('cone').setAttribute('d', `M${c} ${c} L${P(a0)} A${r} ${r} 0 0 1 ${P(a1)} Z`);
    $('arc').setAttribute('d', `M${P(a0)} A${r} ${r} 0 0 1 ${P(a1)}`);
    $('deg').textContent = Math.round(240 * frac) + '°';
  }
  function drawTurn() {
    const r = tv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d);
    if (!w || !h || !gl) return;
    if (tv.width !== w || tv.height !== h) { tv.width = w; tv.height = h; }
    const P = M.T, L = lens(w, h);
    if (P && P.ok && glTexOf !== P) { gl.bindTexture(gl.TEXTURE_2D, glTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, P.im); glTexOf = P; $('still').hidden = true; }
    if (glTexOf !== P) return;
    const tmax = SPAN * P.im.naturalHeight / P.im.naturalWidth / 2, u = n => gl.getUniformLocation(glProg, n);
    gl.viewport(0, 0, w, h);
    gl.uniform2f(u('res'), w, h); gl.uniform1f(u('yaw'), yawOf(L, M.pos)); gl.uniform1f(u('tV'), L.tV); gl.uniform1f(u('tH'), L.tH); gl.uniform1f(u('span'), SPAN); gl.uniform1f(u('tmax'), tmax);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    compass(L);
  }
  function turnLoop() {
    if (!M.open || M.kind !== 'turn') return;
    if (!M.drag) {
      if (Math.abs(M.v) > 0.00005) { M.target = clamp(M.target + M.v); M.v *= 0.92; }
      const dd = M.target - M.pos; if (Math.abs(dd) > 0.0002) M.pos += dd * 0.2; else M.pos = M.target;
    }
    drawTurn(); requestAnimationFrame(turnLoop);
  }
  let peekT = [];
  function openTurn(key) {
    const r = ROOMS[key]; if (!r.turn) return;
    hoverRoom(null); setSel(key); closePanel(true);
    if (!glInit()) { openPhoto(r.foto, `PRAKAI · ${t_('room')} ${String(r.n).padStart(2, '0')}`, NM(r), DT(r)); return; }
    M.open = true; M.kind = 'turn'; M.key = key; M.deg = 240; M.pos = 0.5; M.target = 0.5; M.v = 0; M.moved = false; M.drag = null; M.T = turn(r.turn);
    view.classList.remove('still'); tv.hidden = false; $('comp').hidden = false; $('hint').style.opacity = 1;
    // until the panorama is ready, the room's photo holds the place
    const st = $('still'); if (!M.T.ok) { st.src = DIR + r.foto + '.webp'; st.hidden = false; } else st.hidden = true;
    $('degs').textContent = `${t_('of')} 240° · ${t_('live')}`;
    $('hint').innerHTML = `‹&nbsp;&nbsp;&nbsp;${touchy() ? t_('dragF') : t_('drag')}&nbsp;&nbsp;&nbsp;›`;
    $('mk').textContent = `Prakai · ${t_('room')} ${String(r.n).padStart(2, '0')}`; $('mn').textContent = NM(r); $('md').textContent = DT(r);
    modal.hidden = false; requestAnimationFrame(() => { modal.classList.remove('off'); requestAnimationFrame(turnLoop); });
    // a short look to the side and back, so you see it turns
    peekT.forEach(clearTimeout);
    peekT = [setTimeout(() => { if (M.open && M.kind === 'turn' && !M.moved) M.target = 0.56; }, 1100), setTimeout(() => { if (M.open && M.kind === 'turn' && !M.moved) M.target = 0.5; }, 2300)];
  }
  function openPhoto(name, k, nm, det) {
    M.open = true; M.kind = 'photo'; M.T = null;
    view.classList.add('still'); tv.hidden = true; $('comp').hidden = true; $('hint').style.opacity = 0;
    const st = $('still'); st.src = DIR + name + '.webp'; st.hidden = false;
    $('mk').textContent = k; $('mn').textContent = nm; $('md').textContent = det;
    modal.hidden = false; requestAnimationFrame(() => modal.classList.remove('off'));
  }
  function closeModal(quick) {
    if (!M.open) return; M.open = false; M.drag = null; modal.classList.add('off'); peekT.forEach(clearTimeout);
    setTimeout(() => { if (!M.open) modal.hidden = true; }, quick ? 0 : 380);
  }
  // the room follows the finger: what you drag to the left comes from the right
  view.addEventListener('pointerdown', e => { if (M.kind !== 'turn') return; M.drag = { x: e.clientX, pos: M.pos, lx: e.clientX, lt: performance.now() }; M.v = 0; view.setPointerCapture(e.pointerId); view.classList.add('drag'); });
  view.addEventListener('pointermove', e => {
    if (!M.drag) return; const r = view.getBoundingClientRect(), dx = e.clientX - M.drag.x;
    if (Math.abs(dx) > 3) { M.moved = true; $('hint').style.opacity = 0; }
    const L = lens(r.width, r.height), per = 2 * Math.atan(L.tH) / r.width / (2 * L.lim);
    const p = clamp(M.drag.pos - dx * per), now = performance.now(), dt = Math.max(8, now - M.drag.lt);
    M.v = (p - M.pos) * 16 / dt; M.pos = p; M.target = p; M.drag.lt = now;
  });
  const endDrag = () => { if (!M.drag) return; M.drag = null; view.classList.remove('drag'); M.target = M.pos; if (Math.abs(M.v) > 0.03) M.v = Math.sign(M.v) * 0.03; };
  view.addEventListener('pointerup', endDrag); view.addEventListener('pointercancel', endDrag);
  $('x').addEventListener('click', () => closeModal());
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  // ------------------------------------------------------------------ the house on the first frame: the glass label
  function pickHero(x, y) { if (stop !== 'hero' || moving) return null; return dentroPoly(toScene(x, y), HOUSE) ? 'house' : null; }
  function heroLabel(k, x, y) {
    body.classList.toggle('hot', !!k);
    if (!k) { show($('lbl'), false); return; }
    $('lbt').textContent = 'Prakai · Villa 7'; $('lbs').textContent = t_('villaSub');
    $('lbe').textContent = touchy() ? t_('tapStep') : t_('clickStep');
    const l = $('lbl'), r = l.getBoundingClientRect();
    const lx = clamp(x - 20, 8, VW - (r.width || 200) - 8), ly = clamp(y - (r.height || 80) - 22, 8, VH - 90);
    l.style.transform = `translate(${lx}px,${ly}px)`; show(l, true);
  }
  const tip = $('tip'); let tipT = 0;
  const say = s => { tip.textContent = s; tip.classList.add('on'); clearTimeout(tipT); tipT = setTimeout(() => tip.classList.remove('on'), 2200); };
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const k = pickHero(e.clientX, e.clientY); heroLabel(k, e.clientX, e.clientY); } });
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') heroLabel(null); });
  cv.addEventListener('click', e => {
    if (isFloor(stop) && !moving) { if (panel) closePanel(); else { hoverRoom(null); lastTap = null; } return; }
    const k = pickHero(e.clientX, e.clientY);
    if (!k) { if (lastTap) { lastTap = null; heroLabel(null); } return; }
    if (touchy()) {
      if (lastTap !== k) { lastTap = k; heroLabel(k, e.clientX, e.clientY); say(t_('tapIn')); return; }
      lastTap = null;
    }
    heroLabel(null); go('roof');
  });

  // ------------------------------------------------------------------ buttons, pins, rows
  // the «ask» button: the WhatsApp of the person who answers buyers (empty = the buttons are hidden)
  const WA_NUMBER = HOME ? '33699080539' : '447378992318';
  const WA = () => 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(HOME ? L2('Hello, I have just seen the Prakai 3D tour on gild-tech.com and I would like the same for my project.', 'Bonjour, je viens de voir la visite 3D de Prakai sur gild-tech.com et j’aimerais la même pour mon projet.') : L2('Hello, I saw Prakai Villa 7 in 3D and would like to know more.', 'Bonjour, j’ai vu la villa 7 de Prakai en 3D et j’aimerais en savoir plus.'));
  if (!WA_NUMBER) { const st = document.createElement('style'); st.textContent = '[data-book],[data-act=book]{display:none!important}'; document.head.appendChild(st); }
  function setLang(l) { if (l === LANG) return; LANG = l; stats(); ui(stop); if (panel && panel.mode === 'room') openPanel(panel.key); else if (panel && panel.mode === 'info') openInfo(); else if (panel) openList(); }
  document.addEventListener('click', e => {
    const b = e.target.closest('button,[data-book],[data-act]'); if (!b) return;
    if (b.hasAttribute('data-book') || b.dataset.act === 'book') { if (WA_NUMBER) window.open(WA(), '_blank', 'noopener'); return; }
    const a = b.dataset.act;
    if (b.id === 'lang') return setLang(LANG === 'en' ? 'fr' : 'en');
    if (b.id === 'pick') return go('gr');
    if (b.parentElement && (b.parentElement.id === 'tabs' || b.parentElement.id === 'levels')) return go(b.dataset.go);
    if (a && a.startsWith('go:')) return go(a.slice(3));
    if (a && a.startsWith('walk:')) return openTurn(a.slice(5));
    if (a && a.startsWith('det:')) return openPanel(a.slice(4));
    if (a === 'back') return BACK[stop] && go(BACK[stop]);
    if (a === 'house') return go('gr');
    if (a === 'list') return openList();
    if (a === 'close') return closePanel();
    if (a === 'info') return panel && panel.mode === 'info' ? closePanel() : openInfo();
    if (b.dataset.row) return openPanel(b.dataset.row);
    if (b.dataset.r && b.classList.contains('pin')) {
      const k = b.dataset.r;
      if (touchy()) {   // the first tap lights it and shows its card, the second opens it
        if (lastTap !== 'r' + k) { lastTap = 'r' + k; setSel(k); hoverRoom(k); for (const p of document.querySelectorAll('.pin.hv')) p.classList.remove('hv'); b.classList.add('hv'); return; }
        lastTap = null;
      }
      return openPanel(k);
    }
    if (b.dataset.s != null) {
      const i = +b.dataset.s;
      if (touchy() && b.classList.contains('pin')) { if (lastTap !== 's' + i) { lastTap = 's' + i; arrHL(i); return; } lastTap = null; }
      return arrAct(i);
    }
  });
  $('cm').addEventListener('click', () => { if ($('cm').dataset.r) openPanel($('cm').dataset.r); });
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const r = e.target.closest('.pin[data-r],.rowh,.arr [data-s],.pin.st'); if (!r) return;
    if (r.dataset.r && !panel) { setSel(r.dataset.r); hoverRoom(r.dataset.r); }
    if (r.dataset.row) { setSel(r.dataset.row); for (const p of document.querySelectorAll('.pin[data-r]')) p.classList.toggle('hv', p.dataset.r === r.dataset.row); }
    if (r.dataset.s != null) arrHL(r.dataset.s);
  });
  document.addEventListener('pointerout', e => {
    if (e.pointerType !== 'mouse') return;
    const r = e.target.closest('.pin[data-r],.rowh,.arr [data-s],.pin.st'); if (!r || r.contains(e.relatedTarget)) return;
    if (r.dataset.r) hoverRoom(null);
    if (r.dataset.row) for (const p of document.querySelectorAll('.pin.hv')) p.classList.remove('hv');
    if (r.dataset.s != null) arrHL(-1);
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (M.open) closeModal(); else if (panel) closePanel(); else if (BACK[stop]) go(BACK[stop]); }
    if (M.open && M.kind === 'turn') {
      const st = 30 / M.deg;   // 30°
      if (e.key === 'ArrowLeft') { M.moved = true; M.target = clamp(M.target - st); }
      if (e.key === 'ArrowRight') { M.moved = true; M.target = clamp(M.target + st); }
    }
  });
  addEventListener('resize', () => { resize(); placePins(); if (hcKey) hoverRoom(hcKey); });

  // ------------------------------------------------------------------ start
  resize(); stats();
  const veil = $('veil');
  let deskOn = false;
  // the computer's version (and a phone on its side): every shot and every clip, then the veil opens on the house
  function desk() {
    if (deskOn) return; deskOn = true;
    lastByte = Date.now(); showPct();
    const stall = setInterval(() => { if (Date.now() - lastByte > 20000) veil.classList.add('fail'); }, 1000);   // the reload button, only if nothing comes
    Promise.all([
      still('H0'), ...['R0', 'GR', 'AR', 'IN'].map(still), ...FW.concat(BW).map(k => clip(k, true)),
      document.fonts && document.fonts.load('500 13px SFP').catch(() => {}),
    ]).then(() => {
      clearInterval(stall); veil.classList.remove('fail'); $('pct').textContent = '100';
      setTimeout(() => veil.classList.add('gone'), 250);
      body.dataset.stop = 'hero'; ui('hero'); dirty = true;
      requestAnimationFrame(loop);
      // then what opens on demand: the room photos and the look-arounds
      (async () => {
        await turn('pano_salon').p;
        for (const s of ['c_salon', 'c_suite', 'c_piscine', 'c_entree']) still(s);
        await turn('pano_suite').p; await turn('pano_piscine').p;
      })();
    }, err => { clearInterval(stall); console.error(err); veil.classList.add('fail'); });
  }
  if (!UPRIGHT.matches) desk();
  // a phone held upright loads nothing of the computer's version; turned on its side, it gets it (with the veil)
  UPRIGHT.addEventListener('change', () => { if (!UPRIGHT.matches) desk(); try { ui(stop); } catch (e) {} });
  window.__villa = { HOME, riseHTML, INFO, openInfo, go, openTurn, openPanel, get stop() { return stop; }, get moving() { return moving; }, get M() { return M; }, get sel() { return sel; }, get panel() { return panel; }, PANO, ROOMS, openPhoto, setLang, get lang() { return LANG; }, preload: n => turn(n) };
})();
