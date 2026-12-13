---
title: ELI5
summary: A browser extension that explains unfamiliar terms right next to what you’re reading, simple and technical side by side, using your own AI model.
date: '2026-08'
role: Product · Design · Build
status: Chrome & Edge extension
order: 4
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
    caption: The explanation sits next to what you’re reading, not in a new tab.
glance:
  problem: Looking up a term means leaving the page, losing your place, and getting an answer that’s either too shallow or too dense.
  user: Anyone reading outside their comfort zone, which is everyone, some of the time.
  insight: The right depth depends on the reader and the term, so the answer should let you change depth instead of making you choose up front.
  bet: Bring the explanation to the page, at both depths, and let readers move between them.
  win: You finish the article you started, and understand it, without opening a new tab.
  outcome: A Chrome and Edge extension that also turns one-off lookups into a personal glossary.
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

The name comes from a phrase you’ll see online: “explain like I’m five.”

## Discovery | The tab tax

The internet is full of acronyms and jargon. Every time I hit an unfamiliar term, I paid the same small tax: open a new tab, search, skim, come back, and try to remember which paragraph I was on. Do that five times in one article and you’ve stopped reading it.

## The problem | The wrong depth, every time

Leaving the page was only half of it. The answers were rarely the right size:

- **Too shallow.** A one-line definition that uses two more words I don’t know.
- **Too dense.** A textbook entry written for people who already understand it.
- **No way to adjust.** If the first answer misses, you start a new search from scratch.

And different readers want different things. A curious newcomer wants an analogy they can picture. A technical reader wants precise detail and a source. Someone reading sensitive material doesn’t want it sent to a stranger’s server.

## Insight | Depth should be a dial, not a choice

You can’t know the right level of explanation before you understand the term. So instead of asking readers to pick, the answer should start somewhere sensible and let them turn it up or down.

## Options and the bet | Next to the page, with your own model

- **A better search page** would still mean a new tab and a lost place.
- **One answer at one level** would suit some readers and miss most.
- **A side panel with a depth dial** keeps the explanation next to the page, simple and technical together.

I chose the side panel, and made the model bring-your-own: you connect your own Azure OpenAI model, and your key and your reading stay on your device. No server of mine sits in between, and there’s no account to create.

## Success metrics | You kept reading

- **You finish the article** without leaving the page.
- **Lookups add up** to a glossary of things you now understand.
- **You trust the answer.** It’s accurate first and memorable second.

## What I built | An explanation that meets you where you are

- **Right-click a word on the page, or type one** you heard somewhere.
- **Five-part answers** that go from a plain-language starting point to technical detail, examples and reputable links.
- **Simpler, Standard and Deeper,** plus follow-up questions that remember the conversation.
- **Pins, history and export,** which turn one-off lookups into a personal glossary.

## Lessons | What I learned the hard way

- **Accuracy beats charm.** Early versions always opened with a child-friendly analogy. For a book title or a person’s name, that gave answers that were memorable and wrong. Now analogies only appear when they help.
- **Meet people where the question starts.** Selecting text missed a whole category: words you hear rather than read. A box to type a term caught those.
- **Small platform rules can break the core experience.** The browser only lets the side panel open in direct response to a click. Even a brief wait before opening it broke the main interaction, so now it opens first and looks things up second.

## Outcome | A reading companion

ELI5 takes the context-switching out of reading, and quietly turns passing questions into a learning history. The idea that stuck with me: the best explanation isn’t the simplest or the deepest. It’s the one that lets you move between both without losing your place.
