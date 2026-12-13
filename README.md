# Barangay Poblacion, City of Bacoor — Official Website

Mobile-first, bilingual (**Filipino / English**), offline-ready static civic portal for **Barangay Poblacion, City of Bacoor, Cavite**. Built with pure HTML, CSS, and vanilla JavaScript — zero external runtime dependencies and zero build tools required.

## Project Structure

```text
.
├── index.html                  # Clean semantic HTML shell, SEO/OG tags, PWA hooks
├── assets/
│   ├── styles.css              # Design tokens, responsive layout, print styles
│   ├── config.js               # Google Sheet CSV URLs, Apps Script URL, poster hashes & fallback data
│   ├── i18n.js                 # Bilingual UI dictionary (Filipino default + English)
│   ├── sheets.js               # Published Google Sheets CSV loader & offline cache
│   └── app.js                  # Routing, views, live PH hall status, search, QR & PWA logic
├── sw.js                       # Offline-first PWA Service Worker (auto-updates on deploy)
├── manifest.json               # Web App Manifest
├── icon.svg, pwa-*.png, ...    # Favicons, PWA app icons, and Open Graph preview image
├── google-apps-script/
│   ├── ConcernDesk.gs          # Free Google Apps Script backend for Concern Reporting & Tracking
│   └── SETUP.md                # Step-by-step setup for Sheets tabs, Settings keys, & ConcernDesk
└── scripts/
    ├── build.mjs               # Zero-dependency copy build into dist/ (optional for CI hosts)
    └── dev.mjs                 # Zero-dependency local preview server
```

## Updating Content & Configuration

Most barangay updates happen directly in your **Google Sheet** without editing code. To wire new Sheet tab CSV links, set your Apps Script `REPORT_API_URL`, add authorized announcement poster SHA-256 hashes, or update offline fallback data, edit [`assets/config.js`](./assets/config.js).

See [`google-apps-script/SETUP.md`](./google-apps-script/SETUP.md) for the full list of supported Sheet tabs (`Transparency`, `Ordinances`, `GarbageSchedule`, `Puroks`, `Evacuation`, `Charter`, `TicketStatus`) and `Settings` keys.

## Local Preview & Checks

No `npm install` is needed — requires only Node.js (or any static web server):

```bash
npm run dev      # Starts local preview server on http://127.0.0.1:3000
npm run check    # Verifies JavaScript syntax across all modules & sw.js
npm run build    # Copies static site cleanly into dist/
```

## Deployment

- **Cloudflare Pages (Static / No Build Step):** Connect this repo with **Build command:** *(empty)* and **Output directory:** `/`.
- **Cloudflare Pages / Netlify / Vercel (With Build Command):** **Build command:** `npm run build` and **Output directory:** `dist`.
- **GitHub Pages:** Enable GitHub Pages from branch `main`, folder `/ (root)`.
