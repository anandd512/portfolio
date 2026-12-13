---
title: ChessRoads
summary: A chess trainer that turns your own recent games into a daily 30-minute plan, on a 24-week road to your next rating goal.
date: '2026-11'
role: Product · Design · Build
status: Live
order: 2
accent: '#8A5D00'
tags:
  - Learning tools
  - Spaced repetition
  - Chess
cover:
  src: /projects/chessroads/cover.webp
  alt: A forks puzzle in ChessRoads after a wrong move. A red arrow shows the opponent's reply, and the coach says "Not the move. Your opponent replies Kxf2, and you come out about 4 pawns down."
gallery:
  - src: /projects/chessroads/games.webp
    alt: The Your games screen in ChessRoads. Imported games from Chess.com and Lichess, with a diagnosis that names the biggest leak ("left material hanging") and a button to practise it, and an openings check that says "You left your Italian Game line at move 7".
    caption: Import your games, and ChessRoads names your biggest weakness and where you left your opening preparation.
  - src: /projects/chessroads/mine.webp
    alt: A puzzle built from the player's own game. The coach says "Solved first try. In your game you played Nbd2. Bh4 was stronger, by about 4.2 pawns."
    caption: Mistakes from your own games come back as puzzles until you solve them cleanly.
  - src: /projects/chessroads/line.webp
    alt: Learning the Giuoco Piano in ChessRoads. A green arrow shows the next move, and a note explains that Black mirrors you with Bc5.
    caption: Every opening move comes with a reason, so you learn plans rather than memorise moves.
  - src: /projects/chessroads/today.webp
    alt: The Today screen in dark mode on Week 1 of the Road to 2000. An Up next card offers the rated puzzles, 4 of 10 done, with a Continue button. Below it are today's three tasks, the first ticked off, and this week's goal of one blunder or fewer per game.
    caption: Open it and do what’s next. The plan remembers where you are.
glance:
  problem: Improving players have great tools to play, review and practise, and nothing that turns last night’s mistakes into tonight’s practice.
  user: Online players rated roughly 1000–2200 who play often but have stopped improving.
  insight: Players on a plateau don’t need more material. They need someone to decide what tonight’s half hour is for.
  bet: A short daily plan that learns from the games you already play beats a library of tools you have to stitch together yourself.
  win: You sit down with half an hour, know exactly what to do, and practise the positions you got wrong last night.
  outcome: Three free 24-week roads, to 1600, 2000 and 2400, on the web and on iPhone and iPad, each built around your own games.
demoUrl: https://anandd512.github.io/chessroads/
demoLabel: Start training
repoUrl: https://github.com/anandd512/chessroads
buildMetrics:
  - label: Plan
    value: 3 roads, 24 weeks each
  - label: Your games
    value: Chess.com, Lichess or PGN
  - label: Runs on
    value: Any browser, iPhone and iPad
  - label: Sign-in
    value: Optional
techStack:
  - JavaScript
  - HTML (single file)
  - Stockfish 19 (WebAssembly)
  - Web Workers
  - Chess.com and Lichess public APIs
  - React Native (Expo)
  - GitHub Pages
  - Azure Functions
  - Cosmos DB
aiModels:
  - Claude Opus 5.5
---

## Discovery | A plateau, despite good tools

I play most of my chess on Chess.com, and I admire it as a product. It serves a beginner’s first game and a titled player’s preparation in the same calm interface.

When I wanted to get better, I paid for the top membership and used everything: game reviews, lessons, puzzles, insights. I played a lot and solved a lot. My rating stayed flat anyway.

## The problem | The gaps were between the tools

Each tool was excellent on its own. What was missing was the thread connecting them:

- **Deciding what to do.** There was more good material than anyone could finish, and choosing ate the time I had to practise.
- **Mistakes that never came back.** A game review shows where one game went wrong. Three games later the same mistake shows up again, and nothing has turned the first one into practice.
- **Openings on paper, not in games.** I’d study an opening with no easy way to check whether I actually played it.
- **A slow scoreboard.** Rating is honest but noisy. On a flat week it can’t say what’s improving.

## Insight | Your recent games are the best syllabus

Whatever I got wrong last night is, almost by definition, what I most need to practise. The analysis and the exercises already existed. They just weren’t connected to each other, or to a plan.

## Options and the bet | A training companion, not another place to play

- **A better place to play** would compete with products people love, and playing wasn’t the problem.
- **A course** would add more material and more choices, which was the very thing not working.
- **A plan built around the games people already play** lets players stay where they like playing, while the trainer reads those games and decides what to practise next.

I chose the third. ChessRoads gives you a road: 24 weeks to 1600, 2000 or 2400, depending on where you start, in sessions of about 30 minutes, with a theme and a checkpoint each week. Import your games from Chess.com or Lichess, and your mistakes, openings and use of the clock shape what comes next.

Left out on purpose: a course catalogue, ads and a sign-up wall. Game analysis runs in your browser, not on a server.

## Success metrics | The habit first, the rating later

Rating moves too slowly to be the only measure, so I judge it on three things:

- **The habit.** You open it, know what to do within seconds, and come back tomorrow.
- **The loop.** A mistake from your games shows up in practice and, later, stops showing up in your games.
- **Visible progress.** Weekly checkpoints turn green before the rating moves, so a flat week still shows what got better.

## What I built | Closing the loop between playing and practising

- **Your games, read for you.** Stockfish, the strongest open-source chess engine, runs in your browser, checks every move and names the pattern behind each mistake, like a missed fork.
- **Your mistakes become your puzzles.** They come back on a schedule until you solve them cleanly. This is spaced repetition: reviewing something just before you’d otherwise forget it.
- **An opening repertoire that checks itself** against the games you actually play, with a reason for every move.
- **Checkpoints you can see,** measured from your drills, puzzles and games, alongside thousands of puzzles from real games and lessons you play through rather than read.
- **Optional sync** between the web and the iPhone and iPad app, with Microsoft sign-in or a code sent by email.

## Key challenge | In a learning product, accuracy is the feature

One wrong “you lost a knight” costs more trust than a crash. So the coach works out what an exchange really costs before calling it a loss, only flags moves that changed the game, and calls a reasonable move “not the idea of this lesson” rather than a blunder.

To check it, I ran a product and UX review with two simulated personas, a grandmaster and a beginner. It found 41 issues, from puzzles with no way out to progress counts that didn’t add up. All 41 are fixed.

## Outcome and lessons | An answer to “what should I do tonight?”

ChessRoads closes the loop I was missing: play anywhere, import, practise your own mistakes, and watch the week’s checkpoint turn green. The question I started with now has an answer that comes from my own games.

The lesson I’m keeping: the most useful plan isn’t the most complete one. It’s the one that listens to how you actually play.
