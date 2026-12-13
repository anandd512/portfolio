---
title: ChessRoads
summary: A chess trainer that turns "get better at chess" into one 30-minute session a day, with 24-week roads to 1600, 2000 and 2400, real puzzles, and Stockfish showing you why a move fails.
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
  alt: A forks puzzle in ChessRoads after a wrong move. A red arrow shows the opponent's reply, and the coach says "Not the move. Your opponent replies Kxf2, and you come out about 4 pawns down."
gallery:
  - src: /projects/chessroads/games.webp
    alt: The Your games screen in ChessRoads. Imported games from Chess.com and Lichess, with a diagnosis that names the biggest leak ("left material hanging") and a button to practise it, and an openings check that says "You left your Italian Game line at move 7".
    caption: Import your games and ChessRoads tells you your biggest leak, and where your opening preparation broke.
  - src: /projects/chessroads/mine.webp
    alt: A puzzle built from the player's own game. The coach says "Solved first try. In your game you played Nbd2. Bh4 was stronger, by about 4.2 pawns."
    caption: Your own mistakes come back as puzzles until you solve them cleanly.
  - src: /projects/chessroads/line.webp
    alt: Learning the Giuoco Piano in ChessRoads. A green arrow shows the next move, and a note explains that Black mirrors you with Bc5.
    caption: Every move in the repertoire comes with a reason, so you learn plans instead of memorising moves.
  - src: /projects/chessroads/today.webp
    alt: The Today screen in dark mode on Week 1 of the Road to 2000. An Up next card offers the rated puzzles, 4 of 10 done, with a Continue button. Below it are today's three tasks, the first ticked off, and this week's goal of one blunder or fewer per game.
    caption: Open it and do what's up next. The plan remembers where you are, and this week's goal is measured from your games.
glance:
  problem: Improving players have great tools for playing, reviewing and practising, and nothing that turns last night's mistakes into tonight's training.
  user: Players rated roughly 1000–2200 online who play a lot but have stopped improving.
  bet: A short daily plan that learns from the games you already play beats a library of tools you have to stitch together yourself.
  cut: A second place to play. No course catalogue, no mandatory account, no server. You keep playing where you love playing; ChessRoads does the training around it.
  win: You sit down with half an hour, know exactly what to do, and the positions you practise are the ones you got wrong last night.
  outcome: Three free 24-week roads, to 1600, 2000 and 2400, on the web and on iPhone and iPad. It imports your Chess.com or Lichess games, names every mistake by its motif, turns them into puzzles, shows how you use your clock, checks your openings and measures every weekly checkpoint.
demoUrl: https://anandd512.github.io/chessroads/
demoLabel: Start training
repoUrl: https://github.com/anandd512/chessroads
buildMetrics:
  - label: Plan
    value: 3 roads, 24 weeks each
  - label: Your games
    value: Chess.com, Lichess or PGN
  - label: Puzzles
    value: 4,000+ from Lichess, plus your own
  - label: Named opening lines
    value: 3,865
  - label: Engine
    value: Stockfish 19, in your browser
  - label: Sync
    value: Optional, no passwords
  - label: Runs on
    value: Any browser, iPhone and iPad
techStack:
  - JavaScript
  - HTML (single file)
  - Stockfish 19 (WebAssembly)
  - Web Workers
  - Chess.com and Lichess public APIs
  - React Native (Expo)
  - localStorage
  - GitHub Pages
  - Azure Functions
  - Cosmos DB
  - Node (content validator)
aiModels:
  - Claude Opus 5.5
---

## The app I open every day

I play most of my chess on Chess.com, and looking at it with a product builder's eye, it's one of my favourite products to learn from. It serves a beginner's first game, a titled player's preparation, a parent setting up a child's account and a fan watching a world championship, all in one clean, calm interface. There are features for every kind of player, yet a feature you don't need never gets in your way, and the one you do need is always easy to find. The small moments are a joy too, like the little celebration when Game Review calls your move brilliant.

So when I wanted to get better, I went all in. I took a Diamond membership and used everything: unlimited Game Review, lessons, puzzles, insights. I played a lot of games and solved a lot of puzzles. My rating settled into a plateau anyway.

## What I was missing between the tools

Every tool was excellent on its own. What I was missing was the thread that ties them into a daily habit:

- **Tonight's half hour.** There's more good material than anyone could finish, and deciding what to train ate the time I had to train.
- **Mistakes that come back.** Game Review shows me exactly where one game went wrong. Three games later the same kind of mistake shows up, and nothing has turned the first one into practice.
- **Seeing my repertoire in my games.** I'd study an opening, then had no easy way to check whether I actually played it, or where I left it.
- **A scoreboard beyond rating.** Rating is honest but slow and noisy. On a flat week it can't tell me which part of my game is getting better, or what to work on next.
- **Making it stick.** The line I learned in March was gone by May.

## The bet: a road that learns from your games

Not another place to play, but a training companion for the games you already play. ChessRoads gives you a **road**: 24 weeks to 1600, 2000 or 2400, depending on where you start, broken into sessions of about 30 minutes, each week with a theme (forks, pins, rook endgames…) and a checkpoint like "Hold the Philidor draw". Each road keeps its place, so you can switch up a level and come back. And the road listens to your games: import them from Chess.com or Lichess, and your mistakes, your openings, your clock and your checkpoints shape what you practise next.

The hardest part was what to leave out. No course catalogue, no ads, no sign-up wall, and no server analysing your games. Everything, including the engine analysis, runs in a single page on GitHub Pages.

## What a good day looks like

You open ChessRoads after last night's games. It already knows about the bishop you left hanging on move 8 and the fork you missed on move 21, and both positions are in today's review. The opening you drifted out of is back in your drills. This week's checkpoint shows what's left to do. Half an hour later you close it knowing you did the right work, and next week you can see it working, even if your rating took a day off.

## What I built

- **Your games, analysed in your browser.** Link a Chess.com or Lichess username (public game data, no password), or paste PGN from anywhere, including a game from over the board. Stockfish checks every move and names the motif behind each mistake, like a fork you missed or a back-rank mate you allowed. Your biggest leak across your last ten games comes with a button to practise exactly that theme.
- **Your mistakes become your puzzles.** Up to three positions from each game join your review queue and come back until you solve them cleanly. Each one remembers the game it came from, and any move Stockfish rates as just as strong is accepted.
- **How you use your clock.** From the clock data in your games: time per move, mistakes made in time trouble or in a hurry, how much of your clock the opening takes, and one tip for the biggest problem.
- **A repertoire that checks itself.** 26 lines for White and Black with a reason for every move, learn and drill modes, and spaced repetition. Every imported game now shows where it left your repertoire. Leave a line you've learned and it comes back for drilling; meet a sideline you don't cover and ChessRoads offers the matching line from an encyclopedia of 3,865 named openings.
- **Checkpoints you can see.** Every weekly checkpoint is measured from your drills, lines, puzzles and games. Miss one and it stays on Today until you meet it. A skill profile tracks tactics, openings, endgames and real-game blunders, each with its trend.
- **Seven sessions a week.** Tactics plus a study task, rapid games to play and import, and a review day for anything due. On the road to 2400, calculation practice makes you play the whole line before it's checked.
- **Puzzles that explain themselves.** Over 4,000 positions from real games in the Lichess open database, across 54 themes, with an adaptive puzzle rating. Play a wrong move and Stockfish plays the reply that refutes it, while the coach tells you what it costs.
- **Lessons you play, not just read.** 31 lessons, from opening principles and counting attackers for the road to 1600, to calculation, prophylaxis and imbalances for the road to 2400, with demos, quizzes and find-the-move positions. Endgames finish with drills against Stockfish: mate with king and rook, win the Lucena, hold the Philidor or the Vancura, mate with bishop and knight.
- **Progress that follows you.** No account needed. Want it on every device? Sign in with Microsoft or a six-digit code sent to your email, with no password, and your progress syncs between the website and the iPhone and iPad app, which has every feature here, including Your games.

> I didn't need more tools. I needed my own games to tell me what to practise tomorrow.

## Earning the right to be called a coach

In a learning product, one false "you lose a knight" costs more trust than a crash. So I treated accuracy as the main feature:

- **Honest coaching.** The coach works out what an exchange really costs before saying you lost material, and calls a reasonable move "not the idea of this lesson" instead of a blunder.
- **Fair about your games.** A move only counts as a mistake if it cost at least one and a half pawns, and never when the game was already lost or still clearly won. The coach flags the moves that mattered, not the noise.
- **Reviewed like a real product.** A full product and UX review with two simulated personas, a grandmaster and a novice, found 41 issues, from puzzles with no way out to progress counts that read 29/26. All 41 are fixed.
- **Sync that never loses your work.** Signing in on a new device never overwrites a rating you earned, and games, puzzles and passed checkpoints from every device are kept.

## What happened

ChessRoads closes the loop I was missing: play anywhere, import, practise your own mistakes, drill the lines that broke, and watch the week's checkpoint turn green. The question I started with, "what should I do tonight?", now has an answer that comes from my own games. Two lessons I'm keeping: in a learning product, accuracy is the feature, and the best training plan is the one that listens to how you actually play.

