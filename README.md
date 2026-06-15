# Aurelia — Crafted for Eternity

An ultra-premium, cinematic 3D portfolio website for a high-end gold ring jewelry maison. Built to feel like a million-dollar luxury brand experience: a photorealistic rotating gold ring, an interactive 360° viewer, a live ring configurator, a virtual try-on showcase, and an appointment booking flow — all wrapped in a black / gold / white palette with glassmorphism, gold particles, and buttery smooth scrolling.

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Three.js** via **React Three Fiber** + **@react-three/drei** (procedural gold ring, transmission diamonds, Lightformer studio environment, sparkles, contact shadows)
- **Tailwind CSS** (custom luxury design system)
- **Framer Motion** (reveals, carousels, micro-interactions)
- **GSAP + ScrollTrigger** (timeline animation)
- **Lenis** (smooth inertia scrolling)

## Sections

1. **Hero** — full-bleed 3D rotating gold ring, parallax, gold particles, the tagline _"Crafted for Eternity."_
2. **Marquee** — house value props
3. **Features** — glassmorphism feature grid
4. **Showcase** — signature product cards with hover animations
5. **Interactive Viewer** — drag to rotate 360°, scroll to zoom, switch metals live
6. **Collection** — gallery grid with hover transitions
7. **Story / Atelier** — GSAP scroll-driven heritage timeline
8. **Configurator** — choose metal, stone and carat with a live 3D preview and price estimate
9. **Virtual Try-On** — AR-style showcase
10. **Testimonials** — premium auto-advancing carousel
11. **Booking** — private appointment request form
12. **Footer**

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

## Scripts

| Script          | Description                       |
| --------------- | --------------------------------- |
| `npm run dev`   | Start the dev server              |
| `npm run build` | Production build                  |
| `npm run start` | Serve the production build        |
| `npm run lint`  | Lint with ESLint / next lint      |

## Performance & Accessibility

- All 3D canvases are dynamically imported (`ssr: false`) and lazy-loaded; the heavy Three.js bundle never blocks first paint.
- `PerformanceMonitor` + `AdaptiveDpr` scale render resolution to the device.
- Honors `prefers-reduced-motion` (disables smooth scroll, GSAP timeline, and ring auto-rotation).
- SEO: rich metadata, Open Graph / Twitter cards, JSON-LD `JewelryStore` schema, `robots.txt`, and `sitemap.xml`.

## Notes

The gold ring is generated **procedurally** (no external GLTF asset required) so the project runs fully offline with zero binary downloads. The studio lighting environment is built from `Lightformer`s rather than an HDR file for the same reason.
