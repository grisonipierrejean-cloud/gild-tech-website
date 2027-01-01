"""Naga Kiri v2 (cinema) tests. Usage: python3 test_v2.py
iPhone 390x844 (isMobile, hasTouch, 4G 9 Mb/s 170 ms) and 1440x900, EN and FR.
Captures in /home/claude/sitetest/v2/."""
import json, os, sys, statistics, urllib.parse
sys.path.insert(0, '/home/claude/lot2/tests')
from nkfonts import setup, IPHONE, DESKTOP
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:8879/naga-kiri-7ca3a59e/'
SHOTS = '/home/claude/sitetest/v2'
os.makedirs(SHOTS, exist_ok=True)
FAILS = []
def check(cond, msg):
    print(('  ok   ' if cond else '  FAIL ') + msg)
    if not cond: FAILS.append(msg)

def net4g(pg):
    cdp = pg.context.new_cdp_session(pg)
    cdp.send('Network.enable')
    cdp.send('Network.emulateNetworkConditions', {'offline': False, 'latency': 170,
             'downloadThroughput': 9_000_000 / 8, 'uploadThroughput': 3_000_000 / 8})
    return cdp

PROBE = """
(() => {
  window.__m = { fcp: null, lcp: null, vplay: null, von: null };
  new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') __m.fcp = e.startTime; }).observe({ type: 'paint', buffered: true });
  new PerformanceObserver(l => { const e = l.getEntries(); __m.lcp = e[e.length - 1].startTime; __m.lcpEl = (e[e.length - 1].element || {}).className || ''; }).observe({ type: 'largest-contentful-paint', buffered: true });
  document.addEventListener('playing', e => { if (e.target.classList && e.target.classList.contains('hero-vid') && __m.vplay == null) __m.vplay = performance.now(); }, true);
  const mo = new MutationObserver(() => { const v = document.querySelector('.hero-vid'); if (v && v.classList.contains('on') && __m.von == null) __m.von = performance.now(); });
  document.addEventListener('DOMContentLoaded', () => mo.observe(document.querySelector('.hero-vid'), { attributes: true }));
})();
"""

LOWPOWER = """
(() => {  // iPhone low power mode: no autoplay, play() refused
  const P = HTMLMediaElement.prototype;
  P.play = function () { return Promise.reject(new DOMException('refused', 'NotAllowedError')); };
  Object.defineProperty(P, 'autoplay', { get() { return false; }, set(v) {}, configurable: true });
})();
"""

def lum(c):
    c = [x / 255 for x in c]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)

def text_contrast(pg, sel, tag):
    """Contrast of light text over a picture: the text is made transparent, the area behind it is captured,
    and its 95th-percentile brightest pixel is compared with the text colour (worst case)."""
    from PIL import Image
    import io
    res = []
    for i in range(pg.locator(sel).count()):
        loc = pg.locator(sel).nth(i)
        if not loc.is_visible(): continue
        info = pg.evaluate("""el => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
            return { color: cs.color, size: parseFloat(cs.fontSize), weight: +cs.fontWeight, x: r.x, y: r.y, w: r.width, h: r.height,
                     op: +cs.opacity }; }""", loc.element_handle())
        if info['w'] < 2 or info['h'] < 2 or info['y'] > pg.viewport_size['height'] or info['y'] + info['h'] < 0: continue
        col = [int(float(v)) for v in info['color'][info['color'].index('(') + 1:-1].split(',')[:3]]
        pg.evaluate("el => { el.dataset.oc = el.style.color; el.style.setProperty('color', 'transparent', 'important'); el.querySelectorAll('*').forEach(c => c.style.setProperty('color', 'transparent', 'important')); }", loc.element_handle())
        vp = pg.viewport_size
        x0, y0 = max(0, info['x']), max(0, info['y'])
        x1, y1 = min(vp['width'], info['x'] + info['w']), min(vp['height'], info['y'] + info['h'])
        png = pg.screenshot(clip={'x': x0, 'y': y0, 'width': x1 - x0, 'height': y1 - y0}, animations='disabled')
        pg.evaluate("el => { el.style.color = el.dataset.oc; el.querySelectorAll('*').forEach(c => c.style.removeProperty('color')); }", loc.element_handle())
        im = Image.open(io.BytesIO(png)).convert('RGB')
        px = sorted(im.getdata(), key=lum)
        bright = px[int(len(px) * 0.95) - 1] if len(px) > 20 else px[-1]
        large = info['size'] >= 24 or (info['size'] >= 18.66 and info['weight'] >= 700)
        need = 3 if large else 4.5
        r = ratio(col, bright)
        res.append((tag + ' ' + sel + f'[{i}]', round(r, 2), need))
    return res

def wa_text(href):
    q = urllib.parse.urlparse(href)
    return q.netloc + q.path, urllib.parse.parse_qs(q.query).get('text', [''])[0]

def overflow(pg):
    return pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')

def scroll_to(pg, y, wait=400):
    pg.evaluate(f"window.scrollTo({{top: {int(y)}, behavior: 'instant'}})"); pg.wait_for_timeout(wait)

def roof_y(pg, f):
    return pg.evaluate(f"(() => {{ const r = document.getElementById('tour'); return r.getBoundingClientRect().top + scrollY + (r.offsetHeight - innerHeight) * {f}; }})()")

def small_targets(pg):
    return pg.evaluate("""() => [...document.querySelectorAll('a[href], button, [role=button], input')].filter(e => {
        const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        if (!r.width || cs.visibility === 'hidden' || e.closest('[hidden]') || e.closest('dialog:not([open])')) return false;
        if (e.matches('.room-open')) return false;  // covers the whole room; its visible mark is checked apart
        const t = e.closest('label') ? e.closest('label').getBoundingClientRect() : r;
        return Math.min(r.width, t.width) < 44 || Math.max(r.height, t.height) < 44; })
        .map(e => (e.className.baseVal ?? e.className) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height))""")

# ---------------------------------------------------------------------------------------------------------------
with sync_playwright() as p:
    b = p.chromium.launch()

    # ---------- 1 · 4G cold loads (phone and computer), 3 runs each ----------
    print('\n== 4G cold load (9 Mb/s down, 170 ms; fonts host + 4 round trips for the Google CSS)')
    PERF = {}
    for dname, opts in (('mobile', IPHONE), ('desktop', DESKTOP)):
        runs = []
        for k in range(3):
            ctx = b.new_context(locale='en-US', **opts); setup(ctx, delay_css=0.68, delay_font=0.25)
            pg = ctx.new_page(); pg.add_init_script(PROBE); net4g(pg)
            pg.goto(BASE, wait_until='commit')
            pg.wait_for_function('window.__m && __m.von != null', timeout=30000)
            pg.wait_for_timeout(500)
            m = pg.evaluate('__m')
            tx = pg.evaluate("""() => { const nav = performance.getEntriesByType('navigation')[0];
                const po = performance.getEntriesByType('resource').find(r => /k1-[vh]\.webp/.test(r.name));
                let first = 0; performance.getEntriesByType('resource').forEach(r => { if (r.startTime < __m.lcp) first += r.transferSize || r.encodedBodySize || 0; });
                return { first: first + (nav.transferSize || nav.encodedBodySize), load: nav.loadEventEnd, poster: po ? po.responseEnd : -1 }; }""")
            runs.append({**m, **tx})
            if k == 0:
                # frames of the home film playing, on this throttled phone/computer
                for i, t in enumerate((0, 1500, 3000, 4500)):
                    if t: pg.wait_for_timeout(1500)
                    pg.screenshot(path=f'{SHOTS}/hero-film-{dname}-{i}.png')
            ctx.close()
        med = {k: statistics.median([r[k] for r in runs]) for k in ('fcp', 'lcp', 'vplay', 'von', 'load', 'first', 'poster')}
        PERF[dname] = med
        print(f"  {dname}: FCP {med['fcp']:.0f} ms · LCP {med['lcp']:.0f} ms ({runs[0]['lcpEl']}) · poster in {med['poster']:.0f} ms · load {med['load']:.0f} ms · "
              f"film playing {med['vplay']:.0f} ms, shown {med['von']:.0f} ms · bytes before LCP {med['first']/1024:.0f} KB")
        check(max(med['lcp'], med['poster']) < 2000, f'{dname}: first screen (LCP) under 2 s on 4G ({med["lcp"]:.0f} ms)')
        check(med['vplay'] > med['lcp'], f'{dname}: the film starts after the first screen, never before')

    # ---------- 2 · full run: phone and computer, EN and FR ----------
    DEVICES = [('mobile', IPHONE), ('desktop', DESKTOP)]
    for dname, opts in DEVICES:
        for lang in ('en', 'fr'):
            print(f'\n== {dname} · {lang}')
            ctx = b.new_context(locale='en-US', **opts); setup(ctx)
            pg = ctx.new_page()
            errs, cons, ext = [], [], []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: cons.append(m.text) if m.type == 'error' else None)
            pg.on('request', lambda r: ext.append(r.url) if not r.url.startswith(('http://127.0.0.1', 'data:', 'blob:', 'https://fonts.g', 'about:')) else None)
            if dname == 'mobile': net4g(pg)
            pg.goto(BASE, wait_until='load')
            if lang == 'fr':
                pg.click('.lang button[data-lang="fr"]'); pg.wait_for_timeout(200)
                check(pg.evaluate('document.documentElement.lang') == 'fr', 'html lang = fr after click')
                pg.reload(wait_until='load')
                check(pg.evaluate('document.documentElement.lang') == 'fr', 'French kept after reload')
            check(pg.get_attribute('meta[name=robots]', 'content') == 'noindex, nofollow', 'meta robots noindex, nofollow')
            check(pg.evaluate("document.documentElement.classList.contains('rise') && document.documentElement.classList.contains('scrub')"), 'motion classes on (rise, scrub)')
            if lang == 'en':
                pg.wait_for_timeout(3500)
                got = pg.evaluate("performance.getEntriesByType('resource').map(r => r.name.split('/').pop())")
                heavy = [g for g in got if g.startswith(('pool', 'living', 'suite'))]
                check(not heavy, f'nothing heavy below loaded before the visitor scrolls {heavy}')
                print('  info loaded without scrolling:', sorted(set(g.split('?')[0] for g in got)))

            # home film
            pg.wait_for_function("document.querySelector('.hero-vid').classList.contains('on')", timeout=30000)
            t1 = pg.evaluate("document.querySelector('.hero-vid').currentTime"); pg.wait_for_timeout(1200)
            t2 = pg.evaluate("document.querySelector('.hero-vid').currentTime")
            v = pg.evaluate("(v => ({src: v.currentSrc.split('/').pop(), muted: v.muted, inline: v.playsInline, loop: v.loop, auto: v.autoplay, poster: v.poster.split('/').pop(), still: document.querySelector('.hero-still').currentSrc.split('/').pop(), w: v.videoWidth, h: v.videoHeight}))(document.querySelector('.hero-vid'))")
            want = 'hero-v.mp4' if dname == 'mobile' else 'hero-h2.mp4'
            check(v['src'] == want and v['muted'] and v['inline'] and not v['loop'], f'home film {v["src"]} {v["w"]}x{v["h"]}, muted, playsinline, plays once (lands on the gate)')
            check(v['poster'] == v['still'] and v['still'] == ('drone-v-0.webp' if dname == 'mobile' else 'drone-h-0.webp'), f'poster = still = first frame ({v["poster"]})')
            check(t2 > t1, f'home film plays ({t1:.2f} s -> {t2:.2f} s)')
            check(pg.is_visible('.vid-toggle'), 'pause button shown once the film plays')
            pg.click('.vid-toggle'); pg.wait_for_timeout(400)
            ta = pg.evaluate("document.querySelector('.hero-vid').currentTime"); pg.wait_for_timeout(600)
            tb = pg.evaluate("document.querySelector('.hero-vid').currentTime")
            check(ta == tb and pg.get_attribute('.vid-toggle', 'aria-label') == ('Play the video' if lang == 'en' else 'Lire la vidéo'), 'pause button stops the film, label switches')
            pg.click('.vid-toggle'); pg.wait_for_timeout(600)
            check(not pg.evaluate("document.querySelector('.hero-vid').paused"), 'and starts it again')
            # caption follows the camera: street at the start, from above at the top
            pg.evaluate("(v => { v.pause(); v.currentTime = 0.1; })(document.querySelector('.hero-vid'))"); pg.wait_for_timeout(500)
            pg.evaluate("document.querySelector('.hero-vid').play()"); pg.wait_for_timeout(250)
            c0 = pg.inner_text('.hero-cap')
            n = 46 if dname == 'mobile' else 50
            pg.evaluate(f"(v => {{ v.currentTime = {(12 + n + 6) / 24}; }})(document.querySelector('.hero-vid'))"); pg.wait_for_timeout(500)
            c1 = pg.inner_text('.hero-cap')
            check(c0.upper() == c1.upper() == ('VILLA 15 · THE GATE' if lang == 'en' else 'VILLA 15 · LE PORTAIL'), f'caption: street side all along the short loop: {c0} / {c1}')
            # title curtain finished: plain text, visible
            pg.wait_for_timeout(1200)
            h1 = pg.evaluate("(h => ({vis: getComputedStyle(h).visibility, spans: h.querySelectorAll('.rw').length, txt: h.textContent}))(document.querySelector('.h1'))")
            check(h1['vis'] == 'visible' and h1['spans'] == 0, f'h1 risen and back to plain text: {h1["txt"]}')
            check('PISCINE' in h1['txt'].upper() if lang == 'fr' else 'OWN POOL' in h1['txt'].upper(), 'h1 in the right language')
            check(not pg.is_visible('.hero .daynight'), 'no day / blue hour slider on the home film')
            ov = overflow(pg); check(ov <= 0, f'no horizontal overflow at load ({ov}px)')
            small = small_targets(pg); check(not small, f'touch targets >= 44px on the home screen {small}')
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-01-home.png')
            # contrast of the words laid on the film (street frame and top frame)
            CR = []
            pg.evaluate("(v => { v.pause(); v.currentTime = 0; })(document.querySelector('.hero-vid'))"); pg.wait_for_timeout(500)
            for s in ('.h1', '.hero-cap', '.stat dt', '.stat dd', '.brand', '.lang button'):
                CR += text_contrast(pg, s, 'street')
            pg.evaluate(f"(v => {{ v.currentTime = {(12 + n + 6) / 24}; }})(document.querySelector('.hero-vid'))"); pg.wait_for_timeout(500)
            for s in ('.h1', '.hero-cap', '.stat dt', '.stat dd', '.brand', '.lang button'):
                CR += text_contrast(pg, s, 'top')
            pg.evaluate("document.querySelector('.hero-vid').play()")

            # explore -> 3D tour full screen, back to the same place
            scroll_to(pg, 0)
            pg.click('.btn-explore'); pg.wait_for_timeout(300)
            check(pg.evaluate("document.getElementById('t3d').open"), 'Explore opens the 3D tour over the page')
            check(pg.evaluate("document.activeElement.classList.contains('t3d-close')"), 'focus on the close button')
            cb = pg.locator('.t3d-close').bounding_box(); check(cb['width'] >= 44 and cb['height'] >= 44, f"close button {cb['width']:.0f}x{cb['height']:.0f}")
            check(pg.evaluate("document.querySelector('.hero-vid').paused"), 'home film paused under the tour')
            pg.wait_for_function("(f => f && f.classList.contains('on'))(document.querySelector('#t3d iframe'))", timeout=30000)
            fr = pg.frame_locator('#t3d iframe')
            frame = [f for f in pg.frames if 'visite-naga-kiri' in f.url][0]
            pg.wait_for_function("(() => { try { const w = document.querySelector('#t3d iframe').contentWindow; return w.__naga && w.__naga.lang === document.documentElement.lang; } catch (e) { return false; } })()", timeout=15000)
            tl = frame.evaluate('window.__naga.lang')
            check(tl == lang, f'the tour speaks the page language ({tl})')
            ifr = pg.evaluate("(f => { const r = f.getBoundingClientRect(); return [r.width, r.height, innerWidth, innerHeight]; })(document.querySelector('#t3d iframe'))")
            check(abs(ifr[0] - ifr[2]) < 1 and ifr[1] >= ifr[3] - 60 - 1, f'tour fills the screen under a 56 px bar ({ifr})')
            pg.wait_for_timeout(2500)
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-02-tour-open.png')
            pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
            check(not pg.evaluate("document.getElementById('t3d').open") and pg.locator('#t3d iframe').count() == 0, 'Escape closes it (iframe removed)')
            check(pg.evaluate("document.activeElement.classList.contains('btn-explore')"), 'focus back on Explore')
            check(not pg.evaluate("history.state && history.state.nk3d"), 'history step taken back')

            # from the roof, at the end of the scroll: open, Escape from inside the tour, same place
            pg.evaluate("document.getElementById('tour').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(300)
            scroll_to(pg, roof_y(pg, 1.0), 900)
            y0 = pg.evaluate('scrollY')
            check(pg.evaluate("document.querySelector('.roof-cta').classList.contains('on')"), 'roof: the tour button is there at the end of the lift')
            pg.click('.tour-open'); pg.wait_for_timeout(300)
            pg.wait_for_function("(f => f && f.classList.contains('on'))(document.querySelector('#t3d iframe'))", timeout=30000)
            pg.wait_for_function("(() => { try { return !!document.querySelector('#t3d iframe').contentWindow.__naga; } catch (e) { return false; } })()", timeout=15000)
            pg.wait_for_timeout(400)
            pg.evaluate("document.querySelector('#t3d iframe').focus()"); pg.wait_for_timeout(100)
            pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
            y1 = pg.evaluate('scrollY')
            check(not pg.evaluate("document.getElementById('t3d').open"), 'Escape pressed inside the tour closes it')
            check(abs(y1 - y0) < 2, f'back to the same place ({y0:.0f} -> {y1:.0f})')
            check(pg.evaluate("document.activeElement.classList.contains('tour-open')"), 'focus back on the tour button')
            # the phone's back gesture closes it too
            pg.click('.tour-open'); pg.wait_for_timeout(600)
            pg.go_back(); pg.wait_for_timeout(600)
            check(not pg.evaluate("document.getElementById('t3d').open") and pg.url.startswith(BASE), f'browser Back closes the tour and stays on the page ({pg.url})')
            check(abs(pg.evaluate('scrollY') - y0) < 2, 'still at the same place after Back')
            check(pg.get_attribute('.tour-direct', 'href') == '/visite-naga-kiri-7ca3a59e/' and pg.get_attribute('.tour-direct', 'target') == '_blank', 'direct link to the tour page kept')
            r = pg.request.get(urllib.parse.urljoin(BASE, '/visite-naga-kiri-7ca3a59e/')); check(r.status == 200, f'tour page answers {r.status}')

            # roof lifted by the scroll: 0 %, 50 %, 100 %
            art = '.roof-art-v' if dname == 'mobile' else '.roof-art-h'
            scroll_to(pg, roof_y(pg, 0.0), 700)
            pg.wait_for_function(f"[...document.querySelectorAll('{art} img')].every(i => i.complete && i.naturalWidth > 0)", timeout=30000)
            other = '.roof-art-h' if dname == 'mobile' else '.roof-art-v'
            check(pg.evaluate(f"[...document.querySelectorAll('{other} img')].every(i => !i.complete || i.naturalWidth === 0)"), f'the other format of the roof is not downloaded ({other})')
            pg.evaluate('document.activeElement && document.activeElement.blur()')
            ST = f"""[...document.querySelectorAll('{art} .ra-p')].map(e => ({{o: +getComputedStyle(e).opacity, t: getComputedStyle(e).transform}}))"""
            for f, name in ((0.0, '0'), (0.5, '50'), (1.0, '100')):
                scroll_to(pg, roof_y(pg, f), 700)
                ps = pg.evaluate(ST); full = float(pg.evaluate(f"getComputedStyle(document.querySelector('{art} .ra-full')).opacity"))
                if name == '0': check(full == 1 and all(p['o'] == 1 and p['t'] in ('none', 'matrix(1, 0, 0, 1, 0, 0)') for p in ps), f'roof at 0 %: the roof photo whole, pieces in place {ps}')
                if name == '50': check(full == 0 and any(p['o'] == 0 for p in ps) and any(p['t'] not in ('none', 'matrix(1, 0, 0, 1, 0, 0)') for p in ps), f'roof at 50 %: pieces on their way {ps}')
                if name == '100': check(full == 0 and all(p['o'] == 0 for p in ps), f'roof at 100 %: roof gone, rooms seen whole {ps}')
                ln = pg.evaluate("[...document.querySelectorAll('.roof-lines li')].map(l => l.classList.contains('on'))")
                print('  info lines shown', ln, 'cta', pg.evaluate("document.querySelector('.roof-cta').classList.contains('on')"))
                pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-03-roof-{name}.png')
                for s in ('.roof-head .eyebrow', '.roof-head .h2', '.roof-lines li.on span', '.roof-cta.on .lede', '.roof-cta.on .tour-direct'):
                    CR += text_contrast(pg, s, f'roof{name}')
            # a fine scrub: every step of the finger moves the last piece (the big one)
            ts = []
            for k in range(12):
                scroll_to(pg, roof_y(pg, 0.30 + k * 0.02), 120)
                ts.append(pg.evaluate(f"(() => {{ const e = [...document.querySelectorAll('{art} .ra-p')].find(x => x.dataset.o === '2'); return new DOMMatrix(getComputedStyle(e).transform).m42; }})()"))
            check(all(abs(b2) > abs(a2) for a2, b2 in zip(ts, ts[1:])), f'scrub follows small steps {[round(x, 1) for x in ts]}')
            ov = overflow(pg); check(ov <= 0, f'no horizontal overflow in the roof ({ov}px)')

            # rooms full screen: order, zoom, name, day / blue hour, photo full screen
            names = pg.evaluate("[...document.querySelectorAll('.room')].map(r => r.dataset.room)")
            check(names == ['pool', 'living', 'suite'], f'rooms in order {names}')
            top = pg.evaluate("document.querySelector('.rooms').getBoundingClientRect().top + scrollY"); vh = pg.evaluate('innerHeight')
            for i, rn in enumerate(names):
                scroll_to(pg, top + i * vh, 1400)
                st = pg.evaluate(f"(r => ({{top: Math.round(r.getBoundingClientRect().top), z: getComputedStyle(r).getPropertyValue('--z'), name: r.querySelector('.room-name').textContent, vis: getComputedStyle(r.querySelector('.room-name')).visibility, dn: !r.querySelector('.daynight').hidden, h: Math.round(r.getBoundingClientRect().height)}}))(document.querySelectorAll('.room')[{i}])")
                check(abs(st['top']) <= 1 and st['h'] == vh, f'room {rn} fills the screen ({st["h"]}px) and holds {st["top"]} {vh}')
                check(st['vis'] == 'visible' and st['name'], f'room name: {st["name"]}')
                check(st['dn'], f'day / blue hour slider shown on {rn}')
                pg.wait_for_timeout(300)
                pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-04-room-{rn}.png')
                for s in ('.room-name', '.room-n', '.daynight .dn-end'):
                    CR += [c for c in text_contrast(pg, f".room[data-room='{rn}'] {s}", rn)]
                z1 = float(st['z'] or 1); scroll_to(pg, top + i * vh + vh * 0.5, 300)
                z2 = float(pg.evaluate(f"getComputedStyle(document.querySelectorAll('.room')[{i}]).getPropertyValue('--z')") or 1)
                check(1 <= z1 < z2 <= 1.0701, f'slow push-in on {rn} ({z1:.3f} -> {z2:.3f})')
                nm = pg.evaluate(f"(e => e.scrollWidth - e.clientWidth)(document.querySelectorAll('.room-name')[{i}])")
                check(nm <= 0, f'room name fits ({nm}px)')
            # day / blue hour on the living room: wipe to the middle, then all day with the keyboard
            scroll_to(pg, top + 1 * vh, 1000)
            pg.evaluate("(i => { i.value = 50; i.dispatchEvent(new Event('input', {bubbles: true})); })(document.querySelector('.room[data-room=living] .daynight input'))"); pg.wait_for_timeout(300)
            x = pg.evaluate("getComputedStyle(document.querySelector('.room[data-room=living] .room-media')).getPropertyValue('--x')")
            dl = pg.evaluate("(r => ({img: !r.querySelector('.day').hidden, src: r.querySelector('.day').currentSrc.split('/').pop(), line: !r.querySelector('.day-line').hidden, vt: r.querySelector('.daynight input').getAttribute('aria-valuetext')}))(document.querySelector('.room[data-room=living]'))")
            check(x.strip() == '50%' and dl['img'] and dl['line'] and dl['src'] == 'living-day.webp', f'wipe at 50 % ({dl})')
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-05-living-day-50.png')
            pg.focus('.room[data-room=living] .daynight input'); pg.keyboard.press('End'); pg.wait_for_timeout(200)
            check(pg.evaluate("document.querySelector('.room[data-room=living] .daynight input').value") == '100', 'keyboard: End shows all day')
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-05-living-day-100.png')
            pg.keyboard.press('Home'); pg.wait_for_timeout(200)
            # photo full screen
            yb = pg.evaluate('scrollY')
            pg.click(".room[data-room=living] .room-open", position={'x': 60, 'y': 300}); pg.wait_for_timeout(500)
            check(pg.evaluate("document.getElementById('lb').open"), 'tap on a room opens the photo full screen')
            cap = pg.inner_text('.lb-cap'); check(('2 / 3' in cap) and (('LIVING' in cap.upper()) or ('SÉJOUR' in cap.upper())), f'photo viewer on the living room: {cap}')
            fit = pg.evaluate("(i => { const r = i.getBoundingClientRect(); return [i.naturalWidth, i.naturalHeight, getComputedStyle(i).objectFit]; })(document.querySelectorAll('.lb-track img')[1])")
            check(fit[2] == 'contain', f'whole photo shown (object-fit {fit[2]})')
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-06-photo-full.png')
            if dname == 'mobile':
                bx = pg.locator('.lb-track').bounding_box(); cdp = ctx.new_cdp_session(pg)
                xx, yy = int(bx['width'] * 0.8), int(bx['height'] / 2)
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': xx, 'y': yy}]})
                for k in range(1, 15):
                    cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': xx - k * 20, 'y': yy}]}); pg.wait_for_timeout(16)
                cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); pg.wait_for_timeout(900)
            else:
                pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(900)
            cap = pg.inner_text('.lb-cap'); check('3 / 3' in cap, f'swipe / arrow to the next photo: {cap}')
            pg.keyboard.press('Escape'); pg.wait_for_timeout(400)
            check(not pg.evaluate("document.getElementById('lb').open") and abs(pg.evaluate('scrollY') - yb) < 2, 'Escape closes the photo, same place')

            # sticky bar (phone), WhatsApp prefill
            if dname == 'mobile':
                check(pg.evaluate("document.getElementById('waBar').classList.contains('show')"), 'sticky WhatsApp shown in the rooms')
                pg.evaluate("document.getElementById('contact').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(500)
                check(not pg.is_visible('#waBar .btn'), 'sticky WhatsApp hidden at the contact block')
            h, t = wa_text(pg.get_attribute('.contact [data-wa=contact]', 'href'))
            check(h == 'wa.me/61413330087' and 'villa 15' in t, f'WhatsApp prefill: {t}')

            # price, developer, contact, footer
            pg.evaluate("document.getElementById('price').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(900)
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-07-price.png')
            pg.evaluate("document.getElementById('contact').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(1400)
            ch = pg.evaluate("(h => ({vis: getComputedStyle(h).visibility, spans: h.querySelectorAll('.rw').length, t: h.textContent}))(document.getElementById('h-contact'))")
            check(ch['vis'] == 'visible' and ch['spans'] == 0, f'contact title risen: {ch["t"]}')
            pg.screenshot(path=f'{SHOTS}/{dname}-{lang}-08-contact.png')
            small = small_targets(pg); check(not small, f'touch targets >= 44px after the scroll {small}')
            ov = overflow(pg); check(ov <= 0, f'no horizontal overflow at the end ({ov}px)')

            # contrast report
            bad = [c for c in CR if c[1] < c[2]]
            print('  info contrast checked on', len(CR), 'text boxes over pictures; lowest', sorted(CR, key=lambda c: c[1] / c[2])[:3])
            check(not bad, f'contrast over pictures {bad}')
            check(not errs, f'no JS errors {errs}')
            check(not cons, f'no console errors {cons}')
            check(not ext, f'no third-party requests {ext}')
            ctx.close()

    # ---------- 3 · flat colours: contrast of every text colour on its ground ----------
    print('\n== flat colour pairs')
    def hx(s): s = s.lstrip('#'); return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
    for fg, bg, what in (('#ECE7DE', '#0E0D0B', 'text on dark'), ('#B9B1A4', '#0E0D0B', 'secondary on dark'), ('#A39B8F', '#0E0D0B', 'footer on dark'),
                         ('#CFC8BC', '#0E0D0B', 'lede on dark'), ('#17150F', '#ECE7DE', 'ink on beige'), ('#4F4A42', '#ECE7DE', 'grey on beige'),
                         ('#5A554C', '#ECE7DE', 'source on beige'), ('#3A362F', '#ECE7DE', 'terms on beige'), ('#0E0D0B', '#ECE7DE', 'button text')):
        r = ratio(hx(fg), hx(bg)); check(r >= 4.5, f'{what} {fg} on {bg}: {r:.2f}:1')

    # ---------- 4 · reduced motion ----------
    print('\n== reduced motion (phone)')
    ctx = b.new_context(reduced_motion='reduce', **IPHONE); setup(ctx)
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE, wait_until='networkidle'); pg.wait_for_timeout(1500)
    cls = pg.evaluate('document.documentElement.className')
    check('rise' not in cls and 'scrub' not in cls and 'rv' not in cls, f'no motion classes ({cls})')
    check(pg.evaluate("!document.querySelector('.hero-vid').getAttribute('src') && !document.querySelector('.hero-vid').currentSrc"), 'no home film loaded, the still stays')
    check(pg.evaluate("getComputedStyle(document.querySelector('.h1')).visibility") == 'visible', 'title visible at once')
    rh = pg.evaluate("[document.getElementById('tour').offsetHeight, innerHeight]")
    check(rh[0] <= rh[1] + 1, f'roof: no tall scroll stage ({rh})')
    pg.evaluate("document.getElementById('tour').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(800)
    st = pg.evaluate("({b: getComputedStyle(document.querySelector('.roof-art-v .ra-base')).display, a: [...document.querySelectorAll('.ra-full,.ra-p,.ra-ps')].every(e => getComputedStyle(e).display === 'none'), l: [...document.querySelectorAll('.roof-lines li > span')].map(s => getComputedStyle(s).transform), c: getComputedStyle(document.querySelector('.roof-cta')).opacity})")
    check(st['b'] == 'block' and st['a'], 'roof: the photo with the roof lifted, no moving pieces')
    check(all(t == 'none' for t in st['l']) and st['c'] == '1', 'roof: lines and tour button shown')
    pg.screenshot(path=f'{SHOTS}/reduced-mobile-roof.png')
    top = pg.evaluate("document.querySelector('.rooms').getBoundingClientRect().top + scrollY")
    scroll_to(pg, top + 400, 500)
    check(pg.evaluate("getComputedStyle(document.querySelector('.room')).getPropertyValue('--z')") in ('', None), 'rooms: no push-in')
    check(pg.evaluate("getComputedStyle(document.documentElement).scrollBehavior") == 'auto', 'no smooth scroll')
    check(not errs, f'no JS errors {errs}')
    ctx.close()

    # ---------- 5 · iPhone low power mode: the films are refused ----------
    print('\n== low power mode (play refused)')
    ctx = b.new_context(**IPHONE); setup(ctx)
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); pg.add_init_script(LOWPOWER)
    pg.goto(BASE, wait_until='networkidle'); pg.wait_for_timeout(3000)
    hv = pg.evaluate("(v => ({on: v.classList.contains('on'), op: getComputedStyle(v).opacity, btn: document.querySelector('.vid-toggle').hidden, img: document.querySelector('.hero-still').naturalWidth}))(document.querySelector('.hero-vid'))")
    check(not hv['on'] and hv['op'] == '0' and hv['btn'] and hv['img'] > 0, f'home: the still stays, the video layer invisible, no pause button ({hv})')
    pg.screenshot(path=f'{SHOTS}/lowpower-mobile-home.png')
    pg.evaluate("document.getElementById('tour').scrollIntoView({behavior:'instant'})"); pg.wait_for_timeout(2500)
    for f, name in ((0.0, '0'), (0.5, '50'), (1.0, '100')):
        scroll_to(pg, roof_y(pg, f), 500)
        st = pg.evaluate("[...document.querySelectorAll('.roof-art-v .ra-p')].map(e => +getComputedStyle(e).opacity)")
        want = {'0': lambda s: all(x == 1 for x in s), '50': lambda s: any(x < 1 for x in s), '100': lambda s: all(x == 0 for x in s)}[name]
        check(want(st), f'roof at {name} %: the roof lifts without any film ({st})')
    pg.screenshot(path=f'{SHOTS}/lowpower-mobile-roof-100.png')
    check(not errs, f'no JS errors {errs}')
    ctx.close()

    # ---------- 6 · no JavaScript ----------
    print('\n== no JavaScript (phone)')
    ctx = b.new_context(java_script_enabled=False, **IPHONE); setup(ctx)
    pg = ctx.new_page(); pg.goto(BASE, wait_until='networkidle'); pg.wait_for_timeout(500)
    check(pg.evaluate("getComputedStyle(document.querySelector('.h1')).visibility") == 'visible', 'title visible')
    check(pg.get_attribute('.btn-explore', 'href') == '/visite-naga-kiri-7ca3a59e/', 'Explore is a plain link to the tour')
    ctx.close()
    b.close()

json.dump(PERF, open(f'{SHOTS}/perf-4g.json', 'w'), indent=1)
print('\nRESULT:', 'ALL PASS' if not FAILS else f'{len(FAILS)} FAIL(S)')
for f in FAILS:
    print(' -', f)
