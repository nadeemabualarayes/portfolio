# Nadeem Abu Al-Arayes — Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript — no framework, no build step,
no dependencies. Open `index.html` in a browser and it runs.

## Structure

```
index.html                  single page — nav, hero, about, experience,
                            projects, published apps, skills, contact
404.html                    not-found page (GitHub Pages picks this up automatically)
robots.txt / sitemap.xml    crawler hints
assets/
  css/style.css             all styles, light + dark via CSS custom properties
  js/main.js                theme toggle, reveal-on-scroll, counters, scrollspy,
                            app-grid filters
  img/favicon.svg           brand monogram
  cv/                       downloadable résumé PDF
```

## Local preview

Any static server works. With Python installed:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. Opening the file directly via `file://` also works,
but a server is closer to production.

## Deploying to GitHub Pages

Push to a repo named `portfolio`, then enable Pages on the default branch, root folder.
The URLs in the meta tags, canonical link and `sitemap.xml` assume
`https://nadeemabualarayes.github.io/portfolio/` — update all four if you move to a
custom domain.

## Editing notes

**Theme.** Colours live as custom properties at the top of `style.css`: `:root` holds the
dark palette, `:root[data-theme="light"]` overrides it for light. Change `--accent` and
`--accent-2` and the whole site follows — buttons, gradients, icons and glows all derive
from them.

**The published-apps grid.** Each tile is one `<li>` in `#appGrid`. `data-cat` drives the
filter buttons (`hr`, `admin`, `user`, `other` — a tile can carry several, space
separated), and `--b` / `--f` set the tile background and text colour. The counts in the
filter buttons are written by hand, so bump them when adding or removing a tile.

**Reduced motion.** Every animation is disabled under
`prefers-reduced-motion: reduce`, in both the CSS and the JS. Keep that in mind when
adding new motion.

## Outstanding

- `assets/img/profile.jpg` — the hero portrait is referenced but not yet added. Until it
  exists the page falls back to an "NA" monogram automatically, so nothing breaks. Drop in
  a square image (800×800 or larger) to enable it. The same file is the Open Graph preview,
  so link previews on LinkedIn/WhatsApp stay blank until it lands.
- ActHub has no App Store link yet — its card still shows a greyed-out placeholder. Every
  other store button on the page is live.
- Two apps on the Next Generation Networks publisher account, **Mashaa** and **Tala Shoes**,
  are not in the published-apps grid. Add them as `<li>` tiles if they belong there, and
  bump the filter counts to match.
