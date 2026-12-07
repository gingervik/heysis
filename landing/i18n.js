/**
 * HeySis Landing Page Translations (heysis.eu)
 * 7 languages: en, ru, pl, uk, be, it, pt
 */

export const SUPPORTED_LANGS = ['en', 'ru', 'pl', 'uk', 'be', 'it', 'pt'];

export const LANG_LABELS = {
  en: 'English',
  ru: 'Русский',
  pl: 'Polski',
  uk: 'Українська',
  be: 'Беларуская',
  it: 'Italiano',
  pt: 'Português'
};

export const TRANSLATIONS = {
  en: {
    meta: {
      title: 'HeySis — Safe, Privacy-First Health & Puberty Guide for Girls (5–16+)',
      description:
        'HeySis is an open-source, privacy-first PWA for girls aged 5–16+ and parents. Age-adapted stories, offline voice, Panic Button calculator camouflage, and safe AI guidance.'
    },
    nav: {
      skip: 'Skip to content',
      what: 'What is HeySis',
      ages: 'By age',
      who: 'Who it’s for',
      safety: 'Safety',
      faq: 'FAQ',
      openApp: 'Open App',
      langLabel: 'Language'
    },
    hero: {
      eyebrow: 'Open-Source • Privacy-First • 7 Languages • Free',
      titleStart: 'Safe, honest answers about growing up —',
      titleAccent: 'without shame or tracking',
      subtitle:
        'HeySis is a free, privacy-first web app (PWA) for girls aged 5–16+ and parents. Evidence-based interactive stories, a gentle AI “Big Sister”, offline mode, and instant calculator camouflage.',
      ctaPrimary: 'Open HeySis App',
      ctaSecondary: 'Who it’s for',
      metaNoAccount: 'No accounts or cookies',
      metaOffline: 'Works 100% offline',
      metaStealth: 'Installs as “My Notes”',
      previewAppName: 'HeySis • Safe Space',
      previewPanicBtn: 'Try Stealth Mode',
      previewReturnBtn: 'Exit Calculator',
      previewCard1Tag: 'Interactive Story • 2 min',
      previewCard1Title: 'First Period: Calm Guide',
      previewCard1Desc: 'Evidence-based facts, mini quizzes, and offline voice — zero myths.',
      previewCard2Tag: 'Digital Big Sister',
      previewCard2Title: 'Ask any awkward question',
      previewCard2Desc: 'Supportive, non-diagnostic AI chat with 24/7 helpline routing.',
      previewCard3Tag: 'Parent Mode',
      previewCard3Title: 'Scripts & checklists for adults',
      previewCard3Desc: 'How to start sensitive talks gently at ages 5–16+.',
      calcTitle: 'My Notes — Calculator',
      calcHint: 'Instant Panic Button (Esc): disguises the screen as a working calculator. Type 1234 = to return.',
      previewCaption: 'Tap “Try Stealth Mode” above to see how HeySis hides the screen in one tap.'
    },
    trust: {
      t1Title: 'Evidence-based sources',
      t1Desc: 'Informed by WHO, UNICEF, NHS & Council of Europe guidelines',
      t2Title: 'Zero accounts & no ads',
      t2Desc: 'No login, no phone number, no tracking cookies or ad networks',
      t3Title: 'Offline-first PWA',
      t3Desc: 'Stories and voice narration work without internet connection',
      t4Title: 'Open Source',
      t4Desc: 'MIT license for code & CC-BY 4.0 for educational content'
    },
    what: {
      eyebrow: 'What is HeySis?',
      title: 'A pocket guide and digital big sister for every stage of growing up',
      lead:
        'Instead of scary rumors or TikTok myths, HeySis gives clear, warm, medically grounded answers in a format girls actually enjoy.',
      c1Title: 'Age-adapted Stories & Quizzes',
      c1Desc:
        'Bite-sized 2–3 minute interactive cards with gentle illustrations, myth-or-fact checks, and built-in offline voice narration across 5 age stages.',
      c1Bullets: [
        'Five tailored stages: 5–7, 8–9, 10–12, 13–15, and 16+',
        'Myth or Fact of the Day to unpack common worries',
        'Available in 7 languages with audio support'
      ],
      c2Title: 'Digital Big Sister (Safe AI Chat)',
      c2Desc:
        'An anonymous chat designed around UNICEF AI-for-Children principles: warm, clear, non-judgmental, never diagnosing, and always pointing to trusted adults or helplines in a crisis.',
      c2Bullets: [
        'Chat history stays only on the user’s device',
        'Works online via privacy proxy or offline via local knowledge base',
        'Automatic 24/7 crisis helpline cards (116 111 & local lines)'
      ],
      c3Title: 'Practical Everyday Tools',
      c3Desc:
        'Real-life helpers that turn knowledge into calm confidence at school, at home, and at the doctor’s office.',
      c3Bullets: [
        'Calm breathing & personal boundaries mini-games',
        'Emergency school pouch checklist & symptom red-flag guide',
        'Pink Box Finder: 8,500+ free period-product spots in Poland'
      ]
    },
    ages: {
      eyebrow: 'Grows with her',
      title: 'Content tailored to 5 age stages (5–16+)',
      lead:
        'Every stage uses age-appropriate language, tone, and topics — from the Underwear Rule for young kids to gynecologist prep for older teens.',
      stages: {
        '5-7': {
          label: '5–7 yrs',
          title: 'Body autonomy, hygiene & big feelings',
          desc: 'Playful, reassuring language that builds early body safety and healthy daily habits.',
          topics: [
            'The Underwear Rule: my body belongs only to me',
            'Good surprises vs. bad secrets & trusted adults',
            'Daily cleanliness & front-to-back hygiene',
            'Naming anger, fear & 3-breath calming'
          ]
        },
        '8-9': {
          label: '8–9 yrs',
          title: 'Personal boundaries, growth & friendships',
          desc: 'Clear explanations of how bodies grow and how to say a confident “No”.',
          topics: [
            'The Underwear Rule & setting clear boundaries',
            'Why baby teeth fall out & everyone grows at their own pace',
            'Handling hurt feelings, anger & making peace with friends',
            'Everyday freshness & handwashing habits'
          ]
        },
        '10-12': {
          label: '10–12 yrs',
          title: 'First periods, puberty changes & PMS',
          desc: 'Calm, practical preparation before or right as puberty begins — with zero embarrassment.',
          topics: [
            'First period guide: what to expect & school emergency kit',
            'Breast buds, asymmetry, discharge & body hair',
            'PMS mood swings, self-care & personal limits',
            'Fact vs. Myth checks for common school rumors'
          ]
        },
        '13-15': {
          label: '13–15 yrs',
          title: 'Skin, digital boundaries & cycle health',
          desc: 'Honest guidance for navigating social media pressure, acne myths, and teen cycles.',
          topics: [
            'Skin & acne care without viral TikTok myths',
            'Digital boundaries: handling photo pressure & manipulation',
            'Teen menstrual cycles (21–45 days) & safe hygiene',
            'Teen Toolkit: school kit & conversation templates'
          ]
        },
        '16+': {
          label: '16+ yrs',
          title: 'Pain red flags, medical rights & self-advocacy',
          desc: 'Respectful, mature health literacy for taking charge of well-being and medical visits.',
          topics: [
            'When period pain isn’t normal: endometriosis & red flags',
            'First gynecologist visit: what to expect & your right to say stop',
            'Symptom tracker notes & doctor-visit checklist',
            'Safe relationships, consent & emotional well-being'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Who is HeySis for?',
      title: 'Built for girls, trusted by parents, open to schools & communities',
      lead:
        'HeySis bridges the gap between what young people need to know and the safe spaces they deserve.',
      a1Badge: 'Girls & Teens (5–16+)',
      a1Title: 'A safe space with no awkwardness',
      a1Desc:
        'For girls who have questions about puberty, periods, boundaries, or emotions — whether they want to read privately, listen with voice narration, or chat anonymously.',
      a1List: [
        'Zero sign-up, zero judgment, 100% free',
        'Discreet “My Notes” app icon & Panic Button',
        'Works on any phone, even without mobile data'
      ],
      a2Badge: 'Parents & Caregivers',
      a2Title: 'Gentle help for important talks',
      a2Desc:
        'A dedicated Parent Mode with psychologist-informed conversation scripts, age-by-age guides, and checklists so you never have to guess what to say or when.',
      a2List: [
        'Ready-to-use conversation starters for ages 5–16+',
        'Myth-busters backed by NHS, WHO & UNICEF',
        'Practical first-period preparation checklists'
      ],
      a3Badge: 'Schools, Counselors & NGOs',
      a3Title: 'Open educational materials ready to share',
      a3Desc:
        'All stories, quizzes, and illustrations are licensed under CC-BY 4.0 — free to recommend to students, translate into new languages, or adapt for workshops.',
      a3List: [
        '7 languages ready out of the box (EU & Eastern Europe)',
        'Zero student data collection or GDPR headaches',
        'Free to adapt and translate with attribution'
      ],
      a4Badge: 'Open-Source Community',
      a4Title: 'Medical reviewers, translators & developers',
      a4Desc:
        'HeySis is an independent community project. Pediatricians, psychologists, educators, designers, and engineers are welcome to help expand and refine it.',
      a4List: [
        'Transparent MIT codebase on GitHub',
        'Open medical & pedagogical content review',
        'Community-driven translations & local resources'
      ]
    },
    safety: {
      eyebrow: 'Privacy & Safety by Design',
      title: 'Designed for situations where privacy truly matters',
      lead:
        'Not every girl lives in a home where she can openly search questions about her body. HeySis protects her safety at every layer.',
      s1Title: 'Stealth Mode (“My Notes”)',
      s1Desc:
        'When installed to a home screen, HeySis appears as a neutral blue school notebook named “My Notes” — never drawing unwanted attention.',
      s2Title: 'Instant Panic Button (SOS)',
      s2Desc:
        'One tap on the floating calculator icon — or pressing Esc — immediately replaces the screen with a working calculator or class notes. Entering 1234 = returns safely.',
      s3Title: 'Local-Only Data',
      s3Desc:
        'No accounts, no emails, no phone numbers, and no advertising trackers. Progress and chat history stay strictly in the device’s local storage.',
      s4Title: 'Crisis Routing & Evidence',
      s4Desc:
        'Educational materials cite public NHS, WHO, UNICEF, and Council of Europe guidelines, with direct links to free 24/7 child helplines (116 111 / Find A Helpline).',
      sourcesTitle: 'Public medical & safety references used in HeySis:'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Common questions about HeySis',
      items: [
        {
          q: 'Is HeySis really free? Are there ads or subscriptions?',
          a: 'Yes, HeySis is 100% free and open source. There are no paywalls, no subscriptions, and no third-party ads.'
        },
        {
          q: 'Do I need to create an account or enter an email?',
          a: 'No. HeySis works immediately without registration, login, phone number, or tracking cookies. Your progress and chat history stay only on your device.'
        },
        {
          q: 'How do Stealth Mode and the Panic Button work?',
          a: 'When you add the app (app.heysis.eu) to your phone’s home screen, it installs under the neutral name “My Notes” with a blue notebook icon. Inside the app, tapping the floating calculator button (or pressing Esc) instantly switches the screen to a working calculator; typing 1234 and pressing “=” brings HeySis back.'
        },
        {
          q: 'Does HeySis replace a doctor or psychologist?',
          a: 'No. HeySis provides general evidence-based health education and supportive guidance, and helps teens prepare questions for a doctor, but it is not a substitute for professional medical or psychological care.'
        },
        {
          q: 'Can schools, teachers, or NGOs use HeySis materials?',
          a: 'Yes! Educational texts, quizzes, and illustrations are licensed under Creative Commons Attribution 4.0 (CC-BY 4.0), and the software code is MIT-licensed. You can share the app, translate it, or adapt materials with attribution.'
        },
        {
          q: 'How can I contribute, partner, or contact the team?',
          a: 'Visit our GitHub repository to suggest a topic, review medical/pedagogical accuracy, translate content, or contribute code — or email us directly at info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Ready to explore HeySis?',
      desc: 'Open the web app right in your browser or install it as “My Notes” on any phone. No sign-up needed.',
      primary: 'Launch app.heysis.eu',
      secondary: 'View on GitHub',
      contactLabel: 'Questions, schools & partnerships:'
    },
    footer: {
      appLink: 'Open PWA (app.heysis.eu)',
      github: 'GitHub Repository',
      mit: 'MIT License (Code)',
      ccby: 'CC-BY 4.0 (Content)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis is an independent, community-built open-source project (MIT for code, CC-BY 4.0 for content). It is not affiliated with WHO, UNICEF, NHS, or the Council of Europe and is not a substitute for professional medical advice.'
    }
  },

  ru: {
    meta: {
      title: 'HeySis — Безопасный приватный гид о взрослении для девочек 5–16+ и родителей',
      description:
        'HeySis — бесплатное open-source PWA о здоровье, пубертате и личных границах для девочек 5–16+ и родителей. Работает офлайн, без аккаунтов, с режимом маскировки «My Notes».'
    },
    nav: {
      skip: 'Перейти к содержанию',
      what: 'Что это',
      ages: 'По возрастам',
      who: 'Для кого',
      safety: 'Безопасность',
      faq: 'Вопросы',
      openApp: 'Открыть приложение',
      langLabel: 'Язык'
    },
    hero: {
      eyebrow: 'Open-Source • Приватность • 7 языков • Бесплатно',
      titleStart: 'Спокойные и честные ответы о взрослении —',
      titleAccent: 'без стыда и слежки',
      subtitle:
        'HeySis — бесплатное приватное веб-приложение (PWA) для девочек 5–16+ и родителей. Научно обоснованные интерактивные истории, бережный ИИ-чат «Старшая сестра», работа офлайн и мгновенная маскировка под калькулятор.',
      ctaPrimary: 'Открыть HeySis',
      ctaSecondary: 'Для кого это',
      metaNoAccount: 'Без регистрации и cookies',
      metaOffline: 'Работает 100% офлайн',
      metaStealth: 'Иконка «My Notes»',
      previewAppName: 'HeySis • Твоё пространство',
      previewPanicBtn: 'Проверить маскировку',
      previewReturnBtn: 'Выйти из калькулятора',
      previewCard1Tag: 'Интерактивная история • 2 мин',
      previewCard1Title: 'Первые месячные: спокойная инструкция',
      previewCard1Desc: 'Проверенные факты, мини-квизы и офлайн-озвучка — без мифов.',
      previewCard2Tag: 'Старшая сестра (ИИ-чат)',
      previewCard2Title: 'Любой вопрос без стеснения',
      previewCard2Desc: 'Бережный диалог без диагнозов и с контактами горячих линий 24/7.',
      previewCard3Tag: 'Режим родителя',
      previewCard3Title: 'Шпаргалки и чек-листы для взрослых',
      previewCard3Desc: 'Как мягко начать важные разговоры в возрасте 5–16+.',
      calcTitle: 'My Notes — Калькулятор',
      calcHint: 'Кнопка паники (Esc): мгновенно скрывает экран под рабочий калькулятор. Код 1234 = возвращает обратно.',
      previewCaption: 'Нажмите «Проверить маскировку» выше, чтобы увидеть, как экран скрывается в один клик.'
    },
    trust: {
      t1Title: 'Доказательная база',
      t1Desc: 'Опирается на открытые материалы ВОЗ, UNICEF, NHS и Совета Европы',
      t2Title: 'Без аккаунтов и рекламы',
      t2Desc: 'Никаких логинов, номеров телефона, рекламных трекеров и cookies',
      t3Title: 'Работает офлайн',
      t3Desc: 'Истории и озвучка доступны даже без интернета',
      t4Title: 'Open Source',
      t4Desc: 'Лицензия MIT для кода и CC-BY 4.0 для учебных материалов'
    },
    what: {
      eyebrow: 'Что такое HeySis?',
      title: 'Карманный гид и цифровая старшая сестра для каждого этапа взросления',
      lead:
        'Вместо пугающих слухов и мифов из соцсетей HeySis даёт понятные, тёплые и научно проверенные ответы в удобном современном формате.',
      c1Title: 'Истории и квизы по возрасту',
      c1Desc:
        'Короткие карточки на 2–3 минуты с понятными метафорами, проверкой «Миф или Правда» и встроенной озвучкой для 5 возрастных групп.',
      c1Bullets: [
        'Пять возрастных ступеней: 5–7, 8–9, 10–12, 13–15 и 16+',
        'Рубрика «Миф или Правда дня» против тревог и предрассудков',
        '7 языков интерфейса и голосовой озвучки'
      ],
      c2Title: 'Цифровая старшая сестра (ИИ-чат)',
      c2Desc:
        'Анонимный чат, построенный по принципам UNICEF AI for Children: бережный тон, без постановки диагнозов и с перенаправлением к доверенным взрослым или на горячую линию в кризисе.',
      c2Bullets: [
        'История чата хранится только на устройстве пользователя',
        'Онлайн через приватный прокси или офлайн по локальной базе знаний',
        'Мгновенные карточки помощи (116 111 / 8-800-2000-122 / Find A Helpline)'
      ],
      c3Title: 'Практические инструменты',
      c3Desc:
        'Полезные помощники на каждый день — для школы, дома и первого визита к врачу.',
      c3Bullets: [
        'Дыхательные практики и мини-игры про личные границы',
        'Чек-лист школьной косметички и «светофор» тревожных симптомов',
        'Карта Розовых коробочек (8 500+ точек бесплатных средств гигиены в Польше)'
      ]
    },
    ages: {
      eyebrow: 'Растёт вместе с ней',
      title: 'Контент адаптирован под 5 возрастов (5–16+)',
      lead:
        'Для каждого возраста подобраны свой тон, лексика и темы — от «Правила белья» для малышек до подготовки к первому визиту к гинекологу.',
      stages: {
        '5-7': {
          label: '5–7 лет',
          title: 'Безопасность тела, чистота и большие чувства',
          desc: 'Мягкий, игровой язык, который формирует чувство личных границ и здоровые привычки.',
          topics: [
            'Правило белья: моё тело принадлежит только мне',
            'Хорошие сюрпризы и плохие секреты, круг доверенных взрослых',
            'Ежедневная гигиена и правило «спереди назад»',
            'Как замечать злость и страх и успокаиваться за 3 вдоха'
          ]
        },
        '8-9': {
          label: '8–9 лет',
          title: 'Личные границы, рост и дружба',
          desc: 'Понятные объяснения, как растёт тело и как уверенно говорить «Нет».',
          topics: [
            'Правило белья и право отказаться от неприятных объятий',
            'Почему выпадают молочные зубы и у каждого свой темп роста',
            'Слёзы, злость и как мириться с подругами без обид',
            'Привычки ежедневной свежести и мытья рук'
          ]
        },
        '10-12': {
          label: '10–12 лет',
          title: 'Первые месячные, изменения тела и ПМС',
          desc: 'Спокойная практическая подготовка до или в самом начале пубертата — без страха и неловкости.',
          topics: [
            'Первые месячные: простая инструкция и экстренная косметичка в школу',
            'Рост груди, асимметрия, выделения и новые волосы — почему это норма',
            'ПМС, перепады настроения и бережные личные границы',
            'Разбор популярных школьных мифов «Правда или Миф»'
          ]
        },
        '13-15': {
          label: '13–15 лет',
          title: 'Кожа, цифровые границы и здоровье цикла',
          desc: 'Честные ориентиры в мире соцсетей, фильтров, акне и подросткового цикла.',
          topics: [
            'Кожа и акне: уход без вредных мифов из TikTok',
            'Цифровые границы: давление в чатах, фото и манипуляции',
            'Подростковый цикл (21–45 дней) и безопасная гигиена',
            'Подростковый набор: чек-листы и шаблоны для разговоров'
          ]
        },
        '16+': {
          label: '16+ лет',
          title: 'Красные флаги боли, права пациента и забота о себе',
          desc: 'Уважительная медицинская грамотность для осознанной заботы о здоровье.',
          topics: [
            'Когда боль при месячных — не норма: эндометриоз и красные флаги',
            'Первый визит к гинекологу: как проходит и право сказать «Стоп»',
            'Заметки о симптомах и список вопросов для врача',
            'Здоровые отношения, согласие и эмоциональное благополучие'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Для кого создан HeySis?',
      title: 'Для девочек, в помощь родителям, открыт для школ и сообщества',
      lead:
        'HeySis соединяет доказательную медицину, педагогику и цифровую безопасность для всех, кто заботится о здоровье подростков.',
      a1Badge: 'Девочки и подростки (5–16+)',
      a1Title: 'Безопасное пространство без неловкости',
      a1Desc:
        'Для тех, у кого есть вопросы о теле, цикле, границах или эмоциях — можно спокойно читать самой, слушать озвучку или спросить в анонимном чате.',
      a1List: [
        'Без регистрации, осуждения и рекламы — полностью бесплатно',
        'Нейтральная иконка «My Notes» и кнопка паники',
        'Работает на любом смартфоне, даже без интернета'
      ],
      a2Badge: 'Родители и близкие',
      a2Title: 'Поддержка для важных разговоров',
      a2Desc:
        'Отдельный «Режим родителя» с подсказками психологов, сценариями разговоров по возрастам и чек-листами, чтобы не гадать, что и как сказать.',
      a2List: [
        'Готовые формулировки для деликатных тем в 5–16+ лет',
        'Факты вместо мифов с опорой на NHS, ВОЗ и UNICEF',
        'Практические чек-листы подготовки к первым месячным'
      ],
      a3Badge: 'Школы, психологи и НКО',
      a3Title: 'Открытые материалы, которыми легко делиться',
      a3Desc:
        'Тексты уроков, квизы и иллюстрации открыты под лицензией CC-BY 4.0 — их можно бесплатно рекомендовать ученицам, переводить и адаптировать.',
      a3List: [
        'Сразу 7 языков для мультикультурных классов и семей',
        'Никакого сбора персональных данных детей (дружелюбно к GDPR)',
        'Свободное использование и перевод с указанием авторства'
      ],
      a4Badge: 'Open-Source сообщество',
      a4Title: 'Врачи, педагоги, переводчики и разработчики',
      a4Desc:
        'HeySis — независимый открытый проект. Мы рады педиатрам, психологам, переводчикам, дизайнерам и разработчикам, готовым сделать знания доступнее.',
      a4List: [
        'Открытый код под лицензией MIT на GitHub',
        'Совместная проверка медицинской и возрастной точности',
        'Добавление новых языков и локальных служб помощи'
      ]
    },
    safety: {
      eyebrow: 'Приватность и безопасность по умолчанию',
      title: 'Продумано для ситуаций, когда приватность критически важна',
      lead:
        'Не у каждой девочки есть возможность открыто искать ответы о своём теле дома. HeySis защищает её на каждом уровне.',
      s1Title: 'Режим маскировки («My Notes»)',
      s1Desc:
        'При установке на экран телефона приложение выглядит как обычная синяя школьная тетрадка «My Notes» и не привлекает лишнего внимания.',
      s2Title: 'Мгновенная кнопка паники (SOS)',
      s2Desc:
        'Одно нажатие на плавающую иконку калькулятора (или клавиша Esc) сразу заменяет экран на рабочий калькулятор или конспект. Ввод 1234 = возвращает обратно.',
      s3Title: 'Данные только на устройстве',
      s3Desc:
        'Никаких аккаунтов, почты, номеров телефона и рекламных трекеров. Прогресс и история чата остаются исключительно в локальной памяти устройства.',
      s4Title: 'Кризисная помощь и источники',
      s4Desc:
        'Материалы ссылаются на публикации NHS, ВОЗ, UNICEF и Совета Европы, а при тревожных запросах сразу показывают бесплатные линии доверия 24/7.',
      sourcesTitle: 'Открытые медицинские и правозащитные источники:'
    },
    faq: {
      eyebrow: 'Частые вопросы',
      title: 'Ответы на главные вопросы о HeySis',
      items: [
        {
          q: 'HeySis действительно бесплатный? Есть ли реклама или подписки?',
          a: 'Да, HeySis полностью бесплатный и открытый проект. В приложении нет платных подписок, скрытых покупок и сторонней рекламы.'
        },
        {
          q: 'Нужно ли регистрироваться или указывать почту?',
          a: 'Нет. Приложение открывается сразу без аккаунта, пароля, номера телефона и рекламных cookies. Прогресс и переписка сохраняются только локально на устройстве.'
        },
        {
          q: 'Как работает режим маскировки и кнопка паники?',
          a: 'При установке app.heysis.eu на главный экран смартфона приложение называется «My Notes» с нейтральной иконкой синей тетради. Внутри нажатие на иконку калькулятора (или клавишу Esc) мгновенно открывает рабочий калькулятор; чтобы вернуться, наберите 1234 и нажмите «=».'
        },
        {
          q: 'Заменяет ли HeySis врача или психолога?',
          a: 'Нет. HeySis даёт проверенную базовую информацию и помогает подготовить вопросы к специалисту, но не ставит диагнозы и не заменяет очную консультацию врача или психолога.'
        },
        {
          q: 'Могут ли школы, педагоги и НКО использовать материалы HeySis?',
          a: 'Да! Все тексты, квизы и иллюстрации распространяются по лицензии Creative Commons Attribution 4.0 (CC-BY 4.0), а код — по лицензии MIT. Материалы можно свободно делиться, переводить и адаптировать с указанием авторства.'
        },
        {
          q: 'Как помочь проекту, добавить язык или связаться с командой?',
          a: 'Загляните в наш репозиторий на GitHub (можно предложить тему, помочь с вычиткой, переводом или кодом) или напишите нам напрямую на info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Попробуйте HeySis прямо сейчас',
      desc: 'Откройте веб-приложение в браузере или установите его как «My Notes» на смартфон. Без регистрации.',
      primary: 'Открыть app.heysis.eu',
      secondary: 'Проект на GitHub',
      contactLabel: 'Вопросы, школы и партнёрство:'
    },
    footer: {
      appLink: 'Открыть PWA (app.heysis.eu)',
      github: 'Репозиторий GitHub',
      mit: 'Лицензия MIT (код)',
      ccby: 'CC-BY 4.0 (контент)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis — независимый open-source проект сообщества (код: MIT, контент: CC-BY 4.0). Проект не аффилирован с ВОЗ, UNICEF, NHS или Советом Европы и не заменяет профессиональную медицинскую консультацию.'
    }
  },

  pl: {
    meta: {
      title: 'HeySis — Bezpieczny, prywatny przewodnik o dojrzewaniu dla dziewcząt (5–16+) i rodziców',
      description:
        'HeySis to darmowa aplikacja open-source (PWA) dla dziewcząt 5–16+ i rodziców. Historie dopasowane do wieku, tryb offline, kamuflaż „My Notes” i bezpieczny czat AI.'
    },
    nav: {
      skip: 'Przejdź do treści',
      what: 'Czym jest',
      ages: 'Według wieku',
      who: 'Dla kogo',
      safety: 'Bezpieczeństwo',
      faq: 'FAQ',
      openApp: 'Otwórz aplikację',
      langLabel: 'Język'
    },
    hero: {
      eyebrow: 'Open-Source • Prywatność • 7 języków • Za darmo',
      titleStart: 'Spokojne i szczere odpowiedzi o dorastaniu —',
      titleAccent: 'bez wstydu i śledzenia',
      subtitle:
        'HeySis to darmowa, prywatna aplikacja webowa (PWA) dla dziewcząt w wieku 5–16+ oraz rodziców. Oparte na wiedzy medycznej historie, wspierająca „Starsza Siostra” AI, tryb offline i kamuflaż kalkulatora.',
      ctaPrimary: 'Otwórz HeySis',
      ctaSecondary: 'Dla kogo to jest',
      metaNoAccount: 'Bez kont i plików cookies',
      metaOffline: 'Działa 100% offline',
      metaStealth: 'Ikona „My Notes”',
      previewAppName: 'HeySis • Bezpieczna przestrzeń',
      previewPanicBtn: 'Sprawdź kamuflaż',
      previewReturnBtn: 'Wyjdź z kalkulatora',
      previewCard1Tag: 'Interaktywna historia • 2 min',
      previewCard1Title: 'Pierwsza miesiączka: spokojny poradnik',
      previewCard1Desc: 'Rzetelne fakty, mini-quizy i lektor offline — bez mitów.',
      previewCard2Tag: 'Cyfrowa Starsza Siostra',
      previewCard2Title: 'Zapytaj o cokolwiek bez skrępowania',
      previewCard2Desc: 'Wspierający czat AI bez stawiania diagnoz, z numerem 116 111.',
      previewCard3Tag: 'Tryb rodzica',
      previewCard3Title: 'Scenariusze rozmów i checklisty',
      previewCard3Desc: 'Jak delikatnie rozmawiać o dojrzewaniu w wieku 5–16+.',
      calcTitle: 'My Notes — Kalkulator',
      calcHint: 'Przycisk Paniki (Esc): natychmiast zamienia ekran w działający kalkulator. Wpisz 1234 = aby wrócić.',
      previewCaption: 'Kliknij „Sprawdź kamuflaż” powyżej, aby zobaczyć, jak ekran znika jednym dotknięciem.'
    },
    trust: {
      t1Title: 'Rzetelne źródła',
      t1Desc: 'Oparte na wytycznych WHO, UNICEF, NHS i Rady Europy',
      t2Title: 'Bez kont i reklam',
      t2Desc: 'Bez logowania, numeru telefonu, reklam i śledzących cookies',
      t3Title: 'Działa offline (PWA)',
      t3Desc: 'Historie i lektor działają również bez dostępu do internetu',
      t4Title: 'Open Source',
      t4Desc: 'Licencja MIT dla kodu i CC-BY 4.0 dla materiałów edukacyjnych'
    },
    what: {
      eyebrow: 'Czym jest HeySis?',
      title: 'Kieszonkowy przewodnik i cyfrowa starsza siostra na każdy etap dorastania',
      lead:
        'Zamiast strasznych plotek i mitów z internetu HeySis daje jasne, ciepłe i sprawdzone medycznie odpowiedzi w przyjaznej formie.',
      c1Title: 'Historie i quizy dopasowane do wieku',
      c1Desc:
        'Krótkie 2–3-minutowe karty z ilustracjami, sekcją „Fakt czy Mit” oraz wbudowanym lektorem offline dla 5 grup wiekowych.',
      c1Bullets: [
        'Pięć przedziałów wiekowych: 5–7, 8–9, 10–12, 13–15 oraz 16+',
        'Codzienny „Fakt czy Mit” rozprawiający się z obawami',
        '7 wersji językowych z obsługą audio'
      ],
      c2Title: 'Cyfrowa Starsza Siostra (Bezpieczny AI)',
      c2Desc:
        'Anonimowy czat oparty na wytycznych UNICEF AI for Children: wspierający, bez diagnoz medycznych i z natychmiastowym dostępem do linii pomocy w kryzysie.',
      c2Bullets: [
        'Historia rozmów zostaje wyłącznie na urządzeniu użytkowniczki',
        'Tryb online przez prywatne proxy lub offline z lokalną bazą wiedzy',
        'Karty pomocy 24/7: Telefon Zaufania 116 111 i Find A Helpline'
      ],
      c3Title: 'Praktyczne narzędzia na co dzień',
      c3Desc:
        'Pomocne funkcje, które zamieniają wiedzę w spokój w szkole, w domu i u lekarza.',
      c3Bullets: [
        'Ćwiczenia oddechowe i mini-gry o granicach osobistych',
        'Checklista szkolnej kosmetyczki i „sygnalizacja” objawów alarmowych',
        'Mapa Różowych Skrzyneczek: ponad 8 500 punktów z darmowymi środkami w Polsce'
      ]
    },
    ages: {
      eyebrow: 'Rośnie razem z nią',
      title: 'Treści dopasowane do 5 etapów wieku (5–16+)',
      lead:
        'Każdy etap ma własny język, ton i tematy — od Reguły Bielizny dla najmłodszych po przygotowanie do pierwszej wizyty u ginekologa.',
      stages: {
        '5-7': {
          label: '5–7 lat',
          title: 'Granice ciała, higiena i wielkie emocje',
          desc: 'Ciepły, zrozumiały język budujący poczucie bezpieczeństwa i dobre nawyki.',
          topics: [
            'Reguła Bielizny: moje ciało należy tylko do mnie',
            'Dobre niespodzianki a złe sekrety i zaufani dorośli',
            'Codzienna higiena i zasada „od przodu do tyłu”',
            'Nazywanie złości, strachu i uspokajający oddech'
          ]
        },
        '8-9': {
          label: '8–9 lat',
          title: 'Granice osobiste, wzrost i przyjaźń',
          desc: 'Proste wyjaśnienia zmian w ciele oraz tego, jak pewnie mówić „Nie”.',
          topics: [
            'Reguła Bielizny i prawo do odmowy niechcianego dotyku',
            'Dlaczego wypadają zęby mleczne i każdy rośnie we własnym tempie',
            'Radzenie sobie ze złością i godzenie się z przyjaciółmi',
            'Codzienne nawyki świeżości i mycia rąk'
          ]
        },
        '10-12': {
          label: '10–12 lat',
          title: 'Pierwsza miesiączka, dojrzewanie i PMS',
          desc: 'Spokojne przygotowanie przed lub na początku dojrzewania — bez tabu.',
          topics: [
            'Pierwsza miesiączka: instrukcja i szkolny zestaw awaryjny',
            'Wzrost piersi, asymetria, wydzielina i owłosienie jako norma',
            'PMS, wahania nastroju i dbanie o własne granice',
            'Fakt czy Mit o najczęstszych szkolnych pytaniach'
          ]
        },
        '13-15': {
          label: '13–15 lat',
          title: 'Skóra, granice w sieci i zdrowy cykl',
          desc: 'Rzetelne wsparcie wobec presji mediów społecznościowych, trądziku i nieregularnych cykli.',
          topics: [
            'Skóra i trądzik bez szkodliwych mitów z TikToka',
            'Granice cyfrowe: presja w czatach, zdjęcia i manipulacja',
            'Cykl nastolatki (21–45 dni) i bezpieczna higiena',
            'Przybornik nastolatki: checklisty i gotowe zwroty'
          ]
        },
        '16+': {
          label: '16+ lat',
          title: 'Czerwone flagi bólu, prawa pacjentki i dbanie o siebie',
          desc: 'Dojrzała edukacja zdrowotna wspierająca świadome decyzje i wizyty lekarskie.',
          topics: [
            'Kiedy ból miesiączkowy nie jest normą: endometrioza i czerwone flagi',
            'Pierwsza wizyta u ginekologa: przebieg i prawo powiedzenia „Stop”',
            'Notatki o objawach i lista pytań do lekarza',
            'Zdrowe relacje, zgoda i dobrostan psychiczny'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Dla kogo jest HeySis?',
      title: 'Dla dziewcząt, pomocne dla rodziców, otwarte dla szkół i organizacji',
      lead:
        'HeySis łączy medycynę opartą na faktach, pedagogikę i cyfrową prywatność.',
      a1Badge: 'Dziewczęta i nastolatki (5–16+)',
      a1Title: 'Bezpieczna przestrzeń bez skrępowania',
      a1Desc:
        'Dla każdej dziewczyny z pytaniami o dojrzewanie, okres, granice lub emocje — może czytać prywatnie, słuchać lektora lub porozmawiać anonimowo.',
      a1List: [
        'Bez rejestracji, oceniania i reklam — w 100% za darmo',
        'Dyskretna ikona „My Notes” i przycisk paniki',
        'Działa na każdym telefonie, nawet bez internetu'
      ],
      a2Badge: 'Rodzice i opiekunowie',
      a2Title: 'Łagodne wsparcie w ważnych rozmowach',
      a2Desc:
        'Osobny Tryb Rodzica ze scenariuszami rozmów, wskazówkami psychologów i checklistami dopasowanymi do wieku dziecka.',
      a2List: [
        'Gotowe podpowiedzi, jak rozmawiać w wieku 5–16+',
        'Fakty oparte na wytycznych NHS, WHO i UNICEF',
        'Praktyczne listy przygotowań do pierwszej miesiączki'
      ],
      a3Badge: 'Szkoły, pedagodzy i NGO',
      a3Title: 'Otwarte materiały edukacyjne do wykorzystania',
      a3Desc:
        'Wszystkie lekcje, quizy i ilustracje są na licencji CC-BY 4.0 — można je bezpłatnie polecać uczennicom, tłumaczyć i adaptować.',
      a3List: [
        '7 gotowych wersji językowych dla wielokulturowych klas',
        'Brak zbierania danych uczennic (zgodność z RODO)',
        'Swobodne wykorzystanie i tłumaczenie z podaniem źródła'
      ],
      a4Badge: 'Społeczność Open-Source',
      a4Title: 'Lekarze, psychologowie, tłumacze i programiści',
      a4Desc:
        'HeySis to niezależny projekt społecznościowy. Zapraszamy specjalistów zdrowia, edukatorów, tłumaczy i twórców kodu.',
      a4List: [
        'Przejrzysty kod na licencji MIT w serwisie GitHub',
        'Otwarta weryfikacja treści medycznych i pedagogicznych',
        'Nowe języki i lokalne punkty wsparcia'
      ]
    },
    safety: {
      eyebrow: 'Prywatność i bezpieczeństwo od podstaw',
      title: 'Zaprojektowane z myślą o realnym bezpieczeństwie',
      lead:
        'Nie każda nastolatka może swobodnie szukać w domu informacji o swoim ciele. HeySis chroni jej prywatność na każdym kroku.',
      s1Title: 'Tryb kamuflażu („My Notes”)',
      s1Desc:
        'Po dodaniu na ekran telefonu aplikacja wyświetla się jako neutralny niebieski zeszyt o nazwie „My Notes”.',
      s2Title: 'Natychmiastowy Przycisk Paniki (SOS)',
      s2Desc:
        'Jedno dotknięcie ikony kalkulatora (lub klawisz Esc) natychmiast zamienia widok w działający kalkulator lub notatki. Kod 1234 = przywraca aplikację.',
      s3Title: 'Dane tylko na urządzeniu',
      s3Desc:
        'Bez kont, e-maili, numerów telefonu i reklamowych trackerów. Postępy i historia czatu pozostają wyłącznie lokalnie.',
      s4Title: 'Wsparcie w kryzysie i źródła',
      s4Desc:
        'Materiały odwołują się do NHS, WHO, UNICEF i Rady Europy oraz zapewniają szybki dostęp do bezpłatnego numeru 116 111.',
      sourcesTitle: 'Publiczne źródła medyczne i bezpieczeństwa:'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Najczęstsze pytania o HeySis',
      items: [
        {
          q: 'Czy HeySis jest naprawdę darmowe? Czy są reklamy?',
          a: 'Tak, HeySis jest w 100% darmowe i open-source. Nie ma subskrypcji, ukrytych opłat ani reklam.'
        },
        {
          q: 'Czy trzeba zakładać konto lub podawać e-mail?',
          a: 'Nie. Aplikacja działa od razu bez rejestracji, logowania i śledzących plików cookies. Postępy i czat zapisują się wyłącznie na Twoim urządzeniu.'
        },
        {
          q: 'Jak działa tryb kamuflażu i Przycisk Paniki?',
          a: 'Po dodaniu app.heysis.eu do ekranu głównego aplikacja instaluje się jako „My Notes” z ikoną niebieskiego zeszytu. W środku przycisk kalkulatora (lub klawisz Esc) od razu ukrywa ekran pod działającym kalkulatorem; wpisanie 1234 i „=” wraca do HeySis.'
        },
        {
          q: 'Czy HeySis zastępuje lekarza lub psychologa?',
          a: 'Nie. HeySis dostarcza rzetelnej wiedzy edukacyjnej i pomaga przygotować pytania na wizytę, ale nie zastępuje profesjonalnej porady medycznej ani psychologicznej.'
        },
        {
          q: 'Czy szkoły i organizacje mogą korzystać z materiałów HeySis?',
          a: 'Tak! Treści edukacyjne i ilustracje są udostępniane na licencji CC-BY 4.0, a kod na licencji MIT. Możesz je polecać, tłumaczyć i adaptować z podaniem autorstwa.'
        },
        {
          q: 'Jak mogę wesprzeć projekt, dodać język lub się skontaktować?',
          a: 'Odwiedź nasze repozytorium na GitHubie (możesz zaproponować temat, pomóc w weryfikacji, tłumaczeniu lub kodzie) albo napisz do nas na info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Gotowa poznać HeySis?',
      desc: 'Otwórz aplikację w przeglądarce lub zainstaluj ją jako „My Notes” na telefonie. Bez rejestracji.',
      primary: 'Uruchom app.heysis.eu',
      secondary: 'Zobacz na GitHubie',
      contactLabel: 'Pytania, szkoły i partnerstwa:'
    },
    footer: {
      appLink: 'Otwórz PWA (app.heysis.eu)',
      github: 'Repozytorium GitHub',
      mit: 'Licencja MIT (kod)',
      ccby: 'CC-BY 4.0 (treści)',
      helpline: 'Telefon Zaufania 116 111',
      disclaimer:
        'HeySis to niezależny, otwarty projekt społecznościowy (kod: MIT, treści: CC-BY 4.0). Nie jest oficjalnym produktem WHO, UNICEF, NHS ani Rady Europy i nie zastępuje porady lekarskiej.'
    }
  },

  uk: {
    meta: {
      title: 'HeySis — Безпечний приватний гід про дорослішання для дівчат 5–16+ і батьків',
      description:
        'HeySis — безкоштовний open-source PWA-додаток для дівчат 5–16+ та батьків. Історії за віком, офлайн-озвучка, маскування «My Notes» і дбайливий ШІ-чат.'
    },
    nav: {
      skip: 'Перейти до змісту',
      what: 'Що це',
      ages: 'За віком',
      who: 'Для кого',
      safety: 'Безпека',
      faq: 'Питання',
      openApp: 'Відкрити додаток',
      langLabel: 'Мова'
    },
    hero: {
      eyebrow: 'Open-Source • Приватність • 7 мов • Безкоштовно',
      titleStart: 'Спокійні й чесні відповіді про дорослішання —',
      titleAccent: 'без сорому та стеження',
      subtitle:
        'HeySis — безкоштовний приватний веб-додаток (PWA) для дівчат 5–16+ та батьків. Науково обґрунтовані інтерактивні історії, дбайлива «Старша сестра» ШІ, робота офлайн і миттєве маскування під калькулятор.',
      ctaPrimary: 'Відкрити HeySis',
      ctaSecondary: 'Для кого це',
      metaNoAccount: 'Без акаунтів і cookies',
      metaOffline: 'Працює 100% офлайн',
      metaStealth: 'Іконка «My Notes»',
      previewAppName: 'HeySis • Твій простір',
      previewPanicBtn: 'Спробувати маскування',
      previewReturnBtn: 'Вийти з калькулятора',
      previewCard1Tag: 'Інтерактивна історія • 2 хв',
      previewCard1Title: 'Перші місячні: спокійна інструкція',
      previewCard1Desc: 'Перевірені факти, міні-квізи й офлайн-озвучка — без міфів.',
      previewCard2Tag: 'Цифрова Старша Сестра',
      previewCard2Title: 'Будь-яке питання без ніяковості',
      previewCard2Desc: 'Підтримуючий ШІ-чат без діагнозів і з лініями допомоги 24/7.',
      previewCard3Tag: 'Режим батьків',
      previewCard3Title: 'Підказки й чек-листи для дорослих',
      previewCard3Desc: 'Як делікатно почати важливі розмови у віці 5–16+.',
      calcTitle: 'My Notes — Калькулятор',
      calcHint: 'Кнопка паніки (Esc): миттєво перетворює екран на робочий калькулятор. Введіть 1234 = щоб повернутися.',
      previewCaption: 'Натисніть «Спробувати маскування» вище, щоб побачити, як екран ховається в один дотик.'
    },
    trust: {
      t1Title: 'Доказові джерела',
      t1Desc: 'Спирається на відкриті рекомендації ВООЗ, UNICEF, NHS і Ради Європи',
      t2Title: 'Без акаунтів і реклами',
      t2Desc: 'Жодних реєстрацій, номерів телефону, реклами й cookies',
      t3Title: 'Працює офлайн',
      t3Desc: 'Історії та озвучка доступні навіть без інтернету',
      t4Title: 'Open Source',
      t4Desc: 'Ліцензія MIT для коду та CC-BY 4.0 для навчальних матеріалів'
    },
    what: {
      eyebrow: 'Що таке HeySis?',
      title: 'Кишеньковий гід і цифрова старша сестра для кожного етапу дорослішання',
      lead:
        'Замість страшних чуток і міфів із соцмереж HeySis дає зрозумілі, теплі та медично перевірені відповіді у зручному форматі.',
      c1Title: 'Історії та квізи за віком',
      c1Desc:
        'Короткі картки на 2–3 хвилини з ілюстраціями, перевіркою «Міф чи Правда» та вбудованою офлайн-озвучкою для 5 вікових етапів.',
      c1Bullets: [
        'П’ять вікових груп: 5–7, 8–9, 10–12, 13–15 та 16+',
        'Щоденний «Міф чи Правда» проти тривог і стереотипів',
        '7 мов інтерфейсу та озвучення'
      ],
      c2Title: 'Цифрова Старша Сестра (ШІ-чат)',
      c2Desc:
        'Анонімний чат за принципами UNICEF AI for Children: підтримуючий тон, без встановлення діагнозів і з направленням до довірених дорослих чи гарячих ліній у кризі.',
      c2Bullets: [
        'Історія чату зберігається лише на пристрої користувачки',
        'Онлайн через приватний проксі або офлайн із локальною базою знань',
        'Миттєві картки допомоги 24/7 (116 111 / Find A Helpline)'
      ],
      c3Title: 'Практичні інструменти на щодень',
      c3Desc:
        'Зручні помічники для школи, дому та першого візиту до лікаря.',
      c3Bullets: [
        'Дихальні вправи та міні-ігри про особисті кордони',
        'Чек-лист шкільної косметички та «світлофор» тривожних симптомів',
        'Пошук Рожевих скриньок (8 500+ точок безкоштовної гігієни в Польщі)'
      ]
    },
    ages: {
      eyebrow: 'Росте разом із нею',
      title: 'Контент адаптовано для 5 вікових груп (5–16+)',
      lead:
        'Кожен етап має власну мову, тон і теми — від «Правила білизни» для найменших до підготовки до першого візиту до гінеколога.',
      stages: {
        '5-7': {
          label: '5–7 років',
          title: 'Безпека тіла, гігієна та великі почуття',
          desc: 'М’яка ігрова мова, що формує відчуття власних кордонів і корисні звички.',
          topics: [
            'Правило білизни: моє тіло належить лише мені',
            'Хороші сюрпризи та погані секрети, довірені дорослі',
            'Щоденна чистота та правило «спереду назад»',
            'Як розпізнавати злість і страх та заспокоїтися за 3 вдихи'
          ]
        },
        '8-9': {
          label: '8–9 років',
          title: 'Особисті кордони, ріст і дружба',
          desc: 'Прості пояснення змін у тілі та вміння впевнено сказати «Ні».',
          topics: [
            'Правило білизни та право відмовитися від неприємних дотиків',
            'Чому випадають молочні зуби й кожен росте у своєму темпі',
            'Сльози, злість і як миритися з подругами без образ',
            'Звички щоденної свіжості та миття рук'
          ]
        },
        '10-12': {
          label: '10–12 років',
          title: 'Перші місячні, зміни тіла та ПМС',
          desc: 'Спокійна практична підготовка до або на початку пубертату — без сорому.',
          topics: [
            'Перші місячні: проста інструкція та шкільна косметичка',
            'Ріст грудей, асиметрія, виділення та волосся на тілі — це норма',
            'ПМС, перепади настрою та особисті кордони',
            'Розбір поширених шкільних міфів «Правда чи Міф»'
          ]
        },
        '13-15': {
          label: '13–15 років',
          title: 'Шкіра, цифрові кордони та здоров’я циклу',
          desc: 'Чесні орієнтири щодо тиску в соцмережах, акне та підліткового циклу.',
          topics: [
            'Шкіра й акне: догляд без шкідливих міфів із TikTok',
            'Цифрові кордони: тиск у чатах, фото та маніпуляції',
            'Підлітковий цикл (21–45 днів) і безпечна гігієна',
            'Набір підлітка: чек-листи та шаблони розмов'
          ]
        },
        '16+': {
          label: '16+ років',
          title: 'Червоні прапорці болю, права пацієнтки й турбота про себе',
          desc: 'Зріла медична грамотність для усвідомленої турботи про здоров’я.',
          topics: [
            'Коли біль при місячних — не норма: ендометріоз і червоні прапорці',
            'Перший візит до гінеколога: чого очікувати і право сказати «Стоп»',
            'Нотатки симптомів і список запитань до лікаря',
            'Здорові стосунки, згода та емоційне благополуччя'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Для кого створено HeySis?',
      title: 'Для дівчат, на допомогу батькам, відкрито для шкіл і спільнот',
      lead:
        'HeySis поєднує доказову медицину, педагогіку та цифрову безпеку.',
      a1Badge: 'Дівчата й підлітки (5–16+)',
      a1Title: 'Безпечний простір без ніяковості',
      a1Desc:
        'Для тих, хто має питання про тіло, цикл, кордони чи емоції — можна читати приватно, слухати озвучку або запитати в анонімному чаті.',
      a1List: [
        'Без реєстрації, осуду й реклами — 100% безкоштовно',
        'Нейтральна іконка «My Notes» і кнопка паніки',
        'Працює на будь-якому смартфоні, навіть без інтернету'
      ],
      a2Badge: 'Батьки та опікуни',
      a2Title: 'Дбайлива підтримка важливих розмов',
      a2Desc:
        'Окремий «Режим батьків» із підказками психологів, сценаріями розмов за віком та чек-листами підготовки.',
      a2List: [
        'Готові формулювання для делікатних тем у 5–16+ років',
        'Факти замість міфів на основі NHS, ВООЗ і UNICEF',
        'Практичні чек-листи підготовки до перших місячних'
      ],
      a3Badge: 'Школи, психологи та НГО',
      a3Title: 'Відкриті освітні матеріали для вільного поширення',
      a3Desc:
        'Усі історії, квізи та ілюстрації відкриті під ліцензією CC-BY 4.0 — їх можна безкоштовно рекомендувати ученицям, перекладати та адаптувати.',
      a3List: [
        'Одразу 7 мов для багатомовних класів і родин',
        'Жодного збору персональних даних дітей',
        'Вільне використання й переклад із зазначенням авторства'
      ],
      a4Badge: 'Open-Source спільнота',
      a4Title: 'Лікарі, педагоги, перекладачі й розробники',
      a4Desc:
        'HeySis — незалежний відкритий проєкт. Запрошуємо педіатрів, психологів, перекладачів, дизайнерів і розробників.',
      a4List: [
        'Відкритий код під ліцензією MIT на GitHub',
        'Спільна перевірка медичної та вікової точності',
        'Нові мови й локальні ресурси підтримки'
      ]
    },
    safety: {
      eyebrow: 'Приватність і безпека за замовчуванням',
      title: 'Створено для ситуацій, коли приватність справді важлива',
      lead:
        'Не кожна дівчина може відкрито шукати вдома відповіді про своє тіло. HeySis захищає її на кожному рівні.',
      s1Title: 'Режим маскування («My Notes»)',
      s1Desc:
        'Після додавання на головний екран смартфона додаток виглядає як звичайний синій шкільний зошит «My Notes».',
      s2Title: 'Миттєва кнопка паніки (SOS)',
      s2Desc:
        'Один дотик до іконки калькулятора (або клавіша Esc) одразу замінює екран на робочий калькулятор чи нотатки. Введення 1234 = повертає назад.',
      s3Title: 'Дані лише на пристрої',
      s3Desc:
        'Жодних акаунтів, пошти, номерів телефону та рекламних трекерів. Прогрес і чат зберігаються лише локально.',
      s4Title: 'Кризова допомога та джерела',
      s4Desc:
        'Матеріали посилаються на NHS, ВООЗ, UNICEF і Раду Європи, а в тривожних ситуаціях одразу показують безкоштовні лінії довіри 24/7.',
      sourcesTitle: 'Відкриті медичні та правозахисні джерела:'
    },
    faq: {
      eyebrow: 'Часті питання',
      title: 'Відповіді на головні питання про HeySis',
      items: [
        {
          q: 'Чи справді HeySis безкоштовний? Чи є реклама?',
          a: 'Так, HeySis — 100% безкоштовний open-source проєкт без підписок, прихованих платежів і сторонньої реклами.'
        },
        {
          q: 'Чи потрібно створювати акаунт або вводити e-mail?',
          a: 'Ні. Додаток працює одразу без реєстрації, пароля та рекламних cookies. Прогрес і чат зберігаються лише на твоєму пристрої.'
        },
        {
          q: 'Як працює режим маскування та кнопка паніки?',
          a: 'При встановленні app.heysis.eu на головний екран він називається «My Notes» з іконкою синього зошита. Усередині натискання на іконку калькулятора (або Esc) миттєво відкриває робочий калькулятор; код 1234 і «=» повертає HeySis.'
        },
        {
          q: 'Чи замінює HeySis лікаря або психолога?',
          a: 'Ні. HeySis надає перевірену базову інформацію й допомагає підготувати питання до лікаря, але не замінює професійної медичної чи психологічної допомоги.'
        },
        {
          q: 'Чи можуть школи та НГО використовувати матеріали HeySis?',
          a: 'Так! Тексти, квізи й ілюстрації доступні за ліцензією CC-BY 4.0, а код — за MIT. Їх можна вільно поширювати, перекладати й адаптувати із зазначенням авторства.'
        },
        {
          q: 'Як долучитися до проєкту, додати мову або зв’язатися з командою?',
          a: 'Завітайте до нашого репозиторію на GitHub (можна запропонувати тему, допомогти з вичиткою, перекладом чи кодом) або напишіть нам на info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Спробуйте HeySis просто зараз',
      desc: 'Відкрийте веб-додаток у браузері або встановіть його як «My Notes» на телефон. Без реєстрації.',
      primary: 'Відкрити app.heysis.eu',
      secondary: 'Проєкт на GitHub',
      contactLabel: 'Питання, школи та партнерство:'
    },
    footer: {
      appLink: 'Відкрити PWA (app.heysis.eu)',
      github: 'Репозиторій GitHub',
      mit: 'Ліцензія MIT (код)',
      ccby: 'CC-BY 4.0 (контент)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis — незалежний відкритий проєкт спільноти (код: MIT, контент: CC-BY 4.0). Проєкт не афілійований із ВООЗ, UNICEF, NHS чи Радою Європи та не замінює консультації лікаря.'
    }
  },

  be: {
    meta: {
      title: 'HeySis — Бяспечны прыватны гід пра сталенне для дзяўчат 5–16+ і бацькоў',
      description:
        'HeySis — бясплатны open-source PWA-дадатак для дзяўчат 5–16+ і бацькоў. Гісторыі па ўзросце, афлайн-агучка, маскіроўка «My Notes» і беражлівы ШІ-чат.'
    },
    nav: {
      skip: 'Перайсці да зместу',
      what: 'Што гэта',
      ages: 'Па ўзростах',
      who: 'Для каго',
      safety: 'Бяспека',
      faq: 'Пытанні',
      openApp: 'Адкрыць дадатак',
      langLabel: 'Мова'
    },
    hero: {
      eyebrow: 'Open-Source • Прыватнасць • 7 моў • Бясплатна',
      titleStart: 'Спакойныя і шчырыя адказы пра сталенне —',
      titleAccent: 'без сораму і сачэння',
      subtitle:
        'HeySis — бясплатны прыватны вэб-дадатак (PWA) для дзяўчат 5–16+ і бацькоў. Навукова абгрунтаваныя інтэрактыўныя гісторыі, беражлівая «Старэйшая сястра» ШІ, праца афлайн і імгненная маскіроўка пад калькулятар.',
      ctaPrimary: 'Адкрыць HeySis',
      ctaSecondary: 'Для каго гэта',
      metaNoAccount: 'Без акаўнтаў і cookies',
      metaOffline: 'Працуе 100% афлайн',
      metaStealth: 'Іконка «My Notes»',
      previewAppName: 'HeySis • Твая прастора',
      previewPanicBtn: 'Праверыць маскіроўку',
      previewReturnBtn: 'Выйсці з калькулятара',
      previewCard1Tag: 'Інтэрактыўная гісторыя • 2 хв',
      previewCard1Title: 'Першыя месячныя: спакойная інструкцыя',
      previewCard1Desc: 'Правераныя факты, міні-квізы і афлайн-агучка — без міфаў.',
      previewCard2Tag: 'Лічбавая Старэйшая Сястра',
      previewCard2Title: 'Любое пытанне без сарамлівасці',
      previewCard2Desc: 'Падтрымліваючы ШІ-чат без дыягназаў і з лініямі дапамогі 24/7.',
      previewCard3Tag: 'Рэжым бацькоў',
      previewCard3Title: 'Падказкі і чэк-лісты для дарослых',
      previewCard3Desc: 'Як мякка пачаць важныя размовы ва ўзросце 5–16+.',
      calcTitle: 'My Notes — Калькулятар',
      calcHint: 'Кнопка панікі (Esc): імгненна хавае экран пад працоўны калькулятар. Код 1234 = вяртае назад.',
      previewCaption: 'Націсніце «Праверыць маскіроўку» вышэй, каб убачыць, як экран хаваецца адным націскам.'
    },
    trust: {
      t1Title: 'Доказная база',
      t1Desc: 'Абапіраецца на адкрытыя матэрыялы СААЗ, UNICEF, NHS і Савета Еўропы',
      t2Title: 'Без акаўнтаў і рэкламы',
      t2Desc: 'Ніякіх рэгістрацый, нумароў тэлефона, рэкламы і cookies',
      t3Title: 'Працуе афлайн',
      t3Desc: 'Гісторыі і агучка даступныя нават без інтэрнэту',
      t4Title: 'Open Source',
      t4Desc: 'Ліцэнзія MIT для коду і CC-BY 4.0 для навучальных матэрыялаў'
    },
    what: {
      eyebrow: 'Што такое HeySis?',
      title: 'Кішэнны гід і лічбавая старэйшая сястра для кожнага этапу сталення',
      lead:
        'Замест страшных чутак і міфаў з сацсетак HeySis дае зразумелыя, цёплыя і медыцынска правераныя адказы ў зручным фармаце.',
      c1Title: 'Гісторыі і квізы па ўзросце',
      c1Desc:
        'Кароткія карткі на 2–3 хвіліны з ілюстрацыямі, праверкай «Міф ці Праўда» і ўбудаванай афлайн-агучкай для 5 узроставых груп.',
      c1Bullets: [
        'Пяць узроставых прыступак: 5–7, 8–9, 10–12, 13–15 і 16+',
        'Штодзённы «Міф ці Праўда» супраць трывог і стэрэатыпаў',
        '7 моў інтэрфейсу і галасавой агучкі'
      ],
      c2Title: 'Лічбавая Старэйшая Сястра (ШІ-чат)',
      c2Desc:
        'Ананімны чат па прынцыпах UNICEF AI for Children: беражлівы тон, без пастаноўкі дыягназаў і з накіраваннем да давераных дарослых ці на гарачыя лініі ў крызісе.',
      c2Bullets: [
        'Гісторыя чата захоўваецца толькі на прыладзе карыстальніцы',
        'Анлайн праз прыватны проксі або афлайн з лакальнай базай ведаў',
        'Імгненныя карткі дапамогі 24/7 (116 111 / Find A Helpline)'
      ],
      c3Title: 'Практычныя інструменты на кожны дзень',
      c3Desc:
        'Карысныя памочнікі для школы, дому і першага візіту да ўрача.',
      c3Bullets: [
        'Дыхальныя практыкаванні і міні-гульні пра асабістыя межы',
        'Чэк-ліст школьнай касметычкі і «святлафор» трывожных сімптомаў',
        'Пошук Ружовых скрыначак (8 500+ кропак бясплатнай гігіены ў Польшчы)'
      ]
    },
    ages: {
      eyebrow: 'Расце разам з ёй',
      title: 'Кантэнт адаптаваны пад 5 узростаў (5–16+)',
      lead:
        'Для кожнага ўзросту падабраны свой тон, лексіка і тэмы — ад «Правіла бялізны» для самых маленькіх да падрыхтоўкі да першага візіту да гінеколага.',
      stages: {
        '5-7': {
          label: '5–7 гадоў',
          title: 'Бяспека цела, гігіена і вялікія пачуцці',
          desc: 'Мяккая гульнявая мова, якая фарміруе адчуванне асабістых межаў і здаровыя звычкі.',
          topics: [
            'Правіла бялізны: маё цела належыць толькі мне',
            'Добрыя сюрпрызы і дрэнныя сакрэты, давераныя дарослыя',
            'Штодзённая чысціня і правіла «спераду назад»',
            'Як заўважаць злосць і страх і супакоіцца за 3 удыхі'
          ]
        },
        '8-9': {
          label: '8–9 гадоў',
          title: 'Асабістыя межы, рост і сяброўства',
          desc: 'Простыя тлумачэнні змен у целе і ўменне ўпэўнена сказаць «Не».',
          topics: [
            'Правіла бялізны і права адмовіцца ад непрыемных дотыкаў',
            'Чаму выпадаюць малочныя зубы і кожны расце ў сваім тэмпе',
            'Слёзы, злосць і як мірыцца з сяброўкамі без крыўд',
            'Звычкі штодзённай свежасці і мыцця рук'
          ]
        },
        '10-12': {
          label: '10–12 гадоў',
          title: 'Першыя месячныя, змены цела і ПМС',
          desc: 'Спакойная практычная падрыхтоўка да або ў пачатку пубертату — без няёмкасці.',
          topics: [
            'Першыя месячныя: простая інструкцыя і школьная касметычка',
            'Рост грудзей, асіметрыя, вылучэнні і новыя валасы — гэта норма',
            'ПМС, перапады настрою і асабістыя межы',
            'Разбор папулярных школьных міфаў «Праўда ці Міф»'
          ]
        },
        '13-15': {
          label: '13–15 гадоў',
          title: 'Скура, лічбавыя межы і здароўе цыклу',
          desc: 'Шчырыя арыенціры ў свеце сацсетак, акнэ і падлеткавага цыклу.',
          topics: [
            'Скура і акнэ: догляд без шкодных міфаў з TikTok',
            'Лічбавыя межы: ціск у чатах, фота і маніпуляцыі',
            'Падлеткавы цыкл (21–45 дзён) і бяспечная гігіена',
            'Падлеткавы набор: чэк-лісты і шаблоны размоў'
          ]
        },
        '16+': {
          label: '16+ гадоў',
          title: 'Чырвоныя сцяжкі болю, правы пацыенткі і клопат пра сябе',
          desc: 'Сталая медыцынская пісьменнасць для свядомага клопату пра здароўе.',
          topics: [
            'Калі боль пры месячных — не норма: эндаметрыёз і чырвоныя сцяжкі',
            'Першы візіт да гінеколага: чаго чакаць і права сказаць «Стоп»',
            'Нататкі пра сімптомы і спіс пытанняў да ўрача',
            'Здаровыя адносіны, згода і эмацыйны дабрабыт'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Для каго створаны HeySis?',
      title: 'Для дзяўчат, у дапамогу бацькам, адкрыты для школ і супольнасці',
      lead:
        'HeySis аб’ядноўвае доказную медыцыну, педагогіку і лічбавую бяспеку.',
      a1Badge: 'Дзяўчаты і падлеткі (5–16+)',
      a1Title: 'Бяспечная прастора без няёмкасці',
      a1Desc:
        'Для тых, у каго ёсць пытанні пра цела, цыкл, межы ці эмоцыі — можна чытаць прыватна, слухаць агучку або спытаць у ананімным чаце.',
      a1List: [
        'Без рэгістрацыі, асуджэння і рэкламы — 100% бясплатна',
        'Нейтральная іконка «My Notes» і кнопка панікі',
        'Працуе на любым смартфоне, нават без інтэрнэту'
      ],
      a2Badge: 'Бацькі і блізкія',
      a2Title: 'Беражлівая падтрымка важных размоў',
      a2Desc:
        'Асобны «Рэжым бацькоў» з падказкамі псіхолагаў, сцэнарамі размоў па ўзростах і чэк-лістамі.',
      a2List: [
        'Гатовыя фармулёўкі для далікатных тэм у 5–16+ гадоў',
        'Факты замест міфаў з апорай на NHS, СААЗ і UNICEF',
        'Практычныя чэк-лісты падрыхтоўкі да першых месячных'
      ],
      a3Badge: 'Школы, псіхолагі і НГА',
      a3Title: 'Адкрытыя адукацыйныя матэрыялы для вольнага распаўсюду',
      a3Desc:
        'Усе гісторыі, квізы і ілюстрацыі адкрыты пад ліцэнзіяй CC-BY 4.0 — іх можна бясплатна рэкамендаваць вучаніцам, перакладаць і адаптаваць.',
      a3List: [
        'Адразу 7 моў для шматмоўных класаў і сем’яў',
        'Ніякага збору персанальных даных дзяцей',
        'Вольнае выкарыстанне і пераклад з указаннем аўтарства'
      ],
      a4Badge: 'Open-Source супольнасць',
      a4Title: 'Урачы, педагогі, перакладчыкі і распрацоўшчыкі',
      a4Desc:
        'HeySis — незалежны адкрыты праект. Запрашаем педыятраў, псіхолагаў, перакладчыкаў, дызайнераў і распрацоўшчыкаў.',
      a4List: [
        'Адкрыты код пад ліцэнзіяй MIT на GitHub',
        'Сумесная праверка медыцынскай і ўзроставай дакладнасці',
        'Новыя мовы і лакальныя рэсурсы падтрымкі'
      ]
    },
    safety: {
      eyebrow: 'Прыватнасць і бяспека па змаўчанні',
      title: 'Прадумана для сітуацый, калі прыватнасць сапраўды важная',
      lead:
        'Не кожная дзяўчына можа адкрыта шукаць дома адказы пра сваё цела. HeySis абараняе яе на кожным узроўні.',
      s1Title: 'Рэжым маскіроўкі («My Notes»)',
      s1Desc:
        'Пры ўсталёўцы на экран смартфона дадатак выглядае як звычайны сіні школьны сшытак «My Notes».',
      s2Title: 'Імгненная кнопка панікі (SOS)',
      s2Desc:
        'Адзін дотык да іконкі калькулятара (ці клавіша Esc) адразу замяняе экран на працоўны калькулятар ці нататкі. Увод 1234 = вяртае назад.',
      s3Title: 'Даныя толькі на прыладзе',
      s3Desc:
        'Ніякіх акаўнтаў, пошты, нумароў тэлефона і рэкламных трэкераў. Прагрэс і чат захоўваюцца выключна лакальна.',
      s4Title: 'Крызісная дапамога і крыніцы',
      s4Desc:
        'Матэрыялы спасылаюцца на NHS, СААЗ, UNICEF і Савет Еўропы, а ў трывожных сітуацыях адразу паказваюць бясплатныя лініі даверу 24/7.',
      sourcesTitle: 'Адкрытыя медыцынскія і праваабарончыя крыніцы:'
    },
    faq: {
      eyebrow: 'Частыя пытанні',
      title: 'Адказы на галоўныя пытанні пра HeySis',
      items: [
        {
          q: 'Ці сапраўды HeySis бясплатны? Ці ёсць рэклама?',
          a: 'Так, HeySis — на 100% бясплатны open-source праект без падпісак, схаваных плацяжоў і старонняй рэкламы.'
        },
        {
          q: 'Ці трэба ствараць акаўнт або ўводзіць e-mail?',
          a: 'Не. Дадатак працуе адразу без рэгістрацыі, пароля і рэкламных cookies. Прагрэс і чат захоўваюцца толькі на тваёй прыладзе.'
        },
        {
          q: 'Як працуе рэжым маскіроўкі і кнопка панікі?',
          a: 'Пры ўсталёўцы app.heysis.eu на галоўны экран ён называецца «My Notes» з іконкай сіняга сшытка. Усярэдзіне націск на іконку калькулятара (або Esc) імгненна адкрывае працоўны калькулятар; код 1234 і «=» вяртае HeySis.'
        },
        {
          q: 'Ці замяняе HeySis урача або псіхолага?',
          a: 'Не. HeySis дае правераную базавую інфармацыю і дапамагае падрыхтаваць пытанні да ўрача, але не замяняе прафесійную медыцынскую ці псіхалагічную дапамогу.'
        },
        {
          q: 'Ці могуць школы і НГА выкарыстоўваць матэрыялы HeySis?',
          a: 'Так! Тэксты, квізы і ілюстрацыі даступны па ліцэнзіі CC-BY 4.0, а код — па MIT. Іх можна вольна распаўсюджваць, перакладаць і адаптаваць з указаннем аўтарства.'
        },
        {
          q: 'Як дапамагчы праекту, дадаць мову або звязацца з камандай?',
          a: 'Зазірніце ў наш рэпазіторый на GitHub (можна прапанаваць тэму, дапамагчы з вычыткай, перакладам або кодам) ці напішыце нам на info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Паспрабуйце HeySis проста зараз',
      desc: 'Адкрыйце вэб-дадатак у браўзеры або ўсталюйце яго як «My Notes» на смартфон. Без рэгістрацыі.',
      primary: 'Адкрыць app.heysis.eu',
      secondary: 'Праект на GitHub',
      contactLabel: 'Пытанні, школы і партнёрства:'
    },
    footer: {
      appLink: 'Адкрыць PWA (app.heysis.eu)',
      github: 'Рэпазіторый GitHub',
      mit: 'Ліцэнзія MIT (код)',
      ccby: 'CC-BY 4.0 (кантэнт)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis — незалежны адкрыты праект супольнасці (код: MIT, кантэнт: CC-BY 4.0). Праект не афіліраваны з СААЗ, UNICEF, NHS ці Саветам Еўропы і не замяняе кансультацыі ўрача.'
    }
  },

  it: {
    meta: {
      title: 'HeySis — Guida sicura e privata su salute e pubertà per ragazze (5–16+) e genitori',
      description:
        'HeySis è una PWA open-source gratuita e rispettosa della privacy per ragazze 5–16+ e genitori. Storie per età, voce offline, camuffamento “My Notes” e chat AI sicura.'
    },
    nav: {
      skip: 'Vai al contenuto',
      what: 'Cos’è',
      ages: 'Per età',
      who: 'Per chi è',
      safety: 'Sicurezza',
      faq: 'FAQ',
      openApp: 'Apri l’app',
      langLabel: 'Lingua'
    },
    hero: {
      eyebrow: 'Open-Source • Privacy-First • 7 lingue • Gratuita',
      titleStart: 'Risposte serene e sincere sulla crescita —',
      titleAccent: 'senza imbarazzo né tracciamento',
      subtitle:
        'HeySis è una web app (PWA) gratuita e privata per ragazze dai 5 ai 16+ anni e per i genitori. Storie interattive basate su fonti mediche, una “Sorella Maggiore” AI gentile, modalità offline e camuffamento calcolatrice.',
      ctaPrimary: 'Apri HeySis',
      ctaSecondary: 'Per chi è',
      metaNoAccount: 'Nessun account né cookie',
      metaOffline: 'Funziona 100% offline',
      metaStealth: 'Icona “My Notes”',
      previewAppName: 'HeySis • Spazio sicuro',
      previewPanicBtn: 'Prova modalità stealth',
      previewReturnBtn: 'Esci dalla calcolatrice',
      previewCard1Tag: 'Storia interattiva • 2 min',
      previewCard1Title: 'Primo ciclo: guida serena',
      previewCard1Desc: 'Fatti verificati, mini quiz e voce offline — zero miti.',
      previewCard2Tag: 'Sorella Maggiore Digitale',
      previewCard2Title: 'Fai qualsiasi domanda senza vergogna',
      previewCard2Desc: 'Chat AI empatica, senza diagnosi e con linee di aiuto 24/7.',
      previewCard3Tag: 'Modalità Genitori',
      previewCard3Title: 'Tracce di dialogo e checklist',
      previewCard3Desc: 'Come affrontare temi delicati dai 5 ai 16+ anni.',
      calcTitle: 'My Notes — Calcolatrice',
      calcHint: 'Tasto Panico (Esc): trasforma lo schermo in una vera calcolatrice. Digita 1234 = per tornare.',
      previewCaption: 'Tocca “Prova modalità stealth” qui sopra per vedere come lo schermo si nasconde in un clic.'
    },
    trust: {
      t1Title: 'Fonti autorevoli',
      t1Desc: 'Basata su linee guida pubbliche di OMS, UNICEF, NHS e Consiglio d’Europa',
      t2Title: 'Zero account e zero pubblicità',
      t2Desc: 'Nessuna registrazione, numero di telefono o cookie traccianti',
      t3Title: 'PWA offline-first',
      t3Desc: 'Storie e narrazione vocale funzionano anche senza connessione',
      t4Title: 'Open Source',
      t4Desc: 'Licenza MIT per il codice e CC-BY 4.0 per i contenuti educativi'
    },
    what: {
      eyebrow: 'Cos’è HeySis?',
      title: 'Una guida tascabile e una sorella maggiore digitale per ogni fase della crescita',
      lead:
        'Al posto di voci spaventose o falsi miti sui social, HeySis offre risposte chiare, gentili e fondate sulla scienza.',
      c1Title: 'Storie e quiz per fasce d’età',
      c1Desc:
        'Schede brevi da 2–3 minuti con illustrazioni, verifiche “Mito o Realtà” e voce offline integrata per 5 fasce d’età.',
      c1Bullets: [
        'Cinque fasce dedicate: 5–7, 8–9, 10–12, 13–15 e 16+',
        'Rubrica “Mito o Realtà” per sciogliere i dubbi comuni',
        'Disponibile in 7 lingue con supporto audio'
      ],
      c2Title: 'Sorella Maggiore Digitale (Chat AI)',
      c2Desc:
        'Una chat anonima ispirata ai principi UNICEF AI for Children: calda, chiara, senza diagnosi e pronta a indirizzare a un adulto fidato o alle linee d’aiuto.',
      c2Bullets: [
        'La cronologia resta solo sul dispositivo dell’utente',
        'Funziona online via proxy privato o offline con base locale',
        'Schede di supporto 24/7 (116 111 e Find A Helpline)'
      ],
      c3Title: 'Strumenti pratici quotidiani',
      c3Desc:
        'Aiuti concreti per scuola, casa e prima visita medica.',
      c3Bullets: [
        'Esercizi di respirazione e mini-giochi sui confini personali',
        'Checklist per il kit scolastico e guida ai segnali d’allarme',
        'Mappa Pink Box: oltre 8.500 punti con prodotti gratuiti in Polonia'
      ]
    },
    ages: {
      eyebrow: 'Cresce con lei',
      title: 'Contenuti adattati a 5 fasce d’età (5–16+)',
      lead:
        'Ogni fascia usa linguaggio, tono e argomenti su misura — dalla Regola della Biancheria per le più piccole alla prima visita ginecologica.',
      stages: {
        '5-7': {
          label: '5–7 anni',
          title: 'Confini del corpo, igiene e grandi emozioni',
          desc: 'Un linguaggio dolce e giocoso per costruire sicurezza e buone abitudini.',
          topics: [
            'La Regola della Biancheria: il mio corpo appartiene solo a me',
            'Sorprese belle vs. segreti brutti e adulti fidati',
            'Igiene quotidiana e regola “da davanti a dietro”',
            'Riconoscere rabbia e paura e calmarsi in 3 respiri'
          ]
        },
        '8-9': {
          label: '8–9 anni',
          title: 'Confini personali, crescita e amicizie',
          desc: 'Spiegazioni chiare su come cambia il corpo e come dire “No” con sicurezza.',
          topics: [
            'La Regola della Biancheria e il diritto di rifiutare contatti sgraditi',
            'Perché cadono i denti da latte e ognuno cresce con i propri tempi',
            'Gestire emozioni forti e fare pace con le amiche',
            'Abitudini quotidiane di freschezza e lavaggio mani'
          ]
        },
        '10-12': {
          label: '10–12 anni',
          title: 'Primo ciclo, pubertà e sindrome premestruale',
          desc: 'Preparazione serena e pratica prima o all’inizio della pubertà — senza tabù.',
          topics: [
            'Primo ciclo: guida semplice e kit d’emergenza per la scuola',
            'Sviluppo del seno, asimmetria, perdite e peli come normalità',
            'PMS, sbalzi d’umore e cura dei propri confini',
            'Vero o Falso sui dubbi più comuni a scuola'
          ]
        },
        '13-15': {
          label: '13–15 anni',
          title: 'Pelle, confini digitali e salute del ciclo',
          desc: 'Orientamento sincero tra pressione social, miti sull’acne e ciclo adolescenziale.',
          topics: [
            'Pelle e acne senza i falsi miti di TikTok',
            'Confini digitali: pressione in chat, foto e manipolazioni',
            'Ciclo adolescenziale (21–45 giorni) e igiene sicura',
            'Toolkit teen: checklist e spunti di conversazione'
          ]
        },
        '16+': {
          label: '16+ anni',
          title: 'Segnali di allarme, diritti medici e cura di sé',
          desc: 'Educazione alla salute matura e rispettosa per prendersi cura di sé con consapevolezza.',
          topics: [
            'Quando il dolore mestruale non è normale: endometriosi e segnali d’allarme',
            'Prima visita ginecologica: cosa aspettarsi e diritto di dire “Stop”',
            'Appunti sui sintomi e domande da portare al medico',
            'Relazioni sane, consenso e benessere emotivo'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Per chi è HeySis?',
      title: 'Pensata per le ragazze, utile ai genitori, aperta a scuole e comunità',
      lead:
        'HeySis unisce medicina basata su evidenze, pedagogia e privacy digitale.',
      a1Badge: 'Ragazze e adolescenti (5–16+)',
      a1Title: 'Uno spazio sicuro senza imbarazzo',
      a1Desc:
        'Per chi ha domande su pubertà, ciclo, confini o emozioni — da leggere in privato, ascoltare con la voce o chiedere in chat anonima.',
      a1List: [
        'Zero iscrizione, zero giudizi, 100% gratuita',
        'Icona discreta “My Notes” e Tasto Panico',
        'Funziona su qualsiasi smartphone, anche offline'
      ],
      a2Badge: 'Genitori e familiari',
      a2Title: 'Un aiuto gentile per i dialoghi importanti',
      a2Desc:
        'Una Modalità Genitori dedicata con spunti psicologici, guide per età e checklist pratiche per parlare con serenità.',
      a2List: [
        'Spunti pronti per dialoghi delicati dai 5 ai 16+ anni',
        'Informazioni basate su NHS, OMS e UNICEF',
        'Checklist pratiche per prepararsi al primo ciclo'
      ],
      a3Badge: 'Scuole, educatori e ONG',
      a3Title: 'Materiali educativi aperti pronti da condividere',
      a3Desc:
        'Testi, quiz e illustrazioni hanno licenza CC-BY 4.0: gratuiti da consigliare, tradurre o adattare con attribuzione.',
      a3List: [
        '7 lingue pronte per classi e famiglie multiculturali',
        'Nessuna raccolta di dati personali (rispettosa del GDPR)',
        'Libero uso e traduzione con attribuzione'
      ],
      a4Badge: 'Comunità Open-Source',
      a4Title: 'Medici, psicologi, traduttori e sviluppatori',
      a4Desc:
        'HeySis è un progetto indipendente della comunità. Accogliamo pediatri, psicologi, educatori, designer e sviluppatori.',
      a4List: [
        'Codice trasparente con licenza MIT su GitHub',
        'Revisione aperta dei contenuti medici e pedagogici',
        'Nuove lingue e risorse locali di supporto'
      ]
    },
    safety: {
      eyebrow: 'Privacy e sicurezza by design',
      title: 'Progettata per i contesti in cui la privacy conta davvero',
      lead:
        'Non tutte le ragazze possono cercare liberamente a casa informazioni sul proprio corpo. HeySis tutela la loro sicurezza a ogni livello.',
      s1Title: 'Modalità Stealth (“My Notes”)',
      s1Desc:
        'Una volta installata sul telefono, l’app appare come un normale quaderno blu chiamato “My Notes”.',
      s2Title: 'Tasto Panico istantaneo (SOS)',
      s2Desc:
        'Un tocco sull’icona della calcolatrice (o il tasto Esc) sostituisce subito lo schermo con una vera calcolatrice o appunti. Digitando 1234 = si ritorna.',
      s3Title: 'Dati solo sul dispositivo',
      s3Desc:
        'Nessun account, email, telefono o tracker pubblicitario. Progressi e chat restano solo nella memoria locale.',
      s4Title: 'Supporto in crisi e fonti',
      s4Desc:
        'I contenuti citano NHS, OMS, UNICEF e Consiglio d’Europa, con accesso diretto alle linee d’aiuto 24/7 (116 111 / Find A Helpline).',
      sourcesTitle: 'Fonti mediche e di tutela pubbliche usate in HeySis:'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Domande frequenti su HeySis',
      items: [
        {
          q: 'HeySis è davvero gratuita? Ci sono pubblicità?',
          a: 'Sì, HeySis è al 100% gratuita e open-source. Nessun abbonamento, nessun costo nascosto e nessuna pubblicità.'
        },
        {
          q: 'Serve creare un account o inserire l’email?',
          a: 'No. Funziona subito senza registrazione né cookie traccianti. Progressi e chat restano solo sul tuo dispositivo.'
        },
        {
          q: 'Come funzionano la modalità Stealth e il Tasto Panico?',
          a: 'Aggiungendo app.heysis.eu alla schermata Home, l’app si installa come “My Notes” con l’icona di un quaderno blu. All’interno, il pulsante calcolatrice (o Esc) nasconde subito lo schermo; digitando 1234 e “=” si torna a HeySis.'
        },
        {
          q: 'HeySis sostituisce un medico o uno psicologo?',
          a: 'No. Offre educazione sanitaria basata su fonti affidabili e aiuta a preparare le domande per il medico, ma non sostituisce una visita professionale.'
        },
        {
          q: 'Scuole e ONG possono usare i materiali di HeySis?',
          a: 'Sì! I contenuti educativi hanno licenza CC-BY 4.0 e il codice licenza MIT: puoi condividerli, tradurli e adattarli citando la fonte.'
        },
        {
          q: 'Come posso contribuire, collaborare o contattare il team?',
          a: 'Visita il nostro repository su GitHub per proporre un argomento, revisionare i testi, tradurre o contribuire al codice — oppure scrivici a info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Pronta a scoprire HeySis?',
      desc: 'Apri la web app nel browser o installala come “My Notes” su qualsiasi smartphone. Senza registrazione.',
      primary: 'Avvia app.heysis.eu',
      secondary: 'Vedi su GitHub',
      contactLabel: 'Domande, scuole e collaborazioni:'
    },
    footer: {
      appLink: 'Apri PWA (app.heysis.eu)',
      github: 'Repository GitHub',
      mit: 'Licenza MIT (codice)',
      ccby: 'CC-BY 4.0 (contenuti)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis è un progetto open-source indipendente (MIT per il codice, CC-BY 4.0 per i contenuti). Non è affiliato con OMS, UNICEF, NHS o Consiglio d’Europa e non sostituisce il parere medico professionale.'
    }
  },

  pt: {
    meta: {
      title: 'HeySis — Guia seguro e privado de saúde e puberdade para meninas (5–16+) e pais',
      description:
        'HeySis é uma PWA open-source gratuita e focada em privacidade para meninas de 5–16+ anos e pais. Histórias por idade, voz offline, modo disfarce “My Notes” e chat IA seguro.'
    },
    nav: {
      skip: 'Ir para o conteúdo',
      what: 'O que é',
      ages: 'Por idade',
      who: 'Para quem é',
      safety: 'Segurança',
      faq: 'FAQ',
      openApp: 'Abrir app',
      langLabel: 'Idioma'
    },
    hero: {
      eyebrow: 'Open-Source • Privacidade • 7 idiomas • Gratuito',
      titleStart: 'Respostas calmas e sinceras sobre crescer —',
      titleAccent: 'sem vergonha nem rastreamento',
      subtitle:
        'HeySis é um app web gratuito e privado (PWA) para meninas de 5 a 16+ anos e pais. Histórias interativas baseadas em evidências, uma “Irmã Mais Velha” de IA acolhedora, modo offline e disfarce instantâneo de calculadora.',
      ctaPrimary: 'Abrir HeySis',
      ctaSecondary: 'Para quem é',
      metaNoAccount: 'Sem contas nem cookies',
      metaOffline: 'Funciona 100% offline',
      metaStealth: 'Ícone “My Notes”',
      previewAppName: 'HeySis • Espaço seguro',
      previewPanicBtn: 'Testar disfarce',
      previewReturnBtn: 'Sair da calculadora',
      previewCard1Tag: 'História interativa • 2 min',
      previewCard1Title: 'Primeira menstruação: guia calmo',
      previewCard1Desc: 'Fatos confiáveis, mini quizzes e voz offline — sem mitos.',
      previewCard2Tag: 'Irmã Mais Velha Digital',
      previewCard2Title: 'Pergunte qualquer coisa sem vergonha',
      previewCard2Desc: 'Chat IA acolhedor, sem diagnósticos e com linhas de ajuda 24/7.',
      previewCard3Tag: 'Modo Pais',
      previewCard3Title: 'Roteiros e checklists para adultos',
      previewCard3Desc: 'Como começar conversas delicadas dos 5 aos 16+ anos.',
      calcTitle: 'My Notes — Calculadora',
      calcHint: 'Botão de Pânico (Esc): transforma a tela numa calculadora funcional. Digite 1234 = para voltar.',
      previewCaption: 'Toque em “Testar disfarce” acima para ver a tela se esconder em um clique.'
    },
    trust: {
      t1Title: 'Fontes confiáveis',
      t1Desc: 'Baseado em diretrizes públicas da OMS, UNICEF, NHS e Conselho da Europa',
      t2Title: 'Zero contas e zero anúncios',
      t2Desc: 'Sem cadastro, telefone, anúncios ou cookies de rastreamento',
      t3Title: 'PWA offline-first',
      t3Desc: 'Histórias e narração funcionam mesmo sem internet',
      t4Title: 'Open Source',
      t4Desc: 'Licença MIT para o código e CC-BY 4.0 para o conteúdo educativo'
    },
    what: {
      eyebrow: 'O que é HeySis?',
      title: 'Um guia de bolso e irmã mais velha digital para cada fase do crescimento',
      lead:
        'Em vez de boatos assustadores ou mitos de redes sociais, HeySis oferece respostas claras, gentis e baseadas em ciência.',
      c1Title: 'Histórias e quizzes por idade',
      c1Desc:
        'Cartões curtos de 2–3 minutos com ilustrações, desafios “Mito ou Verdade” e narração offline para 5 faixas etárias.',
      c1Bullets: [
        'Cinco fases adaptadas: 5–7, 8–9, 10–12, 13–15 e 16+',
        'Seção “Mito ou Verdade do Dia” contra dúvidas comuns',
        'Disponível em 7 idiomas com áudio'
      ],
      c2Title: 'Irmã Mais Velha Digital (Chat IA)',
      c2Desc:
        'Um chat anônimo alinhado às diretrizes UNICEF AI for Children: acolhedor, sem diagnósticos e que direciona para adultos de confiança ou linhas de apoio em crises.',
      c2Bullets: [
        'O histórico fica apenas no dispositivo da usuária',
        'Funciona online via proxy privado ou offline com base local',
        'Cartões de ajuda 24/7 (116 111 e Find A Helpline)'
      ],
      c3Title: 'Ferramentas práticas do dia a dia',
      c3Desc:
        'Recursos práticos para a escola, casa e primeira consulta médica.',
      c3Bullets: [
        'Exercícios de respiração e mini-jogos sobre limites pessoais',
        'Checklist da bolsinha escolar e guia de sinais de alerta',
        'Mapa Pink Box: mais de 8.500 pontos gratuitos na Polônia'
      ]
    },
    ages: {
      eyebrow: 'Cresce com ela',
      title: 'Conteúdo adaptado para 5 faixas etárias (5–16+)',
      lead:
        'Cada fase tem linguagem, tom e temas adequados — da Regra da Roupa Íntima para crianças pequenas até a primeira consulta ginecológica.',
      stages: {
        '5-7': {
          label: '5–7 anos',
          title: 'Autonomia corporal, higiene e grandes emoções',
          desc: 'Linguagem leve e acolhedora que constrói segurança corporal e bons hábitos.',
          topics: [
            'A Regra da Roupa Íntima: meu corpo pertence só a mim',
            'Surpresas boas vs. segredos ruins e adultos de confiança',
            'Higiene diária e regra “da frente para trás”',
            'Reconhecer raiva e medo e se acalmar em 3 respirações'
          ]
        },
        '8-9': {
          label: '8–9 anos',
          title: 'Limites pessoais, crescimento e amizades',
          desc: 'Explicações claras sobre como o corpo cresce e como dizer “Não” com firmeza.',
          topics: [
            'A Regra da Roupa Íntima e o direito de recusar toques indesejados',
            'Por que os dentes de leite caem e cada corpo tem seu ritmo',
            'Lidar com sentimentos fortes e fazer as pazes com amigas',
            'Hábitos diários de limpeza e lavagem das mãos'
          ]
        },
        '10-12': {
          label: '10–12 anos',
          title: 'Primeira menstruação, puberdade e TPM',
          desc: 'Preparação calma e prática antes ou no início da puberdade — sem tabu.',
          topics: [
            'Primeira menstruação: guia calmo e kit de emergência escolar',
            'Crescimento dos seios, assimetria, corrimento e pelos como normalidade',
            'TPM, mudanças de humor e limites pessoais',
            'Mito ou Verdade para dúvidas comuns na escola'
          ]
        },
        '13-15': {
          label: '13–15 anos',
          title: 'Pele, limites digitais e saúde do ciclo',
          desc: 'Orientação honesta sobre pressão nas redes sociais, acne e ciclo adolescente.',
          topics: [
            'Pele e acne sem mitos prejudiciais do TikTok',
            'Limites digitais: pressão em chats, fotos e manipulação',
            'Ciclo menstrual adolescente (21–45 dias) e higiene segura',
            'Kit adolescente: checklists e modelos de conversa'
          ]
        },
        '16+': {
          label: '16+ anos',
          title: 'Sinais de alerta, direitos médicos e autocuidado',
          desc: 'Educação em saúde madura e respeitosa para cuidar do bem-estar com autonomia.',
          topics: [
            'Quando a cólica não é normal: endometriose e sinais de alerta',
            'Primeira consulta ginecológica: o que esperar e direito de dizer “Pare”',
            'Anotações de sintomas e lista de perguntas para o médico',
            'Relacionamentos saudáveis, consentimento e bem-estar emocional'
          ]
        }
      }
    },
    who: {
      eyebrow: 'Para quem é o HeySis?',
      title: 'Feito para meninas, aliado dos pais, aberto para escolas e comunidades',
      lead:
        'HeySis une medicina baseada em evidências, pedagogia e privacidade digital.',
      a1Badge: 'Meninas e adolescentes (5–16+)',
      a1Title: 'Um espaço seguro sem constrangimento',
      a1Desc:
        'Para quem tem dúvidas sobre puberdade, menstruação, limites ou emoções — para ler com privacidade, ouvir com voz ou conversar anonimamente.',
      a1List: [
        'Sem cadastro, sem julgamento, 100% gratuito',
        'Ícone discreto “My Notes” e Botão de Pânico',
        'Funciona em qualquer celular, mesmo offline'
      ],
      a2Badge: 'Pais e cuidadores',
      a2Title: 'Apoio gentil para conversas importantes',
      a2Desc:
        'Um Modo Pais dedicado com roteiros de conversa, dicas de psicólogos e checklists por idade.',
      a2List: [
        'Sugestões prontas para temas sensíveis dos 5 aos 16+ anos',
        'Fatos baseados em NHS, OMS e UNICEF',
        'Checklists práticos para a primeira menstruação'
      ],
      a3Badge: 'Escolas, educadores e ONGs',
      a3Title: 'Materiais educativos abertos prontos para compartilhar',
      a3Desc:
        'Textos, quizzes e ilustrações sob licença CC-BY 4.0 — livres para recomendar, traduzir ou adaptar com atribuição.',
      a3List: [
        '7 idiomas prontos para turmas e famílias diversas',
        'Zero coleta de dados pessoais de estudantes',
        'Uso e tradução livres com atribuição'
      ],
      a4Badge: 'Comunidade Open-Source',
      a4Title: 'Médicos, psicólogos, tradutores e desenvolvedores',
      a4Desc:
        'HeySis é um projeto independente da comunidade. Pediatras, psicólogos, educadores, designers e devs são bem-vindos.',
      a4List: [
        'Código transparente sob licença MIT no GitHub',
        'Revisão aberta de precisão médica e pedagógica',
        'Novos idiomas e recursos locais de apoio'
      ]
    },
    safety: {
      eyebrow: 'Privacidade e segurança desde o início',
      title: 'Pensado para momentos em que a privacidade realmente importa',
      lead:
        'Nem toda menina pode pesquisar livremente em casa sobre o próprio corpo. HeySis protege sua segurança em cada camada.',
      s1Title: 'Modo Disfarce (“My Notes”)',
      s1Desc:
        'Ao instalar na tela inicial, o app aparece como um caderno escolar azul neutro chamado “My Notes”.',
      s2Title: 'Botão de Pânico instantâneo (SOS)',
      s2Desc:
        'Um toque no ícone da calculadora (ou tecla Esc) troca a tela imediatamente por uma calculadora funcional ou anotações. Digitar 1234 = retorna.',
      s3Title: 'Dados apenas no dispositivo',
      s3Desc:
        'Sem contas, e-mails, telefones ou rastreadores. Progresso e histórico do chat ficam apenas no armazenamento local.',
      s4Title: 'Apoio em crises e fontes',
      s4Desc:
        'Os materiais citam NHS, OMS, UNICEF e Conselho da Europa, com acesso direto a linhas de ajuda 24/7 (116 111 / Find A Helpline).',
      sourcesTitle: 'Fontes públicas médicas e de segurança usadas no HeySis:'
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Perguntas frequentes sobre o HeySis',
      items: [
        {
          q: 'O HeySis é realmente gratuito? Tem anúncios?',
          a: 'Sim, o HeySis é 100% gratuito e open-source. Não há assinaturas, taxas ocultas nem anúncios.'
        },
        {
          q: 'Preciso criar uma conta ou informar e-mail?',
          a: 'Não. Funciona na hora sem cadastro nem cookies de rastreamento. Seu progresso e chat ficam apenas no seu dispositivo.'
        },
        {
          q: 'Como funcionam o Modo Disfarce e o Botão de Pânico?',
          a: 'Ao adicionar app.heysis.eu à tela inicial, ele se instala como “My Notes” com ícone de caderno azul. Dentro do app, o botão da calculadora (ou Esc) esconde a tela na hora; digitar 1234 e “=” traz o HeySis de volta.'
        },
        {
          q: 'O HeySis substitui um médico ou psicólogo?',
          a: 'Não. Oferece educação em saúde baseada em evidências e ajuda a preparar perguntas para consultas, mas não substitui atendimento profissional.'
        },
        {
          q: 'Escolas e ONGs podem usar os materiais do HeySis?',
          a: 'Sim! O conteúdo educativo tem licença CC-BY 4.0 e o código licença MIT. Você pode compartilhar, traduzir e adaptar com atribuição.'
        },
        {
          q: 'Como posso contribuir, fazer parceria ou falar com a equipe?',
          a: 'Acesse nosso repositório no GitHub para sugerir temas, revisar conteúdo, traduzir ou contribuir com código — ou escreva para info@heysis.eu.'
        }
      ]
    },
    cta: {
      title: 'Pronta para conhecer o HeySis?',
      desc: 'Abra o app web no navegador ou instale como “My Notes” no celular. Sem cadastro.',
      primary: 'Abrir app.heysis.eu',
      secondary: 'Ver no GitHub',
      contactLabel: 'Dúvidas, escolas e parcerias:'
    },
    footer: {
      appLink: 'Abrir PWA (app.heysis.eu)',
      github: 'Repositório GitHub',
      mit: 'Licença MIT (código)',
      ccby: 'CC-BY 4.0 (conteúdo)',
      helpline: 'Find A Helpline',
      disclaimer:
        'HeySis é um projeto open-source independente da comunidade (MIT para código, CC-BY 4.0 para conteúdo). Não é afiliado à OMS, UNICEF, NHS ou Conselho da Europa e não substitui orientação médica profissional.'
    }
  }
};
