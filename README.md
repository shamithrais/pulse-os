# PulseOS - Intelligent Operating Infrastructure

The marketing site for **PulseOS**: the intelligent operating infrastructure for modern engineering teams. It is a fully designed, responsive product site built with the Next.js App Router.

## What is in it

- Animated hero with an abstract system visual
- Feature showcase, comparison section, interactive dashboard mock
- Pricing snapshot and full pricing page
- Customer stories, trusted-by logos and FAQ
- Contact, Platform, Privacy and Terms pages
- Custom SEO: metadata, Open Graph, `robots.ts`, `sitemap.ts` and JSON-LD

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion · GSAP · Lenis · lucide-react

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint
npm run typecheck
```

## Layout

```
src/
  app/                 routes: /, /platform, /pricing, /contact, /privacy, /terms
  components/
    hero/ home/ dashboard/ navigation/ effects/ animations/ ui/ seo/ providers/
  lib/
```
