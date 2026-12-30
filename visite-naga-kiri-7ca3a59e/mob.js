// Naga Kiri Villa 15 · the page for a phone held upright. It reuses the look-around of app.js (window.__naga).
(function () {
  'use strict';
  const N = window.__naga; if (!N) return;
  const $ = id => document.getElementById(id);
  const TX = {
    en: { kick: 'Lamai, Koh Samui', lead: 'A single-storey pool villa with a rooftop sala, in a quiet lane of Lamai.', walk: 'Walk through the villa', pd: 'Price and details',
      st1: 'bedrooms on one level', st2: 'private pool with garden', st3: 'on the roof terrace', st4: 'THB, Naga Kiri villas from',
      roofT: 'Lift the roof', roofD: 'Every room, seen from above. Tap a number, then look around inside.',
      roomsT: 'The rooms', roomsD: 'Three rooms in 240°. Drag with your finger inside.',
      arrT: 'Arrival', arrD: 'A teak gate, a planted courtyard, then glass doors straight through to the pool.', arrGo: 'Step inside',
      detT: 'The details', dPrice: 'Price', dPriceV: 'Naga Kiri villas from 7.5 M THB', dLay: 'Layout', dLayV: '3 bedrooms, one level', dOut: 'Outside', dOutV: 'Private pool, garden, rooftop sala', dLoc: 'Location',
      ask: 'Ask on WhatsApp for the price of villa 15, the completion date, the payment schedule and the ownership options for foreign buyers.',
      cT: 'Questions about villa 15?', cD: 'Ask directly on WhatsApp. English spoken.', cGo: 'Ask on WhatsApp',
      legal: "Computer-generated images from the project's 3D model: an artist's impression, not contractual. Final finishes may differ.", by: '3D tour by GILD-TECH',
      room: 'Room', look: 'Look around', photo: 'See the photo', plan: 'On the plan', deg: 'Look around 240°', ph: 'Photo' },
    fr: { kick: 'Lamai, Koh Samui', lead: 'Une villa de plain-pied avec piscine privée et sala sur le toit, dans une rue calme de Lamai.', walk: 'Visiter la villa', pd: 'Prix et détails',
      st1: 'chambres de plain-pied', st2: 'piscine privée et jardin', st3: 'sur le toit-terrasse', st4: 'THB, villas Naga Kiri à partir de',
      roofT: 'Levez le toit', roofD: 'Chaque pièce, vue d’en haut. Touchez un numéro, puis regardez autour de vous.',
      roomsT: 'Les pièces', roomsD: 'Trois pièces à 240°. Faites glisser votre doigt à l’intérieur.',
      arrT: 'Arrivée', arrD: 'Un portail en teck, une cour plantée, puis des baies vitrées jusqu’à la piscine.', arrGo: 'Entrer',
      detT: 'Les détails', dPrice: 'Prix', dPriceV: 'Villas Naga Kiri à partir de 7,5 M THB', dLay: 'Plan', dLayV: '3 chambres, de plain-pied', dOut: 'Extérieur', dOutV: 'Piscine privée, jardin, sala sur le toit', dLoc: 'Emplacement',
      ask: 'Demandez sur WhatsApp le prix de la villa 15, la date de livraison, l’échéancier de paiement et les options de propriété pour un acheteur étranger.',
      cT: 'Une question sur la villa 15 ?', cD: 'Écrivez directement sur WhatsApp. On vous répond en anglais.', cGo: 'Écrire sur WhatsApp',
      legal: 'Images de synthèse réalisées à partir de la maquette 3D du projet : vue d’artiste, non contractuelle. Les finitions peuvent différer.', by: 'Visite 3D par GILD-TECH',
      room: 'Pièce', look: 'Regarder autour', photo: 'Voir la photo', plan: 'Sur le plan', deg: 'Regarder autour à 240°', ph: 'Photo' }
  };
  let sel = 'living';
  const T = k => TX[N.lang][k] || TX.en[k];
  const R = N.ROOMS;
  const NM = r => N.lang === 'fr' ? r.nome[1] : r.nome[0];

  function pins() {
    const box = $('mpins'); box.querySelectorAll('.mpin').forEach(p => p.remove());
    for (const k in R) {
      const r = R[k], b = document.createElement('button');
      b.type = 'button'; b.className = 'mpin' + (k === sel ? ' on' : ''); b.textContent = r.n; b.dataset.k = k;
      b.style.left = (r.p[0] / 19.2) + '%'; b.style.top = (r.p[1] / 10.8) + '%'; b.setAttribute('aria-label', NM(r));
      box.appendChild(b);
    }
  }
  function card() {
    const r = R[sel];
    $('mck').textContent = `${T('room')} ${r.n}`; $('mcn').textContent = NM(r);
    const go = $('mcgo'); go.hidden = false;
    if (r.turn) { go.textContent = T('look'); go.dataset.k = sel; go.dataset.kind = 'pano'; }
    else if (r.foto) { go.textContent = T('photo'); go.dataset.k = sel; go.dataset.kind = 'photo'; }
    else go.hidden = true;
  }
  function rail() {
    $('mrail').innerHTML = Object.keys(R).filter(k => R[k].foto).map(k => {
      const r = R[k];
      return `<button type="button" data-${r.turn ? 'pano' : 'room'}="${k}"><img src="a/d/${r.foto}.webp" alt="${NM(r)}" loading="lazy"><b>${NM(r)}</b><span>${r.turn ? T('deg') : T('ph')}</span></button>`;
    }).join('');
  }
  function texts() {
    document.querySelectorAll('#mob [data-m]').forEach(el => { const v = TX[N.lang][el.dataset.m]; if (v) el.textContent = v; });
    document.querySelectorAll('.mlang button').forEach(b => b.classList.toggle('on', b.dataset.ml === N.lang));
    pins(); card(); rail();
  }
  function photoOf(k) { const r = R[k]; N.openPhoto(r.foto, `NAGA KIRI · ${T('room').toUpperCase()} ${String(r.n).padStart(2, '0')}`, NM(r), N.lang === 'fr' ? r.det[1] : r.det[0]); }

  $('mob').addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    if (b.dataset.ml) { N.setLang(b.dataset.ml); texts(); return; }
    if (b.classList.contains('mpin')) { sel = b.dataset.k; pins(); card(); return; }
    if (b.id === 'mcgo') { if (b.dataset.kind === 'pano') N.openTurn(b.dataset.k); else photoOf(b.dataset.k); return; }
    if (b.dataset.pano) { N.openTurn(b.dataset.pano); return; }
    if (b.dataset.room) { photoOf(b.dataset.room); return; }
    if (b.dataset.photo) { N.openPhoto(b.dataset.photo, 'NAGA KIRI', T('arrT'), T('arrD')); return; }
  });
  texts();
  // the panorama of the living room is the first thing people open: fetch it early
  if (matchMedia('(orientation:portrait) and (pointer:coarse)').matches) N.preload('pano_salon');
})();
