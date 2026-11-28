---
title: Artha
summary: One private place for your money and the paperwork behind it. Net worth, cash flow, insurance, IDs and passwords, encrypted on your own devices.
date: '2026-10'
role: Product · Build · Ship
status: Windows + iOS
order: 0
featured: true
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
    caption: Where the money went, in plain sentences, with budgets that tell you when you're over. Demo data, obviously.
  - src: /projects/wealth-manager/trends.webp
    alt: Artha's net worth trend line, asset allocation bars, and assets versus liabilities chart.
    caption: Net worth over time, recorded automatically every time a value changes.
glance:
  problem: My money, and the documents behind it, were scattered across a dozen apps, folders and inboxes, many of them unencrypted.
  user: People in India who want one private place for net worth, spending, insurance and IDs. Me first.
  bet: If it never leaves your devices unencrypted, you'll trust it with the scary stuff, like passport scans and CVVs.
  cut: Bank linking, mandatory accounts, and any server that can read your data.
  win: '"What am I worth?" and "where did the money go?" each take one glance, and I never wonder where my passport scan is or who can see it.'
  outcome: A Windows app in five days, then an iOS app, a cash-flow ledger that reads your bank statements, and sync that needs no password and still can't read a thing.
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
  - label: Sign-in
    value: Microsoft or an emailed code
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

## A dozen apps and a passport in my inbox

I tried to answer a simple question: "What am I actually worth?" There was no quick way to find out. Bank balances lived in one app, investments in another, insurance PDFs were buried in email, ID scans sat in random chat threads, and passwords were spread across three managers.

Then I went looking for my passport scan, and found it sitting in plaintext in an email I'd sent myself. Right next to my PAN card. That part stung.

## What actually hurt

- **No single answer.** Every number existed somewhere, but never together, and never as of the same date.
- **The paperwork was the scary part.** ID scans and policy PDFs were the most sensitive things I owned, and the least protected.
- **Surprises.** Insurance renewals and ID expiries showed up when it was already a scramble.
- **Retyping everything.** Keeping records current meant copying policy numbers and loan schedules out of PDFs by hand. So, naturally, I didn't.
- **The obvious next question.** Once net worth was in one place, I wanted to know where the money went each month. That meant yet another spreadsheet.

## The bet: trust first, convenience second

Plenty of finance apps are convenient. I wanted one I'd actually trust with my passport. So the rule was: **nothing ever leaves your devices unencrypted, and nobody else ever holds the key.** Every other decision followed from that one:

- **No bank or brokerage linking.** Nothing with standing access to real banking credentials. Values are typed in, or read from a document you choose to upload.
- **Local-first.** The Windows app works fully offline, with no account at all.
- **AI is optional and bring-your-own-key.** The app works with zero calls to any model. Turn extraction on and *you* pick the provider and hold the key.

## The feeling I was after

Open the app, and "what am I worth?" is answered on one screen. Find any document from my phone in seconds. Never get blindsided by a renewal. And never feel even slightly nervous about where any of it lives.

## What I built

- **A net worth dashboard.** Assets against liabilities, allocation by category, and a trend line recorded every time something changes. It covers bank accounts, stocks, mutual funds and SIPs, PPF, EPF and NPS, real estate, loans, RSUs, gold and crypto.
- **A cash-flow ledger that reads your statements.** Drop in a bank statement as a PDF, CSV or photo and every line becomes a real, visible transaction to check. Transfers between your own accounts are matched exactly, so they don't count as spending. Budgets use everyday names like Groceries and Rent, there's a savings goal, and insights come as plain sentences instead of charts you have to interpret.
- **Paperwork that fills itself in.** Upload an insurance policy, an ID or a loan's repayment schedule, and a model you connect reads the fields in. You review and save instead of retyping.
- **A vault** for cards and logins, masked by default, with a warning for reused, weak or old passwords.
- **Reminders** before insurance renewals and ID expiries, as notifications or email.
- **An iOS app** with the dashboard, document extraction, reminders, search and biometric unlock.
- **Sync without a sync password.** Sign in with Microsoft or an emailed code. The key that encrypts your data is random and never leaves a device unprotected. A new phone or laptop gets it only when you approve it from a device that's already signed in, with the same six-digit code showing on both screens, or with a recovery key you saved once. The server stores ciphertext and nothing else.

> If I wouldn't trust a stranger's server with my passport scan, I shouldn't ask anyone else to.

## Trade-offs I'd make again

- **Passwordless, still zero-knowledge.** A sync password was one more thing to forget and to leak. Device approval took more work, but nobody, me included, can unlock your data from the server.
- **Every statement line stays visible.** The AI never hides a row. A wrong guess you can't see costs more trust than one extra row you can.

## What happened

Five days from an empty repo to a Windows installer with auto-updates, a dashboard across every asset class, AI extraction for three document types, and a database encrypted at every layer. The iOS app came next, then the cash-flow ledger, then passwordless sync. The question that started it all now takes one screen to answer, and my passport scan finally lives somewhere I'd trust.
