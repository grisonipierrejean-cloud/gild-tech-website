/* loadguard.js: a real 0-100 loading number; if loading stops for 25 seconds, a card asks to reload. */
(function () {
  if (window.OmnyaLoad) return;
  var it = (document.documentElement.lang || '').slice(0, 2) === 'it';
  var S = it
    ? { t: 'Il 3D non si è caricato', p: 'La connessione si è fermata a metà. Ricarica la pagina e riparte da capo.', b: 'Ricarica la pagina' }
    : { t: 'The 3D didn’t load', p: 'The connection stopped halfway. Reload the page and it starts again.', b: 'Reload the page' };
  var STALL = 25000;
  var finished = false, failed = false, last = '', since = Date.now(), timer = 0;

  function card() {
    if (failed || finished) return;
    failed = true;
    clearInterval(timer);
    var st = document.createElement('style');
    st.textContent =
      '.olg{position:fixed;inset:0;z-index:2147483002;display:grid;place-items:center;padding:20px;background:rgba(8,10,14,.5);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;animation:olgin .4s ease both}' +
      '@keyframes olgin{from{opacity:0}}' +
      '.olg div{width:min(360px,100%);padding:24px 22px 20px;border-radius:26px;color:#fff;text-align:center;background:rgba(18,24,32,.55);-webkit-backdrop-filter:blur(28px) saturate(180%);backdrop-filter:blur(28px) saturate(180%);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.45),inset 0 1px 1px rgba(255,255,255,.3),0 18px 44px -18px rgba(0,0,0,.55)}' +
      '.olg b{display:block;font-size:22px;font-weight:600;letter-spacing:-.02em;line-height:1.15;text-wrap:balance}' +
      '.olg p{margin:10px 0 0;font-size:15px;line-height:1.4;color:rgba(255,255,255,.82);text-wrap:pretty}' +
      '.olg button{margin-top:18px;width:100%;min-height:46px;border:0;border-radius:999px;background:#0a84ff;color:#fff;font-family:inherit;font-size:16px;font-weight:600;line-height:1;letter-spacing:-.01em;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '.olg button:active{transform:scale(.97)}';
    document.head.appendChild(st);
    var l = document.getElementById('loader');
    if (l) l.style.display = 'none';
    var box = document.createElement('div');
    box.className = 'olg';
    box.setAttribute('role', 'alertdialog');
    box.innerHTML = '<div><b>' + S.t + '</b><p>' + S.p + '</p><button type="button">' + S.b + '</button></div>';
    box.querySelector('button').addEventListener('click', function () { location.reload(); });
    document.body.appendChild(box);
  }

  // ---- videos the phone refused to start: they start on the first tap ----
  var MP = HTMLMediaElement.prototype, play0 = MP.play, pause0 = MP.pause, okV = new WeakSet(), vids = new Set();
  var nudging = false, blocked = false, hint = null;
  MP.play = function () {
    var v = this; vids.add(v); v.__lp = Date.now();
    var pr = play0.apply(v, arguments);
    if (pr && pr.then && !nudging) pr.then(function () { okV.add(v); v.__want = false; }, function (e) { if (e && e.name === 'NotAllowedError') { v.__want = true; refuse(); } });
    return pr;
  };
  MP.pause = function () { this.__want = false; return pause0.apply(this, arguments); };
  function refuse() { if (blocked) return; blocked = true; showHint(); }
  function showHint() {
    if (!blocked || hint || !document.body || !(finished || document.body.dataset.pronto === '1')) return;
    var st = document.createElement('style');
    st.textContent = '.olt{position:fixed;left:50%;bottom:max(28px,env(safe-area-inset-bottom));z-index:2147483001;transform:translateX(-50%);padding:12px 20px;border-radius:999px;color:#fff;font:600 15px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;letter-spacing:-.01em;white-space:nowrap;pointer-events:none;background:rgba(18,24,32,.5);-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);box-shadow:inset 0 0 0 .5px rgba(255,255,255,.45),0 12px 30px -12px rgba(0,0,0,.5);animation:oltin .5s ease both,oltp 2.4s ease-in-out .5s infinite}' +
      '@keyframes oltin{from{opacity:0;transform:translate(-50%,8px)}}@keyframes oltp{50%{opacity:.72}}';
    document.head.appendChild(st);
    hint = document.createElement('div'); hint.className = 'olt'; hint.setAttribute('role', 'status');
    hint.textContent = it ? 'Tocca per iniziare' : 'Tap to start';
    document.body.appendChild(hint);
  }
  var poll = setInterval(function () { if (hint || unlocked) return clearInterval(poll); showHint(); }, 400);
  var unlocked = false;
  function unlock() {
    if (!blocked && unlocked) return;
    document.querySelectorAll('video').forEach(function (v) { vids.add(v); });
    var t0 = Date.now(), left = 0;
    vids.forEach(function (v) {
      if (okV.has(v)) return;
      left++;
      // 9/12: a video the page is starting right now (play() called, not paused) is never paused back here. A quick click
      // (a trackpad tap: down and up in a few ms) came before its play() had finished and the flight froze on its first frame.
      var want = v.__want || (v.__lp && !v.paused), at = v.currentTime;
      nudging = true; var pr; try { pr = play0.call(v); } catch (e) {} nudging = false;
      if (pr && pr.then) pr.then(function () { okV.add(v); v.__want = false; if (!want && !(v.__lp > t0)) { pause0.call(v); try { v.currentTime = at; } catch (e) {} } }, function () {});
    });
    if (blocked) { unlocked = true; if (hint) { hint.style.transition = 'opacity .3s'; hint.style.opacity = '0'; setTimeout(function () { hint && hint.remove(); }, 320); } }
  }
  ['touchend', 'pointerup', 'click', 'keydown'].forEach(function (e) { addEventListener(e, unlock, { capture: true, passive: true }); });

  window.OmnyaLoad = {
    watch: function () {
      clearInterval(timer);
      since = Date.now();
      timer = setInterval(function () {
        if (finished) return clearInterval(timer);
        var p = document.getElementById('pct');
        var now = p ? p.textContent : '';
        if (now !== last) { last = now; since = Date.now(); return; }
        if (Date.now() - since > STALL) card();
      }, 1000);
    },
    done: function () { finished = true; clearInterval(timer); showHint(); },
    fail: card,
    get blocked() { return blocked; },
    // resolves when the video can show its first frame, or as soon as the phone refuses to start it
    // (then it starts on the first tap). Never waits more than 6 s once called.
    ready: function (v) {
      return new Promise(function (res) {
        var ok = false;
        var go = function () { if (ok) return; ok = true; res(); };
        if (v.readyState >= 2) return go();
        ['loadeddata', 'canplay', 'playing'].forEach(function (e) { v.addEventListener(e, go, { once: true }); });
        var meta = function () { if (v.readyState >= 1) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); setTimeout(go, 1500); } };
        // iPhone: only the metadata comes unless the video plays; a muted instant of play makes it decode
        var nudge = function () {
          if (ok) return;
          v.muted = true; vids.add(v);
          nudging = true; var p; try { p = play0.call(v); } catch (e) {} nudging = false;
          if (p && p.then) p.then(function () { okV.add(v); pause0.call(v); try { v.currentTime = 0; } catch (e) {} go(); }).catch(function (e) { if (e && e.name === 'NotAllowedError') { refuse(); meta(); } });
          else meta();
        };
        v.addEventListener('loadedmetadata', function () { setTimeout(nudge, 300); }, { once: true });
        setTimeout(nudge, 2500);
        setTimeout(go, 6000);
        v.addEventListener('error', function () { card(); }, { once: true });
      });
    },
  };
})();
