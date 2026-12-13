# Anand Deshpande · Portfolio

Personal site of Anand Deshpande, a product manager working on identity security. It covers the day job in plain words, and side projects written up as short product case studies.

**Live:** [ananddeshpande.in](https://ananddeshpande.in)

![Home page, light mode](docs/home-light.png)

| Side projects | Project case study |
| --- | --- |
| ![Side projects listed with a screenshot each](docs/work.png) | ![CardArena case study with the In brief grid and numbered stages](docs/project.png) |

![Home page, dark mode](docs/home-dark.png)

## Stack

Next.js 16 (App Router, fully static export) · TypeScript · Tailwind CSS · Markdown content · self-hosted Geist + Instrument Serif · hosted on Azure Static Web Apps.

No client-side animation library: reveals use CSS scroll-driven animations, so every page is fully readable without JavaScript. The only interactive pieces are the theme toggle, the mobile menu, copy-email, and a full-screen screenshot viewer on project pages.

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static export -> ./out
npm run typecheck
```

## Editing content

Everything is data-driven, so you rarely need to touch component code.

| I want to change… | Edit this |
| --- | --- |
| Name, hero copy, facts, links, contact copy | [`src/lib/site.ts`](src/lib/site.ts) → `site` |
| “At work” section, side-projects header, nav | [`src/lib/site.ts`](src/lib/site.ts) → `dayJob`, `projectsSection`, `nav` |
| Add / edit a **project** | A `.md` file in [`content/projects/`](content/projects) (copy `_TEMPLATE.md`) |
| Project screenshots | `public/projects/<slug>/` (1600×1000 WebP) |
| Colors / theme | CSS variables at the top of [`src/app/globals.css`](src/app/globals.css) |
| Social preview images | `public/og/*.png` (1200×630) |

See [`AGENTS.md`](AGENTS.md) for the full content model, design system, and conventions.

## Deploy

Pushing to `main` deploys via [`.github/workflows/azure-static-web-apps.yml`](.github/workflows/azure-static-web-apps.yml). Security headers, caching, and the 404 page are configured in [`staticwebapp.config.json`](staticwebapp.config.json).
