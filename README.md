# 🧟 Zombie World

A modern, on-chain-themed zombie collectible battle game. Mint procedurally
generated zombies, level them up in the battle arena, and trade them on the
marketplace. Built with React, TypeScript, and Tailwind CSS.

Fully self-contained — **no wallet, contracts, or configuration required.**
All zombies, stats, and art are generated client-side.

## Screenshots

| Landing | My Army |
| --- | --- |
| ![Landing](docs/screenshots/01-landing.png) | ![My Army](docs/screenshots/02-army.png) |

| Battle Arena | Marketplace |
| --- | --- |
| ![Battle](docs/screenshots/03-battle.png) | ![Marketplace](docs/screenshots/04-marketplace.png) |

| Leaderboard |
| --- |
| ![Leaderboard](docs/screenshots/05-leaderboard.png) |

## Features

- **Mint** — generate a new zombie with random DNA that derives its stats and art
- **My Army** — a grid of collectible zombie cards with level, DNA, rarity, and
  win/loss stats; click through to a detail view
- **Battle Arena** — pick your zombie and an opponent, run a simulated battle
  with an animated result, and earn XP / level up
- **Marketplace** — browse zombies for sale (mock ETH prices) with rarity/price filters
- **Leaderboard** — ranked table of top zombies / players
- **Cosmetic wallet** — a demo "Connect Wallet" state with a mock address and balance
- Dark, "biohazard" aesthetic with glow effects and smooth animations

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
```

No environment variables or wallet needed — it runs as a self-contained demo.

## License

MIT
