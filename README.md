# K-Glow Guide

A curated edit of Korean skincare, matched to your skin and your region.
Static HTML/CSS/JS site — no build step. Served with GitHub Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | Main page (hero, product cards, routine builder, curation notes, FAQ, footer disclosure) |
| `styles.css` | Responsive styles (3 columns desktop → 2 tablet → 1 mobile) |
| `config.js` | **Edit here only**: brand name, affiliate links, store order per region, product list |
| `app.js` | Region toggle & store routing, filters/search, routine recommendation logic |
| `assets/hero-kbeauty.jpg` | Hero image |
| `assets/fonts/` | Self-hosted Fraunces (headings) and Inter (body) fonts — no external CDN requests |

## Filling in affiliate links

All affiliate links live in `config.js` → `affiliateLinks` (10 products × 4 stores).
Replace each `"YOUR_AFFILIATE_LINK"` placeholder with the real URL. Buttons still on the
placeholder show a "Preview link" notice instead of navigating.

## Publishing

GitHub Pages, branch `main`, folder `/ (root)`.
Live URL: `https://marux3000-ops.github.io/k-glow-guide/`

> Note: `config.js` is public once the repository is public.

## Affiliate disclosure

Some links on this site are affiliate links. As an Amazon Associate, purchases made through
qualifying links may earn a commission.
