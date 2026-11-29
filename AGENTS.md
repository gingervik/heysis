# Project Instructions & Deployment Guide: HeySis PWA

## 🚀 Deployment Instructions (Vercel — Primary Production)

### Production Deployment (`https://hey-sis.vercel.app/`)
HeySis uses **Vercel** for full-stack production hosting (static PWA frontend + serverless functions `/api/chat` and `/api/tts` configured in `vercel.json`).

* **Deploy to Production:** Commit changes and push to `main` on GitHub — Vercel builds and deploys automatically:
```bash
git add -A
git commit -m "Describe changes"
git push origin main
```

---

### Optional Mirror: Firebase Hosting (Static Frontend Only)
If deploying a static mirror to Firebase Hosting:
- Run with LTS Node: `/usr/local/bin/node /opt/homebrew/bin/firebase deploy --only hosting` (or `npm run deploy:local`).
