# Sanam (سنام) — Specialty Coffee Website

A one-page site for Sanam, built with React, TypeScript, Vite, and Tailwind CSS.

## Design notes

- **Name idea**: "Sanam" means a camel's hump — stored reserve for a long
  journey. That idea drives the whole site: a caravan silhouette (`CaravanDivider`)
  walks a little further across the page each time it reappears, tied to
  scroll position, echoing the caravan artwork on the shop's wall.
- **Palette**: brick red (`red.brand` #8A1C1C) from the shop's own branding,
  warm cream (`sand`), oak/walnut wood tones, and a brass accent for warmth.
- **Type**: Fraunces (display) for a warm, handcrafted headline feel, Manrope
  (body) for clean readability, and Aref Ruqaa for the Arabic logotype "سنام".
- **Photos**: the images in `public/images/` are the shop's own photos,
  compressed for web use. Swap them for higher-resolution originals or
  professional photography whenever they're available.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure

```
src/
  components/
    Nav.tsx            sticky nav, transparent over the hero
    Hero.tsx            full-bleed opening section
    Ritual.tsx          three signature menu items
    Story.tsx           "why Sanam" brand story
    Gallery.tsx          photo grid of the space
    Visit.tsx            hours, address, embedded map
    Footer.tsx
    CaravanDivider.tsx   the scroll-linked signature motif
    Camel.tsx            single camel silhouette used by the divider
  hooks/
    useScrollProgress.ts drives the caravan's movement
```

## Things to plug in before launch

- Real address, phone number, and Instagram handle in `Visit.tsx` and
  `Footer.tsx` (currently placeholders).
- Confirm opening hours in `Visit.tsx`.
- Swap the Google Maps embed query in `Visit.tsx` for the shop's exact
  location/place ID.
- Add a proper favicon (currently reuses a gallery photo).
