# Deploy to Network Solutions Starter Hosting

This project builds to static HTML/CSS/JS in `dist/`. Network Solutions starter hosting serves those files from your web root (usually `public_html`).

## Prerequisites

1. **Node.js 20+** on your Mac  
   Install from https://nodejs.org or run: `brew install node`
2. **Your domain** attached to the Network Solutions hosting package
3. **FTP/SFTP credentials** from Network Solutions (see Step 4)

---

## Step 1 — Build the site locally

In Terminal:

```bash
cd ~/Projects/world-cup-handicap-web
npm install
npm run build
```

You should see a `dist/` folder containing:

- `index.html`
- `assets/` (JS and CSS bundles)
- `.htaccess` (copied from `public/`)

Preview before uploading:

```bash
npm run preview
```

Open the URL shown (usually http://localhost:4173).

---

## Step 2 — Know what to upload

Upload **the contents of `dist/`**, not the `dist` folder itself.

Correct web root layout:

```
public_html/
  index.html
  .htaccess
  assets/
    index-xxxxx.js
    index-xxxxx.css
```

Wrong:

```
public_html/
  dist/
    index.html   ← site will 404 or show directory listing
```

---

## Step 3 — Find your web root in Network Solutions

1. Log in: https://www.networksolutions.com/my-account/login
2. Open your **Starter Hosting** package → **Manage**
3. Open **File Manager** (or **Website** → **File Manager`)
4. Look for the document root folder. Common names:
   - `public_html`
   - `www`
   - `htdocs`
   - sometimes the domain name as a folder

If a default `index.html` or parking page exists, **back it up** (rename to `index-old.html`) before replacing.

---

## Step 4 — Get FTP/SFTP credentials

In the hosting control panel:

1. Go to **SFTP Account Manager** (under FTP & Content Publishing)
2. Note:
   - **Host** (often `ftp.yourdomain.com` or a server hostname shown in the panel)
   - **Username**
   - **Password** (reset if needed)
   - **Port**: `22` for SFTP (recommended), or `21` for FTP

Official help:
- SFTP: https://www.networksolutions.com/help/article/configure-sftp-on-networksolutions
- FTP: https://www.networksolutions.com/help/article/pbns-ftp-how-to-connect-to-your-website

---

## Step 5 — Upload with FileZilla (recommended)

1. Install FileZilla Client: https://filezilla-project.org
2. **File → Site Manager → New Site**
   - Protocol: **SFTP** (SSH File Transfer Protocol)
   - Host: your SFTP host from Step 4
   - Port: **22**
   - Logon Type: **Normal**
   - User / Password: from Step 4
3. Connect
4. **Remote (right pane):** navigate to `public_html` (or your web root)
5. **Local (left pane):** open `~/Projects/world-cup-handicap-web/dist`
6. Select all files inside `dist/` → drag to the remote web root
7. Overwrite when prompted

**File Manager alternative:** fine for a first upload if the total size is under ~100 MB per file. For bulk updates, use SFTP.

---

## Step 6 — Verify the live site

1. Wait 1–5 minutes for DNS/cache
2. Visit `https://yourdomain.com`
3. Hard refresh: Cmd+Shift+R (Mac)

If you see a blank page:

- Open browser DevTools → Console for 404 errors on `/assets/...`
- Usually means files were uploaded into a subfolder, or `base` path is wrong (this project uses `base: "./"` for shared hosting)

---

## Step 7 — Point your domain (if not already)

If the domain is registered at Network Solutions but the site doesn’t load:

1. Hosting panel → confirm the domain is **assigned** to this hosting package
2. DNS should point the domain to Network Solutions nameservers (often automatic when domain + hosting are on the same account)
3. SSL: starter plans often include free SSL — enable **HTTPS** / **SSL** in the hosting panel if there is a toggle

---

## Updating after canvas changes

Whenever you refresh the analysis in Cursor:

1. Re-sync data (or edit `src/data.ts`)
2. Rebuild:

```bash
cd ~/Projects/world-cup-handicap-web
npm run build
```

3. Re-upload **only changed files** in `dist/` via SFTP (or upload all for simplicity)

---

## Optional: subdirectory install

To serve at `https://yourdomain.com/world-cup/` instead of the root:

1. In `vite.config.ts`, set `base: "/world-cup/"`
2. `npm run build`
3. Upload `dist/` contents into `public_html/world-cup/`

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| 403 Forbidden | Ensure `index.html` is in web root; check folder permissions |
| 404 on refresh | `.htaccess` should be present (included in `public/`) |
| Old parking page | Delete/rename old `index.html` in web root |
| Charts missing | Upload entire `assets/` folder; check console for JS errors |
| SFTP connection refused | Try port 21 FTP, or confirm SFTP is enabled in SFTP Account Manager |

---

## What this project is

Port of the Cursor canvas `world-cup-knockout-handicap.canvas.tsx` into a standard Vite + React site using Recharts. It does **not** depend on `cursor/canvas` and runs on any static host.
