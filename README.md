# Magic Bakery — Landing Page

A single-page marketing site for **Magic Bakery**, an artisan bakery run by pastry chef **Nicole Müller** (Gastronomy graduate) in Curitiba, Brazil — handmade panettones, custom cakes and sweets made to order.

**[View the live demo](https://muse.ai/s/magic-bakery-landing-page-hxh7lxdoxhlxaxcxl/edGydDVsYIL9W9RTwmnwDeWUP9-XHYsZ9lkVu4RdrYQ)**

## Features

- **Interactive 3D panettone** — built with Three.js, it rotates with the page scroll and reacts to the mouse, with a graceful photo fallback when WebGL is unavailable
- **Bilingual PT-BR / EN** — one-click toggle powered by a built-in translation dictionary (no external i18n service)
- **Light and dark themes** — warm, appetite-friendly palette in both modes
- **Background music player** — preloaded audio that starts on the first interaction at 10% volume, with a control panel that fades after a few seconds
- **Festive touches** — twinkling Christmas lights in the header and a small fireworks canvas in the footer (both respect `prefers-reduced-motion`)
- **Scroll reveal animations** and a reading progress bar
- **Direct ordering** — every call to action deep-links to WhatsApp (with a pre-filled message per product) or Instagram
- **Fully responsive** — from large TV/monitor layouts down to 9:16 phone screens

## Tech Stack

- **HTML5 / CSS3 / vanilla JavaScript** — no build step, no framework
- **Three.js r160**, vendored locally in `assets/three.min.js` (the page works offline except for fonts)
- **Google Fonts** — Fraunces, Great Vibes and Nunito (the only external dependency)

## Project Structure

```text
magic-bakery-landing-page/
├── index.html                  # The whole page: markup, styles and scripts
├── assets/
│   ├── three.min.js            # Three.js r160 (vendored)
│   ├── logo-magic.jpg          # Bakery logo
│   ├── panetone-gotas-pro.jpg
│   ├── panetone-cobertura-pro.jpg
│   ├── panetone-embalado-pro.webp
│   ├── musica-fundo.ogg        # Background music (Ogg)
│   └── musica-fundo.mp3        # Background music (MP3 fallback)
├── LICENSE
└── README.md
```

## Getting Started

No build process is required. Either open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## License

Distributed under the [MIT License](LICENSE).
