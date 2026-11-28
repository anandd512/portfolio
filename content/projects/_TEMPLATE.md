---
# ---------------------------------------------------------------------------
# PROJECT TEMPLATE — copy this file, rename it (the filename becomes the URL
# slug, e.g. my-project.md -> /projects/my-project/), and fill it in.
# Files starting with "_" are ignored, so this template never publishes.
# ---------------------------------------------------------------------------
title: Project Title
summary: One sentence that explains what it is and why it matters.
date: '2026-01'            # 'YYYY-MM', shown as "Jan 2026"
role: Product · Build · Ship
status: Live            # short chip text: Live, Windows app, Playable here...
order: 99               # lower numbers appear first
featured: false         # true = wide tile on the home page and in the hero stack
accent: '#C05B3F'       # tints the card, screenshot frame and labels
tags:
  - Tag One
  - Tag Two
cover:                  # put images in public/projects/<slug>/ (1600x1000 WebP works well)
  src: /projects/my-project/cover.webp
  alt: Describe what the screenshot shows.
gallery:                # optional extra screenshots on the detail page
  - src: /projects/my-project/second.webp
    alt: Describe the screenshot.
    caption: Optional one-line caption.
glance:                 # the PM-lens "At a glance" panel. Any field can be omitted.
  problem: What was broken, for whom.
  user: Who it's for.
  bet: The one assumption the product rests on.
  cut: What you deliberately left out.
  win: What success means for the person using it. Value, not engineering KPIs; no forced numbers.
  outcome: What happened.
demoUrl: https://your-live-demo.example.com   # optional; shows a "Try it" button
demoLabel: Try it live                        # optional; customize for installs, downloads, etc.
repoUrl: https://github.com/you/repo          # optional; shows "Source"
embedUrl: /play/my-project/                   # optional; embeds a playable demo on the page
buildMetrics:
  - label: Built in
    value: 2 weeks
  - label: Runs on
    value: Any browser
techStack:
  - TypeScript
  - React
aiModels:               # optional; only list models you actually used
  - Model name
---

<!--
Every project tells the same product story, in this order, but NEVER with these
words as headings. Give each section a light, project-specific heading instead
(e.g. "The group chat outlived the card table", "Three small taxes").

  1. Where it started  : the moment you noticed the problem (discovery)
  2. What hurt         : the concrete pain points, as bullets
  3. The bet           : the strategy, and what you cut to protect it
  4. What winning is   : success in user-value terms, not engineering metrics
  5. What I built      : capabilities, each tied to a pain above
  6. Trade-offs        : optional, the calls you'd make again
  7. What happened     : the honest outcome, then optional "What's next"
-->

## Where it started (rename me)

The moment you noticed the itch. Who had it, and why you cared.

## What hurt (rename me)

- The concrete pain points, one per bullet.

## The bet (rename me)

The one idea the product rests on, and what you cut to protect it.

## What winning looks like (rename me)

One or two sentences, in terms of what the user gets. No KPIs.

## What I built

- Bullet the key capabilities, each answering a pain above.

> A pull-quote: the one line you'd want a reader to remember.

## Trade-offs I'd make again

- Optional. The interesting product calls, and why.

## What happened

The honest outcome, and what you learned.

## What's next

Optional. The honest next step.
