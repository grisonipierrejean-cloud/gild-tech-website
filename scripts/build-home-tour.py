#!/usr/bin/env python3
"""Build gild-tech.com's home page from the Villa Prakai tour (a GILD-TECH concept villa).

The tour lives in /visite-prakai-7ca3a59e/ (its secret address, with the
friend's WhatsApp). The home page is the same page, opened from the root:
a <base> points every relative path at the tour's folder, GT_HOME switches the
contact to GILD-TECH, and the head says what the page is to search engines.

Run from the repo root after any change to the tour:  python3 scripts/build-home-tour.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOUR = ROOT / 'visite-prakai-7ca3a59e' / 'index.html'
HOME = ROOT / 'index.html'

TITLE = 'GILD-TECH · Walk through a villa on your phone, before it is built'
DESC = ('Fly in, lift the roof, pick a room and look around: a 3D tour made for the phone, '
        "built by GILD-TECH from a 3D model. Demo: Prakai Villa 7, a concept villa on Koh Samui.")
URL = 'https://gild-tech.com/'
OG = 'https://gild-tech.com/assets/og/og-visite.jpg'

h = TOUR.read_text(encoding='utf-8')

# the tour adds a slash to its own address; the home page is already at /
h, n = re.subn(r'<script>/\* trailing slash needed for relative paths \*/[^<]*</script>\n?', '', h)
assert n == 1, 'trailing-slash script not found'

head = ('<base href="/visite-prakai-7ca3a59e/">\n'
        '<script>window.GT_HOME=true</script>\n')
h = h.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + head, 1)
assert 'window.GT_HOME' in h

h, n = re.subn(r'<meta name="robots" content="[^"]*">',
               '<meta name="robots" content="index, follow, max-image-preview:large">', h)
assert n == 1
h, n = re.subn(r'<title>[^<]*</title>', f'<title>{TITLE}</title>', h)
assert n == 1
h, n = re.subn(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{DESC}">', h)
assert n == 1

seo = f'''<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GILD-TECH">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{OG}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="{OG}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.svg">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Organization","name":"GILD-TECH","url":"{URL}","email":"ops@gild-tech.com"}}</script>
'''
h = h.replace('<title>', seo + '<title>', 1)

HOME.write_text(h, encoding='utf-8')
print('home page written:', HOME, len(h), 'bytes')
