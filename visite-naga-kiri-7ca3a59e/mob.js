// Naga Kiri Villa 15 · the film for a phone held upright. Five shots, a clip between each, swipe up to go on.
// The look-around (panoramas) is the one of app.js, through window.__naga.
(function () {
  'use strict';
  const N = window.__naga; if (!N) return;
  const UP = matchMedia('(orientation:portrait) and (pointer:coarse)');
  const $ = id => document.getElementById(id);
  const V = 'a/v/', IW = 1080, IH = 1920, FX = 0.47;   // the frame of the vertical film, and where it is centred
  const TX = {
    en: {
      c: [
        { k: 'Naga Kiri · Lamai, Koh Samui', t: 'Villa 15', b: 'A single-storey pool villa with a rooftop sala, in a quiet lane of Lamai.', go: 'Fly in' },
        { k: 'From above', t: 'Around the pool', b: 'Three bedrooms on one level, all opening onto the garden and the pool.', go: 'Lift the roof' },
        { k: 'Tap a number', t: 'Choose a room', b: 'Tap a number to see the room, or look around inside.', go: 'Go to the gate' },
        { k: 'Arrival', t: 'The teak gate', b: 'A planted courtyard, then glass doors straight through to the pool.', go: 'Step inside' },
        { k: 'Inside', t: 'Living and dining', b: 'Glass on both sides: the pool on one, the garden on the other.', go: 'Look around' }
      ],
      nav: ['The villa', 'From above', 'Rooms', 'Arrival', 'Inside'],
      swipe: 'Swipe up', more: 'Price and contact', look: 'Look around', photo: 'See the photo', plan: 'On the plan', room: 'Room',
      sheetT: 'Villa 15', deg: 'Look around 240°', ph: 'Photo',
            wa: 'Ask about this villa on WhatsApp',
      legal: '3D tour by GILD-TECH.'
    },
    fr: {
      c: [
        { k: 'Naga Kiri · Lamai, Koh Samui', t: 'Villa 15', b: 'Une villa de plain-pied avec piscine et sala sur le toit, dans une rue calme de Lamai.', go: 'Entrer en vol' },
        { k: 'Vue du ciel', t: 'Autour de la piscine', b: 'Trois chambres de plain-pied, toutes ouvertes sur le jardin et la piscine.', go: 'Lever le toit' },
        { k: 'Touchez un numéro', t: 'Choisissez une pièce', b: 'Touchez un numéro pour voir la pièce, ou regarder autour de vous.', go: 'Aller au portail' },
        { k: 'Arrivée', t: 'Le portail en teck', b: 'Une cour plantée, puis des baies vitrées jusqu’à la piscine.', go: 'Entrer' },
        { k: 'Intérieur', t: 'Séjour et salle à\u00a0manger', b: 'Vitré des deux côtés : la piscine d’un côté, le jardin de l’autre.', go: 'Regarder autour' }
      ],
      nav: ['La villa', 'Vue du ciel', 'Pièces', 'Arrivée', 'Intérieur'],
      swipe: 'Glissez vers le haut', more: 'Prix et contact', look: 'Regarder autour', photo: 'Voir la photo', plan: 'Sur le plan', room: 'Pièce',
      sheetT: 'Villa 15', deg: 'Regarder autour à 240°', ph: 'Photo',
            wa: 'Se renseigner sur WhatsApp',
      legal: 'Visite 3D par GILD-TECH.'
    }
  };
  if (N.HOME) { TX.en.wa = 'Get this tour for your project'; TX.fr.wa = 'La même visite pour votre projet'; }
  const T = () => TX[N.lang] || TX.en;
  // the shots, and the clip that leads from each to the next
  const CH = [{ img: 'H0', next: 'K1' }, { img: 'R0', next: 'L' }, { img: 'GR', next: 'V' }, { img: 'AR', next: 'E' }, { img: 'IN' }];
  // the rooms on the plan with the roof lifted, in pixels of the vertical frame (from the 3D model's camera)
  const PIN = { living: [667, 903], master: [138, 514], pool: [374, 922], bed1: [808, 527], bed2: [87, 1432], entry: [929, 983] };
  const R = N.ROOMS, NM = r => N.lang === 'fr' ? r.nome[1] : r.nome[0];
  const mob = $('mob'), vs = $('vs'), vc = $('vc'), sheet = $('vsheet');
  let cur = 0, busy = false, pick = null;

  // ---- loading: the shots first, then the clips in the order you meet them
  const IMG = {}, CLIP = {};
  const still = k => IMG[k] || (IMG[k] = new Promise(res => { const im = new Image(); im.decoding = 'async'; im.src = V + k + '.webp'; im.decode().then(() => res(true), () => res(false)); }));
  const clip = k => CLIP[k] || (CLIP[k] = fetch(V + k + '.mp4?v=12').then(r => r.ok ? r.blob() : Promise.reject(r.status)).then(b => URL.createObjectURL(b)).catch(() => null));
  function warm() { (async () => { for (const c of CH) await still(c.img); for (const c of CH) if (c.next) await clip(c.next); })(); }

  // ---- what the screen says
  function segs() {
    $('vsegs').querySelectorAll('i').forEach((s, i) => s.classList.toggle('on', i <= cur));
    $('vnav').innerHTML = T().nav.map((l, i) => `<button type="button" data-go="${i}"${i === cur ? ' class="on" aria-current="step"' : ''}>${l}</button>`).join('');
    const on = $('vnav').querySelector('.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function chapter() {
    const c = T().c[cur], last = cur === CH.length - 1;
    $('vix').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(CH.length).padStart(2, '0')}  ·  ${c.k}`;
    $('vt').innerHTML = N.riseHTML(c.t); $('vb').textContent = c.b;
    let h = '';
    if (pick && cur === 2) {
      const r = R[pick];
      $('vix').textContent = `${T().room} ${String(r.n).padStart(2, '0')}`; $('vt').innerHTML = N.riseHTML(NM(r)); $('vb').textContent = N.lang === 'fr' ? r.det[1] : r.det[0];
      if (r.turn) h += `<button type="button" class="vbtn" data-do="pano:${pick}">${T().look}</button>`;
      else if (r.foto) h += `<button type="button" class="vbtn" data-do="photo:${pick}">${T().photo}</button>`;
      h += `<button type="button" class="vlink" data-do="next">${c.go}</button>`;
    } else if (cur === 2) {
      h = `<button type="button" class="vbtn" data-do="next">${c.go}</button><button type="button" class="vlink" data-do="sheet">${T().more}</button>`;
    } else if (last) {
      h = `<button type="button" class="vbtn" data-do="pano:living">${c.go}</button><button type="button" class="vlink" data-do="sheet">${T().more}</button>`;
    } else {
      h = `<button type="button" class="vbtn" data-do="next">${c.go}</button>`;
      if (cur === 0) h += `<span class="vhint" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>${T().swipe}</span>`;
      else h += `<button type="button" class="vlink" data-do="sheet">${T().more}</button>`;
    }
    $('vact').innerHTML = h;
    $('chap').classList.toggle('compact', cur === 2 && !pick);
    const ch = $('chap'); ch.classList.remove('in'); void ch.offsetWidth; ch.classList.add('in');   // the words rise again
    segs(); pins();
  }
  // once the roof is off the camera rises: the whole villa sits between the wordmark and the words, every number in view
  const PLAN = [330, 1620];   // top and bottom of the villa on the vertical frame, in pixels
  let rise = null, landed = false;
  function frame() {
    const W = mob.clientWidth, H = mob.clientHeight, c = Math.max(W / IW, H / IH), cx = (W - IW * c) * FX, cy = (H - IH * c) / 2;
    if (cur !== 2) return { W, H, s: c, ox: cx, oy: cy };
    if (!rise) {
      const nav = $('vnav'), top = nav.offsetTop + nav.offsetHeight + 12, bot = $('chap').offsetTop - 18;
      const s = Math.min(W / IW, (bot - top) / (PLAN[1] - PLAN[0]));
      rise = { s, ox: (W - IW * s) / 2, oy: top - PLAN[0] * s + Math.max(0, (bot - top - (PLAN[1] - PLAN[0]) * s) / 2) };
    }
    const k = rise.s / c;
    vs.style.transform = `translate(${rise.ox - k * cx}px,${rise.oy - k * cy}px) scale(${k})`;
    $('stage').classList.add('z');
    return { W, H, s: rise.s, ox: rise.ox, oy: rise.oy };
  }
  function settle() { rise = null; vs.style.transform = ''; $('stage').classList.remove('z'); }
  // the numbers on the plan follow the picture however the phone crops it
  function pins() {
    const box = $('vpins'); box.innerHTML = '';
    if (cur !== 2) return;
    const { W, s, ox, oy } = frame();
    if (landed) { landed = false; box.classList.add('zin'); setTimeout(() => box.classList.remove('zin'), 1600); }
    for (const k in PIN) {
      const r = R[k]; if (!r) continue;
      const b = document.createElement('button'); b.type = 'button'; b.className = k === pick ? 'on' : ''; b.textContent = r.n; b.dataset.pin = k;
      b.style.left = Math.min(W - 24, Math.max(24, ox + PIN[k][0] * s)) + 'px'; b.style.top = (oy + PIN[k][1] * s) + 'px'; b.setAttribute('aria-label', NM(r));
      box.appendChild(b);
    }
    // a number never sits under the words at the bottom
    const top = $('chap').offsetTop - 8;
    box.querySelectorAll('button').forEach(b => { if (b.dataset.pin !== pick && parseFloat(b.style.top) + 22 > top) b.style.visibility = 'hidden'; });
  }
  function sheetFill() {
    const t = T();
    $('vsht').textContent = t.sheetT;
    $('vrooms').innerHTML = Object.keys(R).filter(k => R[k].foto).map(k => { const r = R[k]; return `<button type="button" data-do="${r.turn ? 'pano' : 'photo'}:${k}"><img src="a/d/${r.foto}.webp" alt="${NM(r)}" loading="lazy"><b>${NM(r)}</b><span>${r.turn ? t.deg : t.ph}</span></button>`; }).join('');
    const I = N.INFO[N.lang] || N.INFO.en;
    $('vfacts').innerHTML = I.tiles.map(f => `<div><b>${f[0]}</b><span>${f[1]}</span></div>`).join('');
    $('vrows').innerHTML = I.rows.map(f => `<div><small>${f[0]}</small><span>${f[1]}</span></div>`).join('');
    $('vask').textContent = I.ask; $('vwa').textContent = t.wa; $('vlegal').textContent = I.src + ' ' + t.legal;
    if (N.HOME) $('vlegal').insertAdjacentHTML('beforeend', ` <a class="agl" href="${N.lang === 'fr' ? '/index-fr.html' : '/agencies/'}">${N.lang === 'fr' ? 'GILD-TECH pour les agences immobilières' : 'GILD-TECH for estate agencies'}</a>`);
  }
  function texts() { document.querySelectorAll('.vlang button').forEach(b => b.classList.toggle('on', b.dataset.ml === N.lang)); chapter(); sheetFill(); }

  // ---- moving between shots: the clip plays, and the next shot takes its place on the last frame
  async function go(n) {
    if (busy || n === cur || n < 0 || n >= CH.length) return;
    if (Math.abs(n - cur) > 1) return go(cur + Math.sign(n - cur));
    busy = true; pick = null; mob.classList.add('playing'); $('vpins').innerHTML = '';
    if (cur === 2 && rise) { settle(); await new Promise(r => setTimeout(r, 720)); }   // the camera comes back down before the clip
    const fwd = n > cur, name = fwd ? CH[cur].next : CH[n].next + 'r';
    const url = await Promise.race([clip(name), new Promise(r => setTimeout(() => r(null), 1500))]);
    await still(CH[n].img);
    const done = () => { cur = n; landed = n === 2; mob.classList.remove('playing'); busy = false; chapter(); };
    const land = () => { vs.src = V + CH[n].img + '.webp'; requestAnimationFrame(() => { vc.classList.remove('on'); done(); }); };
    if (!url) { vs.style.opacity = 0; setTimeout(() => { vs.src = V + CH[n].img + '.webp'; vs.style.opacity = 1; done(); }, 600); return; }
    // the clip plays once; whatever happens (ended, refused, never started) the next shot lands exactly once
    let fin = false, tried = false;
    const finish = () => { if (fin) return; fin = true; vc.onended = vc.onplaying = vc.onerror = null; vc.pause(); land(); };
    vc.onplaying = () => { if (!fin) vc.classList.add('on'); };
    vc.onended = finish;
    // if this browser will not play the clip from memory, it plays it from the site
    vc.onerror = () => { if (!tried) { tried = true; vc.src = V + name + '.mp4?v=12'; vc.play().catch(() => {}); } else finish(); };
    vc.src = url; vc.currentTime = 0; vc.play().catch(() => {});
    setTimeout(() => { if (!vc.classList.contains('on')) finish(); }, 3000);
    setTimeout(finish, 12000);
    if (!fwd) clip(CH[n].next + 'r');
  }
  // from the menu: the next or previous shot plays its clip; anything further dissolves straight there
  async function jump(n) {
    if (busy || n === cur || n < 0 || n >= CH.length) return;
    if (Math.abs(n - cur) === 1) return go(n);
    busy = true; pick = null; mob.classList.add('playing'); $('vpins').innerHTML = '';
    if (cur === 2 && rise) { settle(); await new Promise(r => setTimeout(r, 720)); }
    vs.style.opacity = 0;
    await Promise.all([still(CH[n].img), new Promise(r => setTimeout(r, 450))]);
    vs.src = V + CH[n].img + '.webp'; cur = n; landed = n === 2;
    requestAnimationFrame(() => { vs.style.opacity = 1; mob.classList.remove('playing'); busy = false; chapter(); });
  }
  const openSheet = () => { sheet.hidden = false; requestAnimationFrame(() => sheet.classList.remove('off')); };
  const closeSheet = () => { sheet.classList.add('off'); setTimeout(() => { sheet.hidden = true; }, 450); };
  sheet.classList.add('off');

  mob.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ml) { N.setLang(b.dataset.ml); texts(); return; }
    if (b.dataset.go) return jump(+b.dataset.go);
    if (b.dataset.pin) { pick = pick === b.dataset.pin ? null : b.dataset.pin; chapter(); return; }
    if (b.id === 'vclose') return closeSheet();
    const d = b.dataset.do; if (!d) return;
    if (d === 'next') return go(cur + 1);
    if (d === 'sheet') return openSheet();
    const [kind, k] = d.split(':');
    if (kind === 'pano') return N.openTurn(k);
    if (kind === 'photo') { const r = R[k]; return N.openPhoto(r.foto, `Naga Kiri · ${T().room} ${String(r.n).padStart(2, '0')}`, NM(r), N.lang === 'fr' ? r.det[1] : r.det[0]); }
  });
  // swipe up to go on, down to go back; the sheet closes with a swipe down
  let y0 = null, t0 = 0;
  $('stage').addEventListener('touchstart', e => { y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
  $('stage').addEventListener('touchend', e => {
    if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null;
    if (Date.now() - t0 > 900 || Math.abs(dy) < 50) return;
    if (dy < 0) go(cur + 1); else go(cur - 1);
  }, { passive: true });
  sheet.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; if (dy > 70 && sheet.scrollTop <= 0) closeSheet(); }, { passive: true });
  addEventListener('keydown', e => { if (!UP.matches || N.M.open) return; if (e.key === 'ArrowDown' || e.key === ' ') go(cur + 1); if (e.key === 'ArrowUp') go(cur - 1); if (e.key === 'Escape') closeSheet(); });
  addEventListener('resize', () => { if (cur === 2) { rise = null; } pins(); });

  texts();
  async function intro() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { mob.classList.add('ready'); return; }
    mob.classList.add('intro', 'playing');
    const ok = await Promise.race([Promise.all([clip('K1'), still('R0')]).then(([u]) => !!u), new Promise(r => setTimeout(() => r(false), 6000))]);
    if (!ok || cur !== 0) { mob.classList.remove('intro', 'playing'); mob.classList.add('ready'); return; }
    mob.classList.remove('playing');
    await new Promise(r => setTimeout(r, 1300));   // the title has risen
    await go(1);
    await new Promise(r => { const t = setInterval(() => { if (!busy) { clearInterval(t); r(); } }, 80); });   // the title stays over the whole flight
    mob.classList.add('ready'); setTimeout(() => mob.classList.remove('intro'), 50);
  }
  if (UP.matches) { warm(); intro(); } else mob.classList.add('ready');
  if (!UP.matches) UP.addEventListener('change', () => { if (UP.matches) { warm(); pins(); } }, { once: true });
  window.__vfilm = { go, get cur() { return cur; }, get busy() { return busy; } };
})();
