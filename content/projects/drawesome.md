---
title: Drawesome
summary: A browser whiteboard that tidies up after you. Connectors that stay attached, shapes that snap into line, optional text-to-diagram, and drawings that follow you to any device.
date: '2026-08'
role: Product · Design · Build
status: Live
order: 3
featured: false
accent: '#2F7D74'
tags:
  - Diagramming
  - Interaction design
  - AI-assisted workflows
cover:
  src: /projects/drawesome/cover.webp
  alt: A hand-drawn style flow diagram in Drawesome, from Itch to Prototype to Real users, branching to Keep, Cut and Rethink, with the style panel open.
gallery:
  - src: /projects/drawesome/clean.webp
    alt: The same diagram in Drawesome's clean theme with crisp lines.
    caption: Sketchy when you're thinking, clean when you're presenting. One toggle.
glance:
  problem: Diagramming tools make you choose between drawing fast and getting a crooked sketch, or formatting for longer than you think.
  user: Anyone who explains how things flow, for work or for fun. Me included.
  bet: If the tool handles alignment and connections, people will actually make the diagram.
  cut: Formatting options, mandatory accounts and installs. Tidy by default beats infinitely configurable.
  win: The idea in your head is on screen, looking like you meant it, before you lose the thought. And moving a box never breaks the diagram.
  outcome: An install-free whiteboard that goes from idea to presentable diagram in seconds, with optional sign-in so your drawings are there on every device.
demoUrl: https://anandd512.github.io/drawesome/
demoLabel: Open the whiteboard
repoUrl: https://github.com/anandd512/drawesome
buildMetrics:
  - label: First version
    value: 1 week
  - label: Runs on
    value: Any modern browser
  - label: AI features
    value: Optional
  - label: Sync
    value: Optional, no passwords
techStack:
  - React 18
  - TypeScript
  - Vite 5
  - Zustand
  - roughjs
  - perfect-freehand
  - Tailwind CSS
  - Azure Functions
  - Cosmos DB
aiModels:
  - Claude Sonnet
  - Claude Opus 4.8
  - GPT 5.4–5.6
  - Claude Opus 5.5
---

## The diagram that never got drawn

I'm forever sketching how things flow: a request bouncing between services, a user journey, who calls whom. More often than I'd like to admit, I'd open a diagramming tool, fiddle for a few minutes, and give up with a paragraph of text instead. The diagram that would have cleared things up never got drawn.

## Three small taxes

Every tool I tried charged at least one of these:

- **The crooked-sketch tax.** Freehand tools are fast, but the boxes wobble and the arrows wander, so the result looks careless.
- **The fiddle tax.** Precise editors make you place everything by hand. Move one box and you re-route every arrow attached to it. A five-second idea becomes a five-minute chore.
- **The blank-page tax.** Menus, panels and modes to learn before you can draw anything. By the time you find the right tool, the thought is gone.

Each one is small. Together they're enough to make people not bother.

## The bet: let the tool do the tidying

If the tool handles alignment, connections and formatting, the person can stay on the idea. So I made tidy the default rather than an option:

- **Snapping is always on** and tools stay selected, which removes the little decisions that slow down the common case.
- **Grow the shape, not shrink the thought.** Labels wrap at the chosen size and the shape grows to fit, instead of the text shrinking until no one can read it.
- **Magnetic, not bossy.** Guides help when you're close and get out of the way when you place something on purpose.
- **AI stays optional.** The whiteboard is complete without a model. AI controls only appear once you connect one.

## The moment I was designing for

You think "it goes from here, to there, then splits three ways", and a minute later it's on the screen looking like you meant it. You rearrange it twice and nothing comes apart. And the drawing is still there tomorrow, on whichever computer you open.

## What I built

- **Smart connectors** that attach to shapes and follow them as you move things around.
- **Magnetic guides** that line up edges and centres without pixel-by-pixel nudging.
- **Auto-fitting labels** that wrap at a readable size and grow the shape to fit.
- **Text-to-diagram.** Type a flow like `Order -> Ship, Invoice, Notify` and get a laid-out diagram, once you connect an AI model.
- **Quick-node spawning, named frames, presentation mode, images, links, and JSON import and export**, to take a diagram from first thought to something you can present and reuse.
- **Drawings that follow you.** A whiteboard that lives in one browser is one cleared cache away from losing everything. Now you can sign in with Microsoft or a code sent to your email, with no password, and your drawings are backed up and kept in step across devices. Without signing in, everything still works and stays in your browser.

> The diagram you actually draw beats the perfect one you don't.

## Trade-offs I'd make again

- **Sync is a backup, not a dependency.** Editing happens in the browser, so it works offline, and nothing unsynced is ever dropped.
- **The newest real edit wins.** Drawings remember when you last changed them, not opened them, so a stale laptop can't overwrite this morning's work.

## What happened

A self-hostable, install-free tool that turns an idea into a presentable diagram in seconds, and now keeps your drawings safe across devices. It reinforced a product lesson I keep relearning: taking formatting work away creates more value than adding formatting options.
