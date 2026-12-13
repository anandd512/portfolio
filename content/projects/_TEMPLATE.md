---
# ---------------------------------------------------------------------------
# PROJECT TEMPLATE — copy this file, rename it (the filename becomes the URL
# slug, e.g. my-project.md -> /projects/my-project/), and fill it in.
# Files starting with "_" are ignored, so this template never publishes.
# ---------------------------------------------------------------------------
title: Project Title
summary: One plain sentence on what it is and who it helps.
date: '2026-01'            # 'YYYY-MM', shown as "Jan 2026"
role: Product · Design · Build
status: Live            # short text: Live, Windows app, Playable here...
order: 99               # lower numbers appear first
accent: '#C05B3F'       # tints the screenshot frame and stage labels
tags:
  - Tag One
cover:                  # put images in public/projects/<slug>/ (1600x1000 WebP)
  src: /projects/my-project/cover.webp
  alt: Describe what the screenshot shows.
gallery:                # optional; every screenshot opens in the full-screen viewer
  - src: /projects/my-project/second.webp
    alt: Describe the screenshot.
    caption: Optional one-line caption, shown under it and in the viewer.
glance:                 # the "In brief" grid. Any field can be omitted.
  problem: What was broken, for whom.
  user: Who it's for.
  insight: The non-obvious thing you realised about the problem.
  bet: The one assumption the product rests on.
  win: What success means for the person using it. Value, not engineering KPIs; no forced numbers.
  outcome: What happened.
demoUrl: https://your-live-demo.example.com   # optional; shows a "Try it" button
demoLabel: Try it                             # optional; customise for installs, downloads, etc.
repoUrl: https://github.com/you/repo          # optional; shows "Source"
embedUrl: /play/my-project/                   # optional; embeds a playable demo on the page
buildMetrics:           # keep to 3–4 facts
  - label: First version
    value: 2 weeks
techStack:
  - TypeScript
aiModels:               # optional; only list models you actually used
  - Model name
---

<!--
Each `## Stage | Heading` becomes one numbered case-study section. The stage is
the small product label (shown in the project's accent colour); the heading is
a plain, specific sentence. Use the stages that fit, in roughly this order:

  Discovery            : the moment you noticed the problem
  The problem          : the obstacles, as 3–4 bullets
  Insight              : the non-obvious realisation that reframes the problem
  Options and the bet  : 2–3 paths, what each costs, which you chose and what you cut
  Success metrics      : how you'd know it worked, in user-value terms (no KPIs, no forced numbers)
  Proof of concept     : the smallest version that tested the bet, then how it grew
  What I built         : capabilities, each tied to a problem above (stay strategic, no feature specs)
  Key challenge / Trade-offs / Lessons : optional
  Outcome and lessons  : the honest result and what you'd carry forward

Never mention version numbers or what's next. Explain any jargon in plain words.
-->

## Discovery | A plain heading about where it started

The moment you noticed the itch. Who had it, and why you cared.

## The problem | A plain heading about what was hard

- The obstacles, one per bullet.

## Insight | The realisation

One or two sentences.

## Options and the bet | The choice you made

- **Option one** and what it would cost.
- **Option two** and what it would cost.

What you chose, and what you left out on purpose.

## Success metrics | How you'd know

- What the person using it gets.

## Proof of concept | The first version

What it tested, and what happened next.

## Outcome and lessons | What happened

The honest outcome, and what you learned.
