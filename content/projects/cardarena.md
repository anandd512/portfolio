---
title: CardArena
summary: Card night, online. Judgement, Dehla Pakad and six other games for friends who now live in different cities, built so that a link in the group chat turns into a game within a minute.
date: '2026-03'
role: Product · Design · Build
status: Live
order: 1
accent: '#C05B3F'
tags:
  - Real-time multiplayer
  - Social play
  - Zero-to-one
cover:
  src: /projects/cardarena/cover.webp
  alt: 'A CardArena game of Judgement. Kabir and Zoya have played the Jack and King of Diamonds, a trump card on the felt shows Hearts called by Zoya, the line above the hand reads "Your turn: follow diamonds" with only the diamonds lit, and the side panel shows the match, first to 4 rounds, and each pair''s tricks against its target of 7.'
gallery:
  - src: /projects/cardarena/invite.webp
    alt: The screen a friend sees after tapping an invite link. It says "You're invited. Join Anand's table", Judgement, 7 rounds, 3 seats open, with a name field filled in as Priya, a grid of characters and a Take a seat button.
    caption: What a friend sees after tapping the link. Type a name, take a seat, and that’s the whole onboarding.
  - src: /projects/cardarena/lobby.webp
    alt: The CardArena table lobby around a small felt. Anand is the host at the bottom, Priya sits on the left, an AI player called Meera is Anand's partner opposite, and one seat is open with Sit here and Add AI buttons. An invite card offers the link, WhatsApp, Share and a QR code.
    caption: The host picks seats, and so partners, and fills any empty seat with an AI player.
  - src: /projects/cardarena/games.webp
    alt: The Choose a game screen with eight games, Judgement, Dehla Pakad, Badam Satti, Teen Do Paanch, Cabo, Spades, Hearts and Bridge. Badam Satti is selected, with its description, time, difficulty and buttons to continue, learn with a tutorial, read how to play or watch a demo game.
    caption: Eight games, each with a short how-to, a demo game and a tutorial.
  - src: /projects/cardarena/badam.webp
    alt: A game of Badam Satti. Four suit rows are built out from their sevens; the two end cards of each row are ringed in gold and the cards between them fold into a fan. The slot for the 5 of Clubs glows orange because the player holds it, and each opponent's avatar shows a badge with 9 cards left.
    caption: Each game gets the table it needs. In Badam Satti only the ends of each row matter, so that’s what stands out.
  - src: /projects/cardarena/teendopaanch.webp
    alt: A game of Teen Do Paanch for three. A ring of segments around each player shows their trick target, Meera has 2 of her 5, a trump card on the felt shows Clubs called by Meera, and the side panel tracks everyone's tricks against their targets.
    caption: Teen Do Paanch gives each player a target of 5, 3 or 2 tricks, drawn as a ring around them.
  - src: /projects/cardarena/stats.webp
    alt: The stats screen with win-rate bars for each game and fourteen achievements, six unlocked, including First win, Hat-trick, Game night, All four tens, First out and Bold call.
    caption: Stats and achievements, kept on your own device. Demo data.
glance:
  problem: Friends who used to play cards together now live in different cities. The group chat survived; the card table didn’t.
  user: Groups who grew up on Judgement, Dehla Pakad and the other games played around Indian family tables. My college group first.
  insight: What stopped us wasn’t the cards. It was getting four busy people into the same game at the same time.
  bet: If a link in the group chat gets everyone holding cards within a minute, the nostalgia does the rest.
  win: An ordinary weeknight turns into a game, and nobody has to explain how to join or how to play.
  outcome: My college group plays again. The table grew from two games to eight, with AI players for empty seats and tutorials for new games.
demoUrl: 'https://cardarena.azurewebsites.net/'
demoLabel: Play now
repoUrl: 'https://github.com/anandd512/cardarena'
buildMetrics:
  - label: First version
    value: 8 weeks
  - label: Runs on
    value: Any browser, phone or laptop
  - label: Games
    value: 8, for 2 to 6 players
  - label: Sign-in
    value: Optional
techStack:
  - JavaScript
  - Node.js
  - Express
  - Socket.IO
  - Azure App Service
  - Azure Cosmos DB
  - Azure Communication Services
aiModels:
  - Claude Sonnet
  - Claude Opus 4.8
  - GPT 5.4–5.6
  - Claude Opus 5.5
---

## Discovery | The group chat outlived the card table

In college, my friends and I lost whole evenings to **Judgement** and **Dehla Pakad**, two trick-taking card games that Indian families pass down like recipes. After graduation we moved to different cities. The group chat stayed busy. The card games stopped.

Every few months someone would post “remember when we played till 3am?”, everyone would reply with a laughing emoji, and nothing would happen. Nobody had stopped wanting to play. Something in between was getting in the way.

## The problem | Three things stood between “remember when” and a game

I looked for somewhere to play. Global platforms had plenty of poker and solitaire, and very little for the games we grew up with. And when I pictured my group trying to play online, the same three obstacles came up:

- **Getting everyone in.** Downloads, sign-ups and lobbies. By the time the fourth person joined, the first had wandered off.
- **Four players or nothing.** One busy friend called off the whole evening.
- **Fragile sessions.** One dropped connection froze the game for everyone else.

## Insight | A coordination problem, not a card problem

None of those obstacles had anything to do with card rules. They were about getting a few busy people into the same place at the same moment, and keeping them there. So the product had to be best at its first minute, not its hundredth game.

## Options and the bet | One link, one minute

Each obvious path had a cost:

- **A mobile app** would make notifications easy, but a download is exactly the kind of step that stalls a group.
- **One game, done perfectly,** would be simpler. But my group plays more than one game, and the hard part, the table, is the same for all of them.
- **Accounts from day one** would help build a friends list. But a sign-up wall on the first visit is where groups lose people.

The bet: if someone can drop a link in the group chat and have friends holding cards within a minute, the nostalgia does the rest. So everything between the link and the first hand was cut. It runs in the browser, accounts are optional, and AI players fill empty seats and cover anyone whose connection drops. The server deals and referees, so each phone only ever receives its own hand. Nobody can peek, and one flaky connection can’t break the game for the others.

## Success metrics | One question that mattered

Not sign-ups or time spent. One question: **does my college group play again, on an ordinary weeknight, without anyone sending instructions?**

Two signals supported it: a friend can join from a link without asking for help, and a game ends with “one more?” rather than goodbye. And one guardrail: nothing added later may slow down the path from link to first hand.

## Proof of concept | A first version that did one thing

The first version took eight weeks and did one thing: link to dealt hand, for two games, with AI players for empty seats. My group started playing again.

Then I used it for a few months and reviewed it as if it were someone else’s product. “It works” and “it feels like sitting at a table” turned out to be different products. Later rounds closed that gap:

- **Joining.** Invite links that open straight to “Join Anand’s table”, a lobby where you choose seats and partners, and a rematch button that keeps the table together.
- **Learning.** Every game has a tutorial, a demo game and a practice mode, in English or Hindi, so anyone can learn a new game before the group asks.
- **More games.** The rules for each game live in their own engine, so adding a game didn’t mean rebuilding the table. Two games became eight.
- **Better AI players.** They never see anyone’s cards. Before each move they imagine many ways the unseen cards could be dealt, play each one out, and choose the move that wins most often. (This is a Monte Carlo method: decide by simulating lots of possible futures.)
- **Friends.** Optional sign-in, with Microsoft or a code sent by email, adds friends and a friends-only leaderboard. There are no public rankings.

## Outcome and lessons | My college group plays again

The original test was simple, and it passed. A game still starts the way it used to: someone says “one round?” and everyone’s in. Two lessons I’d carry into any product:

- **Protect the first minute.** Sign-in came late and stayed optional, so that it could add memory, your record and your friends, without adding a step.
- **Remove before you add.** A running list of every move looked helpful and turned out to be noise. Taking it away made the game easier to follow than any new feature did.
