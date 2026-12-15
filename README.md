# WebSimples Technology — landing page

Bilingual marketing site for WebSimples Technology, a software company based
in Maputo, Mozambique. Built with Next.js, React, TypeScript and Tailwind CSS,
with shadcn-style primitives (Radix Slot + class-variance-authority) and
Lucide icons.

## What is here

- Full-bleed editorial hero with an architectural photograph.
- Pain section with three CC0 photos and custom UI micro-cards.
- Services, products, process and contact sections.
- Portuguese homepage at `/` and English homepage at `/en`.
- Shared design tokens and responsive layout documented in `DESIGN.md`.

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The English version is at
<http://localhost:3000/en>.

Other commands:

```bash
npm run lint    # ESLint
npm run build   # production build
npm run start   # serve the production build
```

## Project structure

```text
src/
  app/
    (pt)/          Portuguese route group (/)
    en/            English route group (/en)
    globals.css    Tailwind theme tokens and global styles
  components/      Header, Hero, PainStrip, Services, Products, etc.
    ui/            shadcn-style Button and Badge primitives
  content/site.ts  All Portuguese and English copy
  lib/contact.ts   WhatsApp, email and Instagram details
  lib/utils.ts     cn() helper used by the UI primitives
components.json    shadcn/ui configuration
public/
  images/          Hero and pain-section photographs
  logo-*.png       Original brand artwork, used as CSS masks
DESIGN.md          Design system and implementation conventions
```

## Editing the site

- **Copy and translations:** edit `src/content/site.ts`. Every string has a
  Portuguese and an English version. Do not put page copy directly in JSX.
- **Contact details:** change `CONTACTO` in `src/lib/contact.ts`. The current
  WhatsApp number (`258840000000`) and email (`websimples.mz@gmail.com`) are
  placeholders and must be confirmed before launch.
- **Colours and fonts:** edit the `@theme` block in `src/app/globals.css`.
  Components should use tokens such as `bg-paper`, `text-ink` and
  `text-signal`, not hard-coded hex values.
- **Layout and behaviour:** `DESIGN.md` explains the visual system and the
  conventions to follow when adding sections or images.

## Routes and accessibility

The two languages are real routes, not client-side state. Each layout defines
`hreflang` alternates, and the header toggle uses regular links with
`aria-current`. Interactive elements have visible focus states and the site
respects `prefers-reduced-motion`.

## Image credits

- `hero-architecture.jpg`: Yarkolp / Wikimedia Commons, CC BY-SA 3.0,
  cropped and optimised. Source licence: <https://creativecommons.org/licenses/by-sa/3.0/>
- Pain-section photographs from Openverse under CC0 (public domain).
- Logos are the original WebSimples artwork and are recoloured with CSS masks.

Credits are also displayed in the site footer.
