# BloxPulse

Dark-mode Roblox game analytics, developer leaderboard, and community marketplace built with React, Vite, Tailwind CSS, Lucide, and Recharts.

## Development

```bash
npm install
npm run dev
```

## Static deployment

The Vite base is set to `./`, so the generated `dist` directory can be published from a GitHub Pages repository subpath.

Chart snapshots are stored in `public/data/charts.json`. `.github/workflows/update-charts.yml` refreshes them every 30 minutes using `scripts/fetch-roblox-charts.mjs`.
