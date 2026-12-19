# Brian Agencies — URSA Mabati Roofing (Kisumu, Kenya)

Independent URSA Mabati sales representative serving homeowners, fundis, developers, and contractors across Kenya. Browse roofing profiles, compare options, and request a quotation on WhatsApp.

## Tech stack

- React 19 + React Router DOM (SPA)
- Vite
- Tailwind CSS 4
- TypeScript
- Framer Motion, GSAP, Lucide React, Leaflet

## Run locally

**Prerequisites:** Node.js

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run lint       # TypeScript type check
```

## Project structure

- `src/pages` — Home, Products, About, Projects (gallery), Contact, 404
- `src/components` — shared UI components (Nav, Footer, Hero, CtaBand, WhatsAppFab, …)
- `src/data` — `site.ts` (brand/contact info), `products.ts`, `gallery.ts`
- `src/styles/tokens.css` — semantic design tokens
- `src/hooks` — `useTheme`, `usePageMeta`, `useReveal`
- `src/utils` — WhatsApp enquiry building, product comparison
- `public/` — static assets (hero image, logos, product/gallery images)

## Brand

Brian Agencies is an independent URSA Mabati sales representative based in Kisumu, Kenya — not the manufacturer. WhatsApp sales desk: `https://wa.me/254741776468` (+254 741 776 468). Free delivery within Kisumu and surrounding areas.