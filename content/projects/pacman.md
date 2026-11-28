---
title: Pacman, Rebuilt
summary: The small learning project where I found out where AI-assisted development genuinely shines, and where a builder's judgment is still irreplaceable.
date: '2025-08'
role: Learning · Build
status: Playable here
order: 5
featured: false
accent: '#E0A03C'
tags:
  - Learning project
  - Game mechanics
  - AI-assisted dev
cover:
  src: /projects/pacman/cover.webp
  alt: A game of Pacman in progress, with Pacman in the maze and the red, pink and cyan ghosts chasing.
glance:
  problem: I wanted to feel where AI-assisted development shines and where it falls over, not just read about it.
  user: Me, mostly. And anyone with arrow keys and five minutes.
  bet: A small, well-known problem with hidden depth would expose the edges fast.
  cut: Sound, levels and touch controls. Ghost behaviour and game feel were the point.
  win: It feels like Pacman, not just runs like it. And I come out knowing what to hand to AI and what to keep for myself.
  outcome: A playable game, and the confidence to build CardArena.
embedUrl: /play/pacman/
demoUrl: /play/pacman/
demoLabel: Play full screen
repoUrl: 'https://github.com/anandd512/PACMAN'
buildMetrics:
  - label: Built in
    value: 1 week
  - label: Runs on
    value: Any browser with a keyboard
  - label: Ghosts
    value: 3, each with its own brain
techStack:
  - JavaScript
  - HTML (DOM grid)
  - CSS
---

## Reading about it wasn't enough

When AI-assisted development got genuinely good, everyone had an opinion about it. I didn't want another opinion. I wanted to feel, with my own hands, where it shines and where it falls over.

## Why a "simple" game

Toy examples hide the hard parts, and big projects hide them under everything else. I needed something small enough to finish in a week, but deep enough to fight back. **Pacman** looks simple. It isn't.

Each ghost runs different pursuit logic. The red one chases you, the pink one tries to ambush where you're heading, and the cyan one mostly wanders. That interplay is what makes the game feel alive. Getting it right meant getting collisions, tile-grid movement and ghost behaviour right too, which is exactly where "it compiles" and "it's fun" part ways.

## The bar

Not "does it run", but **does it feel like Pacman?** Do the ghosts feel like they're hunting you, and does a near-miss make you flinch? I cut sound, levels and touch controls so all the effort went into that.

## What it taught me

- **Direct AI the way a senior engineer directs a team.** Clear specs in, working code out, review everything.
- **Where AI accelerates, and where judgment is irreplaceable.** Boilerplate and well-documented patterns flew. Game feel, edge cases and architecture still needed me.
- **Confidence.** Shipping this is what convinced me a real-time multiplayer platform was achievable, one milestone at a time.

## What happened

A fully playable game, and a way of building I've used on every project since. The arrow keys still work. Try it above.
