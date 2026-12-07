# HeySis Landing Page (`heysis.eu`)

Standalone, zero-dependency, privacy-first static landing page for **HeySis** (`https://heysis.eu`), linking to the Stealth PWA at `https://app.heysis.eu`.

## Features
- **7 languages**: `en`, `ru`, `pl`, `uk`, `be`, `it`, `pt` (auto-detected from browser / `?lang=` / `localStorage`)
- **Zero tracking, zero cookies, zero external fonts/CDNs**
- **Interactive previews**: live Stealth Mode (Calculator Panic Button) demo & 5-stage age explorer (`5–7`, `8–9`, `10–12`, `13–15`, `16+`)

## Deploy to Vercel (`heysis.eu`)
1. In Vercel, create a new project connected to this same GitHub repository.
2. Set **Root Directory** to `landing`.
3. Leave **Build Command** empty and **Output Directory** as `.` (Other / Static site).
4. Attach the custom domain `heysis.eu` (and `www.heysis.eu` redirecting to `heysis.eu`).
5. Keep the main PWA project deployed from repo root `/` on `app.heysis.eu`.

## Local Preview
```bash
npx serve landing
```
