# 🌸 HeySis ("My Notes")

> **Open Source Privacy-First PWA** for adolescent girls' health education, puberty guidance, and safe digital support.

[![License: MIT](https://img.shields.io/badge/Software_License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![License: CC BY 4.0](https://img.shields.io/badge/Content_&_Design-CC--BY--4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline--First-green.svg)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Informed by WHO & UNICEF](https://img.shields.io/badge/Informed_by-WHO_%26_UNICEF_Public_Guidelines-purple.svg)](#sources--disclaimer)
[![Live Demo](https://img.shields.io/badge/Demo-Live_PWA-success.svg)](https://hey-sis.vercel.app/)

---

## 📖 About

**HeySis** is an open-source Progressive Web App (PWA) designed for safe, anonymous, and compassionate health education for girls aged **5–16+**, featuring age-tailored content across five stages (`5–7`, `8–9`, `10–12`, `13–15`, `16+`) as well as a dedicated section for parents. The project combines evidence-based medicine, age-appropriate pedagogy, and digital camouflage to protect user privacy.

### Key Features:
- 📱 **PWA & Stealth Mode**: Installs under the neutral name **"My Notes"** with a blue school notebook icon.
- 🚨 **Panic Button (SOS)**: A floating button and the `Esc` hotkey instantly replace the interface with a fully functional calculator or class notes.
- 📶 **100% Offline-First**: A service worker caches text content and vector illustrations so the app works without an internet connection.
- 🔒 **No Accounts or Tracking**: No registration, phone numbers, or tracking cookies. Chat history and progress are stored strictly locally on the device (`localStorage`). When online, chat questions are processed by cloud AI through a server proxy with no link to a name or account (offline mode uses a local knowledge base).
- 📚 **Micro-learning Stories**: An Instagram Stories / Duolingo-style format with bite-sized facts, interactive quizzes, and clear metaphors.
- 💬 **Digital Big Sister**: An anonymous chat with an AI assistant trained under strict ethical guidelines—supportive without diagnosing, gentle in tone, and routing crisis situations to helplines.

---

## ⚖️ Open Source Licensing

This project follows the established open-source practice of dual-licensing software code and educational content separately:

| Component | License | Link |
| :--- | :--- | :--- |
| **Software (Code)** | **MIT License** (OSI Approved) | [LICENSE](LICENSE) |
| **Design, Illustrations & Content** | **Creative Commons Attribution 4.0 International (CC-BY 4.0)** | [LICENSE-CC-BY.md](LICENSE-CC-BY.md) |

- **Code (MIT)**: Free to use, modify, distribute, and integrate into both commercial and non-commercial projects.
- **Materials (CC-BY 4.0)**: Lesson texts, quizzes, and illustrations may be freely translated into other languages and adapted by schools and nonprofits with attribution.

---

## 🚀 Quick Start

### Prerequisites:
- Node.js 18+ (20+ recommended)
- npm 9+

### Installation & Running Locally:

```bash
# 1. Clone the repository
git clone https://github.com/gingervik/heysis.git
cd heysis

# 2. Install dependencies
npm install

# 3. Copy the environment variables template (optional)
cp .env.example .env.local

# 4. Start the local development server
npm run dev

# 5. Build for production
npm run build

# 6. Preview the production build
npm run preview
```

---

## 📂 Project Structure

```
├── public/
│   ├── favicon.svg            # Neutral blue notebook icon
│   ├── icons/                 # Stealth PWA icons (192x192, 512x512)
│   ├── manifest.webmanifest   # PWA manifest ("My Notes")
│   └── sw.js                  # Service Worker (offline-first caching)
├── src/
│   ├── components/
│   │   ├── FloatingPanicButton.jsx  # Floating SOS button
│   │   ├── PanicOverlay.jsx         # Working calculator/notes decoy screen
│   │   └── StoriesPlayer.jsx        # Tap-through Stories player with quizzes
│   ├── context/
│   │   └── AppContext.jsx           # State management (localStorage)
│   ├── data/
│   │   └── mockData.js              # Educational content, myths, and prompts
│   ├── screens/
│   │   ├── Onboarding.jsx           # Safe onboarding screen
│   │   ├── Dashboard.jsx            # Main screen (carousel + myth of the day)
│   │   └── ChatAssistant.jsx        # "Big Sister" chat (UNICEF guidelines)
│   ├── App.jsx                      # Root SPA router
│   ├── index.css                    # Tailwind CSS directives
│   └── main.jsx                     # React entry point
├── LICENSE                          # MIT + CC-BY 4.0
├── LICENSE-CC-BY.md                 # Full CC-BY 4.0 license text
└── package.json
```

---

## 🤝 Contributing

We welcome contributions from pediatricians, psychologists, educators, designers, and developers!

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/new-educational-topic`.
3. Commit your changes: `git commit -m 'feat: add topic about skincare and hygiene'`.
4. Push the branch to your fork: `git push origin feature/new-educational-topic`.
5. Open a Pull Request.

---

## 💜 Sources & Disclaimer

- **Zero Telemetry & Trackers**: Third-party analytics and trackers (Google Analytics, Yandex Metrica, Facebook Pixel, etc.) are strictly prohibited.
- **Public Sources**: Educational materials and safety guidelines are informed by publicly available publications from medical and international organizations:
  - [NHS — Puberty (normal age range 8–14)](https://www.nhs.uk/conditions/puberty/)
  - [NHS — Starting your periods](https://www.nhs.uk/conditions/periods/starting-periods/)
  - [NI Direct (NHS) — Periods & normal menstrual blood volume](https://www.nidirect.gov.uk/conditions/periods)
  - [NHS Inform — Safe tampon use & Toxic Shock Syndrome (TSS)](https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/)
  - [NIH / PubMed — Adolescent Menstrual Cycle Length (21–45 days)](https://pubmed.ncbi.nlm.nih.gov/35527220/)
  - [WHO — Adolescent Health & Development](https://www.who.int/health-topics/adolescent-health)
  - [UNICEF — Guidance on Menstrual Health and Hygiene](https://www.unicef.org/documents/guidance-menstrual-health-and-hygiene)
  - [UNICEF — Policy Guidance on AI for Children](https://www.unicef.org/innocenti/reports/policy-guidance-ai-children)
  - [Council of Europe — The Underwear Rule](https://www.coe.int/en/web/children/the-underwear-rule)
  - [Telefon Zaufania dla Dzieci i Młodzieży 116 111 (PL)](https://116111.pl/) / [Find A Helpline](https://findahelpline.com/)
- **Independent Project (Disclaimer)**: HeySis is an independent, community-built open-source project (MIT license for code and CC-BY 4.0 for content). It is **not affiliated with WHO or UNICEF** and is not an official product of either organization. This app is not a substitute for professional medical advice.
