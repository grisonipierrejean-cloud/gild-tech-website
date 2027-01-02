/* GILD-TECH · from 3D file to photo.
   1. Pictures below the first screen load when they come near (after the first screen has loaded).
   2. Each pair is a before/after: drag anywhere on it (mouse, finger, pen), or Tab to it and use the arrow keys.
      A vertical swipe still scrolls the page (touch-action: pan-y); a horizontal one moves the line.
   3. The pool pair: "Blue hour / Day" switches the photo to its day version (loaded on first use).
   4. Once, when the pool pair is in view, the line sweeps to show it can be moved (not with reduced motion). */
(function () {
  'use strict';
  window.__gt = 1;
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1 · pictures below the first screen */
  function near() {
    var els = [].slice.call(d.querySelectorAll('[data-defer]'));
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('near'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('near'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px 150px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }
  if (d.readyState === 'complete') near(); else window.addEventListener('load', near);

  /* 2 · the before/after */
  function Cmp(el) {
    var range = el.querySelector('.cmp-range');
    var x = 50, drag = null, raf = 0;
    this.el = el;
    var self = this;

    function set(v) {
      x = Math.max(0, Math.min(100, v));
      el.style.setProperty('--x', x.toFixed(2) + '%');
      el.style.setProperty('--xn', (x / 100).toFixed(4));
      var r = Math.round(x);
      if (+range.value !== r) range.value = r;
      range.setAttribute('aria-valuetext', r + '% 3D file, ' + (100 - r) + '% photo');
    }
    function at(e) {
      var b = el.getBoundingClientRect();
      return (e.clientX - b.left) / b.width * 100;
    }
    function stop() { self.touched = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    this.stop = stop;

    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      stop();
      drag = { id: e.pointerId, touch: e.pointerType === 'touch', x0: e.clientX, y0: e.clientY, on: e.pointerType !== 'touch' };
      if (drag.on) { e.preventDefault(); set(at(e)); el.classList.add('dragging'); }
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.on) {
        var dx = Math.abs(e.clientX - drag.x0), dy = Math.abs(e.clientY - drag.y0);
        if (dx > 6 && dx > dy) { drag.on = true; el.classList.add('dragging'); } else return;
      }
      set(at(e));
    });
    function end(e) {
      if (!drag || e.pointerId !== drag.id) return;
      /* a tap with the finger puts the line where it landed */
      if (e.type === 'pointerup' && drag.touch && !drag.on &&
          Math.abs(e.clientX - drag.x0) < 10 && Math.abs(e.clientY - drag.y0) < 10) set(at(e));
      drag = null;
      el.classList.remove('dragging');
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });

    range.addEventListener('keydown', function (e) {
      var k = e.key, s = e.shiftKey ? 10 : 5, v = null;
      if (k === 'ArrowLeft' || k === 'ArrowDown') v = x - s;
      else if (k === 'ArrowRight' || k === 'ArrowUp') v = x + s;
      else if (k === 'PageDown') v = x - 20;
      else if (k === 'PageUp') v = x + 20;
      else if (k === 'Home') v = 0;
      else if (k === 'End') v = 100;
      if (v !== null) { e.preventDefault(); stop(); set(v); }
    });
    /* screen readers on phones change the value without keys */
    range.addEventListener('input', function () { stop(); set(+range.value); });

    /* 4 · one sweep, 50 > 78 > 22 > 50, eased at both ends */
    this.sweep = function () {
      if (reduce || self.touched) return;
      var t0 = 0, D = 2600;
      function f(t) {
        if (self.touched) return;
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / D);
        var q = (1 - Math.cos(Math.PI * p)) / 2;
        set(50 + 28 * Math.sin(2 * Math.PI * q));
        raf = p < 1 ? requestAnimationFrame(f) : 0;
      }
      raf = requestAnimationFrame(f);
    };
    set(50);
  }

  var cmps = [].slice.call(d.querySelectorAll('.cmp')).map(function (el) { return new Cmp(el); });

  /* the sweep waits for both pictures, then for the pair to be well in view */
  var first = cmps[0];
  if (first && first.el.hasAttribute('data-intro') && !reduce && 'IntersectionObserver' in window) {
    var imgs = [].slice.call(first.el.querySelectorAll('img'));
    var ready = Promise.all(imgs.map(function (im) {
      return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
    }));
    ready.then(function () {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) {
          io.disconnect();
          setTimeout(first.sweep, 500);
        }
      }, { threshold: 0.6 });
      io.observe(first.el);
    });
  }

  /* 3 · blue hour / day */
  [].slice.call(d.querySelectorAll('.switch')).forEach(function (sw) {
    var pair = sw.closest('.pair');
    var cmp = pair.querySelector('.cmp');
    var photo = cmp.querySelector('.cmp-after');
    var day = null;
    function load() {
      if (day) return day;
      day = d.createElement('img');
      day.className = 'cmp-day';
      day.alt = '';
      day.setAttribute('aria-hidden', 'true');
      day.draggable = false;
      day.width = 1600; day.height = 900;
      day.decoding = 'async';
      day.sizes = photo.getAttribute('sizes');
      day.srcset = sw.getAttribute('data-day');
      day.src = sw.getAttribute('data-day-src');
      photo.insertAdjacentElement('afterend', day);
      return day;
    }
    sw.addEventListener('pointerenter', load);
    sw.addEventListener('focusin', load);
    sw.addEventListener('touchstart', load, { passive: true });
    [].slice.call(sw.querySelectorAll('button')).forEach(function (b) {
      b.addEventListener('click', function () {
        var isDay = b.getAttribute('data-light') === 'day';
        [].slice.call(sw.querySelectorAll('button')).forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        var img = load();
        function show() {
          pair.classList.toggle('is-day', isDay);
          img.alt = isDay ? sw.getAttribute('data-day-alt') : '';
          if (isDay) { img.removeAttribute('aria-hidden'); photo.setAttribute('aria-hidden', 'true'); }
          else { img.setAttribute('aria-hidden', 'true'); photo.removeAttribute('aria-hidden'); }
        }
        if (isDay && img.decode) img.decode().then(show, show); else show();
      });
    });
  });
})();
