<p align="center">
  <a href="https://danger-khan.github.io/Brand-Website/"><img src="docs/screenshots/home-nocturne.jpg" alt="Danger Khan creator hub: Nocturne theme, hero with the live markhor-horned dragon" width="100%"></a>
</p>

<h1 align="center">DANGER KHAN · Serene Power</h1>

<p align="center">
  <i>Draco nocturnus, of the northern peaks, year of the dragon.</i><br>
  The creator hub for <b>Danger Khan</b>: gaming, education, engineering and GIS.
</p>

<p align="center">
  <a href="https://github.com/Danger-Khan/Brand-Website/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/Danger-Khan/Brand-Website/actions/workflows/deploy.yml/badge.svg"></a>
  <a href="https://danger-khan.github.io/Brand-Website/"><img alt="Live site" src="https://img.shields.io/badge/live-danger--khan.github.io-2F7BFF?logo=githubpages&logoColor=white"></a>
  <img alt="Astro 5" src="https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white">
  <img alt="Static site" src="https://img.shields.io/badge/output-static-0F2149">
  <a href="https://www.youtube.com/@danger_khan_0"><img alt="YouTube @danger_khan_0" src="https://img.shields.io/badge/YouTube-@danger__khan__0-FF0000?logo=youtube&logoColor=white"></a>
  <a href="https://www.instagram.com/danger_khan_0"><img alt="Instagram @danger_khan_0" src="https://img.shields.io/badge/Instagram-@danger__khan__0-E4405F?logo=instagram&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://danger-khan.github.io/Brand-Website/"><b>Visit the site</b></a> •
  <a href="#features">Features</a> •
  <a href="#writing-field-notes">Writing field notes</a> •
  <a href="#local-development">Local development</a> •
  <a href="#deployment">Deployment</a>
</p>

---

## About

A bento-grid hub for the faceless creator **Danger Khan**, whose on-screen persona is a markhor-horned dragon from the Hindu Kush. One page brings together the electronics lab (custom ESP32 + GNSS boards), offline field apps for construction sites, GIS terrain work, code-drawn electronics reels, gaming and the dragon's origin story, with field notes for each project.

It is a fully static [Astro](https://astro.build) site, built and published to GitHub Pages on every push to `main`.

## Features

| Feature | What it does |
| --- | --- |
| 🐉 **Live dragon** | The hero dragon is drawn on a canvas by `public/brand/book-dragon.js` |
| 🌗 **Two moods** | *Nocturne* (dark blue and abyss black) and *Summit Gold*, switched from the top bar |
| 🧭 **Realm filters** | Show all cards, or only Engineering, GIS, Education or Gaming |
| 📒 **Field notes** | Markdown posts with plate codes, tags, read time and optional zoomable diagrams |
| 🎨 **Brand plate** | The seven brand colours; click a swatch to copy its hex code |
| 📱 **Responsive** | One column on phones, the bento grid on wider screens |
| ⚡ **Static and fast** | No server and no tracking scripts; only Google Fonts is loaded from outside |

## Screenshots

| Summit Gold mood | Field notes |
| --- | --- |
| <img src="docs/screenshots/home-summit-gold.jpg" alt="Home page in the Summit Gold mood" width="100%"> | <img src="docs/screenshots/field-notes.jpg" alt="Field notes list" width="100%"> |
| **A field note** | **On a phone** |
| <img src="docs/screenshots/post.jpg" alt="The Station field note" width="100%"> | <p align="center"><img src="docs/screenshots/phone.jpg" alt="Home page on a phone" width="45%"></p> |

## Brand palette

| Swatch | Name | Hex |
| --- | --- | --- |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-02040A) | Abyss | `#02040A` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-081228) | Navy | `#081228` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-0F2149) | Indigo | `#0F2149` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-2F7BFF) | Flux | `#2F7BFF` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-7CC4FF) | Sky | `#7CC4FF` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-E8B04A) | Gold | `#E8B04A` |
| ![](https://img.shields.io/badge/-%20%20%20%20%20-7C3AED) | Violet | `#7C3AED` |

Fonts: **Cinzel** (display), **Space Grotesk** (text) and **JetBrains Mono** (labels and code).

## Writing field notes

Add a Markdown file to `src/content/posts/`. Astro builds its page and lists it on the hub and in *All notes*, newest first.

```markdown
---
title: "The Station: ESP32-WROOM-32U Multi-Sensor & GNSS Field Board"
realm: "Engineering"            # Engineering | GIS | Education | Gaming
summary: "One-line summary shown on cards"
date: "2026-12-03"              # YYYY-MM-DD, used for sorting
readTime: "5 min read"
plateCode: "HW-01"              # short code shown on the card
featured: true                  # optional, default false
tags: ["ESP32", "GNSS", "PCB"]  # optional
diagram: "projects/esp32-station.png"          # optional, a file in public/
diagramCaption: "Schematic of The Station"     # optional
---

Your text in Markdown...
```

The fields are checked when the site builds (`src/content.config.ts`), so a misspelt realm or a missing title stops the build with a clear message instead of publishing a broken page.

## Local development

Requirements: [Node.js](https://nodejs.org/) 22 (the version the deploy uses).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the built site
```

## Project structure

```text
Brand-Website/
├── src/
│   ├── pages/
│   │   ├── index.astro          # the bento hub
│   │   └── posts/               # All notes list and one page per field note
│   ├── content/posts/           # field notes (Markdown)
│   ├── content.config.ts        # field-note schema
│   ├── layouts/BaseLayout.astro # page shell, fonts, diagram lightbox, footer
│   ├── components/              # Topbar (filters, mood switch), DragonCanvas
│   └── styles/global.css        # theme colours, bento grid, typography
├── public/
│   ├── brand/                   # mascot art, pixel dragon icons, book-dragon.js
│   └── projects/                # diagrams used by field notes
├── docs/screenshots/            # README images
├── astro.config.mjs             # site and base path for GitHub Pages
└── .github/workflows/           # deploy to Pages; build check on pull requests
```

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main` (or by hand from the Actions tab). Pull requests run a build check first (`.github/workflows/ci.yml`), so a broken post or component shows up before it reaches the live site.

One-time setup, already done for this repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`astro.config.mjs` works out the site address and base path (`/Brand-Website/`) from the repository name. For a custom domain, add `public/CNAME` with the domain and set `site` to it and `base` to `'/'`.

## License

Copyright © 2026 Imaad Ullah Khan Yameen (Danger Khan). All rights reserved. The Danger Khan name, the markhor-horned dragon mascot, artwork, screenshots and writing may not be reused without written permission. See [LICENSE](LICENSE).

## Contact

**Engr. Imaad Ullah Khan Yameen** · [YouTube](https://www.youtube.com/@danger_khan_0) · [Instagram](https://www.instagram.com/danger_khan_0) · [GitHub](https://github.com/Danger-Khan) · [LinkedIn](https://www.linkedin.com/in/imaad-ullah-khan-yameen/)
