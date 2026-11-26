# 🌸 HeySis («Твоя Тайна» / «My Notes»)

> **Open Source Privacy-First PWA** for adolescent girls' health education, puberty guidance, and safe digital support.

[![License: MIT](https://img.shields.io/badge/Software_License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![License: CC BY 4.0](https://img.shields.io/badge/Content_&_Design-CC--BY--4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline--First-green.svg)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Informed by WHO & UNICEF](https://img.shields.io/badge/Informed_by-WHO_%26_UNICEF_Public_Guidelines-purple.svg)](#sources--disclaimer)
[![Live Demo](https://img.shields.io/badge/Demo-Live_PWA-success.svg)](https://hey-sis.vercel.app/)

---

## 📖 О проекте (About)

**HeySis** — это прогрессивное веб-приложение (PWA) с открытым исходным кодом, созданное для безопасного, анонимного и бережного просвещения девочек **5–16+ лет** с поэтапной адаптацией контента по возрастным группам (`5–7`, `8–9`, `10–12`, `13–15`, `16+`) и разделом для родителей. Проект объединяет доказательную медицину, педагогику взросления и цифровой камуфляж для защиты приватности.

### Ключевые возможности:
- 📱 **PWA & Stealth Mode (Камуфляж)**: устанавливается под нейтральным именем **«My Notes»** с синей иконкой школьного блокнота.
- 🚨 **Panic Button (Кнопка SOS)**: плавающая кнопка и горячая клавиша `Esc` мгновенно заменяют интерфейс на настоящий рабочий калькулятор или конспект уроков.
- 📶 **100% Offline-First**: сервис-воркер кэширует тексты и векторные иллюстрации; приложение работает без подключения к сети.
- 🔒 **Полная анонимность**: отсутствие регистрации, телефонов, cookies слежения и отправки логов на сервер. Все данные сохраняются только в локальной памяти устройства (`localStorage`).
- 📚 **Micro-learning Stories**: формат Instagram Stories / Duolingo с короткими фактами, интерактивными квизами и понятными метафорами.
- 💬 **Digital Big Sister**: анонимный чат с ИИ-ассистенткой, обученной по строгим этическим правилам: поддержка без постановки диагнозов, мягкий тон, маршрутизация кризисных ситуаций на телефоны доверия.

---

## ⚖️ Open Source Лицензии (Licensing)

Проект использует признанную мировую практику раздельного лицензирования программного кода и образовательного контента:

| Компонент | Лицензия | Ссылка |
| :--- | :--- | :--- |
| **Программное обеспечение (Код)** | **MIT License** (Одобрено Open Source Initiative — OSI) | [LICENSE](LICENSE) |
| **Дизайн, иллюстрации и контент** | **Creative Commons Attribution 4.0 International (CC-BY 4.0)** | [LICENSE-CC-BY.md](LICENSE-CC-BY.md) |

- **Код (MIT)**: разрешено свободное использование, модификация, распространение и интеграция в коммерческие и некоммерческие проекты.
- **Материалы (CC-BY 4.0)**: тексты уроков, квизы и иллюстрации могут свободно переводиться на другие языки и адаптироваться школами и фондами при сохранении указания авторства.

---

## 🚀 Быстрый старт (Quick Start)

### Требования:
- Node.js 18+ (рекомендуется 20+)
- npm 9+

### Установка и запуск:

```bash
# 1. Клонировать репозиторий
git clone https://github.com/gingervik/heysis.git
cd heysis

# 2. Установить зависимости
npm install

# 3. Скопировать шаблон переменных окружения (опционально)
cp .env.example .env.local

# 4. Запустить локальный сервер для разработки
npm run dev

# 5. Сборка для продакшена
npm run build

# 5. Просмотр готовой сборки
npm run preview
```

---

## 📂 Структура проекта

```
├── public/
│   ├── favicon.svg            # Нейтральный синий блокнот
│   ├── icons/                 # Иконки камуфляжа для PWA (192x192, 512x512)
│   ├── manifest.webmanifest   # Манифест PWA ("My Notes")
│   └── sw.js                  # Service Worker (offline-first кэширование)
├── src/
│   ├── components/
│   │   ├── FloatingPanicButton.jsx  # Плавающая кнопка SOS
│   │   ├── PanicOverlay.jsx         # Рабочий экран калькулятора/заметок
│   │   └── StoriesPlayer.jsx        # Stories Player с тапами и квизом
│   ├── context/
│   │   └── AppContext.jsx           # Управление состоянием (localStorage)
│   ├── data/
│   │   └── mockData.js              # Образовательные тексты, мифы и подсказки
│   ├── screens/
│   │   ├── Onboarding.jsx           # Экран безопасного знакомства
│   │   ├── Dashboard.jsx            # Главное меню (карусель + миф дня)
│   │   └── ChatAssistant.jsx        # Чат «Старшая Сестра» (UNICEF rules)
│   ├── App.jsx                      # Корневой маршрутизатор SPA
│   ├── index.css                    # Tailwind CSS директивы
│   └── main.jsx                     # Точка входа React
├── LICENSE                          # MIT + CC-BY 4.0
├── LICENSE-CC-BY.md                 # Полный текст CC-BY 4.0
└── package.json
```

---

## 🤝 Участие в разработке (Contributing)

Мы приветствуем вклад врачей-педиатров, психологов, педагогов, дизайнеров и разработчиков!

1. Сделайте `fork` репозитория.
2. Создайте тематическую ветку: `git checkout -b feature/new-educational-topic`.
3. Закоммитьте изменения: `git commit -m 'feat: add topic about skincare and hygiene'`.
4. Отправьте ветку в свой репозиторий: `git push origin feature/new-educational-topic`.
5. Создайте Pull Request.

---

## 💜 Безопасность, источники и дисклеймер (Sources & Disclaimer)

- **Никакой телеметрии и трекеров** сторонних сервисов (Google Analytics, Яндекс Метрика, Facebook Pixel категорически запрещены).
- **Открытые источники:** образовательные материалы и правила безопасности основаны на открытых публикациях медицинских и международных организаций:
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
- **Независимый проект (Disclaimer):** HeySis — независимый open-source проект, созданный сообществом (лицензия MIT для кода и CC-BY 4.0 для контента). Проект **не аффилирован с ВОЗ или UNICEF** и не является их официальным продуктом. Приложение не заменяет консультацию врача.
