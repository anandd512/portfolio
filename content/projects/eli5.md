---
title: ELI5
summary: A browser extension that explains unfamiliar terms right where you're reading, simple and technical side by side, using your own AI model.
date: '2026-08'
role: Product · Design · Build
status: Chrome & Edge extension
order: 4
featured: false
accent: '#3976A8'
tags:
  - Browser extension
  - Learning tools
  - Privacy by design
cover:
  src: /projects/eli5/cover.webp
  alt: ELI5's side panel next to an article, explaining the term OAuth in five sections from a simple analogy to technical detail.
gallery:
  - src: /projects/eli5/in-context.webp
    alt: A full browser window with an admin guide on the left and the ELI5 side panel explaining OAuth on the right.
    caption: The whole point. The explanation sits next to what you're reading, not in a new tab.
glance:
  problem: Looking up a term means leaving the page, losing focus, and landing on an answer that's either too shallow or too dense.
  user: Anyone reading outside their comfort zone, which is everyone, some of the time.
  bet: Bring the explanation to the reader, and let them slide between simple and deep without starting over.
  cut: A backend and an account. Your key, your model, your device.
  win: You finish the article you started, and actually understand it, without opening a single new tab.
  outcome: A reading companion that turns one-off lookups into a personal glossary.
demoUrl: https://github.com/anandd512/ELI5#setup
demoLabel: Install (2 min)
repoUrl: https://github.com/anandd512/ELI5
buildMetrics:
  - label: Built in
    value: 1 week
  - label: Runs on
    value: Chrome & Edge
  - label: Model
    value: Your own Azure OpenAI
techStack:
  - JavaScript
  - HTML
  - CSS
  - Chrome Extension APIs
  - Azure OpenAI
aiModels:
  - Claude Sonnet
  - Claude Opus 4.8
  - GPT 5.4–5.6
---

## The tab tax

The internet is full of acronyms and jargon. Every time I hit an unfamiliar term, I paid the same small tax: open a new tab, search, skim, come back, and try to remember which paragraph I was on. Do that five times in one article and you've stopped reading it.

## Wrong altitude, every time

Leaving the page was only half the problem. The answers were rarely the right size:

- **Too shallow.** A one-line definition that uses two more words I don't know.
- **Too dense.** A textbook entry written for people who already understand it.
- **No way to adjust.** If the first answer misses, you start a whole new search from scratch.

When I sketched out who'd want this, the readers wanted opposite things. A curious newcomer wants an analogy they can picture. A technical reader wants the precise detail and a source. Someone handling sensitive material wants none of it routed through a stranger's server.

## The bet: bring the explanation to the page, at both depths

Instead of making people pick a level before they understand the term, give them **simple and technical together** and let them slide between the two. Keep it next to the page, not in a new tab. And let people bring their own model, so their reading and their key stay on their device.

## What good looks like

You select a word, glance at the side panel, and keep reading. If it's too simple, you go deeper. If it's too dense, you go simpler. You never lose your place. Over time, the terms you looked up turn into a glossary of things you now understand.

## What I built

- **Right-click and typed lookups**, for words on the page and ones you just heard somewhere.
- **Five-part answers** that go from a plain-language on-ramp to accurate technical detail, examples, notes, and reputable links.
- **Simpler, Standard and Deeper controls**, plus follow-up questions that remember the conversation.
- **Pins, history, and Markdown or CSV export**, which turn one-off lookups into a personal glossary.
- **Bring-your-own Azure OpenAI model**, with credentials stored locally and no application backend.
- **Streaming, safe rendering, guided setup and human-readable errors**, so it feels instant and trustworthy.

> The best explanation is the one you don't have to leave the page for.

## What I learned the hard way

- **Accuracy beats charm.** Early versions always opened with a kid-style analogy. For a book title or a person's name, that produced answers that were memorable and wrong. Now analogies only appear when they genuinely help.
- **Meet people where the question starts.** Selection-only lookups missed a whole category: things you hear, not read. A type-to-explain box caught those.
- **Small platform rules can break the core experience.** Chromium only lets the side panel open in direct response to a click. Waiting even briefly for saved settings first quietly broke "open on click". Now the panel opens instantly and then starts the lookup.

## What happened

A Chromium extension that takes the context-switching out of reading and quietly turns fleeting questions into a learning history. The insight that stuck: the right explanation isn't simpler or deeper. It's the one that lets you move between both without losing your place.

## What's next

Today it installs as an unpacked extension. A Chrome Web Store listing would make it a one-click install.
