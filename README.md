# World Cup 2026 Knockout Handicap

Static site port of the Cursor canvas analysis (backtest, xG, market value, injuries, DraftKings value).

**Live site:** after deploy → `https://<your-github-username>.github.io/world-cup-handicap-web/`

## Local development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages (free)

### One-time setup

1. Create a new **public** repo on GitHub named `world-cup-handicap-web` (or any name — the workflow uses the repo name for paths).

2. Push this project:

```bash
cd ~/Projects/world-cup-handicap-web
git add .
git commit -m "Initial commit: World Cup handicap site"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/world-cup-handicap-web.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

4. The workflow runs on push to `main`. First deploy takes ~1–2 minutes.

5. Open **Settings → Pages** for the live URL.

### Updates

```bash
git add .
git commit -m "Update analysis"
git push
```

GitHub Actions rebuilds and redeploys automatically.

### Custom domain later

Add your domain in **Settings → Pages → Custom domain**, then add the DNS records GitHub shows. Drop a `public/CNAME` file with your domain if needed.

## Build locally (same as CI)

```bash
VITE_BASE_PATH=/world-cup-handicap-web/ npm run build
npm run preview
```

Replace `world-cup-handicap-web` with your repo name if different.
