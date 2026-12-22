# Headquarter website

The website of **Headquarter**, a media house in Gangtok, Sikkim. *Built different. From here.*

Built with **Next.js 16** and **React 19**, plain CSS, hand-written canvas and WebGL scenes, and **Lenis** for smooth scrolling.

## Pages

| Page | What it shows |
| --- | --- |
| `/` | Hero, numbers, six services, three events, creators, why the Northeast, why us, the Christmas evening, contact |
| `/very-merry-very-demure` | The Christmas evening of 22 December 2026, hour by hour, and how brands can partner |

## Running it

Requires Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Use `npm run build` for a production build and `npm run lint` to check the code.

## Where things are

```
src/
├── app/                      Pages, styles (globals.css), share images, sitemap
├── assets/photos/            Event photos
├── components/
│   ├── SiteMotion.tsx        All scroll-driven motion
│   ├── Header.tsx, Footer.tsx, Services.tsx, PeaksChart.tsx
│   ├── ContactForm.tsx       Opens the enquiry in WhatsApp, already written
│   └── Evening.tsx           Name card and secret missions on the event page
└── lib/
    ├── site.ts               All editable text, contact details and photos
    └── scenes/               ember.js (ribbons to ridgeline), table.js (candlelit table)
```

## Editing

- **Text, contact details, services, events:** [`src/lib/site.ts`](src/lib/site.ts).
- **Photos:** add the largest `.jpg` you have to `src/assets/photos/` and import it in `site.ts`. Next.js makes the smaller sizes.
- **Colours:** at the top of [`src/app/globals.css`](src/app/globals.css).
- **Domain:** set `site.url` in `site.ts`. The sitemap, canonical links and share images use it.

All motion switches off for visitors who prefer reduced motion, and both pages still read as finished.
