# Airbnb Nomad Concept

Airbnb Nomad is a lifestyle-first concept experience for people who work, travel, and build a life from anywhere.

The project reframes Airbnb from "find a place to stay" into "find a place to belong" through a cinematic scrolling website with destination discovery, Nomad Score, lifestyle matching, community previews, mobile mockups, and a branded footer.

## Experience

- Preloader with the Nomad icon mark
- Hero with a real world map image and floating destination cards
- Problem section comparing short-term booking with lifestyle planning
- Nomad Score city cards with count-up metrics
- City Explorer with destination switching
- Lifestyle Match with profession-based recommendations
- Community map and lifestyle storytelling
- Three.js globe reveal
- Mobile experience mockups
- Branded footer with quick links, social icons, and designer credit

## Tech Stack

- React 19
- TypeScript
- Vite
- GSAP + ScrollTrigger
- Framer Motion
- Lenis smooth scroll
- Three.js

## Local Development

```bash
pnpm install
pnpm run dev
```

## Build

```bash
pnpm run typecheck
pnpm run build
```

## Deploying To Vercel

Use these settings:

- Framework Preset: `Vite`
- Build Command: `pnpm run build`
- Output Directory: `dist`
- Install Command: `pnpm install`

The app is configured with `vercel.json` to serve the Vite single page app correctly.

## Credits

Designed by Saathvik Kalepu.
