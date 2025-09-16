YieldQuest - Gamified DeFi UI built with Next.js and Material UI

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Run dev server
```bash
npm run dev
```

Open http://localhost:3000

Pages live under `src/app/*`. Core routes:
- `/` landing
- `/map` world map
- `/quests` quests
- `/inventory` NFT inventory
- `/leaderboard` leaderboard

## Deployment on Vercel

1) Create a new Vercel project and import this repository
2) Framework preset: Next.js
3) Root directory: `yieldquest` (if monorepo)
4) Environment variables: copy from `.env.example` to Vercel
5) Build command: `next build`
6) Output directory: `.next`

## Environment Variables

See `.env.example` for placeholders. You can add provider RPC URLs, Steer API base URLs, etc.
