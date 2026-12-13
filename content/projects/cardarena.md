---
title: CardArena
summary: Card night, online. Eight card games, from Judgement and Dehla Pakad to Badam Satti, Teen Do Paanch and Bridge, for friends who scattered across cities, with invite links and AI players good enough to sit in for whoever's late.
date: '2026-03'
role: Product · Design · Build
status: Live
order: 1
featured: true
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
    caption: Tap the link in the group chat, type your name, take a seat. That's the whole onboarding.
  - src: /projects/cardarena/lobby.webp
    alt: The CardArena table lobby around a small felt. Anand is the host at the bottom, Priya sits on the left, an AI player called Meera is Anand's partner opposite, and one seat is open with Sit here and Add AI buttons. An invite card offers the link, WhatsApp, Share and a QR code.
    caption: The host picks seats, and so partners, and fills any gap with an AI player.
  - src: /projects/cardarena/games.webp
    alt: The Choose a game screen with eight games, Judgement, Dehla Pakad, Badam Satti, Teen Do Paanch, Cabo, Spades, Hearts and Bridge. Badam Satti is selected, with its description, time, difficulty and buttons to continue, learn with a tutorial, read how to play or watch a demo game.
    caption: Eight games, each with a one-line pitch, a 60-second how-to, a demo game and a tutorial.
  - src: /projects/cardarena/badam.webp
    alt: A game of Badam Satti. Four suit rows are built out from their sevens; the two end cards of each row are ringed in gold and the cards between them fold into a fan. The slot for the 5 of Clubs glows orange because the player holds it, and each opponent's avatar shows a badge with 9 cards left.
    caption: In Badam Satti only the ends of each row matter, so that's what the table shows.
  - src: /projects/cardarena/teendopaanch.webp
    alt: A game of Teen Do Paanch for three. A ring of segments around each player shows their trick target, Meera has 2 of her 5, a trump card on the felt shows Clubs called by Meera, and the side panel tracks everyone's tricks against their targets.
    caption: Teen Do Paanch gives everyone a target of 5, 3 or 2 tricks. Beat yours and next deal you draw cards blind from whoever fell short.
  - src: /projects/cardarena/stats.webp
    alt: The stats screen with win-rate bars for each game and fourteen achievements, six unlocked, including First win, Hat-trick, Game night, All four tens, First out and Bold call.
    caption: Stats and achievements, kept on your own device.
glance:
  problem: College friends scattered across cities. The group chat survived; the card table didn't.
  user: Groups who grew up on Judgement, Dehla Pakad and the other games passed around Indian family tables. My own college group was user zero.
  bet: A link in the group chat should get you from "remember when?" to a dealt hand in under a minute.
  cut: Mandatory accounts, downloads, and anything else between a shared link and the first hand.
  win: A random weeknight turns into a game, and nobody has to explain how to join, or how to play.
  outcome: My college group plays again, now across eight games. Invite links, rematches and friends keep the table together, and practice, tutorials and replays let anyone learn a new game before the group asks.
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
  - label: Languages
    value: English and हिन्दी
  - label: Sign-in
    value: Optional, no passwords
  - label: AI players
    value: Never see your cards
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

## The group chat outlived the card table

In college, my friends and I lost entire evenings to **Judgement** and **Dehla Pakad** (collect the tens). In India these games get passed down like family recipes. Then we graduated and scattered to different cities. The group chat stayed loud. The card table went quiet.

Every few months someone would post "remember when we used to play till 3am?", everyone would reply with a laughing emoji, and that was it.

## Why "just play online" didn't work

I went looking for somewhere to play, and found a gap instead. Global platforms have endless Poker and Solitaire. The games *we* actually played had almost nothing worth sending to a friend. And when I pictured our group actually trying to play online, the same few things got in the way:

- **Getting everyone to the table was the hard part.** Downloads, sign-ups and lobbies meant that by the time the fourth person got in, the first had wandered off.
- **Four players or no game.** If one friend was busy, the evening was off.
- **Wi-Fi drops ruin it for everyone.** One flaky connection and three people sit staring at a frozen hand.

None of these is about card rules. They're all about getting friends into the same room and keeping them there.

## The bet: one link, one minute

If someone can drop a link in the group chat and have friends holding cards inside a minute, the nostalgia will do the rest. So I protected that path from everything else:

- **No mandatory accounts.** A name and a character get you in.
- **Bots fill the gaps.** Short a player? An AI takes the seat. Someone drops? An AI covers their hand and gives it back when they reconnect.
- **The server is the referee.** Every player sees only their own hand, so nobody can peek through the browser's dev tools, and the game survives flaky connections.
- **A platform, not one game.** The rules live in separate game engines, so a new game means writing an engine, not rebuilding the table. Two games became eight.

## The only scoreboard that mattered

Not sign-ups, not session length. One question: **does my college group actually play again, on a random weeknight, without anyone sending instructions?**

## What I built

The first version did exactly that and nothing more. My group started playing again. Then I used it for a few months, ran a full product and design review on my own app, and found that "it works" and "it feels like sitting at a table" are two different products. The next rounds closed that gap, and then asked a new question: what if tonight the table wants to play something else?

- **Invite links that skip the menus.** Share a table on WhatsApp, as a QR code or by copying the link, and friends land on "Join Anand's table" instead of a setup wizard.
- **A real table lobby.** Pick your seat (and so your partner), add or remove AI players seat by seat, and the host deals when everyone's ready. **Rematch**, or **rematch and swap partners**, keeps the table together for one more game.
- **Eight games, one table.** Judgement, Dehla Pakad, Badam Satti and Teen Do Paanch, plus Cabo, Spades, Hearts and Bridge, for 2 to 6 players. Each game gets the board it needs: Badam Satti shows only the ends of each row, where your next card can go; Teen Do Paanch draws every player's target as a ring around them; Bridge lays the dummy face up for the declarer.
- **Trump you can't miss.** Trump sits on the felt as a card, and the moment it's decided it lands in the middle of the table: "Spades are trump". The scoreboard says what the match is played to and how many tricks each side still needs.
- **Always know whose turn it is.** The active player glows, a line above your hand says "Your turn: follow hearts", and only the cards you can play light up.
- **AI players worth losing to.** They count cards, read bids and feed their partner tens. Before every move they deal out the unseen cards many ways that fit what's happened so far, play each one to the end, and pick what wins most often. They never see your hand. Against my old rule-of-thumb bots they win about 88% of Judgement rounds.
- **Practice that teaches.** Against the AI you can take back a move, ask what it would play, or start a tutorial where a coach suggests every move. Afterwards, replay the deal trick by trick.
- **Friends, kept small and kind.** Optional sign-in, with Microsoft or an emailed code and no passwords, keeps your name, record and recent matches. Add friends by code, link or "Played with recently", see who's online, and pull them into your table with one tap. There's a friends-only leaderboard, and no public rankings.
- **Made for the phone in your hand.** Tap to lift and tap to play, rules and buttons in English or Hindi, and it installs to your home screen.
- **Little table rituals.** Real card sounds, aimed reactions, quick-chat phrases like "Sorry, partner", achievements like "Shoot the moon", and your choice of table colours and card backs.

> Minimize the distance between "remember when we used to play?" and actually playing.

## Trade-offs I'd make again

- **Sign-in is a bonus, never a gate.** Guests play exactly as before. Accounts only add memory: your record, your friends, your recent tables.
- **Leaving means leaving.** An AI covers a dropped connection and hands your seat back, but Leave is final, so you can always walk away on purpose.
- **Less on the table, more in the game.** A running list of every move looked helpful and turned out to be noise. It went, along with card counts nobody needed, so the felt shows only what helps you play the next card.

## What happened

The original success test was simple: my college group plays together again. Met. Later rounds added invites, rematches and friends, then six more games and the practice tools that let someone learn Bridge before the group asks. A game still starts the way it used to: someone says "one round?" and everyone's in.
