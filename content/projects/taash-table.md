---
title: CardArena
summary: Taash night, online. Real-time Judgement and Dehla Pakad for friends who scattered across cities, with invite links, friends, and AI players good enough to sit in for whoever's late.
date: '2026-03'
role: Product · Build · Ship
status: Live
order: 1
featured: true
accent: '#C05B3F'
tags:
  - Real-time multiplayer
  - Social play
  - Zero-to-one
cover:
  src: /projects/taash-table/table.webp
  alt: A CardArena game of Judgement. Three cards are in the trick, the status line reads "Your turn, follow Diamonds", only the playable diamonds in the hand are lit, and the side panel tracks each team's tricks against its target.
gallery:
  - src: /projects/taash-table/invite.webp
    alt: The screen a friend sees after tapping an invite link. It says "You're invited. Join Anand's table", with a name field, avatars and a Take a seat button.
    caption: Tap the link in the group chat, type your name, take a seat. That's the whole onboarding.
  - src: /projects/taash-table/lobby.webp
    alt: The CardArena table lobby with a shareable link, WhatsApp, Share and QR buttons, Anand as host, a friend called Priya in one seat, an AI partner in another, and one open seat.
    caption: The host picks seats, and so partners, and fills any gap with an AI player.
glance:
  problem: College friends scattered across cities. The group chat survived; the card table didn't.
  user: Groups who grew up on Judgement and Dehla Pakad. My own college group was user zero.
  bet: A link in the group chat should get you from "remember when?" to a dealt hand in under a minute.
  cut: Mandatory accounts, downloads, and anything else between a shared link and the first hand.
  win: A random weeknight turns into a game, and nobody has to explain how to join.
  outcome: My college group plays again. Round two made it feel like a real table, with friends, rematches and AI worth losing to.
demoUrl: 'https://cardgames-app-2026-cefpbchdg8c3hrdr.centralindia-01.azurewebsites.net/'
demoLabel: Play now
repoUrl: 'https://github.com/anandd512/cardgames'
buildMetrics:
  - label: First version
    value: 8 weeks
  - label: Runs on
    value: Any browser, phone or laptop
  - label: Games
    value: Judgement, Dehla Pakad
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

- **No mandatory accounts.** A name and an avatar get you in.
- **Bots fill the gaps.** Short a player? An AI takes the seat. Someone drops? An AI covers their hand and gives it back when they reconnect.
- **The server is the referee.** Every player sees only their own hand, so nobody can peek through the browser's dev tools, and the game survives flaky connections.
- **A platform, not one game.** The rules live in separate game engines, so adding a third game means writing an engine, not rebuilding everything.

## The only scoreboard that mattered

Not sign-ups, not session length. One question: **does my college group actually play again, on a random weeknight, without anyone sending instructions?**

## What I built

The first version did exactly that and nothing more. My group started playing again. Then I used it for a few months, ran a full product and design review on my own app, and found that "it works" and "it feels like sitting at a table" are two different products. Round two closed that gap.

- **Invite links that skip the menus.** Share a table on WhatsApp, as a QR code or by copying the link, and friends land on "Join Anand's table" instead of a three-step setup wizard.
- **A real table lobby.** Pick your seat (and so your partner), add or remove AI players seat by seat, and the host deals when everyone's ready. **Rematch**, or **rematch and swap partners**, keeps the table together for one more game.
- **Always know whose turn it is.** The active player glows, a line above your hand says "Your turn: follow ♥ Hearts", only legal cards light up, and a chime and buzz warn you at five seconds. Bids and trump calls slide over the felt, so your hand stays in view while you decide.
- **AI players worth losing to.** They count cards, read bids and feed their partner tens. Before every move they deal out the unseen cards many ways that fit what's happened so far, play each one to the end, and pick what wins most often. They never see your hand. Against my old rule-of-thumb bots they win about 88% of Judgement rounds.
- **Friends, kept small and kind.** Optional sign-in, with Microsoft or an emailed code and no passwords, keeps your name, record and recent matches. Add friends by code, link or "Played with recently", see who's online, and pull them into your table with one tap. There's a friends-only leaderboard, and no public rankings.
- **Made for the phone in your hand.** A two-row hand sorted by suit, tap to lift and tap to play, and it installs to your home screen.
- **Little table rituals.** Aimed reactions, quick-chat phrases like "Sorry, partner", and your choice of table colours and card backs.

> Minimize the distance between "remember when we used to play?" and actually playing.

## Trade-offs I'd make again

- **Sign-in is a bonus, never a gate.** Guests play exactly as before. Accounts only add memory: your record, your friends, your recent tables.
- **Leaving means leaving.** The old version auto-rejoined you, so you couldn't leave on purpose. Now Leave is final, and an AI only covers dropped connections.

## What happened

The original success test was simple: my college group plays together again. Met. Round two added invites, rematches and friends, so a game now starts the way it used to: someone says "one round?" and everyone's in.

## What's next

Rooms live in memory, which keeps everything fast, but a redeploy ends any game in progress. Saving rooms is next, then a third game, with the same one-minute path from link to first hand.
