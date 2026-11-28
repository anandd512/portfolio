---
title: chessroads
summary: A chess trainer that turns "get better at chess" into one 30-minute session a day, with a 24-week plan, real puzzles, and Stockfish showing you why a move fails.
date: '2026-11'
role: Product · Design · Build
status: Live
order: 2
featured: false
accent: '#8A5D00'
tags:
  - Learning tools
  - Spaced repetition
  - Chess
cover:
  src: /projects/chessroads/cover.webp
  alt: A forks puzzle in chessroads after a wrong move. A red arrow shows the opponent's reply, and the coach says "Not the move. Your opponent replies cxd5. Material stays level for now, but your position falls apart."
gallery:
  - src: /projects/chessroads/line.webp
    alt: Learning the Giuoco Piano in chessroads. A green arrow shows the next move, and a note explains that Black mirrors you with Bc5.
    caption: Every move in the repertoire comes with a reason, so you learn plans instead of memorising moves.
  - src: /projects/chessroads/today.webp
    alt: The Today screen in dark mode, showing Week 1 of the 24-week road, today's three tasks and the weekly checkpoint.
    caption: Open it, do today's session, close it. The plan remembers where you are.
glance:
  problem: Improving players have endless puzzles, courses and videos, and no idea what to do today.
  user: Players rated roughly 1400–1900 online who play regularly but have stopped improving.
  bet: A fixed plan of short daily sessions beats a library of disconnected tools.
  cut: Choice. No menu of 50 courses, no mandatory account, no build step. One page and one road.
  win: You sit down with half an hour, know exactly what to do, and what you learned in week three is still there in month five.
  outcome: A free 24-week course that runs in any browser, with optional sign-in so your progress follows you from laptop to phone.
demoUrl: https://anandd512.github.io/chessroads/
demoLabel: Start training
repoUrl: https://github.com/anandd512/chessroads
buildMetrics:
  - label: Plan
    value: 24 weeks, 7 sessions each
  - label: Puzzles
    value: 4,000+ from Lichess
  - label: Named opening lines
    value: 3,865
  - label: Engine
    value: Stockfish 19, in your browser
  - label: Sync
    value: Optional, no passwords
  - label: Runs on
    value: Any modern browser
techStack:
  - JavaScript
  - HTML (single file)
  - Stockfish 19 (WebAssembly)
  - Web Workers
  - localStorage
  - GitHub Pages
  - Azure Functions
  - Cosmos DB
  - Node (content validator)
aiModels:
  - Claude Opus 5.5
---

## Half an hour and no idea what to do with it

Ask anyone how to get better at chess and you get the same list: do puzzles, learn your openings, play longer games, review them. All true. None of it tells you what to do tonight, when you sit down with thirty minutes and a cup of tea.

So most improving players bounce around. A few random puzzles, half an opening video, then "just one" blitz game that somehow turns into twelve. The rating doesn't move.

## Too much chess, not enough plan

- **Decision fatigue.** There's more good material than anyone could finish. Picking what to study eats the time you meant to study with.
- **Nothing connects.** Puzzles, openings and endgames live in different apps, so nothing builds on last week.
- **Feedback that doesn't teach.** Most puzzle apps mark a wrong move with a red X. Why it was wrong is left as an exercise for the reader.
- **It doesn't stick.** The line you learned in March is gone by May.

## The bet: a road, not a library

Instead of another library, build a **road**: 24 weeks from roughly 1600 to 2000, broken into sessions of about 30 minutes. Each week has a theme (forks, pins, the back rank, rook endgames…) and a checkpoint like "Hold the Philidor draw". Open it, do today's session, close it. The plan moves on, and you never have to decide what's next.

The hardest part was what to leave out. No course catalogue, no ads, no sign-up wall. The whole app, including every puzzle, line and lesson, is a single page on GitHub Pages.

## What a good day looks like

You open chessroads, it tells you what to do, and half an hour later you close it knowing you did the right work. Mistakes come back until they stop being mistakes. And if you train on the laptop in the evening and on your phone on the commute, it's the same road on both.

## What I built

- **Seven sessions a week.** Tactics plus a study task, real rapid games to play and review with a thinking routine, and a review day for anything due.
- **Puzzles that explain themselves.** Over 4,000 positions from real games in the Lichess open database, across 54 themes, with an adaptive puzzle rating. Play a wrong move and Stockfish plays the reply that refutes it, while the coach tells you what it costs.
- **A repertoire that explains itself.** 26 lines for White and Black, with a reason for every move. Learn mode, drill mode, spaced repetition, and good alternative moves accepted instead of punished. Plus twelve opening traps and an encyclopedia of 3,865 named lines to play from either side.
- **Lessons you play, not just read.** 12 middlegame and 8 endgame lessons with demos, quizzes and find-the-move positions. Endgames finish with drills against Stockfish: mate with king and rook, win the Lucena, hold the Philidor.
- **Progress that follows you.** No account needed, since progress lives in your browser. Want it on every device? Sign in with Microsoft or a six-digit code sent to your email, with no password, and your progress syncs. You can see when it last synced, download your data, or delete it all from the same screen.

> The hardest part of getting better isn't the training. It's deciding what to train today.

## Earning the right to be called a coach

In a learning product, one false "you lose a knight" costs more trust than a crash. So I treated accuracy as the main feature:

- **Honest coaching.** The coach works out what an exchange really costs before saying you lost material, and calls a reasonable move "not the idea of this lesson" instead of a blunder.
- **Reviewed like a real product.** A full product and UX review with two simulated personas, a grandmaster and a novice, found 41 issues, from puzzles with no way out to progress counts that read 29/26. All 41 are fixed.
- **Sync that never loses your work.** Signing in on a new device never overwrites a rating you earned, and chessroads asks before combining anyone else's progress with yours.

## What happened

A complete, free training course that fits in one web page, now with progress that follows you between devices. The question I set out to answer, "what should I do tonight?", has a one-button answer. The biggest lesson: in a learning product, accuracy is the feature.

## What's next

- Importing your real games from Lichess or chess.com, so the plan reacts to how you actually play.
- A beginner road, with easier puzzles below 1000.
- A repertoire tree that covers more club-level sidelines.
