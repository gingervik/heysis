/**
 * HeySis Landing Page Translations (heysis.eu)
 * 7 languages: en, ru, pl, uk, be, it, pt
 * Tone: warm, simple, human. No em-dashes, no tech jargon outside FAQ.
 */

export const SUPPORTED_LANGS = ['en', 'ru', 'pl', 'uk', 'be', 'it', 'pt'];

export const TRANSLATIONS = {
  en: {
    meta: {
      title: 'HeySis. What nobody explained to you at 11, now explained gently to your daughter',
      description:
        'HeySis is a free, private guide about growing up for girls aged 5 to 16+ and their parents. Calm stories, a kind big sister chat, and instant calculator disguise.'
    },
    nav: {
      skip: 'Skip to content',
      story: 'My story',
      inside: 'Inside',
      stealth: 'Disguise mode',
      ages: 'By age',
      who: 'Who it is for',
      faq: 'FAQ',
      openApp: 'Open HeySis',
      langLabel: 'Language'
    },
    hero: {
      titleLine1: 'What nobody explained to you at 11.',
      titleLine2: 'Now we can explain it to your daughter.',
      subtitle:
        'A free, quiet space for girls from 5 to 16+ and their parents. Honest answers about puberty, periods, feelings, and boundaries. No sign-up, no ads, works even without internet.',
      ctaPrimary: 'Open HeySis',
      ctaSecondary: 'See how it hides',
      caption: 'Real screen from HeySis. Opens straight in the browser, installs as "My Notes".'
    },
    quote: {
      text: 'Growing up should not feel like a secret you have to hide. Every girl deserves calm, honest answers before rumors or fear get there first.',
      sub: 'Based on public health guides from WHO, UNICEF, NHS, and the Council of Europe.'
    },
    founder: {
      title: 'Hi, I am Vika. In my family we never talked about this, so I built HeySis.',
      p1: 'When I was growing up, questions about my body felt awkward and taboo. Nobody explained what was normal, what to expect, or how to say no when something felt wrong. You had to piece things together from whispers at school.',
      p2: 'I made HeySis to be the calm older sister I wish I had back then. A place where a girl can read or listen in peace, ask an embarrassing question without shame, and hide the screen in one second if someone walks into the room.',
      p3: 'It is completely free, has no accounts, and is open to parents, teachers, and anyone who wants to help.',
      sign: 'Vika, creator of HeySis'
    },
    inside: {
      title: 'What is inside HeySis',
      lead: 'Short, warm, and medically accurate. No scary rumors, no glossy social media pressure.',
      item1Title: 'Short stories you finish in two minutes',
      item1Text:
        'Gentle cards with mini quizzes and built-in voice reading. From the Underwear Rule for younger kids to first periods, acne, and doctor visits for teens.',
      item2Title: 'A kind older sister to ask anything',
      item2Text:
        'An anonymous chat where no question is silly or shameful. It never diagnoses or lectures, and if a girl is in danger, it immediately shows free 24/7 helplines.',
      item3Title: 'Real-life helpers for school and home',
      item3Text:
        'Breathing exercises, boundary games, a school emergency pouch checklist, a doctor visit prep guide, and a map of 8,500+ free period-product boxes in Poland.',
      screenCaption: 'Real interactive quiz inside HeySis'
    },
    stealth: {
      title: 'Press Esc, and it turns into a calculator',
      p1: 'Not every girl can openly search questions about her body at home. Privacy is not a nice extra here. It is basic safety.',
      p2: 'Tap the small calculator icon or press Esc on the keyboard, and the whole screen instantly becomes a working calculator. Type 1234 and press "=" to come back.',
      p3: 'On a phone home screen, HeySis installs as a plain blue notebook called "My Notes".',
      step1: 'Reading HeySis',
      step2: 'Press Esc',
      step3: 'Working calculator',
      step4: 'Type 1234 =',
      btnTry: 'Switch screen now',
      btnPause: 'Pause demo',
      btnPlay: 'Play demo',
      hint: 'Live 10-second loop with real app screens. You can also press Esc right now.'
    },
    ages: {
      title: 'Grows with her from 5 to 16+',
      lead: 'The tone, words, and topics change with her age. Nothing too early, nothing left unspoken.',
      stages: {
        '5-7': {
          label: '5 to 7',
          title: 'My body is mine, daily care, and big feelings',
          desc: 'Playful, gentle words that build early confidence and safe habits.',
          topics: [
            'The Underwear Rule: my body belongs only to me',
            'Happy surprises vs. bad secrets, and trusted adults',
            'Simple daily hygiene and washing front to back',
            'Naming anger or fear and calming down in three breaths'
          ]
        },
        '8-9': {
          label: '8 to 9',
          title: 'Personal boundaries, growing bodies, and friends',
          desc: 'Clear answers about how bodies grow and how to say a firm "No".',
          topics: [
            'Personal boundaries and saying no to unwanted hugs',
            'Why baby teeth fall out and everyone grows at their own pace',
            'Handling tears, anger, and making up with friends',
            'Everyday freshness and handwashing habits'
          ]
        },
        '10-12': {
          label: '10 to 12',
          title: 'First periods, body changes, and mood swings',
          desc: 'Calm, practical preparation before or right as puberty starts.',
          topics: [
            'First period guide: what happens and what to pack for school',
            'Growing breasts, asymmetry, discharge, and body hair',
            'PMS mood swings, self-care, and setting limits',
            'Fact or Myth checks for common school rumors'
          ]
        },
        '13-15': {
          label: '13 to 15',
          title: 'Skin, online pressure, and teen cycles',
          desc: 'Honest support for navigating social media, acne, and irregular cycles.',
          topics: [
            'Skin and acne care without harmful social media hacks',
            'Online boundaries: handling photo pressure and manipulation',
            'Normal teen cycles (21 to 45 days) and safe hygiene',
            'School kit checklists and ready phrases for awkward moments'
          ]
        },
        '16+': {
          label: '16+',
          title: 'Pain warning signs, medical rights, and self-care',
          desc: 'Respectful health literacy for taking charge of well-being and doctor visits.',
          topics: [
            'When period pain is not normal: endometriosis and warning signs',
            'First gynecologist visit: what to expect and your right to say stop',
            'Symptom notes and questions to bring to an appointment',
            'Healthy relationships, consent, and emotional care'
          ]
        }
      }
    },
    who: {
      title: 'Who HeySis is for',
      items: [
        {
          role: 'Girls and teens (5 to 16+)',
          text: 'Read privately, listen with voice reading, or ask an anonymous question anytime. Free, no account, works even offline.',
          links: [{ label: 'Open HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Parents and caregivers',
          text: 'A dedicated Parent Mode with gentle conversation scripts, checklists for the first period, and clear facts when you are not sure how to start the talk.',
          links: [{ label: 'Open Parent Mode', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Schools, counselors, and nonprofits',
          text: 'Ready in 7 languages with zero student data collection. Free to share with families, translate, or adapt for workshops.',
          links: [{ label: 'Browse open materials', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Doctors, psychologists, and volunteers',
          text: 'HeySis is an independent community project. You can help review texts, improve translations, or suggest new topics.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Questions and technical details',
      items: [
        {
          q: 'Is HeySis really free? Are there ads or hidden fees?',
          a: 'Yes, it is 100% free and open source. There are no subscriptions, no paywalls, and no ads.'
        },
        {
          q: 'Do you collect any personal data or require an account?',
          a: 'No. There is no registration, login, phone number, or tracking cookies. Progress and chat history stay only in localStorage on the user device. Online chat answers go through a privacy proxy with no link to a name or account, and offline mode uses a local knowledge base.'
        },
        {
          q: 'How does it work offline and install as "My Notes"?',
          a: 'HeySis is a Progressive Web App (PWA) with a Service Worker that caches stories, quizzes, and audio on the device. When added to a phone home screen from app.heysis.eu, it installs under the neutral name "My Notes" with a blue notebook icon.'
        },
        {
          q: 'Does HeySis replace a doctor or psychologist?',
          a: 'No. HeySis offers general health education informed by public NHS, WHO, UNICEF, and Council of Europe materials, and helps teens prepare questions for a doctor. It is not a substitute for professional medical or psychological care.'
        },
        {
          q: 'What license is HeySis under? Can schools or NGOs reuse it?',
          a: 'Software code is under the MIT License, and all stories, quizzes, and illustrations are under Creative Commons Attribution 4.0 (CC-BY 4.0). Schools, educators, and nonprofits can freely share, translate, and adapt the materials with attribution.'
        },
        {
          q: 'How can I help or get in touch?',
          a: 'Write directly to info@heysis.eu or visit our GitHub repository. We welcome medical reviewers, psychologists, translators, educators, and developers.'
        }
      ]
    },
    cta: {
      title: 'Open HeySis right now',
      desc: 'Works in any browser, installs as "My Notes" on any phone, asks for nothing in return.',
      primary: 'Open app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Write to Vika and the team:'
    },
    footer: {
      appLink: 'Open app.heysis.eu',
      github: 'GitHub',
      helpline: 'Find A Helpline (116 111)',
      disclaimer:
        'HeySis is an independent open-source project (MIT for code, CC-BY 4.0 for content). It is not affiliated with WHO, UNICEF, NHS, or the Council of Europe and does not replace medical advice.'
    }
  },

  ru: {
    meta: {
      title: 'HeySis. То, что вам не объяснили в 11 лет. Теперь объясним дочке',
      description:
        'Бесплатное и приватное приложение о взрослении для девочек от 5 до 16+ лет и родителей. Спокойные истории, чат со старшей сестрой и мгновенная маскировка под калькулятор.'
    },
    nav: {
      skip: 'Перейти к содержанию',
      story: 'История',
      inside: 'Внутри',
      stealth: 'Маскировка',
      ages: 'По возрастам',
      who: 'Для кого',
      faq: 'Вопросы',
      openApp: 'Открыть HeySis',
      langLabel: 'Язык'
    },
    hero: {
      titleLine1: 'То, что вам не объяснили в 11 лет.',
      titleLine2: 'Теперь объясним дочке.',
      subtitle:
        'Бесплатное и спокойное пространство для девочек от 5 до 16+ лет и их родителей. Честные ответы о теле, месячных, эмоциях и границах. Без регистрации, без рекламы, работает даже без интернета.',
      ctaPrimary: 'Открыть HeySis',
      ctaSecondary: 'Как работает маскировка',
      caption: 'Настоящий экран HeySis. Открывается в браузере, ставится на телефон как «My Notes».'
    },
    quote: {
      text: 'Взросление не должно быть тайной, за которую стыдно. Каждая девочка имеет право на спокойные и честные ответы раньше, чем до неё доберутся слухи и страхи.',
      sub: 'Опирается на открытые материалы ВОЗ, UNICEF, NHS и Совета Европы.'
    },
    founder: {
      title: 'Я Вика. В моей семье об этом не говорили, поэтому я сделала HeySis.',
      p1: 'Когда я росла, вопросы о теле казались неловкими и запретными. Никто спокойно не объяснял, что нормально, к чему готовиться и как сказать «нет», если тебе неприятно. Всё приходилось собирать по обрывкам разговоров в школе.',
      p2: 'Я сделала HeySis как ту самую старшую сестру, которой мне когда-то не хватило. Место, где можно почитать или послушать в тишине, задать любой стыдный вопрос без осуждения и спрятать экран за секунду, если кто-то вошёл в комнату.',
      p3: 'Проект полностью бесплатный, без аккаунтов и открытый для родителей, учителей и всех, кто хочет помочь.',
      sign: 'Вика, автор HeySis'
    },
    inside: {
      title: 'Что внутри HeySis',
      lead: 'Коротко, бережно и по доказательной медицине. Без пугающих мифов и давления соцсетей.',
      item1Title: 'Короткие истории на две минуты',
      item1Text:
        'Понятные карточки с мини-квизами и озвучкой. От «Правила белья» для малышек до первых месячных, кожи и визита к врачу для подростков.',
      item2Title: 'Старшая сестра, которой можно спросить всё',
      item2Text:
        'Анонимный чат без глупых вопросов и нотаций. Он не ставит диагнозов, а в тревожной ситуации сразу показывает бесплатные линии доверия 24/7.',
      item3Title: 'Полезные мелочи на каждый день',
      item3Text:
        'Дыхательные упражнения, игры про границы, список для школьной косметички, шпаргалка к врачу и карта 8 500+ Розовых коробочек в Польше.',
      screenCaption: 'Настоящий мини-квиз внутри HeySis'
    },
    stealth: {
      title: 'Нажимаешь Esc, и экран становится калькулятором',
      p1: 'Не у каждой девочки дома безопасно открыто искать вопросы о своём теле. Приватность здесь не приятный бонус, а базовая защита.',
      p2: 'Одно нажатие на иконку калькулятора или клавишу Esc мгновенно превращает экран в настоящий рабочий калькулятор. Чтобы вернуться, достаточно набрать 1234 и нажать «=».',
      p3: 'На экране смартфона приложение выглядит как обычная синяя тетрадка «My Notes».',
      step1: 'Экран HeySis',
      step2: 'Нажатие Esc',
      step3: 'Рабочий калькулятор',
      step4: 'Ввод 1234 =',
      btnTry: 'Переключить экран',
      btnPause: 'Пауза',
      btnPlay: 'Запустить',
      hint: 'Живой 10-секундный цикл из настоящих экранов приложения. Можно нажать Esc прямо сейчас.'
    },
    ages: {
      title: 'Растёт вместе с ней от 5 до 16+',
      lead: 'Тон, слова и темы меняются с возрастом. Ничего слишком рано, ничего не замалчивается.',
      stages: {
        '5-7': {
          label: '5–7 лет',
          title: 'Моё тело только моё, чистота и большие чувства',
          desc: 'Мягкий и понятный язык для первых границ и здоровых привычек.',
          topics: [
            'Правило белья: моё тело принадлежит только мне',
            'Хорошие сюрпризы, плохие секреты и доверенные взрослые',
            'Простая ежедневная гигиена и правило «спереди назад»',
            'Как замечать злость или страх и успокаиваться за три вдоха'
          ]
        },
        '8-9': {
          label: '8–9 лет',
          title: 'Личные границы, рост и дружба',
          desc: 'Простые ответы о том, как растёт тело и как уверенно говорить «Нет».',
          topics: [
            'Личные границы и право отказаться от неприятных объятий',
            'Почему выпадают молочные зубы и у каждого свой темп роста',
            'Слёзы, злость и как мириться с подругами без обид',
            'Привычки ежедневной свежести и мытья рук'
          ]
        },
        '10-12': {
          label: '10–12 лет',
          title: 'Первые месячные, изменения тела и настроение',
          desc: 'Спокойная практическая подготовка до или в самом начале пубертата.',
          topics: [
            'Первые месячные: что происходит и что положить в рюкзак',
            'Рост груди, асимметрия, выделения и новые волосы на теле',
            'ПМС, перепады настроения и бережные границы',
            'Проверка «Правда или Миф» для популярных школьных слухов'
          ]
        },
        '13-15': {
          label: '13–15 лет',
          title: 'Кожа, давление в сети и подростковый цикл',
          desc: 'Честная поддержка в мире соцсетей, акне и нерегулярного цикла.',
          topics: [
            'Уход за кожей и акне без вредных советов из TikTok',
            'Границы в переписках: давление с фото и манипуляции',
            'Норма подросткового цикла (21–45 дней) и безопасная гигиена',
            'Чек-листы в школу и готовые фразы для неловких ситуаций'
          ]
        },
        '16+': {
          label: '16+ лет',
          title: 'Тревожные симптомы, права пациента и забота о себе',
          desc: 'Уважительная медицинская грамотность для уверенных визитов к врачу.',
          topics: [
            'Когда боль при месячных не норма: эндометриоз и красные флаги',
            'Первый визит к гинекологу: как проходит и право сказать «Стоп»',
            'Заметки о симптомах и список вопросов на приём',
            'Здоровые отношения, согласие и эмоциональное состояние'
          ]
        }
      }
    },
    who: {
      title: 'Для кого создан HeySis',
      items: [
        {
          role: 'Девочки и подростки (5–16+)',
          text: 'Читать в тишине, слушать озвучку или спросить в анонимном чате. Бесплатно, без аккаунта, работает даже без интернета.',
          links: [{ label: 'Открыть HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Родители и близкие',
          text: 'Отдельный «Режим родителя» со шпаргалками для разговоров, чек-листом к первым месячным и проверенными фактами, когда не знаешь, с чего начать.',
          links: [{ label: 'Открыть Режим родителя', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Школы, психологи и НКО',
          text: 'Сразу на 7 языках и без сбора данных детей. Можно свободно рекомендовать семьям, переводить и адаптировать для занятий.',
          links: [{ label: 'Открытые материалы', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Врачи, педагоги и волонтёры',
          text: 'HeySis это независимый открытый проект. Можно помочь с вычиткой текстов, переводами или предложить новую тему.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Вопросы и технические детали',
      items: [
        {
          q: 'HeySis правда бесплатный? Есть реклама или подписки?',
          a: 'Да, проект полностью бесплатный и открытый. Нет подписок, скрытых покупок и рекламы.'
        },
        {
          q: 'Вы собираете личные данные? Нужен ли аккаунт?',
          a: 'Нет. Без регистрации, пароля, телефона и рекламных cookies. Прогресс и история чата хранятся только локально в localStorage на устройстве. Онлайн-ответы ИИ идут через приватный прокси без привязки к имени, а офлайн работает локальная база знаний.'
        },
        {
          q: 'Как приложение работает без интернета и ставится как «My Notes»?',
          a: 'HeySis сделано как PWA (Progressive Web App) с Service Worker, который кеширует истории, квизы и озвучку на устройстве. При добавлении app.heysis.eu на главный экран смартфона оно сохраняется под нейтральным названием «My Notes» с иконкой синей тетради.'
        },
        {
          q: 'Заменяет ли HeySis врача или психолога?',
          a: 'Нет. Приложение даёт базовые проверенные знания по материалам NHS, ВОЗ, UNICEF и Совета Европы и помогает подготовить вопросы к специалисту, но не заменяет очную консультацию врача.'
        },
        {
          q: 'По какой лицензии открыт проект? Можно ли использовать в школах и НКО?',
          a: 'Код открыт по лицензии MIT, а все тексты, квизы и иллюстрации по лицензии Creative Commons Attribution 4.0 (CC-BY 4.0). Школы и НКО могут свободно делиться материалами, переводить и адаптировать их с указанием авторства.'
        },
        {
          q: 'Как связаться с вами или помочь проекту?',
          a: 'Напишите на info@heysis.eu или загляните на GitHub. Мы рады врачам, психологам, переводчикам, педагогам и разработчикам.'
        }
      ]
    },
    cta: {
      title: 'Откройте HeySis прямо сейчас',
      desc: 'Работает в любом браузере, ставится на телефон как «My Notes», ничего не просит взамен.',
      primary: 'Открыть app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Написать Вике и команде:'
    },
    footer: {
      appLink: 'Открыть app.heysis.eu',
      github: 'GitHub',
      helpline: 'Телефон доверия (116 111)',
      disclaimer:
        'HeySis, независимый open-source проект (код: MIT, контент: CC-BY 4.0). Не аффилирован с ВОЗ, UNICEF, NHS или Советом Европы и не заменяет консультацию врача.'
    }
  },

  pl: {
    meta: {
      title: 'HeySis. To, czego nikt ci nie wyjaśnił w wieku 11 lat. Teraz wyjaśnimy córce',
      description:
        'Darmowy i prywatny przewodnik o dorastaniu dla dziewcząt 5 do 16+ i rodziców. Spokojne historie, czat ze starszą siostrą i natychmiastowy kamuflaż kalkulatora.'
    },
    nav: {
      skip: 'Przejdź do treści',
      story: 'Historia',
      inside: 'W środku',
      stealth: 'Kamuflaż',
      ages: 'Według wieku',
      who: 'Dla kogo',
      faq: 'FAQ',
      openApp: 'Otwórz HeySis',
      langLabel: 'Język'
    },
    hero: {
      titleLine1: 'To, czego nikt ci nie wyjaśnił w wieku 11 lat.',
      titleLine2: 'Teraz wyjaśnimy córce.',
      subtitle:
        'Darmowe, spokojne miejsce dla dziewcząt od 5 do 16+ lat i ich rodziców. Szczere odpowiedzi o ciele, okresie, emocjach i granicach. Bez konta, bez reklam, działa nawet bez internetu.',
      ctaPrimary: 'Otwórz HeySis',
      ctaSecondary: 'Jak działa kamuflaż',
      caption: 'Prawdziwy ekran HeySis. Działa w przeglądarce, na telefonie wygląda jak „My Notes”.'
    },
    quote: {
      text: 'Dorastanie nie powinno być wstydliwą tajemnicą. Każda dziewczyna zasługuje na spokojne, rzetelne odpowiedzi zanim dotrą do niej plotki i strach.',
      sub: 'Oparte na publicznych wytycznych WHO, UNICEF, NHS i Rady Europy.'
    },
    founder: {
      title: 'Cześć, jestem Wika. W moim domu o tym nie rozmawiano, dlatego stworzyłam HeySis.',
      p1: 'Kiedy dorastałam, pytania o ciało były krępujące i zakazane. Nikt spokojnie nie wyjaśnił, co jest normą, czego się spodziewać i jak powiedzieć „nie”, gdy coś sprawia dyskomfort. Wszystkiego trzeba było się domyślać ze szkolnych szeptów.',
      p2: 'Stworzyłam HeySis jako starszą siostrę, której kiedyś mi brakowało. Miejsce, gdzie można spokojnie poczytać lub posłuchać, zadać każde krępujące pytanie bez wstydu i ukryć ekran w sekundę, gdy ktoś wejdzie do pokoju.',
      p3: 'Projekt jest całkowicie darmowy, bez rejestracji i otwarty dla rodziców, nauczycieli oraz każdego, kto chce pomóc.',
      sign: 'Wika, twórczyni HeySis'
    },
    inside: {
      title: 'Co znajdziesz w HeySis',
      lead: 'Krótko, ciepło i zgodnie z wiedzą medyczną. Bez strasznych mitów i presji z sieci.',
      item1Title: 'Krótkie historie na dwie minuty',
      item1Text:
        'Przejrzyste karty z mini-quizami i lektorem. Od Reguły Bielizny dla najmłodszych po pierwszą miesiączkę, cerę i wizytę u lekarza dla nastolatek.',
      item2Title: 'Starsza siostra, którą można zapytać o wszystko',
      item2Text:
        'Anonimowy czat bez głupich pytań i oceniania. Nie stawia diagnoz, a w trudnej sytuacji od razu podaje bezpłatny numer 116 111.',
      item3Title: 'Pomocne drobiazgi na co dzień',
      item3Text:
        'Ćwiczenia oddechowe, gry o granicach, lista szkolnej kosmetyczki, ściąga na wizytę lekarską i mapa ponad 8 500 Różowych Skrzyneczek w Polsce.',
      screenCaption: 'Prawdziwy mini-quiz w HeySis'
    },
    stealth: {
      title: 'Naciskasz Esc, a ekran zamienia się w kalkulator',
      p1: 'Nie każda dziewczyna może w domu swobodnie szukać informacji o swoim ciele. Prywatność to tu nie dodatek, tylko podstawowe bezpieczeństwo.',
      p2: 'Jedno kliknięcie ikony kalkulatora lub klawisza Esc natychmiast zmienia ekran w działający kalkulator. Aby wrócić, wpisz 1234 i naciśnij „=”.',
      p3: 'Na ekranie telefonu aplikacja zapisuje się jako zwykły niebieski zeszyt „My Notes”.',
      step1: 'Ekran HeySis',
      step2: 'Klawisz Esc',
      step3: 'Działający kalkulator',
      step4: 'Wpisz 1234 =',
      btnTry: 'Przełącz ekran',
      btnPause: 'Pauza',
      btnPlay: 'Odtwórz',
      hint: '10-sekundowa pętla z prawdziwych ekranów aplikacji. Możesz nacisnąć Esc już teraz.'
    },
    ages: {
      title: 'Rośnie razem z nią od 5 do 16+',
      lead: 'Ton, słowa i tematy zmieniają się z wiekiem. Nic za wcześnie, nic nie jest przemilczane.',
      stages: {
        '5-7': {
          label: '5–7 lat',
          title: 'Moje ciało należy do mnie, higiena i wielkie emocje',
          desc: 'Ciepły i zrozumiały język budujący pierwsze granice i dobre nawyki.',
          topics: [
            'Reguła Bielizny: moje ciało należy tylko do mnie',
            'Dobre niespodzianki, złe sekrety i zaufani dorośli',
            'Codzienna higiena i zasada „od przodu do tyłu”',
            'Nazywanie złości lub strachu i trzy spokojne oddechy'
          ]
        },
        '8-9': {
          label: '8–9 lat',
          title: 'Granice osobiste, wzrost i przyjaźnie',
          desc: 'Jasne odpowiedzi o tym, jak rośnie ciało i jak pewnie powiedzieć „Nie”.',
          topics: [
            'Granice osobiste i prawo do odmowy niechcianych uścisków',
            'Dlaczego wypadają zęby mleczne i każdy rośnie w swoim tempie',
            'Radzenie sobie ze łzami, złością i godzenie się z przyjaciółmi',
            'Codzienne nawyki świeżości i mycia rąk'
          ]
        },
        '10-12': {
          label: '10–12 lat',
          title: 'Pierwsza miesiączka, zmiany ciała i nastrój',
          desc: 'Spokojne, praktyczne przygotowanie przed lub na początku dojrzewania.',
          topics: [
            'Pierwsza miesiączka: co się dzieje i co spakować do plecaka',
            'Wzrost piersi, asymetria, wydzielina i owłosienie',
            'PMS, wahania nastroju i dbanie o własne granice',
            'Fakt czy Mit o najczęstszych szkolnych plotkach'
          ]
        },
        '13-15': {
          label: '13–15 lat',
          title: 'Skóra, presja w sieci i cykl nastolatki',
          desc: 'Szczere wsparcie w świecie mediów społecznościowych, trądziku i cyklu.',
          topics: [
            'Pielęgnacja skóry i trądziku bez szkodliwych porad z TikToka',
            'Granice w czatach: presja zdjęć i manipulacja',
            'Norma cyklu nastolatki (21–45 dni) i bezpieczna higiena',
            'Checklisty do szkoły i gotowe zwroty w trudnych chwilach'
          ]
        },
        '16+': {
          label: '16+ lat',
          title: 'Sygnały alarmowe bólu, prawa pacjentki i troska o siebie',
          desc: 'Dojrzała wiedza zdrowotna na świadome wizyty u lekarza.',
          topics: [
            'Kiedy ból okresowy nie jest normą: endometrioza i czerwone flagi',
            'Pierwsza wizyta u ginekologa: przebieg i prawo powiedzieć „Stop”',
            'Notatki o objawach i lista pytań na wizytę',
            'Zdrowe relacje, zgoda i dobrostan emocjonalny'
          ]
        }
      }
    },
    who: {
      title: 'Dla kogo jest HeySis',
      items: [
        {
          role: 'Dziewczęta i nastolatki (5–16+)',
          text: 'Czytać prywatnie, słuchać lektora albo zapytać na anonimowym czacie. Za darmo, bez konta, działa nawet offline.',
          links: [{ label: 'Otwórz HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Rodzice i opiekunowie',
          text: 'Osobny Tryb Rodzica ze scenariuszami rozmów, checklistą na pierwszy okres i faktami, gdy nie wiesz, jak zacząć.',
          links: [{ label: 'Otwórz Tryb Rodzica', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Szkoły, pedagodzy i fundacje',
          text: 'Od razu w 7 językach i bez zbierania danych uczennic. Można polecać rodzinom, tłumaczyć i adaptować na zajęcia.',
          links: [{ label: 'Otwarte materiały', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Lekarze, psychologowie i wolontariusze',
          text: 'HeySis to niezależny otwarty projekt. Możesz pomóc w weryfikacji tekstów, tłumaczeniach lub zgłosić nowy temat.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Pytania i szczegóły techniczne',
      items: [
        {
          q: 'Czy HeySis jest naprawdę darmowe? Czy są reklamy?',
          a: 'Tak, projekt jest w 100% darmowy i otwarty. Nie ma subskrypcji, opłat ani reklam.'
        },
        {
          q: 'Czy zbieracie dane osobowe? Czy trzeba zakładać konto?',
          a: 'Nie. Bez rejestracji, hasła, telefonu i śledzących cookies. Postępy i czat zapisują się wyłącznie w localStorage na urządzeniu. Odpowiedzi AI online idą przez prywatne proxy bez powiązania z kontem, a offline działa lokalna baza wiedzy.'
        },
        {
          q: 'Jak aplikacja działa offline i instaluje się jako „My Notes”?',
          a: 'HeySis to aplikacja PWA (Progressive Web App) z Service Workerem, który zapisuje historie, quizy i audio w pamięci urządzenia. Po dodaniu app.heysis.eu do ekranu głównego pojawia się jako neutralny niebieski zeszyt „My Notes”.'
        },
        {
          q: 'Czy HeySis zastępuje lekarza lub psychologa?',
          a: 'Nie. Daje rzetelną wiedzę edukacyjną na podstawie materiałów NHS, WHO, UNICEF i Rady Europy oraz pomaga przygotować pytania na wizytę, ale nie zastępuje konsultacji specjalisty.'
        },
        {
          q: 'Na jakiej licencji jest projekt? Czy szkoły mogą z niego korzystać?',
          a: 'Kod jest na licencji MIT, a wszystkie teksty, quizy i ilustracje na Creative Commons Attribution 4.0 (CC-BY 4.0). Szkoły i organizacje mogą je udostępniać, tłumaczyć i adaptować z podaniem źródła.'
        },
        {
          q: 'Jak się z wami skontaktować lub pomóc?',
          a: 'Napisz na info@heysis.eu albo zajrzyj na GitHub. Zapraszamy lekarzy, psychologów, tłumaczy, nauczycieli i programistów.'
        }
      ]
    },
    cta: {
      title: 'Otwórz HeySis już teraz',
      desc: 'Działa w każdej przeglądarce, zapisuje się na telefonie jako „My Notes”, niczego nie wymaga.',
      primary: 'Otwórz app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Napisz do Wiki i zespołu:'
    },
    footer: {
      appLink: 'Otwórz app.heysis.eu',
      github: 'GitHub',
      helpline: 'Telefon Zaufania 116 111',
      disclaimer:
        'HeySis to niezależny projekt open-source (kod: MIT, treści: CC-BY 4.0). Nie jest oficjalnym produktem WHO, UNICEF, NHS ani Rady Europy i nie zastępuje porady lekarskiej.'
    }
  },

  uk: {
    meta: {
      title: 'HeySis. Те, чого вам не пояснили в 11 років. Тепер пояснимо доньці',
      description:
        'Безкоштовний і приватний додаток про дорослішання для дівчат від 5 до 16+ років і батьків. Спокійні історії, чат зі старшою сестрою та миттєве маскування під калькулятор.'
    },
    nav: {
      skip: 'Перейти до змісту',
      story: 'Історія',
      inside: 'Усередині',
      stealth: 'Маскування',
      ages: 'За віком',
      who: 'Для кого',
      faq: 'Питання',
      openApp: 'Відкрити HeySis',
      langLabel: 'Мова'
    },
    hero: {
      titleLine1: 'Те, чого вам не пояснили в 11 років.',
      titleLine2: 'Тепер пояснимо доньці.',
      subtitle:
        'Безкоштовний і спокійний простір для дівчат від 5 до 16+ років та їхніх батьків. Чесні відповіді про тіло, місячні, емоції та кордони. Без реєстрації, без реклами, працює навіть без інтернету.',
      ctaPrimary: 'Відкрити HeySis',
      ctaSecondary: 'Як працює маскування',
      caption: 'Справжній екран HeySis. Відкривається в браузері, на телефоні виглядає як «My Notes».'
    },
    quote: {
      text: 'Дорослішання не має бути соромною таємницею. Кожна дівчина заслуговує на спокійні й чесні відповіді раніше, ніж до неї дійдуть чутки та страхи.',
      sub: 'Спирається на відкриті матеріали ВООЗ, UNICEF, NHS і Ради Європи.'
    },
    founder: {
      title: 'Я Віка. У моїй родині про це не говорили, тому я створила HeySis.',
      p1: 'Коли я росла, питання про тіло здавалися ніяковими й забороненими. Ніхто спокійно не пояснював, що є нормою, до чого готуватися і як сказати «ні», коли тобі неприємно. Усе доводилося збирати з уривків шкільних розмов.',
      p2: 'Я зробила HeySis як ту саму старшу сестру, якої мені колись бракувало. Місце, де можна почитати чи послухати в тиші, поставити будь-яке незручне питання без осуду і сховати екран за секунду, якщо хтось зайшов до кімнати.',
      p3: 'Проєкт повністю безкоштовний, без акаунтів і відкритий для батьків, учителів та всіх, хто хоче допомогти.',
      sign: 'Віка, авторка HeySis'
    },
    inside: {
      title: 'Що всередині HeySis',
      lead: 'Коротко, дбайливо і за доказовою медициною. Без лячних міфів і тиску соцмереж.',
      item1Title: 'Короткі історії на дві хвилини',
      item1Text:
        'Зрозумілі картки з міні-квізами та озвучкою. Від «Правила білизни» для найменших до перших місячних, шкіри й візиту до лікаря для підлітків.',
      item2Title: 'Старша сестра, яку можна запитати про все',
      item2Text:
        'Анонімний чат без дурних запитань і нотацій. Він не ставить діагнозів, а в тривожній ситуації одразу показує безкоштовні лінії довіри 24/7.',
      item3Title: 'Корисні дрібниці на щодень',
      item3Text:
        'Дихальні вправи, ігри про кордони, список для шкільної косметички, шпаргалка до лікаря і карта 8 500+ Рожевих скриньок у Польщі.',
      screenCaption: 'Справжній міні-квіз усередині HeySis'
    },
    stealth: {
      title: 'Натискаєш Esc, і екран стає калькулятором',
      p1: 'Не кожна дівчина може вдома відкрито шукати відповіді про своє тіло. Приватність тут не приємний бонус, а базова безпека.',
      p2: 'Одне натискання на іконку калькулятора або клавішу Esc миттєво перетворює екран на справжній робочий калькулятор. Щоб повернутися, достатньо ввести 1234 і натиснути «=».',
      p3: 'На екрані смартфона додаток виглядає як звичайний синій зошит «My Notes».',
      step1: 'Екран HeySis',
      step2: 'Натискання Esc',
      step3: 'Робочий калькулятор',
      step4: 'Введення 1234 =',
      btnTry: 'Перемкнути екран',
      btnPause: 'Пауза',
      btnPlay: 'Запустити',
      hint: 'Живий 10-секундний цикл зі справжніх екранів додатку. Можна натиснути Esc просто зараз.'
    },
    ages: {
      title: 'Росте разом із нею від 5 до 16+',
      lead: 'Тон, слова й теми змінюються з віком. Нічого зарано, нічого не замовчується.',
      stages: {
        '5-7': {
          label: '5–7 років',
          title: 'Моє тіло лише моє, чистота і великі почуття',
          desc: 'М’яка і зрозуміла мова для перших кордонів і здорових звичок.',
          topics: [
            'Правило білизни: моє тіло належить лише мені',
            'Хороші сюрпризи, погані секрети і довірені дорослі',
            'Проста щоденна гігієна і правило «спереду назад»',
            'Як помічати злість чи страх і заспокоюватися за три вдихи'
          ]
        },
        '8-9': {
          label: '8–9 років',
          title: 'Особисті кордони, ріст і дружба',
          desc: 'Прості відповіді про те, як росте тіло і як упевнено сказати «Ні».',
          topics: [
            'Особисті кордони і право відмовитися від неприємних обіймів',
            'Чому випадають молочні зуби й кожен росте у своєму темпі',
            'Сльози, злість і як миритися з подругами без образ',
            'Звички щоденної свіжості та миття рук'
          ]
        },
        '10-12': {
          label: '10–12 років',
          title: 'Перші місячні, зміни тіла і настрій',
          desc: 'Спокійна практична підготовка до або на самому початку пубертату.',
          topics: [
            'Перші місячні: що відбувається і що покласти в рюкзак',
            'Ріст грудей, асиметрія, виділення і нове волосся на тілі',
            'ПМС, перепади настрою і дбайливі кордони',
            'Перевірка «Правда чи Міф» для популярних шкільних чуток'
          ]
        },
        '13-15': {
          label: '13–15 років',
          title: 'Шкіра, тиск у мережі і підлітковий цикл',
          desc: 'Чесна підтримка у світі соцмереж, акне й нерегулярного циклу.',
          topics: [
            'Догляд за шкірою й акне без шкідливих порад із TikTok',
            'Кордони в переписках: тиск щодо фото і маніпуляції',
            'Норма підліткового циклу (21–45 днів) і безпечна гігієна',
            'Чек-листи до школи й готові фрази для незручних ситуацій'
          ]
        },
        '16+': {
          label: '16+ років',
          title: 'Тривожні симптоми, права пацієнтки й турбота про себе',
          desc: 'Поважна медична грамотність для впевнених візитів до лікаря.',
          topics: [
            'Коли біль при місячних не норма: ендометріоз і червоні прапорці',
            'Перший візит до гінеколога: як проходить і право сказати «Стоп»',
            'Нотатки про симптоми і список питань на прийом',
            'Здорові стосунки, згода та емоційний стан'
          ]
        }
      }
    },
    who: {
      title: 'Для кого створено HeySis',
      items: [
        {
          role: 'Дівчата й підлітки (5–16+)',
          text: 'Читати в тиші, слухати озвучку або запитати в анонімному чаті. Безкоштовно, без акаунта, працює навіть без інтернету.',
          links: [{ label: 'Відкрити HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Батьки та близькі',
          text: 'Окремий «Режим батьків» зі шпаргалками для розмов, чек-листом до перших місячних і перевіреними фактами, коли не знаєш, із чого почати.',
          links: [{ label: 'Відкрити Режим батьків', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Школи, психологи та НГО',
          text: 'Одразу 7 мовами і без збору даних дітей. Можна вільно рекомендувати родинам, перекладати та адаптувати для занять.',
          links: [{ label: 'Відкриті матеріали', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Лікарі, педагоги та волонтери',
          text: 'HeySis є незалежним відкритим проєктом. Можна допомогти з вичиткою текстів, перекладами або запропонувати нову тему.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Питання та технічні деталі',
      items: [
        {
          q: 'HeySis справді безкоштовний? Є реклама чи підписки?',
          a: 'Так, проєкт повністю безкоштовний і відкритий. Немає підписок, прихованих платежів і реклами.'
        },
        {
          q: 'Ви збираєте особисті дані? Чи потрібен акаунт?',
          a: 'Ні. Без реєстрації, пароля, телефону та рекламних cookies. Прогрес і історія чату зберігаються лише локально в localStorage на пристрої. Онлайн-відповіді ШІ йдуть через приватний проксі без прив’язки до імені, а офлайн працює локальна база знань.'
        },
        {
          q: 'Як додаток працює без інтернету і ставиться як «My Notes»?',
          a: 'HeySis створено як PWA (Progressive Web App) із Service Worker, який кешує історії, квізи та озвучку на пристрої. Після додавання app.heysis.eu на головний екран смартфона воно зберігається під нейтральною назвою «My Notes» з іконкою синього зошита.'
        },
        {
          q: 'Чи замінює HeySis лікаря або психолога?',
          a: 'Ні. Додаток дає базові перевірені знання за матеріалами NHS, ВООЗ, UNICEF і Ради Європи та допомагає підготувати питання до спеціаліста, але не замінює очної консультації лікаря.'
        },
        {
          q: 'За якою ліцензією відкритий проєкт? Чи можна використовувати в школах?',
          a: 'Код відкритий за ліцензією MIT, а всі тексти, квізи й ілюстрації за Creative Commons Attribution 4.0 (CC-BY 4.0). Школи й НГО можуть вільно ділитися матеріалами, перекладати та адаптувати їх із зазначенням авторства.'
        },
        {
          q: 'Як зв’язатися з вами або допомогти проєкту?',
          a: 'Напишіть на info@heysis.eu або завітайте на GitHub. Ми раді лікарям, психологам, перекладачам, педагогам і розробникам.'
        }
      ]
    },
    cta: {
      title: 'Відкрийте HeySis просто зараз',
      desc: 'Працює в будь-якому браузері, ставиться на телефон як «My Notes», нічого не просить натомість.',
      primary: 'Відкрити app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Написати Віці та команді:'
    },
    footer: {
      appLink: 'Відкрити app.heysis.eu',
      github: 'GitHub',
      helpline: 'Лінія довіри (116 111)',
      disclaimer:
        'HeySis є незалежним open-source проєктом (код: MIT, контент: CC-BY 4.0). Не афілійований із ВООЗ, UNICEF, NHS чи Радою Європи та не замінює консультацію лікаря.'
    }
  },

  be: {
    meta: {
      title: 'HeySis. Тое, чаго вам не патлумачылі ў 11 гадоў. Цяпер патлумачым дачцэ',
      description:
        'Бясплатны і прыватны дадатак пра сталенне для дзяўчат ад 5 да 16+ гадоў і бацькоў. Спакойныя гісторыі, чат са старэйшай сястрой і імгненная маскіроўка пад калькулятар.'
    },
    nav: {
      skip: 'Перайсці да зместу',
      story: 'Гісторыя',
      inside: 'Усярэдзіне',
      stealth: 'Маскіроўка',
      ages: 'Па ўзростах',
      who: 'Для каго',
      faq: 'Пытанні',
      openApp: 'Адкрыць HeySis',
      langLabel: 'Мова'
    },
    hero: {
      titleLine1: 'Тое, чаго вам не патлумачылі ў 11 гадоў.',
      titleLine2: 'Цяпер патлумачым дачцэ.',
      subtitle:
        'Бясплатная і спакойная прастора для дзяўчат ад 5 да 16+ гадоў і іх бацькоў. Шчырыя адказы пра цела, месячныя, эмоцыі і межы. Без рэгістрацыі, без рэкламы, працуе нават без інтэрнэту.',
      ctaPrimary: 'Адкрыць HeySis',
      ctaSecondary: 'Як працуе маскіроўка',
      caption: 'Сапраўдны экран HeySis. Адкрываецца ў браўзеры, на тэлефоне выглядае як «My Notes».'
    },
    quote: {
      text: 'Сталенне не павінна быць сорамнай таямніцай. Кожная дзяўчына мае права на спакойныя і шчырыя адказы раней, чым да яе дойдуць чуткі і страхі.',
      sub: 'Абапіраецца на адкрытыя матэрыялы СААЗ, UNICEF, NHS і Савета Еўропы.'
    },
    founder: {
      title: 'Я Віка. У маёй сям’і пра гэта не гаварылі, таму я зрабіла HeySis.',
      p1: 'Калі я расла, пытанні пра цела здаваліся няёмкімі і забароненымі. Ніхто спакойна не тлумачыў, што з’яўляецца нормай, да чаго рыхтавацца і як сказаць «не», калі табе непрыемна. Усё даводзілася збіраць па абрыўках размоў у школе.',
      p2: 'Я зрабіла HeySis як тую самую старэйшую сястру, якой мне калісьці не хапіла. Месца, дзе можна пачытаць ці паслухаць у цішыні, задаць любое няёмкае пытанне без асуджэння і схаваць экран за секунду, калі хтосьці зайшоў у пакой.',
      p3: 'Праект цалкам бясплатны, без акаўнтаў і адкрыты для бацькоў, настаўнікаў і ўсіх, хто хоча дапамагчы.',
      sign: 'Віка, аўтарка HeySis'
    },
    inside: {
      title: 'Што ўсярэдзіне HeySis',
      lead: 'Коратка, беражліва і па доказнай медыцыне. Без страшных міфаў і ціску сацсетак.',
      item1Title: 'Кароткія гісторыі на дзве хвіліны',
      item1Text:
        'Зразумелыя карткі з міні-квізамі і агучкай. Ад «Правіла бялізны» для самых маленькіх да першых месячных, скуры і візіту да ўрача для падлеткаў.',
      item2Title: 'Старэйшая сястра, якую можна спытаць пра ўсё',
      item2Text:
        'Ананімны чат без дурных пытанняў і натацый. Ён не ставіць дыягназаў, а ў трывожнай сітуацыі адразу паказвае бясплатныя лініі даверу 24/7.',
      item3Title: 'Карысныя дробязі на кожны дзень',
      item3Text:
        'Дыхальныя практыкаванні, гульні пра межы, спіс для школьнай касметычкі, шпаргалка да ўрача і карта 8 500+ Ружовых скрыначак у Польшчы.',
      screenCaption: 'Сапраўдны міні-квіз усярэдзіне HeySis'
    },
    stealth: {
      title: 'Націскаеш Esc, і экран становіцца калькулятарам',
      p1: 'Не кожная дзяўчына можа дома адкрыта шукаць адказы пра сваё цела. Прыватнасць тут не прыемны бонус, а базавая бяспека.',
      p2: 'Адзін націск на іконку калькулятара або клавішу Esc імгненна ператварае экран у сапраўдны працоўны калькулятар. Каб вярнуцца, дастаткова набраць 1234 і націснуць «=».',
      p3: 'На экране смартфона дадатак выглядае як звычайны сіні сшытак «My Notes».',
      step1: 'Экран HeySis',
      step2: 'Націск Esc',
      step3: 'Працоўны калькулятар',
      step4: 'Увод 1234 =',
      btnTry: 'Пераключыць экран',
      btnPause: 'Паўза',
      btnPlay: 'Запусціць',
      hint: 'Жывы 10-секундны цыкл з сапраўдных экранаў дадатку. Можна націснуць Esc проста зараз.'
    },
    ages: {
      title: 'Расце разам з ёй ад 5 да 16+',
      lead: 'Тон, словы і тэмы змяняюцца з узростам. Нічога занадта рана, нічога не замоўчваецца.',
      stages: {
        '5-7': {
          label: '5–7 гадоў',
          title: 'Маё цела толькі маё, чысціня і вялікія пачуцці',
          desc: 'Мяккая і зразумелая мова для першых межаў і здаровых звычак.',
          topics: [
            'Правіла бялізны: маё цела належыць толькі мне',
            'Добрыя сюрпрызы, дрэнныя сакрэты і давераныя дарослыя',
            'Простая штодзённая гігіена і правіла «спераду назад»',
            'Як заўважаць злосць ці страх і супакойвацца за тры ўдыхі'
          ]
        },
        '8-9': {
          label: '8–9 гадоў',
          title: 'Асабістыя межы, рост і сяброўства',
          desc: 'Простыя адказы пра тое, як расце цела і як упэўнена сказаць «Не».',
          topics: [
            'Асабістыя межы і права адмовіцца ад непрыемных абдымкаў',
            'Чаму выпадаюць малочныя зубы і кожны расце ў сваім тэмпе',
            'Слёзы, злосць і як мірыцца з сяброўкамі без крыўд',
            'Звычкі штодзённай свежасці і мыцця рук'
          ]
        },
        '10-12': {
          label: '10–12 гадоў',
          title: 'Першыя месячныя, змены цела і настрой',
          desc: 'Спакойная практычная падрыхтоўка да або ў самым пачатку пубертату.',
          topics: [
            'Першыя месячныя: што адбываецца і што пакласці ў заплечнік',
            'Рост грудзей, асіметрыя, вылучэнні і новыя валасы на целе',
            'ПМС, перапады настрою і беражлівыя межы',
            'Праверка «Праўда ці Міф» для папулярных школьных чутак'
          ]
        },
        '13-15': {
          label: '13–15 гадоў',
          title: 'Скура, ціск у сетцы і падлеткавы цыкл',
          desc: 'Шчырая падтрымка ў свеце сацсетак, акнэ і нерэгулярнага цыклу.',
          topics: [
            'Догляд за скурай і акнэ без шкодных парад з TikTok',
            'Межы ў перапісках: ціск наконт фота і маніпуляцыі',
            'Норма падлеткавага цыклу (21–45 дзён) і бяспечная гігіена',
            'Чэк-лісты ў школу і гатовыя фразы для няёмкіх сітуацый'
          ]
        },
        '16+': {
          label: '16+ гадоў',
          title: 'Трывожныя сімптомы, правы пацыенткі і клопат пра сябе',
          desc: 'Паважлівая медыцынская пісьменнасць для ўпэўненых візітаў да ўрача.',
          topics: [
            'Калі боль пры месячных не норма: эндаметрыёз і чырвоныя сцяжкі',
            'Першы візіт да гінеколага: як праходзіць і права сказаць «Стоп»',
            'Нататкі пра сімптомы і спіс пытанняў на прыём',
            'Здаровыя адносіны, згода і эмацыйны стан'
          ]
        }
      }
    },
    who: {
      title: 'Для каго створаны HeySis',
      items: [
        {
          role: 'Дзяўчаты і падлеткі (5–16+)',
          text: 'Чытаць у цішыні, слухаць агучку або спытаць у ананімным чаце. Бясплатна, без акаўнта, працуе нават без інтэрнэту.',
          links: [{ label: 'Адкрыць HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Бацькі і блізкія',
          text: 'Асобны «Рэжым бацькоў» са шпаргалкамі для размоў, чэк-лістом да першых месячных і праверанымі фактамі, калі не ведаеш, з чаго пачаць.',
          links: [{ label: 'Адкрыць Рэжым бацькоў', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Школы, псіхолагі і НГА',
          text: 'Адразу на 7 мовах і без збору даных дзяцей. Можна вольна рэкамендаваць сем’ям, перакладаць і адаптаваць для заняткаў.',
          links: [{ label: 'Адкрытыя матэрыялы', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Урачы, педагогі і валанцёры',
          text: 'HeySis з’яўляецца незалежным адкрытым праектам. Можна дапамагчы з вычыткай тэкстаў, перакладамі або прапанаваць новую тэму.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Пытанні і тэхнічныя дэталі',
      items: [
        {
          q: 'HeySis сапраўды бясплатны? Ёсць рэклама ці падпіскі?',
          a: 'Так, праект цалкам бясплатны і адкрыты. Няма падпісак, схаваных плацяжоў і рэкламы.'
        },
        {
          q: 'Ці збіраеце вы асабістыя даныя? Ці патрэбны акаўнт?',
          a: 'Не. Без рэгістрацыі, пароля, тэлефона і рэкламных cookies. Прагрэс і гісторыя чата захоўваюцца толькі лакальна ў localStorage на прыладзе. Анлайн-адказы ШІ ідуць праз прыватны проксі без прывязкі да імя, а афлайн працуе лакальная база ведаў.'
        },
        {
          q: 'Як дадатак працуе без інтэрнэту і ставіцца як «My Notes»?',
          a: 'HeySis зроблена як PWA (Progressive Web App) з Service Worker, які кэшуе гісторыі, квізы і агучку на прыладзе. Пры даданні app.heysis.eu на галоўны экран смартфона яно захоўваецца пад нейтральнай назвай «My Notes» з іконкай сіняга сшытка.'
        },
        {
          q: 'Ці замяняе HeySis урача або псіхолага?',
          a: 'Не. Дадатак дае базавыя правераныя веды па матэрыялах NHS, СААЗ, UNICEF і Савета Еўропы і дапамагае падрыхтаваць пытанні да спецыяліста, але не замяняе вочную кансультацыю ўрача.'
        },
        {
          q: 'Па якой ліцэнзіі адкрыты праект? Ці можна выкарыстоўваць у школах?',
          a: 'Код адкрыты па ліцэнзіі MIT, а ўсе тэксты, квізы і ілюстрацыі па Creative Commons Attribution 4.0 (CC-BY 4.0). Школы і НГА могуць вольна дзяліцца матэрыяламі, перакладаць і адаптаваць іх з указаннем аўтарства.'
        },
        {
          q: 'Як звязацца з вамі або дапамагчы праекту?',
          a: 'Напішыце на info@heysis.eu або зазірніце на GitHub. Мы рады ўрачам, псіхолагам, перакладчыкам, педагогам і распрацоўшчыкам.'
        }
      ]
    },
    cta: {
      title: 'Адкрыйце HeySis проста зараз',
      desc: 'Працуе ў любым браўзеры, ставіцца на тэлефон як «My Notes», нічога не просіць узамен.',
      primary: 'Адкрыць app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Напісаць Віцы і камандзе:'
    },
    footer: {
      appLink: 'Адкрыць app.heysis.eu',
      github: 'GitHub',
      helpline: 'Лінія даверу: 8-801-100-1611 (BY) / 116 111 (EU)',
      disclaimer:
        'HeySis з’яўляецца незалежным open-source праектам (код: MIT, кантэнт: CC-BY 4.0). Не афіліраваны з СААЗ, UNICEF, NHS ці Саветам Еўропы і не замяняе кансультацыю ўрача.'
    }
  },

  it: {
    meta: {
      title: 'HeySis. Quello che nessuno ti ha spiegato a 11 anni. Ora lo spieghiamo a tua figlia',
      description:
        'Guida gratuita e privata sulla crescita per ragazze dai 5 ai 16+ anni e genitori. Storie serene, chat con una sorella maggiore e calcolatrice istantanea.'
    },
    nav: {
      skip: 'Vai al contenuto',
      story: 'La mia storia',
      inside: 'Dentro',
      stealth: 'Camuffamento',
      ages: 'Per età',
      who: 'Per chi è',
      faq: 'FAQ',
      openApp: 'Apri HeySis',
      langLabel: 'Lingua'
    },
    hero: {
      titleLine1: 'Quello che nessuno ti ha spiegato a 11 anni.',
      titleLine2: 'Ora lo spieghiamo a tua figlia.',
      subtitle:
        'Uno spazio gratuito e tranquillo per ragazze dai 5 ai 16+ anni e i loro genitori. Risposte sincere su corpo, ciclo, emozioni e confini. Nessun account, nessuna pubblicità, funziona anche offline.',
      ctaPrimary: 'Apri HeySis',
      ctaSecondary: 'Come si nasconde',
      caption: 'Schermata reale di HeySis. Si apre nel browser e sul telefono appare come "My Notes".'
    },
    quote: {
      text: 'Crescere non dovrebbe essere un segreto di cui vergognarsi. Ogni ragazza merita risposte calme e sincere prima che arrivino le voci o la paura.',
      sub: 'Basato sulle linee guida pubbliche di OMS, UNICEF, NHS e Consiglio d’Europa.'
    },
    founder: {
      title: 'Ciao, sono Vika. In famiglia non ne parlavamo mai, così ho creato HeySis.',
      p1: 'Quando stavo crescendo, fare domande sul mio corpo sembrava imbarazzante e vietato. Nessuno spiegava con calma cosa fosse normale, cosa aspettarsi o come dire di no quando qualcosa dava fastidio. Si raccoglievano solo frammenti a scuola.',
      p2: 'Ho creato HeySis per essere la sorella maggiore tranquilla che avrei voluto avere. Un posto dove leggere o ascoltare in pace, fare una domanda scomoda senza vergogna e nascondere lo schermo in un secondo se entra qualcuno.',
      p3: 'È completamente gratuito, senza registrazione e aperto a genitori, insegnanti e a chiunque voglia dare una mano.',
      sign: 'Vika, creatrice di HeySis'
    },
    inside: {
      title: 'Cosa c’è dentro HeySis',
      lead: 'Breve, gentile e basato sulla medicina. Senza falsi miti né pressione dai social.',
      item1Title: 'Storie brevi da due minuti',
      item1Text:
        'Schede chiare con mini quiz e lettura vocale. Dalla Regola della Biancheria per le più piccole al primo ciclo, pelle e visita medica per le adolescenti.',
      item2Title: 'Una sorella maggiore a cui chiedere tutto',
      item2Text:
        'Una chat anonima senza domande sciocche né prediche. Non fa diagnosi e, in caso di pericolo, mostra subito le linee di aiuto gratuite 24/7.',
      item3Title: 'Aiuti pratici per scuola e casa',
      item3Text:
        'Esercizi di respiro, giochi sui confini, lista per il kit scolastico, guida alla prima visita e mappa di oltre 8.500 punti Pink Box in Polonia.',
      screenCaption: 'Vero mini quiz dentro HeySis'
    },
    stealth: {
      title: 'Premi Esc, e lo schermo diventa una calcolatrice',
      p1: 'Non tutte le ragazze possono cercare liberamente a casa informazioni sul proprio corpo. Qui la privacy non è un dettaglio in più, è sicurezza di base.',
      p2: 'Un tocco sull’icona della calcolatrice o il tasto Esc trasforma subito tutto lo schermo in una vera calcolatrice. Digita 1234 e premi "=" per tornare indietro.',
      p3: 'Sullo schermo del telefono l’app si installa come un semplice quaderno blu chiamato "My Notes".',
      step1: 'Schermata HeySis',
      step2: 'Premi Esc',
      step3: 'Calcolatrice attiva',
      step4: 'Digita 1234 =',
      btnTry: 'Cambia schermo',
      btnPause: 'Pausa',
      btnPlay: 'Avvia',
      hint: 'Ciclo live di 10 secondi con schermate reali. Puoi premere Esc anche adesso.'
    },
    ages: {
      title: 'Cresce con lei dai 5 ai 16+ anni',
      lead: 'Tono, parole e temi cambiano con l’età. Niente troppo presto, niente lasciato nel silenzio.',
      stages: {
        '5-7': {
          label: '5–7 anni',
          title: 'Il mio corpo è mio, cura quotidiana e grandi emozioni',
          desc: 'Parole dolci e semplici per costruire sicurezza e buone abitudini.',
          topics: [
            'La Regola della Biancheria: il mio corpo appartiene solo a me',
            'Sorprese belle, segreti brutti e adulti fidati',
            'Igiene quotidiana semplice e regola "da davanti a dietro"',
            'Riconoscere rabbia o paura e calmarsi in tre respiri'
          ]
        },
        '8-9': {
          label: '8–9 anni',
          title: 'Confini personali, crescita e amicizie',
          desc: 'Risposte chiare su come cresce il corpo e come dire un "No" sicuro.',
          topics: [
            'Confini personali e diritto di rifiutare abbracci sgraditi',
            'Perché cadono i denti da latte e ognuno cresce con i propri tempi',
            'Gestire lacrime, rabbia e fare pace con le amiche',
            'Abitudini quotidiane di freschezza e lavaggio mani'
          ]
        },
        '10-12': {
          label: '10–12 anni',
          title: 'Primo ciclo, cambiamenti del corpo e umore',
          desc: 'Preparazione calma e pratica prima o all’inizio della pubertà.',
          topics: [
            'Primo ciclo: cosa succede e cosa mettere nello zaino',
            'Sviluppo del seno, asimmetria, perdite e peli',
            'Sindrome premestruale, sbalzi d’umore e confini',
            'Vero o Falso sui dubbi più comuni a scuola'
          ]
        },
        '13-15': {
          label: '13–15 anni',
          title: 'Pelle, pressione online e ciclo adolescenziale',
          desc: 'Sostegno sincero tra social media, acne e cicli irregolari.',
          topics: [
            'Cura della pelle e acne senza consigli dannosi da TikTok',
            'Confini nelle chat: pressione per foto e manipolazioni',
            'Ciclo adolescenziale normale (21–45 giorni) e igiene sicura',
            'Liste per la scuola e frasi pronte per momenti scomodi'
          ]
        },
        '16+': {
          label: '16+ anni',
          title: 'Segnali di allarme del dolore, diritti medici e cura di sé',
          desc: 'Consapevolezza sanitaria rispettosa per affrontare visite e scelte.',
          topics: [
            'Quando il dolore mestruale non è normale: endometriosi e segnali',
            'Prima visita ginecologica: come funziona e diritto di dire "Stop"',
            'Appunti sui sintomi e domande da portare al medico',
            'Relazioni sane, consenso e benessere emotivo'
          ]
        }
      }
    },
    who: {
      title: 'Per chi è HeySis',
      items: [
        {
          role: 'Ragazze e adolescenti (5–16+)',
          text: 'Leggere in privato, ascoltare la voce o fare una domanda anonima in qualsiasi momento. Gratis, senza account, anche offline.',
          links: [{ label: 'Apri HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Genitori e familiari',
          text: 'Una Modalità Genitori dedicata con spunti di dialogo, checklist per il primo ciclo e fatti chiari quando non sai da dove iniziare.',
          links: [{ label: 'Apri Modalità Genitori', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Scuole, educatori e ONG',
          text: 'Pronta in 7 lingue senza alcuna raccolta di dati degli studenti. Libera da consigliare, tradurre e adattare.',
          links: [{ label: 'Materiali aperti', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Medici, psicologi e volontari',
          text: 'HeySis è un progetto indipendente della comunità. Puoi aiutare a revisionare i testi, tradurre o proporre nuovi temi.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Domande e dettagli tecnici',
      items: [
        {
          q: 'HeySis è davvero gratuita? Ci sono pubblicità o abbonamenti?',
          a: 'Sì, è al 100% gratuita e open source. Nessun abbonamento, costo nascosto o pubblicità.'
        },
        {
          q: 'Raccogliete dati personali? Serve un account?',
          a: 'No. Nessuna registrazione, password, telefono o cookie traccianti. Progressi e chat restano solo in localStorage sul dispositivo. Le risposte AI online passano da un proxy privato senza legame con un account, e offline usa una base locale.'
        },
        {
          q: 'Come funziona offline e come si installa come "My Notes"?',
          a: 'HeySis è una Progressive Web App (PWA) con Service Worker che salva storie, quiz e audio sul dispositivo. Aggiungendo app.heysis.eu alla schermata Home appare con il nome neutro "My Notes" e un quaderno blu.'
        },
        {
          q: 'HeySis sostituisce un medico o uno psicologo?',
          a: 'No. Offre educazione sanitaria generale basata su fonti NHS, OMS, UNICEF e Consiglio d’Europa e aiuta a preparare le domande per il medico, ma non sostituisce una visita professionale.'
        },
        {
          q: 'Qual è la licenza? Scuole e ONG possono riutilizzarlo?',
          a: 'Il codice è sotto licenza MIT e tutti i testi, quiz e illustrazioni sotto Creative Commons Attribution 4.0 (CC-BY 4.0). Scuole e ONG possono condividerli, tradurli e adattarli citando la fonte.'
        },
        {
          q: 'Come posso contattarvi o aiutare?',
          a: 'Scrivi a info@heysis.eu oppure visita il nostro repository su GitHub. Accogliamo medici, psicologi, traduttori, educatori e sviluppatori.'
        }
      ]
    },
    cta: {
      title: 'Apri HeySis adesso',
      desc: 'Funziona in qualsiasi browser, si installa come "My Notes" sul telefono, non chiede nulla in cambio.',
      primary: 'Apri app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Scrivi a Vika e al team:'
    },
    footer: {
      appLink: 'Apri app.heysis.eu',
      github: 'GitHub',
      helpline: 'Find A Helpline (116 111)',
      disclaimer:
        'HeySis è un progetto open-source indipendente (codice: MIT, contenuti: CC-BY 4.0). Non è affiliato con OMS, UNICEF, NHS o Consiglio d’Europa e non sostituisce il parere medico.'
    }
  },

  pt: {
    meta: {
      title: 'HeySis. O que ninguém te explicou aos 11 anos. Agora explicamos para a sua filha',
      description:
        'Guia gratuito e privado sobre crescer para meninas de 5 a 16+ anos e pais. Histórias calmas, chat com irmã mais velha e disfarce instantâneo de calculadora.'
    },
    nav: {
      skip: 'Ir para o conteúdo',
      story: 'Minha história',
      inside: 'Por dentro',
      stealth: 'Disfarce',
      ages: 'Por idade',
      who: 'Para quem é',
      faq: 'FAQ',
      openApp: 'Abrir HeySis',
      langLabel: 'Idioma'
    },
    hero: {
      titleLine1: 'O que ninguém te explicou aos 11 anos.',
      titleLine2: 'Agora explicamos para a sua filha.',
      subtitle:
        'Um espaço gratuito e tranquilo para meninas de 5 a 16+ anos e seus pais. Respostas sinceras sobre corpo, menstruação, emoções e limites. Sem cadastro, sem anúncios, funciona até sem internet.',
      ctaPrimary: 'Abrir HeySis',
      ctaSecondary: 'Como se esconde',
      caption: 'Tela real do HeySis. Abre direto no navegador e no celular aparece como "My Notes".'
    },
    quote: {
      text: 'Crescer não deveria ser um segredo cheio de vergonha. Toda menina merece respostas calmas e honestas antes que boatos e medos cheguem primeiro.',
      sub: 'Baseado em guias públicos da OMS, UNICEF, NHS e Conselho da Europa.'
    },
    founder: {
      title: 'Oi, eu sou a Vika. Na minha família não falávamos sobre isso, então criei o HeySis.',
      p1: 'Quando eu era pequena, perguntar sobre o corpo parecia estranho e proibido. Ninguém explicava com calma o que era normal, o que esperar ou como dizer não quando algo incomodava. A gente ia juntando pedaços de conversas na escola.',
      p2: 'Criei o HeySis para ser a irmã mais velha calma que eu gostaria de ter tido. Um lugar para ler ou ouvir em paz, fazer qualquer pergunta sem vergonha e esconder a tela em um segundo se alguém entrar no quarto.',
      p3: 'É totalmente gratuito, sem conta e aberto para pais, professores e qualquer pessoa que queira ajudar.',
      sign: 'Vika, criadora do HeySis'
    },
    inside: {
      title: 'O que tem dentro do HeySis',
      lead: 'Curto, acolhedor e baseado em ciência. Sem mitos assustadores nem pressão de redes sociais.',
      item1Title: 'Histórias curtas de dois minutos',
      item1Text:
        'Cartões simples com mini quizzes e leitura em voz alta. Da Regra da Roupa Íntima para as menores até primeira menstruação, pele e consulta médica para adolescentes.',
      item2Title: 'Uma irmã mais velha para perguntar tudo',
      item2Text:
        'Um chat anônimo sem perguntas bobas nem sermões. Não faz diagnósticos e, em situações de risco, mostra na hora linhas de ajuda gratuitas 24/7.',
      item3Title: 'Ajudas práticas para a escola e casa',
      item3Text:
        'Exercícios de respiração, jogos sobre limites, lista da bolsinha escolar, guia para consulta médica e mapa com mais de 8.500 pontos Pink Box na Polônia.',
      screenCaption: 'Mini quiz real dentro do HeySis'
    },
    stealth: {
      title: 'Aperte Esc, e a tela vira uma calculadora',
      p1: 'Nem toda menina pode pesquisar livremente em casa sobre o próprio corpo. Aqui, privacidade não é um detalhe extra, é segurança básica.',
      p2: 'Um toque no ícone da calculadora ou na tecla Esc transforma a tela inteira numa calculadora de verdade. Digite 1234 e aperte "=" para voltar.',
      p3: 'Na tela do celular, o app aparece como um simples caderno azul chamado "My Notes".',
      step1: 'Tela do HeySis',
      step2: 'Tecla Esc',
      step3: 'Calculadora ativa',
      step4: 'Digite 1234 =',
      btnTry: 'Alternar tela',
      btnPause: 'Pausar',
      btnPlay: 'Reproduzir',
      hint: 'Loop ao vivo de 10 segundos com telas reais do app. Você também pode apertar Esc agora.'
    },
    ages: {
      title: 'Cresce com ela dos 5 aos 16+ anos',
      lead: 'Tom, palavras e temas mudam com a idade. Nada cedo demais, nada escondido.',
      stages: {
        '5-7': {
          label: '5–7 anos',
          title: 'Meu corpo é meu, cuidados diários e grandes emoções',
          desc: 'Palavras suaves e simples para construir segurança e bons hábitos.',
          topics: [
            'A Regra da Roupa Íntima: meu corpo pertence só a mim',
            'Surpresas boas, segredos ruins e adultos de confiança',
            'Higiene diária simples e regra "da frente para trás"',
            'Reconhecer raiva ou medo e se acalmar em três respirações'
          ]
        },
        '8-9': {
          label: '8–9 anos',
          title: 'Limites pessoais, crescimento e amizades',
          desc: 'Respostas claras sobre como o corpo cresce e como dizer "Não" com firmeza.',
          topics: [
            'Limites pessoais e direito de recusar abraços indesejados',
            'Por que os dentes de leite caem e cada corpo tem seu ritmo',
            'Lidar com lágrimas, raiva e fazer as pazes com amigas',
            'Hábitos diários de limpeza e lavagem das mãos'
          ]
        },
        '10-12': {
          label: '10–12 anos',
          title: 'Primeira menstruação, mudanças do corpo e humor',
          desc: 'Preparação calma e prática antes ou no começo da puberdade.',
          topics: [
            'Primeira menstruação: o que acontece e o que levar na mochila',
            'Crescimento dos seios, assimetria, corrimento e pelos',
            'TPM, mudanças de humor e limites pessoais',
            'Mito ou Verdade sobre dúvidas comuns na escola'
          ]
        },
        '13-15': {
          label: '13–15 anos',
          title: 'Pele, pressão online e ciclo adolescente',
          desc: 'Apoio sincero diante das redes sociais, acne e ciclos irregulares.',
          topics: [
            'Cuidados com a pele e acne sem receitas prejudiciais do TikTok',
            'Limites em chats: pressão por fotos e manipulação',
            'Ciclo adolescente normal (21–45 dias) e higiene segura',
            'Listas para a escola e frases prontas para momentos difíceis'
          ]
        },
        '16+': {
          label: '16+ anos',
          title: 'Sinais de alerta da dor, direitos médicos e autocuidado',
          desc: 'Educação em saúde madura para consultas médicas com autonomia.',
          topics: [
            'Quando a cólica não é normal: endometriose e sinais de alerta',
            'Primeira consulta ginecológica: como é e o direito de dizer "Pare"',
            'Anotações de sintomas e perguntas para levar ao médico',
            'Relacionamentos saudáveis, consentimento e bem-estar emocional'
          ]
        }
      }
    },
    who: {
      title: 'Para quem é o HeySis',
      items: [
        {
          role: 'Meninas e adolescentes (5–16+)',
          text: 'Ler com privacidade, ouvir com voz ou fazer uma pergunta anônima quando quiser. Grátis, sem conta, funciona offline.',
          links: [{ label: 'Abrir HeySis', href: 'https://app.heysis.eu' }]
        },
        {
          role: 'Pais e cuidadores',
          text: 'Um Modo Pais dedicado com roteiros de conversa, checklist da primeira menstruação e fatos claros quando você não sabe como começar.',
          links: [{ label: 'Abrir Modo Pais', href: 'https://app.heysis.eu/?mode=parent' }]
        },
        {
          role: 'Escolas, educadores e ONGs',
          text: 'Pronto em 7 idiomas e sem coleta de dados de estudantes. Livre para indicar às famílias, traduzir e adaptar.',
          links: [{ label: 'Materiais abertos', href: 'https://github.com/gingervik/heysis/tree/main/public/data', external: true }]
        },
        {
          role: 'Médicos, psicólogos e voluntários',
          text: 'HeySis é um projeto independente da comunidade. Você pode revisar textos, ajudar nas traduções ou sugerir novos temas.',
          links: [
            { label: 'GitHub', href: 'https://github.com/gingervik/heysis', external: true },
            { label: 'info@heysis.eu', href: 'mailto:info@heysis.eu' }
          ]
        }
      ]
    },
    faq: {
      title: 'Perguntas e detalhes técnicos',
      items: [
        {
          q: 'O HeySis é realmente gratuito? Tem anúncios ou assinaturas?',
          a: 'Sim, é 100% gratuito e aberto. Não há assinaturas, taxas escondidas nem anúncios.'
        },
        {
          q: 'Vocês coletam dados pessoais? Precisa criar conta?',
          a: 'Não. Sem cadastro, senha, telefone ou cookies de rastreamento. Progresso e chat ficam apenas no localStorage do aparelho. Respostas online de IA passam por um proxy privado sem vínculo com conta, e offline usa base local.'
        },
        {
          q: 'Como funciona offline e se instala como "My Notes"?',
          a: 'HeySis é uma Progressive Web App (PWA) com Service Worker que guarda histórias, quizzes e áudio no dispositivo. Ao adicionar app.heysis.eu à tela inicial, aparece com o nome neutro "My Notes" e ícone de caderno azul.'
        },
        {
          q: 'O HeySis substitui um médico ou psicólogo?',
          a: 'Não. Traz educação em saúde baseada em materiais públicos do NHS, OMS, UNICEF e Conselho da Europa e ajuda a preparar perguntas para o médico, mas não substitui atendimento profissional.'
        },
        {
          q: 'Qual é a licença? Escolas e ONGs podem reutilizar?',
          a: 'O código usa licença MIT, e todos os textos, quizzes e ilustrações usam Creative Commons Attribution 4.0 (CC-BY 4.0). Escolas e ONGs podem compartilhar, traduzir e adaptar citando a fonte.'
        },
        {
          q: 'Como posso entrar em contato ou ajudar?',
          a: 'Escreva para info@heysis.eu ou visite nosso repositório no GitHub. Médicos, psicólogos, tradutores, educadores e desenvolvedores são bem-vindos.'
        }
      ]
    },
    cta: {
      title: 'Abra o HeySis agora',
      desc: 'Funciona em qualquer navegador, instala como "My Notes" no celular e não pede nada em troca.',
      primary: 'Abrir app.heysis.eu',
      secondary: 'GitHub',
      contactLabel: 'Escreva para a Vika e a equipe:'
    },
    footer: {
      appLink: 'Abrir app.heysis.eu',
      github: 'GitHub',
      helpline: 'Find A Helpline (116 111)',
      disclaimer:
        'HeySis é um projeto open-source independente (código: MIT, conteúdo: CC-BY 4.0). Não é afiliado à OMS, UNICEF, NHS ou Conselho da Europa e não substitui orientação médica.'
    }
  }
};
