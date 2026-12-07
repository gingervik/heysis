# HeySis Landing Page (`heysis.eu`)

Standalone, zero-dependency static landing page for **HeySis** (`https://heysis.eu`), linking to the app at `https://app.heysis.eu`.

## Replacing Vika's Portrait Photo
By default, the founder section uses the hand-drawn portrait at `landing/assets/vika-placeholder.svg`.
To use your real photo:
1. Save your square photo as `landing/assets/vika.jpg`.
2. In `landing/index.html`, change `./assets/vika-placeholder.svg` to `./assets/vika.jpg`.

## Deploy to Vercel (`heysis.eu`)
1. In Vercel, create a new project connected to this same GitHub repository.
2. Set **Root Directory** to `landing`.
3. Leave **Build Command** empty and **Output Directory** as `.` (Other / Static site).
4. Attach `heysis.eu` (and redirect `www.heysis.eu` → `heysis.eu`).

## Local Preview
```bash
npx serve landing
```
