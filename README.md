# CropPulse Stake — Product Promotional Site

Product promotional website for **CropPulse Stake** by **AgriSense Tech Sdn. Bhd.** Built with React 19, Vite 8, Tailwind CSS v4, GSAP ScrollTrigger, and self-hosted Fontsource typography (`Barlow Semi Condensed`, `IBM Plex Sans`, `IBM Plex Mono`).

## Running Locally

```bash
npm install
npm run dev
```

Build for production and verify linting:

```bash
npm run build
npm run lint
```

## Where to Edit Content

- **Company details, prices, email, and social URLs:** `src/config.js`
- **English copy:** `src/locales/en.js`
- **Bahasa Melayu copy:** `src/locales/bm.js` (keep keys identical to `en.js`)
- **Theme colours and typography tokens:** `src/index.css` (`@theme` block)
- **Industry calculator heuristics:** top of `src/components/FarmCalculator.jsx`

## Adding Gallery Photographs

1. Place optimised photographs inside `public/gallery/`.
2. Register each file in `src/data/gallery.js` with `category` set to `hardware`, `field`, or `progress`.
3. Add matching `titleKey`, `captionKey`, and `altKey` strings to both `src/locales/en.js` and `src/locales/bm.js`.

## Adding Optional Videos

See `public/videos/README.md` for supported filenames (`hero.mp4`, `teardown.mp4`, `soil.mp4`, `network.mp4`) and the `ffmpeg` command for scrub-friendly all-intra encoding.

## Pre-Launch TODOs

- [ ] Replace placeholder email `hello@agrisensetech.my` in `src/config.js` with the verified company inbox.
- [ ] Replace placeholder social URLs (Instagram, Facebook, LinkedIn, WhatsApp) in `src/config.js`.
- [ ] Add real field and prototype photographs into `public/gallery/` and register them in `src/data/gallery.js`.
