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

## 📦 Service Worker & Caching Rules
- **Если поменялся список `ASSETS_TO_CACHE` или логика `sw.js`, поднимать `CACHE_NAME`** (например, `heysis-cache-v3` → `heysis-cache-v4`).
- Аудио выносится в отдельный кеш (`AUDIO_CACHE = 'heysis-audio-v1'`), чтобы при смене версии основного кеша не удалялись уже скачанные mp3.
- В событии `activate` удалять только старые версии основного кеша, аудио-кеш не трогать.
- Для `/data/*.json` (например, `pink-boxes-pl.json`) использовать stale-while-revalidate.
- Для `/audio/manifest.json` использовать network-first.

---

### Optional Mirror: Firebase Hosting (Static Frontend Only)
If deploying a static mirror to Firebase Hosting:
- Run with LTS Node: `/usr/local/bin/node /opt/homebrew/bin/firebase deploy --only hosting` (or `npm run deploy:local`).
