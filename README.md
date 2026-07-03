# BesideMe — Landing Page

Marketing / beta-signup page for **BesideMe**, an AI photo studio for companion doll
owners. Static site — plain HTML, CSS and a little vanilla JavaScript. No build step.

## Preview locally

Just open `index.html` in a browser, or serve the folder:

```bash
# any static server works — e.g.
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Repo **Settings → Pages → Build and deployment**.
3. Source: **Deploy from a branch**, branch `main`, folder `/root` (or `/docs` if you
   move the files there).
4. Save — your site publishes at `https://<user>.github.io/<repo>/`.

## Joining the beta

The page has no backend. Every "copy email" button copies the beta address to the
visitor's clipboard so they can email to request a Google Play invite.

**To change the beta email**, find-and-replace `dollmuse33@gmail.com` across
`index.html` (it appears in the banner, nav, hero and beta section, each as both the
visible text and a `data-copy-email` attribute).

## Structure

```
besideme-landing/
├── index.html      # all page markup
├── styles.css      # all styling + responsive breakpoints
├── script.js       # click/tap-to-copy behaviour
└── assets/         # optimized JPEGs (app screenshots + result photos)
```

Fonts (DM Sans, Fredoka) and the Phosphor icon set load from CDNs, so the live page
needs an internet connection; the images are bundled locally.

## About the app

BesideMe is an **18+** creative tool. It generates non-explicit, clothed photographs
from an owner's own reference photos; every upload is screened for nudity before it is
saved.

© 2026 BesideMe
