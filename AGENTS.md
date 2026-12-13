# AGENTS.md — AI Context & Content Guide

> **Purpose:** This file gives an AI assistant (or a human) everything needed to understand this
> portfolio site and safely **add or update content** without breaking anything. Read this first.

---

## 1. What this is

The personal site of **Anand Deshpande**, a product manager in Bengaluru. It introduces him
professionally first, then shows side projects written up as short product case studies.

**Professional facts (use only these, in these words or close to them):** product manager at
**Microsoft**, building security products for OAuth apps, cloud identities and AI agents, which is
zero-to-one work in an area without an established playbook. Came to product from engineering:
**three years as a software engineer building consumer products**, then an **MBA at XLRI**. Never add
other employers, team or product names, dates, titles or achievements that Anand hasn't stated.

**Audience:** hiring managers, interviewers and peers reading for the first time. They should know
who Anand is within ten seconds, and see his product sense in any case study within a minute.

**Design:** quiet and editorial. Near-white / near-black neutrals, Instrument Serif for headings,
Geist for text, Geist Mono for small labels, one clay accent used sparingly, real screenshots,
light/dark toggle, subtle CSS-only motion. Avoid template tells: dot eyebrows, accent-coloured
italic words in every headline, bento grids, fanned card stacks, chip clouds, giant CTAs.

**Voice:** curious, humble, lightly funny, empathetic. Simple words; technical terms are fine when
needed, but explain them in the same sentence (e.g. "OAuth", "zero-knowledge", "spaced repetition").
No self-praise ("worth losing to", "shipped like real products"), no cute filler, few em dashes.
Every sentence must help a first-time reader; cut feature specs and counts that don't.

---

## 2. Tech stack

| Concern | Choice |
| --- | --- |
| Framework | **Next.js 16** (App Router) with **`output: 'export'`**, fully static |
| Language | TypeScript, React 19 |
| Styling | **Tailwind CSS** (`tailwind.config.ts`) + CSS variables in `src/app/globals.css` |
| Motion | **CSS only**: scroll-driven `.reveal`, `.rise` entrance, View Transitions for the theme switch |
| Icons | **lucide-react** |
| Content | **Markdown** in `/content/projects`, parsed with `gray-matter`, rendered at build time via `react-markdown` + `remark-gfm` |
| Theme | **next-themes** (class strategy, light default, system-aware) |
| Fonts | Self-hosted via `next/font/local` in `src/app/fonts/`: Geist, Geist Mono, Instrument Serif |
| Hosting | **Azure Static Web Apps** (`.github/workflows/azure-static-web-apps.yml`, `staticwebapp.config.json`) |

**Build:** `npm run dev` · `npm run build` (static export → `./out`, plus `scripts/flatten-rsc-segments.mjs`) · `npm run typecheck`.

---

## 3. Directory map

```
portfolio/
├─ AGENTS.md / README.md
├─ docs/                          ← README screenshots of the site
├─ next.config.mjs                ← output:'export', trailingSlash, images.unoptimized
├─ tailwind.config.ts             ← color tokens → CSS vars, fonts, radius
├─ staticwebapp.config.json       ← Azure SWA: security headers, 404, caching, old-URL redirects
├─ scripts/flatten-rsc-segments.mjs ← post-build fix so Next 16 prefetches don't 404
├─ content/projects/              ← one .md per project (filename = slug); _TEMPLATE.md is ignored
├─ public/
│  ├─ projects/<slug>/*.webp      ← project screenshots (1600×1000)
│  ├─ og/*.png                    ← 1200×630 social preview images (home + one per project)
│  └─ play/pacman/                ← the playable Pacman game, embedded on its project page
└─ src/
   ├─ app/                        ← layout, home, project route, sitemap, robots, icon, fonts
   ├─ components/
   │  ├─ Nav.tsx                  ← name, section links with active highlight, mobile menu
   │  ├─ Hero.tsx                 ← headline, intro, facts (Now / Working on / Before / Studied), links
   │  ├─ DayJobSection.tsx        ← "At work": the problem space in plain words
   │  ├─ ProjectsSection.tsx      ← side projects as editorial rows with a screenshot each
   │  ├─ ScreenshotViewer.tsx     ← full-screen viewer: swipe, scroll, ←/→, thumbnails, Esc
   │  ├─ Footer.tsx + CopyEmail.tsx ← contact section with copy-to-clipboard
   │  └─ Emphasis.tsx, Reveal.tsx, Markdown.tsx, ThemeToggle.tsx, ThemeProvider.tsx
   └─ lib/
      ├─ site.ts                  ← ★ SINGLE SOURCE OF TRUTH for personal data & home-page copy
      └─ content.ts               ← loads/parses projects; ProjectMeta schema; parseCaseStudy()
```

There is no blog. `/blog/*` redirects to `/` (see `staticwebapp.config.json`).

---

## 4. Where content lives (edit these, not components)

### 4a. `src/lib/site.ts`

- **`site`**: `name`, `title`, `location`, `url`, `description`, `heroHeadline` (wrap the italic
  phrase in `{{ }}`), `heroSub`, `facts`, `email`, `links` (empty string hides a link), `contact`, `footerNote`.
- **`nav`**: `{ label, href, id? }[]`. `id` matches a home section for the active highlight.
- **`dayJob`**: the "At work" section.
- **`projectsSection`**: the side-projects header.

### 4b. `/content/projects/*.md` — case studies

Filename = URL slug. Schema (`ProjectMeta` in `src/lib/content.ts`; see `_TEMPLATE.md`):

```yaml
title, summary, role
date: 'YYYY-MM'           # shown as "Mar 2026"
status: string            # short: "Live", "Windows + iOS", "Playable here"
order: number             # lower = first
accent: '#hex'            # tints the screenshot frames and stage labels
tags: [string]
cover: { src, alt }
gallery: [{ src, alt, caption? }]   # cover + gallery all open in the full-screen viewer
glance: { problem, user, insight, bet, win, outcome }   # the "In brief" grid; win = "Success looks like"
demoUrl, demoLabel, repoUrl
embedUrl                  # optional playable iframe; replaces the cover on the detail page
buildMetrics: [{ label, value }]   # 3–4 facts, shown in "Build notes"
techStack: [string]
aiModels: [string]        # only models actually used
```

**Body = a case study.** Each section is `## Stage | Heading`. The stage is the small product-framework
label (shown numbered, in the project's accent); the heading is a plain, specific sentence. Use the
stages that fit, in this order: `Discovery` → `The problem` → `Insight` → `Options and the bet` →
`Success metrics` → `Proof of concept` or `What I built` → optional `Key challenge` / `Trade-offs` /
`Lessons` → `Outcome and lessons`. Text before the first `##` renders as a short intro.

Keep it **strategic, not tactical**: decisions, alternatives and what they cost, what was cut,
how success is judged. No feature specs, file formats, counts or UI details unless they explain a
decision. 500–800 words per project.

**Options** must describe real decisions visible in the product or repo (what it does and doesn't
do), framed as the paths and their costs. Never invent research, user numbers or experiments.

**Success metrics** are about value to the person using it: a primary signal, optional supporting
signals, and optionally a guardrail. No engineering KPIs (crash rates, test counts, latency) and no
forced numbers.

**Never mention version numbers or what's next.** No roadmap or upcoming-feature lists.

### 4c. Screenshots and social images

- Project screenshots: `public/projects/<slug>/`, 1600×1000 WebP. Use demo data, never real personal data.
- Social previews: `public/og/home.png` and `public/og/<slug>.png`, 1200×630, in the site's style
  (serif title, mono labels, cover screenshot on a tinted panel). Regenerate when the hero copy or a
  project's title, summary, status, date or cover changes.
- The same screenshots are used in each project repo's README (`docs/screenshots/`).

---

## 5. Home page composition

`src/app/page.tsx`: `Hero` (#top) → `DayJobSection` (#work) → `ProjectsSection` (#projects) →
`Footer` (#contact).

## 5b. Project page composition

Header (status, date, title, summary, demo + source) → cover (click for full screen) or playable
embed → **In brief** grid → numbered case-study sections → **Screens** gallery (full-screen viewer)
→ **Build notes** (facts, stack, AI models) → previous / next.

---

## 6. Design system

Tokens are CSS variables at the top of `src/app/globals.css` (`:root` light, `.dark` dark), as RGB
channels so `rgb(var(--x) / <alpha>)` works. Tailwind maps them to `paper`, `paper-deep`, `card`,
`ink`, `ink-soft`, `line`, `accent`, `accent-soft`, and `project` (per-project accent via `--project`).

| Token | Light | Dark |
| --- | --- | --- |
| `--paper` | #FAFAF8 | #0B0C0F |
| `--card` | #FFFFFF | #16181E |
| `--ink` / `--ink-soft` | #111318 / #585E6B | #EDEDEF / #9EA3AF |
| `--accent` | #C94A26 (clay) | #F07A52 |

- Atoms: `.wrap`, `.eyebrow` (small mono label), `.display` (serif heading), `.section-title`,
  `.serif-accent` (italic phrase in a heading), `.btn`, `.btn-primary`, `.btn-ghost`, `.chip`,
  `.card`, `.link-underline`, `.prose-ink`, `.no-scrollbar`.
- Layout: home sections use a 12-column grid, label in the left 4 columns, content in the right 8.
- Instrument Serif is condensed; don't use it below ~1.8rem. Use Geist for small headings.
- Motion: `.reveal` (scroll-driven, CSS only) and `.rise` (entrance, `--rise-delay`). Content is always
  visible without JS; reduced motion disables all animation.

---

## 7. Recipes

- **Add a project:** copy `_TEMPLATE.md`, add screenshots to `public/projects/<slug>/`, fill
  frontmatter and the case study. The home list, detail page and sitemap update automatically. Add
  `public/og/<slug>.png`.
- **Edit hero or "At work" copy:** `site.ts`.
- **Recolor:** CSS variables in `globals.css` (both `:root` and `.dark`).
- **New home section:** component in `src/components/`, copy in `site.ts`, place in `page.tsx`, add an
  `id` and a `nav` entry.

---

## 8. Conventions & guardrails

- **Professional facts:** only those in section 1.
- **Content is data.** Copy lives in `site.ts` or `/content`, never hard-coded in components.
- **Accuracy over flattery.** Only claim what's true; verify against the project repos (tech stack,
  dates, AI models from commit trailers). Never invent metrics, user numbers or research.
- **Static-export safe:** no server runtime APIs; dynamic routes keep `generateStaticParams`;
  `params` is a Promise in Next 16; metadata routes use `dynamic = 'force-static'`.
- **Links:** external links open in a new tab with `rel="noopener noreferrer"` and use ↗; internal
  links use trailing slashes and →.
- **Accessibility:** skip link, focus-visible outlines, aria-labels on icon buttons, semantic headings,
  alt text on every screenshot, AA contrast. The screenshot viewer is a modal dialog with keyboard
  support and returns focus to the screenshot that opened it.
- **CSP:** `staticwebapp.config.json` allows only same-origin scripts, styles, images, fonts and
  frames. Adding a third-party script or font requires updating the CSP.
- **After changes**, run `npm run build`.

---

## 9. Projects at a glance

| Order | Title (slug) | Status · Date | Demo | Repo |
| --- | --- | --- | --- | --- |
| 0 | Artha (`wealth-manager`) | Windows + iOS · Oct 2026 | GitHub releases ("Download for Windows") | anandd512/wealth-manager |
| 1 | CardArena (`cardarena`) | Live · Mar 2026 | cardarena.azurewebsites.net ("Play now") | anandd512/cardarena |
| 2 | ChessRoads (`chessroads`) | Live · Nov 2026 | anandd512.github.io/chessroads ("Start training") | anandd512/chessroads |
| 3 | Drawesome (`drawesome`) | Live · Aug 2026 | anandd512.github.io/drawesome | anandd512/drawesome |
| 4 | ELI5 (`eli5`) | Chrome & Edge extension · Aug 2026 | GitHub setup ("Install (2 min)") | anandd512/ELI5 |
| 5 | Pacman, Rebuilt (`pacman`) | Playable here · Aug 2025 | /play/pacman/ (embedded) | anandd512/PACMAN |

Facts verified against the repos:

- **Sign-in across apps (checked against the live `/api/auth/config` or `/api/auth/providers`,
  Nov 2026):** CardArena, ChessRoads, Drawesome and Artha all offer **Microsoft or an emailed
  one-time code**. Google exists in code but is switched off everywhere, so it is not claimed.
  Sign-in is optional in every app.
- **Artha:** Windows (Electron) + iOS (Expo / React Native). Desktop-only cash-flow ledger (AI reads
  PDF/CSV/photo statements, every line kept visible, transfers matched exactly across accounts,
  budgets, savings goal). Optional zero-knowledge sync via Azure Functions + Cosmos DB: passwordless
  sign-in since v0.2.0, a random data key that new devices get by approval (matching 6-digit code)
  or a recovery key. AI models from commit history. Live stock price sync was removed, so it is not claimed.
- **CardArena** (never call it "taash" anywhere; the slug was renamed from `taash-table`, which
  redirects)**:** plain JavaScript client + Node/Express/Socket.IO on Azure App Service
  (cardarena.azurewebsites.net, repo anandd512/cardarena). Server-authoritative state with per-seat
  views; rooms are in memory. Eight games: Judgement, Dehla Pakad, Badam Satti (2–6), Teen Do Paanch (3),
  Cabo (2–6), Spades, Hearts, Bridge. Invite links (`/t/<code>`), table lobby with seat choice and
  per-seat AI, rematch / swap partners, optional sign-in, mutual friends with a friends-only
  leaderboard, installable. Practice tables have undo and "suggest a move"; every game has a tutorial,
  first-play tips, deal replays, on-device stats with 14 achievements, English and Hindi, and recorded
  card sounds (Kenney, CC0). Trump shows as a card on the felt. The AI never sees other hands and beats
  the old bots in about 88% of Judgement rounds and 82% of decided Dehla Pakad rounds. Marvel avatars
  and arcade music were removed; never show them in screenshots. The stats screenshot uses demo data.
- **ChessRoads** (written with two capitals on the site; the repo, slug and app use `chessroads`)**:** a single `index.html` on GitHub Pages (no build, no longer installable or offline),
  plus an optional Azure Functions backend for accounts and progress sync. Move rules are the app's own
  code; move search is Stockfish 19 light (WebAssembly, Web Worker, loaded on first use). Content from
  the embedded data: 4,251 puzzles, 26 repertoire lines, 12 traps, 4 + 15 + 12 lessons (foundations, middlegame,
  endgame), 3,865 encyclopedia lines. Three 24-week roads (to 1600 from ~1200, to 2000 from ~1600, to 2400
  from ~2000), each keeping its own place. Sessions are "about 30 minutes"; target players 1000–2200. All 41 review issues fixed. The
  review personas were simulated; always say so. AI model from commit trailers: Claude Opus 5.5.
- **Drawesome:** text-to-diagram requires a connected AI model. Optional sign-in backs up drawings and
  syncs them across devices; it works fully signed out.
- **Pacman:** DOM grid (not canvas). Red ghost chases, pink ambushes, cyan mostly wanders.

The full copy for each project lives in its Markdown file; the full site copy lives in `src/lib/site.ts`.
