# Briarwood Inn Fairfield

The official website for [Briarwood Inn](https://briarwoodinnfairfield.com), a quiet, single-story inn at 116 Market Avenue in Fairfield, Illinois.

The site shows the inn's three room types with photos and phone-only nightly rates, the weekly extended-stay rate, a photo gallery, on-site amenities, policies and directions. Bookings are taken by phone at the front desk, (618) 842-3667.

## Stack

- React 18 and TypeScript, built with Vite
- Tailwind CSS 4, compiled at build time (no CDN)
- Self-hosted fonts (Lora and Figtree, SIL Open Font License) and WebP photos
- A strict Content Security Policy: the page loads scripts, styles, fonts and images from its own domain only

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev       # local dev server
npm run build     # type check and production build into dist/
npm run preview   # serve the production build
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`, on the custom domain in `CNAME`. Dependabot checks npm packages and GitHub Actions weekly.

## Photos

Web-sized photos live in `public/img` (800px and 1600px WebP). The full-size originals are kept in `source-photos/` and are not deployed.
