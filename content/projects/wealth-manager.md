---
title: Artha
summary: One private place for your money and the paperwork behind it. Net worth, cash flow, insurance and IDs, encrypted on your own devices.
date: '2026-10'
role: Product · Design · Build
status: Windows + iOS
order: 0
accent: '#5B4B8A'
tags:
  - Local-first
  - Personal finance
  - Privacy by design
cover:
  src: /projects/wealth-manager/dashboard.webp
  alt: The Artha dashboard on Windows showing net worth, total assets and liabilities, and items that need attention, filled with demo data.
gallery:
  - src: /projects/wealth-manager/cashflow.webp
    alt: Artha's Cash Flow page for November 2026 with demo data. Cards show money in, money out, what's left over against a savings goal, and the savings rate. Below are plain-sentence insights, a six-month money in versus money out chart, and spending by category with budget markers, two of them over budget.
    caption: Where the money went, in plain sentences, with budgets that tell you when you’re over. Demo data.
  - src: /projects/wealth-manager/trends.webp
    alt: Artha's net worth trend line, asset allocation bars, and assets versus liabilities chart.
    caption: Net worth over time, recorded every time a value changes. Demo data.
glance:
  problem: My money, and the documents behind it, were scattered across a dozen apps, folders and inboxes, many of them unencrypted.
  user: People in India who want one private place for net worth, spending, insurance and IDs. Me first.
  insight: For the most sensitive things people own, trust comes before convenience. Nobody uses a convenient app they don’t trust with their passport.
  bet: If data never leaves your devices unencrypted, people will trust the app with the scary stuff, like passport scans.
  win: '“What am I worth?” and “where did the money go?” each take one glance, and I never wonder who can see my passport scan.'
  outcome: A Windows app and an iOS app, a cash-flow ledger that reads bank statements, and optional sync that the server itself can’t read.
demoUrl: https://github.com/anandd512/wealth-manager/releases/latest
demoLabel: Download for Windows
repoUrl: https://github.com/anandd512/wealth-manager
buildMetrics:
  - label: First version
    value: 5 days (Windows)
  - label: Runs on
    value: Windows + iOS
  - label: Sync
    value: Optional, end-to-end encrypted
  - label: AI features
    value: Optional, bring your own key
techStack:
  - Electron
  - React 18
  - TypeScript
  - Vite
  - sql.js (SQLite)
  - Recharts
  - Expo / React Native
  - Azure Functions
  - Cosmos DB
  - Anthropic SDK
  - OpenAI SDK
aiModels:
  - Claude Sonnet 4.6
  - Claude Sonnet 5
  - Claude Opus 5.5
---

## Discovery | A passport scan in my inbox

I tried to answer a simple question: “What am I actually worth?” There was no quick way to find out. Bank balances lived in one app, investments in another, insurance policies were buried in email, and ID scans sat in random chat threads.

Then I went looking for my passport scan and found it in an unencrypted email I’d sent myself, right next to my PAN card. That part stung.

## The problem | Every number existed, never together

- **No single answer.** Every number lived somewhere, but never in one place and never as of the same date.
- **The paperwork was the scary part.** ID scans and policy documents were the most sensitive things I owned, and the least protected.
- **Surprises.** Insurance renewals and ID expiries showed up when it was already a scramble.
- **Retyping.** Keeping records current meant copying policy numbers and loan schedules out of PDFs by hand. So, naturally, I didn’t.

## Insight | Trust first, convenience second

Plenty of finance apps are convenient. But for a passport scan, convenience doesn’t matter until you trust where it lives. Trust had to be the product, with convenience built on top.

## Options and the bet | Nothing leaves your devices unencrypted

- **Linking bank accounts automatically** is the most convenient option, and it means standing access to real banking credentials.
- **A cloud app with an account** makes sync easy, and puts everything on a server that can read it.
- **A local-first app** keeps your data on your own devices, encrypted, with the cloud as an optional backup that can’t read anything. It means more typing, and more trust.

I chose local-first. The Windows app works fully offline with no account. Values are typed in or read from a document you choose to upload. AI is optional and bring-your-own-key: you pick the AI provider and use your own key, and the app works with no AI at all.

## Success metrics | One glance, no worry

- **“What am I worth?”** is answered on one screen.
- **“Where did the money go?”** is answered each month without a spreadsheet.
- **Guardrail:** nothing ever leaves a device unencrypted, even when a feature would be easier to build otherwise.

## Proof of concept | Five days to a working Windows app

The first version took five days: a net worth dashboard across every kind of asset, AI that reads three types of documents into the right fields, and an encrypted database. It answered the first question, so I kept going:

- **An iOS app** with the dashboard, documents, reminders and Face ID or Touch ID unlock.
- **A cash-flow ledger** on Windows that reads bank statements, from a PDF, a spreadsheet or a photo, into transactions you can check line by line. Transfers between your own accounts are matched so they don’t count as spending.
- **Reminders** before insurance renewals and ID expiries.
- **Sync the server can’t read.** Sign in with Microsoft or a code sent by email. The server only ever stores encrypted data, never the key. A new phone or laptop gets the key only when you approve it from a device you already use, with the same six-digit code on both screens, or with a recovery key you saved once. This is called zero-knowledge sync: the service knows nothing about what it stores.

## Trade-offs | Choices I’d make again

- **No sync password, still zero-knowledge.** A sync password was one more thing to forget and to leak. Approving new devices took more work to build, and nobody, me included, can unlock your data from the server.
- **Every statement line stays visible.** The AI never hides a row. A wrong guess you can’t see costs more trust than an extra row you can.

## Outcome and lessons | One screen, and a passport scan I trust

The question that started it now takes one screen to answer, and my passport scan finally lives somewhere I trust. The lesson: when the data is sensitive, trust isn’t one feature on the list. It decides whether anyone uses the rest of the list.
