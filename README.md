# DANGER KHAN — Serene Power

Bento-grid creator hub for **Danger Khan**, built with **Astro** and deployed to **GitHub Pages**.

> *Draco nocturnus — of the northern peaks, year of the dragon.*  
> **Gaming · Education · Engineering · GIS**

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Adding Tutorials & Field Notes

Add any Markdown (`.md`) file to `src/content/posts/` with frontmatter:

```markdown
---
title: "Your Title"
realm: "Engineering" # Engineering | GIS | Education | Gaming
summary: "One-line summary"
date: "2026-12-03"
readTime: "4 min read"
plateCode: "ENG-02"
tags: ["ESP32", "GIS"]
---
```

Astro automatically builds the post page and lists it in the Bento Hub.

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml`, `public/.nojekyll`, and automatic base-path detection in `astro.config.mjs`.

1. Push this project to a GitHub repository (`main` or `master` branch).
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` / `master` builds and deploys automatically!

*(Optional)* If you use a custom domain, add a `public/CNAME` file containing your domain and set `site` / `base: '/'` in `astro.config.mjs`.
