---
title: Drawesome
summary: A browser whiteboard that does the tidying for you. Shapes snap into line and arrows stay attached, so the diagram gets drawn instead of abandoned.
date: '2026-08'
role: Product · Design · Build
status: Live
order: 3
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
    caption: Sketchy while you’re thinking, clean when you’re presenting. One toggle switches between them.
glance:
  problem: Diagram tools make you choose between a fast, crooked sketch and a neat diagram that takes too long to make.
  user: Anyone who explains how things flow, at work or for fun.
  insight: People don’t skip diagrams because drawing is hard. They skip them because tidying up is tedious.
  bet: If the tool handles alignment and connections, people will actually draw the diagram.
  win: The idea in your head is on screen, looking like you meant it, before you lose the thought.
  outcome: An install-free whiteboard with snapping, attached connectors, optional text-to-diagram and optional sync across devices.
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
  - label: Sign-in
    value: Optional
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

## Discovery | The diagram that never got drawn

I sketch how things flow all the time: a request moving between services, a user journey, who calls whom. Too often I’d open a diagramming tool, fiddle for a few minutes, then give up and write a paragraph instead. The diagram that would have made things clear never got drawn.

## The problem | Three small taxes

Every tool I tried charged at least one of these:

- **The crooked-sketch tax.** Freehand tools are fast, but boxes wobble and arrows wander, so the result looks careless.
- **The fiddle tax.** Precise editors make you place everything by hand. Move one box and you re-route every arrow attached to it.
- **The blank-page tax.** Menus, panels and modes to learn before you can draw anything.

Each one is small. Together they’re enough to make people not bother.

## Insight | Tidying, not drawing, is the bottleneck

Freehand tools had already made drawing fast. What slowed people down was everything after: lining things up, re-routing arrows, resizing text. Take that work away and the fast path and the neat path become the same path.

## Options and the bet | Tidy by default

- **More formatting options** help people who already enjoy formatting, and add menus for everyone else.
- **Templates** are quick when your idea fits one, and a detour when it doesn’t.
- **Making tidy the default** means snapping is always on, arrows stay attached to shapes, and labels grow the shape instead of shrinking the text.

I chose the third. AI stays optional: the whiteboard is complete without it, and the AI controls only appear once you connect a model of your own.

## Success metrics | Did the diagram get drawn?

- **The diagram gets finished** in the time the thought lasts, instead of turning into a paragraph.
- **Rearranging is safe.** Moving a box never breaks the diagram.
- **It’s still there tomorrow,** on whichever computer you open.

## What I built | The tool does the tidying

- **Connectors that stay attached** and follow shapes as you move them.
- **Magnetic guides** that line up edges and centres when you’re close, and let go when you place something on purpose.
- **Labels that wrap and grow the shape** instead of shrinking until no one can read them.
- **Text-to-diagram.** Type a flow like `Order -> Ship, Invoice, Notify` and get a laid-out diagram, once you connect an AI model.
- **Sync as a backup, not a requirement.** Sign in with Microsoft or a code sent by email to keep drawings on every device. Without signing in, everything works and stays in your browser.

## Outcome and lessons | Less to do, more gets drawn

An install-free tool that turns an idea into a presentable diagram in seconds, and keeps it safe across devices. It taught me something I keep relearning: taking work away from people often creates more value than giving them more options.
