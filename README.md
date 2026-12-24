# Magic Bakery — landing page

The website for Magic Bakery, Nicole's artisanal bakery in Curitiba, Brazil. It shows the products, tells her story and takes real orders that land in her WhatsApp ready to go.

**Live:** https://magicbakery.com.br

## What the page does

- **Full ordering on the page** — visitors build an order with quantities, check the delivery fee for their neighborhood by postal code (CEP, via ViaCEP), pick a date and send everything to WhatsApp with the message already filled in. Pickup is free, Sundays are closed, and fully booked days are blocked in the calendar.
- **Three languages** — Portuguese, English and Latin American Spanish, with prices converted on the fly (BRL → USD). Nothing on the page stays in the wrong language: buttons, messages, calendar status and even the WhatsApp texts switch with the language.
- **Stories and portfolio** — Instagram-style stories per category (celebration events, seasonal items and more) plus a photo lightbox, each with its own order button.
- **Instagram QR code** in a hand-drawn oven frame, pointing to [@magiiic_bakery](https://www.instagram.com/magiiic_bakery).
- **Live counter** — "30+ orders delivered", which goes up by one whenever a visitor places an order.
- **Quick guide** — a five-question chat that figures out the occasion and drafts the WhatsApp message.
- Light and dark themes, a Christmas theme for the season, background music, fireworks in the footer and gentle scroll animations.
- **Installable PWA** with a service worker, so it works offline after the first visit.
- Accessibility passes (keyboard navigation, visible focus, Esc closes dialogs, reduced-motion support) and SEO with Open Graph, Twitter cards and Bakery structured data.

Performance on the live domain: Lighthouse mobile 98, desktop 100.

## Tech

Plain HTML, CSS and JavaScript — no framework. Everything editable (products, prices, delivery zones and fees, booked dates, currencies) lives in one file, `assets/data.js`, so Nicole's catalog can be updated without touching the layout.

## Files

- `index.html` — the page
- `assets/` — scripts (`app.js`, minified build, `data.js`, translations), styles, photos (AVIF/WebP) and audio
- `sw.js`, `manifest.json` — service worker and PWA manifest
- `ponte/` — the mission log of how the premium version was planned, built and tested

## Running it locally

Nothing to install. Serve the folder:

    python3 -m http.server 8000

and go to http://localhost:8000.

## About this version

The premium version (December 2026) was built through a two-AI bridge workflow — planned and reviewed by Kiki, executed by Antigravity, approved by Hamilton and Nicole — with full test batteries on both sides before anything reached the official domain.

## License

MIT — see the LICENSE file.
