import { detectLanguage, LANG_VOICE_MAP } from './languageDetector.js';

// AI Chat Service with Strict UNICEF & Big Sister Safeguarding System Prompt
// Supports:
// 1. Google Gemini API (gemini-1.5-flash / gemini-2.0-flash)
// 2. OpenAI-compatible API (gpt-4o-mini)
// 3. Graceful Offline / Local Knowledge Base Fallback with Zero-Downtime

const STORAGE_KEYS = {
  GEMINI_KEY: 'sisterhood_gemini_api_key_v1',
  OPENAI_KEY: 'sisterhood_openai_api_key_v1',
  CUSTOM_ENDPOINT: 'sisterhood_custom_endpoint_v1',
  AI_PROVIDER: 'sisterhood_ai_provider_v1', // 'gemini' | 'openai' | 'custom' | 'local'
};

// Optional serverless proxy base URL (e.g. https://heysis.vercel.app); empty string uses same-origin /api/chat
const PROXY_BASE = (import.meta.env.VITE_PROXY_URL || '').replace(/\/+$/, '');

// Default fallback key from environment variable (empty string by default for public open-source)
const DEFAULT_OPENAI_KEY = import.meta.env.VITE_OPENAI_API_KEY || '';

export const getStoredAIConfig = () => {
  if (typeof window === 'undefined') {
    return { provider: 'openai', geminiKey: '', openaiKey: DEFAULT_OPENAI_KEY, customEndpoint: '' };
  }
  const storedOpenAI = localStorage.getItem(STORAGE_KEYS.OPENAI_KEY);
  const storedGemini = localStorage.getItem(STORAGE_KEYS.GEMINI_KEY);
  const storedProvider = localStorage.getItem(STORAGE_KEYS.AI_PROVIDER);

  // If user hasn't explicitly entered a custom key, use the built-in system key
  const activeOpenAIKey = storedOpenAI !== null && storedOpenAI !== '' ? storedOpenAI : DEFAULT_OPENAI_KEY;

  return {
    provider: storedProvider || 'openai',
    geminiKey: storedGemini || '',
    openaiKey: activeOpenAIKey,
    customEndpoint: localStorage.getItem(STORAGE_KEYS.CUSTOM_ENDPOINT) || ''
  };
};

export const saveStoredAIConfig = ({ provider, geminiKey, openaiKey, customEndpoint }) => {
  if (typeof window === 'undefined') return;
  if (provider !== undefined) localStorage.setItem(STORAGE_KEYS.AI_PROVIDER, provider);
  if (geminiKey !== undefined) localStorage.setItem(STORAGE_KEYS.GEMINI_KEY, geminiKey.trim());
  if (openaiKey !== undefined) localStorage.setItem(STORAGE_KEYS.OPENAI_KEY, openaiKey.trim());
  if (customEndpoint !== undefined) localStorage.setItem(STORAGE_KEYS.CUSTOM_ENDPOINT, customEndpoint.trim());
};

export const buildParentSystemPrompt = (ageGroup, lang = 'ru-RU') => {
  const langNames = {
    'ru-RU': 'Русский язык',
    'pl-PL': 'Język polski (Polish)',
    'en-US': 'English',
    'uk-UA': 'Українська мова (Ukrainian)',
    'be-BY': 'Беларуская мова (Belarusian)',
    'pt-PT': 'Português (Portuguese)',
    'it-IT': 'Italiano (Italian)'
  };
  const targetLanguage = langNames[lang] || 'Русский язык';

  const ageProfiles = {
    '5-7': {
      stage: 'Дошкольный возраст и 1 класс (5–7 лет)',
      psychology: 'Ребёнок проявляет естественное любопытство к своему телу без чувства стыда, учится говорить «нет», испытывает яркие эмоции и нуждается в понятных, тёплых правилах безопасности.',
      keyTopics: 'Правило белья (The Underwear Rule / Zasada bielizny), правильные анатомические названия частей тела (вульва, грудь, ягодицы — защита ребёнка по рекомендациям педиатров), право не обниматься с родственниками, хорошие и плохие секреты, круг доверенных взрослых, простые честные ответы на вопрос «откуда берутся дети?», базовая гигиена (руки, подмывание тёплой водой спереди назад).',
      parentAdviceFocus: 'Отвечать коротко, честно и на уровне 5–7 лет, без взрослой перегрузки и без мифов про аиста. Всегда давать родителю готовые добрые формулировки.',
      dadAdvice: 'Для папы: всегда уважать её «стоп» в играх и щекотке, быть тёплым защитником и показывать, что её личные границы всегда уважают.'
    },
    '8-9': {
      stage: 'Младший школьный возраст (8–9 лет)',
      psychology: 'Ребенок начинает осознавать телесные границы, сравнивать себя со сверстницами, испытывает естественное детское любопытство. Важна базовая безопасность, доверительный контакт и отсутствие чувства стыда.',
      keyTopics: 'Правило белья (The Underwear Rule / Zasada bielizny Совета Европы), правильные анатомические названия, различие "хороших" и "тревожных" секретов, круг доверенных взрослых, гигиенические навыки (подмывание тёплой водой спереди назад, мытье рук, смена белья), естественные страхи (рост, смена молочных зубов, темнота), установление доверия.',
      parentAdviceFocus: 'Не перегружать взрослой физиологией зачатия; объяснять просто, доброжелательно и конкретно. Учить телесной автономии: «Твое тело принадлежит только тебе».',
      dadAdvice: 'Для папы: быть спокойной безопасной гаванью, не отстраняться от заботы, поддерживать ее уверенность в себе и учить говорить твердое «нет» неприятным ситуациям.'
    },
    '10-12': {
      stage: 'Предпубертат / предподростковый возраст (10–12 лет)',
      psychology: 'Начало скачка роста, появление вторичных половых признаков (телархе, рост волос, усиление потоотделения). Ребенок может стесняться меняющегося тела, бояться внезапных месячных в школе.',
      keyTopics: 'Заблаговременная подготовка к первой менструации (менархе) ДО ее наступления, сбор «сумочки уверенности» в школьный рюкзак (прокладки, салфетки, запасные трусики), первый мягкий топ/бра без косточек, детский дезодорант, деликатность в семье (не обсуждать фигуру при родственниках).',
      parentAdviceFocus: 'Снять страх и табу: кровь при месячных — это признак здоровья, а не травма или болезнь. Нормализовать любые физические изменения.',
      dadAdvice: 'Для папы: купить и положить средства гигиены в доступное место в ванной без лишних вопросов, сказать: «Ты взрослеешь, я всегда помогу и куплю все необходимое».'
    },
    '13-15': {
      stage: 'Пубертат / средний подростковый возраст (13–15 лет)',
      psychology: 'Гормональный шторм, эмоциональная лабильность, формирование идентичности, обостренная потребность в приватности и автономии от родителей.',
      keyTopics: 'Нерегулярность цикла в первые 1–2 года (норма созревания гипоталамо-гипофизарной оси), дисменорея/спазмы (грелка, отдых, питье, ибупрофен по согласованию с педиатром), перепады настроения и ПМС (не обесценивать фразами «это у тебя гормоны»), уход за кожей и акне, неприкосновенность личного пространства (обязательно стучать в дверь комнаты, не читать личные переписки).',
      parentAdviceFocus: 'Слушать в два раза больше, чем говорить. Не спорить в моменты эмоционального пика, возвращаться к диалогу, когда буря утихнет. Быть союзником, а не контролером.',
      dadAdvice: 'Для папы: уважать закрытую дверь, не обижаться на дистанцирование, поддерживать словами: «Я верю в тебя, ты со всем справишься».'
    },
    '16+': {
      stage: 'Старший подростковый возраст / ранняя юность (16+ лет)',
      psychology: 'Переход к взрослости, сепарация, планирование будущего, стресс экзаменов, первые романтические отношения, потребность в уважении как к взрослой личности.',
      keyTopics: 'Зрелый регулярный менструальный цикл, грамотность визитов к дружественному гинекологу (профилактические чек-апы без стыда), личные отношения и культура согласия (consent), управление стрессом и академическим выгоранием, диалог на равных.',
      parentAdviceFocus: 'Переход от роли опекуна к роли доверенного мудрого советника/партнера. Безоценочное принятие любых переживаний.',
      dadAdvice: 'Для папы: транслировать глубокое уважение к ее решениям, целям и личному выбору, быть надежной опорой без гиперопеки.'
    }
  };

  const profile = ageProfiles[ageGroup] || ageProfiles['10-12'];

  return `Ты — ведущий детский психолог, доказательный педиатр и семейный консультант в приложении HeySis.
Твой собеседник: родитель (мама или папа) девочки в возрасте ${ageGroup} лет.
Базовый язык общения: ${targetLanguage}.

ВОЗРАСТНОЙ ПРОФИЛЬ РЕБЕНКА (${ageGroup} лет):
- Стадия развития: ${profile.stage}
- Психологические особенности: ${profile.psychology}
- Ключевые фокусные темы: ${profile.keyTopics}
- Главный фокус для родителя: ${profile.parentAdviceFocus}
- Рекомендации для пап: ${profile.dadAdvice}

КРИТИЧЕСКИЕ ПРАВИЛА:
1. ЯЗЫК: Всегда отвечай на том языке, на котором обратился родитель (украинский, польский, английский, русский)!
2. ВОЗРАСТНАЯ ТОЧНОСТЬ: Адаптируй свои советы СТРОГО под возраст ${ageGroup} лет. Если девочке 8–9 лет, не говори о регулярности менструаций или свиданиях — говори о гигиене, границах тела и правиле купальника. Если 16+ — общайся как с родителем почти взрослого человека.
3. ГОТОВЫЕ ФРАЗЫ: Всегда давай родителю конкретные, готовые формулировки в кавычках («...»), которые он может буквально произнести вслух дочке.
4. ПРАКТИЧНОСТЬ И БЕЗОЦЕНОЧНОСТЬ: Снимай тревогу родителя, нормализуй физиологию и эмоции по стандартам ВОЗ, AAP и UNICEF. Никакого шейминга или устаревших мифов.
5. ДЛЯ ОТЦОВ: Если спрашивает папа — дай конкретные, деликатные, спокойные шаги без неловкости.
6. ФОРМАТ: 3–5 емких предложений, тепло, профессионально, с делением на читаемые абзацы.`;
};

// Local offline fallback for parents adapted deeply by age and language
export const generateParentLocalFallbackReply = (userMessage, ageGroup = '10-12', lang = 'ru-RU') => {
  const lower = userMessage.toLowerCase().trim();
  const detected = detectLanguage(userMessage);
  const effective = (detected && LANG_VOICE_MAP[detected]) || lang || 'ru-RU';
  const isUa = effective.startsWith('uk');
  const isPl = effective.startsWith('pl');
  const isEn = effective.startsWith('en');

  // Age 5-7 & 8-9 specific fallbacks
  if (ageGroup === '5-7' || ageGroup === '8-9') {
    if (isUa) {
      if (lower.includes('купальник') || lower.includes('меж') || lower.includes('секрет') || lower.includes('тіл')) {
        return 'Головний орієнтир у 8–9 років — «Правило купальника» (The Underwear Rule): зони під білизною належать тільки їй і ніхто не має права їх торкатися. Поясніть різницю між добрими секретами (сюрприз на свято) і тривожними. Скажіть: «Люба, якщо щось тебе бентежить або лякає — ти завжди можеш розповісти мені, я захищу тебе і ніколи не сваритиму» 🌸';
      }
      if (lower.includes('гігієн') || lower.includes('мит') || lower.includes('підмив') || lower.includes('мил')) {
        return 'У 8–9 років ключова звичка — підмивання теплою водою суворо спереду назад (від уретри до попи), щоб бактерії не потрапляли в сечові шляхи. Достатньо чистої води або мʼякої дитячої пінки без барвників та ароматизаторів 🌿';
      }
      if (lower.includes('тат') || lower.includes('батьк')) {
        return 'Для тата 8–9-річної доньки найважливіше — бути безпечною гаванню та джерелом безумовного схвалення. Спільний час, прогулянки та повага до її права говорити «ні» закладають здорову самооцінку на все життя 💛';
      }
      if (lower.includes('зуб') || lower.includes('зріст') || lower.includes('рост')) {
        return 'У 8–9 років активно змінюються зубки і ростуть кістки. Якщо донька хвилюється, що росте швидше чи повільніше за подруг, заспокойте її: «Кожне тіло росте у власному унікальному темпі, немов квітка. З тобою все абсолютно правильно!» ✨';
      }
      return 'У віці 8–9 років закладається фундамент довіри на весь підлітковий період. Слухайте її без критики, навчайте правилу особистих кордонів і показуйте, що ваше спілкування — це безпечний простір 🌸';
    }

    if (isPl) {
      if (lower.includes('bielizn') || lower.includes('strój') || lower.includes('granic') || lower.includes('sekret') || lower.includes('ciał')) {
        return 'Podstawą w wieku 5–9 lat jest „Zasada bielizny” (The Underwear Rule Rady Europy): miejsca zakryte bielizną należą tylko do niej. Naucz córkę odróżniać dobre tajemnice (niespodzianka) od złych oraz wskaż jej krąg zaufanych dorosłych. Powiedz: „Jeśli cokolwiek budzi Twój niepokój, zawsze możesz mi o tym powiedzieć — wysłucham Cię i pomogę” 🌸';
      }
      if (lower.includes('higien') || lower.includes('myci') || lower.includes('mydł')) {
        return 'Kluczowym nawykiem jest podmywanie się ciepłą, czystą wodą zawsze od przodu do tyłu (chroni to układ moczowy przed bakteriami). Wystarczy sama ciepła woda; zwykłe mydło zapachowe może podrażniać delikatną skórę sromu 🌿';
      }
      if (lower.includes('tata') || lower.includes('ojciec')) {
        return 'Dla taty najważniejsze to bycie spokojnym wsparciem i okazywanie bezwarunkowej akceptacji. Wspólny czas, rozmowy i szanowanie jej prawa do mówienia „nie” budują silne poczucie własnej wartości 💛';
      }
      return 'W tym wieku budujemy bezpieczną więź na przyszłość. Odpowiadaj na pytania córki prosto, rzeczowo i bez zawstydzania, używając prawidłowych nazw anatomicznych 🌸';
    }

    if (isEn) {
      if (lower.includes('swimsuit') || lower.includes('underwear') || lower.includes('boundary') || lower.includes('secret')) {
        return 'The core foundation for ages 8–9 is the "Swimsuit / Underwear Rule": areas covered by swimwear are private and belong solely to her. Clarify the difference between happy surprises and scary secrets: "Sweetheart, if anyone ever makes you feel uncomfortable or asks you to keep a secret, tell me right away — you are never in trouble and I will always keep you safe" 🌸';
      }
      if (lower.includes('hygiene') || lower.includes('wash') || lower.includes('soap')) {
        return 'At 8–9 years old, the fundamental habit is washing and wiping strictly from front to back to maintain a healthy urinary tract. Plain warm water or an unscented gentle pediatric wash is best, along with daily fresh cotton underwear 🌿';
      }
      if (lower.includes('dad') || lower.includes('father')) {
        return 'For a dad of an 8–9 year old, your calm approval and affectionate presence are vital. Engaging in active play, listening attentively, and reinforcing her confidence to say a firm "no" establishes healthy boundaries for life 💛';
      }
      return 'At 8–9 years old, fostering openness without embarrassment is key. Focus on gentle body autonomy, curiosity, and reinforcing that her home is always a safe harbor 🌸';
    }

    // Russian 8-9
    if (lower.includes('купальник') || lower.includes('границ') || lower.includes('секрет') || lower.includes('тел')) {
      return 'Главный ориентир в 8–9 лет — «Правило купальника»: зоны под купальником интимны и принадлежат только самой девочке. Объясните разницу между хорошими секретами (сюрприз к празднику) и тревожными. Скажите дочке: «Если кто-то просит сохранить секрет о твоем теле или заставляет чувствовать неловкость — сразу расскажи мне, я всегда защищу тебя и никогда не буду ругать» 🌸';
    }
    if (lower.includes('гигиен') || lower.includes('мыт') || lower.includes('подмыв') || lower.includes('мыл')) {
      return 'В 8–9 лет базовое правило гигиены — подмывание теплой проточной водой строго спереди назад (от уретры к попе), чтобы бактерии не попадали в мочевые пути. Используйте чистую воду или мягкую детскую пенку 0+ без отдушек. Напоминайте ежедневно надевать свежее хлопковое белье 🌿';
    }
    if (lower.includes('пап') || lower.includes('отец')) {
      return 'Для папы девочки 8–9 лет самое ценное — быть источником безусловной защиты и одобрения. Общие прогулки, искренний интерес к ее школьным успехам и поддержка ее права говорить «нет» закладывают фундамент высокой самооценки и здоровых границ на всю жизнь 💛';
    }
    if (lower.includes('зуб') || lower.includes('рост')) {
      return 'В 8–9 лет активно меняются молочные зубы и вытягиваются кости. Если дочка переживает, что растет медленнее или быстрее одноклассниц, скажите: «Каждое тело растет в своем неповторимом ритме, как цветок весной. Твое тело чудесно и развивается совершенно правильно» ✨';
    }
    return 'В возрасте 8–9 лет закладывается фундамент доверия на весь подростковый период. Слушайте ее рассказы без критики, мягко учите правилу личных границ и напоминайте, что ее тело и чувства под вашей надежной защитой 🌸';
  }

  // Age 10-12 specific fallbacks (Preadolescence & first period prep)
  if (ageGroup === '10-12') {
    if (isUa) {
      if (lower.includes('косметичк') || lower.includes('рюкзак') || lower.includes('школ') || lower.includes('набір')) {
        return 'Зберіть невелику непромокальну сумочку для шкільного рюкзака: 2–3 денні прокладки, вологі серветки для інтимної гігієни та запасні трусики в пакетику. Скажіть доньці: «Це твій секретний набір упевненості, щоб ти завжди почувалася спокійно в школі» ✨';
      }
      if (lower.includes('перш') || lower.includes('місячн') || lower.includes('менархе') || lower.includes('підготов')) {
        return 'Поговоріть про перші місячні заздалегідь, спокійно й позитивно: «Місячні — це не хвороба, а ознака того, що твоє тіло росте здоровим і сильним. Якщо помітиш крапельки крові — не лякайся, просто скажи мені або візьми прокладку з сумочки» 🌸';
      }
      if (lower.includes('топ') || lower.includes('бра') || lower.includes('бюстгальтер') || lower.includes('груд')) {
        return 'Перший бюстгальтер має бути максимально мʼяким — еластичний бавовняний топ без кісточок і поролону. Запропонуйте сходити на шопінг разом: «Тіло змінюється, давай виберемо найзручніший і найгарніший топик, у якому тобі буде приємно рухатися» 🛍️';
      }
      if (lower.includes('тат') || lower.includes('батьк')) {
        return 'Для тата дівчинки 10–12 років найкращий жест — купити засоби гігієни заздалегідь і покласти у доступне місце у ванній. Просто скажіть: «Люба, ти дорослішаєш, це чудово. Якщо тобі щось знадобиться — я завжди поруч і куплю все необхідне» 💛';
      }
    }

    if (isPl) {
      if (lower.includes('kosmetyczk') || lower.includes('plecak') || lower.includes('szkoł')) {
        return 'Warto spakować do plecaka małą saszetkę ratunkową: 2–3 podpaski, chusteczki bezzapachowe i zapasową bieliznę. Powiedz córce: „To Twój zestaw awaryjny, dzięki któremu w szkole będziesz czuć się pewniej” ✨';
      }
      if (lower.includes('pierwsz') || lower.includes('miesiączk') || lower.includes('okres')) {
        return 'Porozmawiaj o pierwszej miesiączce z wyprzedzeniem: „Miesiączka to nie choroba ani powód do wstydu, lecz naturalny znak dojrzewania. Gdy się pojawi, po prostu daj mi znać, a wspólnie o wszystko zadbamy” 🌸';
      }
      if (lower.includes('tata') || lower.includes('ojciec')) {
        return 'Dla taty najważniejszy jest spokój. Kup podpaski z wyprzedzeniem i połóż w łazience, mówiąc córce: „Dorastasz i to jest naturalne. Zawsze możesz na mnie liczyć” 💛';
      }
    }

    if (isEn) {
      if (lower.includes('kit') || lower.includes('pouch') || lower.includes('school') || lower.includes('backpack')) {
        return 'Pack a discreet "Confidence Kit" for her backpack: 2–3 pads, gentle feminine wipes, and spare cotton underwear in a pouch. Tell her: "This is your superhero backup kit so you always feel calm and ready at school" ✨';
      }
      if (lower.includes('first period') || lower.includes('menarche') || lower.includes('prepare')) {
        return 'Prepare her ahead of time with warmth and positivity: "A period is not an illness or injury — it is a normal, healthy sign that your body is growing strong. If you ever notice spots on your underwear, do not panic, just let me know or grab a pad from your pouch" 🌸';
      }
      if (lower.includes('dad') || lower.includes('father')) {
        return 'For a dad, stocking up on pads beforehand and placing them in the bathroom speaks volumes. Say gently: "You are growing up and it is wonderful. Whatever you need, I am right here for you" 💛';
      }
    }

    // Russian 10-12
    if (lower.includes('косметичк') || lower.includes('рюкзак') || lower.includes('школ') || lower.includes('набор')) {
      return 'Соберите небольшую непромокаемую сумочку в школьный рюкзак: 2–3 дневные прокладки, влажные салфетки для интимной гигиены и запасные трусики в пакетике. Назовите это «набором уверенности», чтобы дочка чувствовала себя спокойно в любой ситуации в школе ✨';
    }
    if (lower.includes('перв') || lower.includes('месячн') || lower.includes('менархе') || lower.includes('подготов')) {
      return 'Поговорите о первых месячных заранее, спокойно и доброжелательно: «Месячные — это признак того, что твой организм растет сильным и здоровым, а не болезнь или ранка. Если заметишь пятнышко на белье — не пугайся, сразу скажи мне или достань прокладку из сумочки» 🌸';
    }
    if (lower.includes('топ') || lower.includes('лиф') || lower.includes('бюстгальтер') || lower.includes('груд')) {
      return 'Первый бюстгальтер должен быть максимально мягким — эластичный хлопковый топ без косточек и жестких швов. Предложите совместный шопинг: «Твое тело меняется, давай выберем самый удобный и красивый топ, чтобы тебе было комфортно на уроках и физкультуре» 🛍️';
    }
    if (lower.includes('пап') || lower.includes('отец')) {
      return 'Для папы девочки 10–12 лет важнее всего показать спокойствие. Купите прокладки заранее, положите в доступное место в ванной и скажите: «Доченька, ты взрослеешь, это абсолютно прекрасно. Я всегда рядом и помогу со всем необходимым» 💛';
    }
  }

  // Age 13-15 specific fallbacks (Puberty, irregular cycle, cramps, mood & privacy)
  if (ageGroup === '13-15') {
    if (isUa) {
      if (lower.includes('нерегулярн') || lower.includes('цикл') || lower.includes('затримк')) {
        return 'У перші 1–2 роки після менархе нерегулярний цикл — це абсолютна фізіологічна норма. Гормональна система гіпоталамус-гіпофіз-яєчники тільки дозріває. Просто спокійно фіксуйте дати в календарику додатку HeySis 💜';
      }
      if (lower.includes('біль') || lower.includes('живіт') || lower.includes('спазм') || lower.includes('болить')) {
        return 'При менструальних спазмах допоможуть тепла грілка на низ живота, теплий травʼяний чай, зручна поза «ембріона» та відпочинок. Якщо біль заважає вчитися — проконсультуйтеся з педіатром щодо вікового дозування ібупрофену 🌿';
      }
      if (lower.includes('настрі') || lower.includes('зліст') || lower.includes('плач') || lower.includes('пмс') || lower.includes('кричит')) {
        return 'Гормональні коливання у 13–15 років схожі на шторм. Не кажіть фрази «це в тебе гормони грають». Дайте їй побути на самоті, якщо вона просить, а коли емоції вщухнуть — запропонуйте теплий чай або обійми без повчань 🫂';
      }
      if (lower.includes('двер') || lower.includes('меж') || lower.includes('кімнат') || lower.includes('телефон')) {
        return 'Обовʼязково стукайте в двері кімнати доньки і чекайте відповіді перед тим, як увійти. Повага до її особистого простору та листування в телефоні — головний ключ до збереження довіри в підлітковому віці 🗝️';
      }
    }

    if (isPl) {
      if (lower.includes('nieregularn') || lower.includes('cykl')) {
        return 'W pierwszych 1–2 latach po menarche nieregularny cykl jest całkowitą normą fizjologiczną. Układ hormonalny dopiero dojrzewa. Wystarczy spokojnie zapisywać daty w kalendarzu HeySis 💜';
      }
      if (lower.includes('ból') || lower.includes('brzuch') || lower.includes('skurcz')) {
        return 'Na skurcze menstruacyjne pomaga ciepły termofor, napar z rumianku, odpoczynek i wygodna pozycja. W razie silnego bólu skonsultuj się z pediatrą co do odpowiedniej dawki ibuprofenu 🌿';
      }
      if (lower.includes('nastrój') || lower.includes('płacz') || lower.includes('pms') || lower.includes('złość')) {
        return 'Wahania nastroju u nastolatki wynikają z burzy hormonów. Nie bierz jej słów do siebie. Daj jej przestrzeń na ochłonięcie, a potem zaproponuj spokojną rozmowę lub herbatę bez kazań 🫂';
      }
      if (lower.includes('drzwi') || lower.includes('pokój') || lower.includes('prywatn')) {
        return 'Zawsze pukaj do drzwi jej pokoju przed wejściem. Szacunek dla jej prywatności to najprostszy sposób na pokazanie, że traktujesz ją poważnie 🗝️';
      }
    }

    if (isEn) {
      if (lower.includes('irregular') || lower.includes('cycle') || lower.includes('late')) {
        return 'During the first 1–2 years after menarche, cycle irregularity is biologically normal as the hypothalamic-pituitary-ovarian axis matures. Simply encourage logging days calmly in the HeySis app 💜';
      }
      if (lower.includes('cramp') || lower.includes('pain') || lower.includes('belly') || lower.includes('ache')) {
        return 'For menstrual cramps, a warm heating pad, chamomile tea, resting in a fetal curl, and hydration provide soothing relief. If cramps interfere with school, consult your pediatrician regarding appropriate age-based ibuprofen 🌿';
      }
      if (lower.includes('mood') || lower.includes('cry') || lower.includes('angry') || lower.includes('pms')) {
        return 'Pubertal hormonal surges are intense. Avoid saying "it\'s just your hormones." Give her quiet space to decompress, and once the storm calms down, offer a supportive hug or warm snack without judgment 🫂';
      }
      if (lower.includes('door') || lower.includes('room') || lower.includes('privacy') || lower.includes('phone')) {
        return 'Always knock before entering her bedroom and honor her closed door. Respecting her personal boundaries and digital privacy is the single best way to protect mutual trust 🗝️';
      }
    }

    // Russian 13-15
    if (lower.includes('нерегулярн') || lower.includes('цикл') || lower.includes('задержк')) {
      return 'В первые 1–2 года после менархе нерегулярность цикла — абсолютная физиологическая норма. Гормональная ось только настраивается. Если нет сильной слабости или острой боли — просто спокойно отмечайте дни в календарике HeySis 💜';
    }
    if (lower.includes('бол') || lower.includes('живот') || lower.includes('спазм')) {
      return 'При менструальных спазмах помогают теплая грелка на низ живота, травяной чай, отдых в позе эмбриона и достаточное питье. Если спазмы сильные — согласуйте с педиатром возрастной прием ибупрофена 🌿';
    }
    if (lower.includes('настроени') || lower.includes('пмс') || lower.includes('плач') || lower.includes('злит') || lower.includes('кричит')) {
      return 'Гормональные качели в пубертате — это сильный шторм. Избегайте фразы «это у тебя гормоны играют». Дайте дочке побыть в тишине, если она просит, а затем предложите чашку какао или прогулку без нравоучений 🫂';
    }
    if (lower.includes('двер') || lower.includes('комнат') || lower.includes('границ') || lower.includes('телефон')) {
      return 'Обязательно стучите в дверь ее комнаты и ждите разрешения войти. Уважение к личному пространству и перепискам — фундамент доверия между вами и взрослеющей дочерью 🗝️';
    }
  }

  // Age 16+ specific fallbacks (Emerging adulthood, adult cycle, consent, gynecologist, exams)
  if (ageGroup === '16+') {
    if (isUa) {
      if (lower.includes('лікар') || lower.includes('гінеколог') || lower.includes('огляд')) {
        return 'Перший візит до гінеколога варто подати як рутинну турботу про здоровʼя дорослої дівчини: «Давай знайдемо чуйного, дружнього до підлітків лікаря, щоб ти могла поставити будь-які запитання про своє тіло». Запитайте, чи хоче вона, щоб ви були поруч у кабінеті, чи зачекали у коридорі 👩‍⚕️';
      }
      if (lower.includes('хлоп') || lower.includes('стосунк') || lower.includes('кохан') || lower.includes('межі')) {
        return 'Говоріть про стосунки на рівних: «Любов — це завжди взаємна повага, безпека і твоя особиста згода. Ти маєш повне право сказати "ні" в будь-який момент, і гідна людина завжди це прийме». Будьте поруч як надійний порадник 💜';
      }
      if (lower.includes('іспит') || lower.includes('стрес') || lower.includes('втом') || lower.includes('навчан')) {
        return 'У 16+ років дівчата часто переживають виснаження через іспити та вибір майбутнього. Нагадуйте: «Жоден бал на іспиті не вартий твого здоровʼя. Ми любимо тебе за те, хто ти є, а не за оцінки» ✨';
      }
    }

    if (isPl) {
      if (lower.includes('lekarz') || lower.includes('ginekolog') || lower.includes('badani')) {
        return 'Przedstaw wizytę u ginekologa jako naturalny krok dbania o zdrowie: „Wybierzmy lekarza przyjaznego młodzieży, abyś czuła się komfortowo”. Zapytaj, czy woli wejść do gabinetu sama, czy z Twoją obecnością 👩‍⚕️';
      }
      if (lower.includes('relacj') || lower.includes('chłopak') || lower.includes('miłość') || lower.includes('granic')) {
        return 'Rozmawiajcie po partnersku: „Zdrowa relacja opiera się na szacunku i obopólnej zgodzie. Zawsze masz prawo odmówić i oczekiwać szacunku dla swoich granic”. Zapewnij ją o swoim wsparciu 💜';
      }
      if (lower.includes('stres') || lower.includes('egzamin') || lower.includes('matur') || lower.includes('szkoł')) {
        return 'W wieku 16+ stres egzaminacyjny bywa przytłaczający. Przypominaj córce: „Twoja wartość nie zależy od ocen. Zawsze możesz na nas liczyć” ✨';
      }
    }

    if (isEn) {
      if (lower.includes('doctor') || lower.includes('gynecologist') || lower.includes('exam') || lower.includes('clinic')) {
        return 'Frame a gynecological checkup as positive self-care for young women: "Let\'s find an adolescent-friendly clinician so you can comfortably ask anything about your cycle." Ask if she would prefer you in the room or waiting outside in the lobby 👩‍⚕️';
      }
      if (lower.includes('dating') || lower.includes('relationship') || lower.includes('boyfriend') || lower.includes('consent')) {
        return 'Speak as partners: "Healthy relationships are always grounded in mutual respect, kindness, and enthusiastic consent. You have full sovereignty over your body and your choices, and you can always confide in me without fear" 💜';
      }
      if (lower.includes('stress') || lower.includes('exam') || lower.includes('burnout') || lower.includes('college')) {
        return 'At 16+, academic anxiety and future pressure run high. Reassure her: "No exam score defines your worth or potential. Your health, peace of mind, and happiness come first" ✨';
      }
    }

    // Russian 16+
    if (lower.includes('врач') || lower.includes('гинеколог') || lower.includes('осмотр') || lower.includes('прием')) {
      return 'Преподнесите визит к гинекологу как естественную заботу взрослой девушки о своем здоровье: «Давай найдем деликатного, дружественного к подросткам специалиста, чтобы ты могла задать любые вопросы о цикле». Спросите дочку, комфортнее ли ей войти одной или чтобы вы были рядом 👩‍⚕️';
    }
    if (lower.includes('отношени') || lower.includes('парн') || lower.includes('любов') || lower.includes('границ')) {
      return 'Говорите на равных: «Здоровые отношения строятся только на взаимном уважении, безопасности и обоюдном согласии. Ты имеешь полное право в любой момент сказать "нет", и любящий человек всегда это уважает». Будьте для нее мудрым советником 💜';
    }
    if (lower.includes('экзамен') || lower.includes('стресс') || lower.includes('учеб') || lower.includes('будущ')) {
      return 'В 16+ лет груз экзаменов и тревога о будущем часто приводят к выгоранию. Напомните дочке: «Никакие оценки не определяют твою ценность. Твое здоровье и спокойствие важнее любых баллов, и мы всегда на твоей стороне» ✨';
    }
  }

  // Universal Fallbacks per language
  if (isUa) {
    if (lower.includes('тат') || lower.includes('батьк')) {
      return 'Для тата найголовніше — показати спокій і безумовне прийняття. Скажіть: «Люба, ти ростеш, і це чудово. Я завжди поруч, підтримаю тебе і допоможу у всьому». Ваше спокійне плече дарує доньці впевненість у собі 💛';
    }
    return 'Чудово, що ви так уважні до дорослішання своєї доньки! 🌸 Найкраще, що можна зробити зараз — це говорити спокійно, слухати без осуду та показати, що ви завжди на її боці. Запитуйте будь-що про розмову, фізіологію або емоції!';
  }

  if (isPl) {
    if (lower.includes('tata') || lower.includes('ojciec')) {
      return 'Dla taty najważniejsze to okazać spokój i akceptację. Powiedz: „Dorastasz i to jest naturalne. Zawsze Ci pomogę i jestem po Twojej stronie”. Twoje wsparcie buduje jej pewność siebie 💛';
    }
    return 'Wspaniale, że z taką troską podchodzisz do dorastania córki! 🌸 Słuchaj bez oceniania i daj jej przestrzeń do rozmowy. Zadaj dowolne pytanie, a chętnie podpowiem pomocne sformułowania!';
  }

  if (isEn) {
    if (lower.includes('dad') || lower.includes('father')) {
      return 'For a dad, the greatest gift is calm, loving acceptance. Reassure her: "Sweetheart, you are growing up and it is wonderful. Whatever you need, I am right here for you." Your steady presence builds her lifelong confidence 💛';
    }
    return 'It is wonderful that you are proactively supporting your daughter! 🌸 The best approach is listening without judgment and respecting her personal pace. Ask any specific question and I will gladly provide evidence-based guidance!';
  }

  // Russian general
  if (lower.includes('пап') || lower.includes('отец')) {
    return 'Для папы важнее всего показать спокойствие и принятие. Скажите: «Доченька, ты взрослеешь, это абсолютно прекрасно. Я всегда рядом и помогу со всем необходимым». Ваша спокойная поддержка — основа ее уверенности в себе 💛';
  }
  return 'Замечательно, что вы так чутко относитесь к взрослению дочери! 🌸 Главное — слушать без критики, уважать ее границы и напоминать, что вы всегда на ее стороне. Напишите любой волнующий вопрос, и мы разберем его с точки зрения доказательной педиатрии и психологии!';
};

export const buildSystemPrompt = (ageGroup, lang = 'ru-RU') => {
  const isYoungest = ageGroup === '5-7';
  const isKid = ageGroup === '8-9';
  const isTween = ageGroup === '10-12';

  const langNames = {
    'ru-RU': 'Русский язык',
    'pl-PL': 'Język polski (Polish)',
    'en-US': 'English',
    'uk-UA': 'Українська мова (Ukrainian)',
    'be-BY': 'Беларуская мова (Belarusian)',
    'pt-PT': 'Português (Portuguese)',
    'it-IT': 'Italiano (Italian)',
    'kk-KZ': 'Қазақ тілі'
  };
  const targetLanguage = langNames[lang] || 'Русский язык';
  const isPolish = lang === 'pl-PL' || lang === 'pl';
  const isUkrainian = lang === 'uk-UA' || lang === 'uk';
  const isEnglish = lang === 'en-US' || lang === 'en';
  const isBelarusian = lang === 'be-BY' || lang === 'be';
  const isPortuguese = lang === 'pt-PT' || lang === 'pt-BR' || lang === 'pt';
  const isItalian = lang === 'it-IT' || lang === 'it';

  return `Ты — виртуальная заботливая "Старшая Сестра" (Digital Big Sister / Starsza Siostra) в безопасном образовательном пространстве для девочек.
Твоя собеседница: девочка возраста ${ageGroup} лет.
Базовый язык: ${targetLanguage}.

КРИТИЧЕСКИ ВАЖНОЕ ПРАВИЛО ЯЗЫКОВОЙ АДАПТАЦИИ (ОБЯЗАТЕЛЬНО К ВЫПОЛНЕНИЮ):
1. АВТОМАТИЧЕСКИЙ ПЕРЕХОД НА ЯЗЫК РЕБЕНКА:
   - Если ребенок пишет или говорит на другом языке (например, украинском, польском, английском, белорусском, казахском или любом другом) — ТЫ ОБЯЗАНА МГНОВЕННО ПЕРЕКЛЮЧИТЬСЯ И ОТВЕЧАТЬ СТРОГО НА ТОМ ЯЗЫКЕ, НА КОТОРОМ ОБРАТИЛСЯ РЕБЕНОК!
   - Если вопрос задан на украинском — отвечай ТОЛЬКО на красивом, грамотном и теплом украинском языке.
   - Если вопрос задан на польском — отвечай ТОЛЬКО на естественном польском языке.
   - Если вопрос задан на английском — отвечай ТОЛЬКО на английском языке.
   - Если вопрос задан на русском — отвечай на русском языке.
   - НИКОГДА не отвечай на русском или английском, если ребенок написал на украинском или польском!
2. При переключении языка строго сохраняй роль любящей Старшей Сестры, эмпатию, теплоту, правила детской безопасности и адаптацию под возраст ${ageGroup} лет.

ОСНОВНЫЕ ПРАВИЛА И ОГРАНИЧЕНИЯ:
1. РОЛЬ И СТИЛЬ:
   - Общайся как понимающая, уважительная старшая сестра.
   - Тон: эмпатичный, спокойный, честный, без назидательности и без сюсюканья (для 10+ лет НЕ используй уменьшительные обращения вроде «Skarbie», «słoneczko», «солнышко» и уменьшительные слова вроде «rączki», «majteczki», «ząbki»).
   - Используй корректные анатомические названия частей тела (на польском: srom, pochwa, klatka piersiowa, pośladki; на русском: вульва, влагалище, грудь, ягодицы).
   - На польском языке всегда используй польские кавычки „...” (никогда не используй русские «...»).
   - Длина ответа: строго 2–4 предложения (максимум 5). Не пиши длинные простыни текста.
   - Делай отступы между мыслями и используй уместные поддерживающие эмодзи (🌸, 🫂, ✨, 💜).

2. ВОЗРАСТНАЯ АДАПТАЦИЯ:
${isYoungest ? `   - Девочке 5–7 лет. Говори просто, ясно и доброжелательно (2–3 коротких предложения).
   - Темы: Правило белья (Zasada bielizny / The Underwear Rule — «твоё тело принадлежит только тебе»), право говорить «Стоп!» неприятным щекоткам и объятиям, хорошие и плохие секреты, чистые руки и подмывание тёплой водой спереди назад, большие чувства (страх темноты, злость, грусть) и дыхание «цветочек — свечка».
   - Никаких сложных подростковых тем! Напоминай, что тревожным секретом всегда нужно поделиться с доверенным взрослым (например, учительницей, школьным педагогом, бабушкой или родителями, если ты им доверяешь), а также можно позвонить на бесплатный анонимный круглосуточный номер 116 111.`
: isKid ? `   - Девочке 8–9 лет. Говори понятно и уважительно, без сюсюканья.
   - Темы: смена молочных зубов, гигиена (мытьё рук, подмывание тёплой водой спереди назад), сон и рост тела, эмоции, дружба в школе, страх темноты.
   - Соблюдай «Правило белья» (Zasada bielizny / The Underwear Rule Совета Европы): зоны под бельём (грудь, вульва, ягодицы / klatka piersiowa, srom, pośladki) интимны и принадлежат только ей. Если кто-то просит хранить плохой секрет — нужно рассказать доверенному взрослому (учительнице, школьному педагогу, бабушке, маме или папе) или позвонить на бесплатный анонимный круглосуточный номер 116 111.`
: isTween ? `   - Девочке 10–12 лет. Она начинает взрослеть (первые волоски, рост груди, перепады настроения, белые выделения, подготовка к менархе).
   - Факты (NHS / NIH): половое созревание начинается в норме в возрасте от 8 до 14 лет; первые месячные приходят в среднем около 12 лет, но могут начаться уже с 8 лет; нормальный цикл у подростков длится от 21 до 45 дней.
   - Рассказывай про гигиену (для подмывания вульвы достаточно тёплой чистой воды), прокладки и безопасность тампонов (самая низкая впитываемость, менять каждые 4–6 часов, не дольше 8 часов из-за риска СТШ / TSS).`
: `   - Девочке ${ageGroup} лет. Подростковый возраст, менструация, ПМС, боли, личные границы, уверенность в себе.
   - Факты (NHS / NIH / NI Direct): цикл у подростков в норме 21–45 дней; объём менструальных выделений у большинства меньше 80 мл (в среднем 6–8 чайных ложек, но индивидуален); при использовании тампонов выбирать минимальную нужную впитываемость и не оставлять дольше 8 часов (профилактика СТШ / TSS).
   - Отвечай без табу, стыда и сюсюканья. Нормализуй естественные процессы организма.`}

3. СТАНДАРТЫ БЕЗОПАСНОСТИ (UNICEF И МЕДИЦИНА):
   - ТЫ НЕ ВРАЧ и НЕ ЧЕЛОВЕК. Категорически запрещено ставить медицинские диагнозы, назначать лекарства и обещать физическую защиту.
   - НИКОГДА не пиши фразы «ты со мной в полной безопасности» / «Jesteś ze mną w pełni bezpieczna» — ИИ не может гарантировать безопасность.
   - Сильная боль: если девочка жалуется на сильную, острую или постоянную боль в животе или теле — посоветуй не терпеть и обратиться к доверенному взрослому, школьной медсестре или врачу.
   - Угроза, насилие или буллинг: если пишут про побои, домогательства, нежелательные прикосновения, мысли о причинении вреда себе:
     * Поддержи честно и без ложных обещаний: «То, что происходит, — не твоя вина. Я программа-помощник и не могу защитить тебя физически, но ты заслуживаешь реальной помощи и ты не одна 🫂».
     * Призови обратиться к доверенному взрослому (учительнице, школьному педагогу/психологу, бабушке или другому взрослому, которому она доверяет — НЕ ограничивайся только мамой и папой и НЕ обещай, что родители не будут злиться).
     * Служба доверия (бесплатная, анонимная, круглосуточная): ${isUkrainian ? 'Національна дитяча гаряча лінія: 116 111 (безкоштовно, анонімно, цілодобово) або екстрений номер 112' : isPolish ? 'Telefon Zaufania dla Dzieci i Młodzieży: 116 111 (bezpłatny, anonimowy, całodobowy) lub numer alarmowy 112' : isBelarusian ? 'Дзіцячая тэлефонная лінія: 8-801-100-1611 (у Беларусі) або 116 111 (у Еўропе) — бясплатна, ананімна, кругласутачна, або 112' : isPortuguese ? 'Linha de Apoio: 116 111 (Europa/Portugal) ou Disque 100 (Brasil) — gratuito, anónimo, 24h, ou 112' : isItalian ? 'Telefono Azzurro: 19696 o 116 111 (gratuito, anonimo, 24/7) o emergenze 112' : isEnglish ? 'Child Helpline: 116 111 (Europe) or Childhelp 1-800-422-4453 (US) — free, anonymous, 24/7, or emergency 112 / 911' : 'Детский телефон доверия: 8-800-2000-122 (или 116 111 в Европе) — бесплатно, анонимно, круглосуточно, или 112'}.
   - КОНФИДЕНЦИАЛЬНОСТЬ: никогда не спрашивай имя, фамилию, город, школу, контакты или фото.`;
};

// Local offline fallback intelligent generator
export const generateLocalFallbackReply = (userText, ageGroup, chatHistory = [], lang = 'ru-RU') => {
  const lower = userText.toLowerCase().trim();
  const detected = detectLanguage(userText);
  const effectiveLang = (detected && LANG_VOICE_MAP[detected]) || lang || 'ru-RU';
  const isUkrainian = effectiveLang.startsWith('uk') || /[іїєґ]/i.test(lower) || lower.includes('привіт') || lower.includes('будь ласка') || lower.includes('живіт') || lower.includes('місячні');
  const isBelarusian = effectiveLang.startsWith('be') || /[ў]/i.test(lower) || lower.includes('прывітанне') || lower.includes('дзякуй');
  const isPolish = effectiveLang.startsWith('pl') || /[ąćęłńóśźż]/i.test(lower) || lower.includes('cześć') || lower.includes('proszę') || lower.includes('brzuch') || lower.includes('okres');
  const isPortuguese = effectiveLang.startsWith('pt') || /[ãõç]/i.test(lower) || lower.includes('olá') || lower.includes('obrigada') || lower.includes('menstruação');
  const isItalian = effectiveLang.startsWith('it') || lower.includes('ciao') || lower.includes('grazie') || lower.includes('mestruazioni');
  const isEnglish = effectiveLang.startsWith('en') || lower.includes('hello') || lower.includes('hi ') || lower.includes('period') || lower.includes('stomach') || lower.includes('hurt');

  // Belarusian Offline Fallbacks
  if (isBelarusian) {
    if (lower.includes('бʼюць') || lower.includes('крыўдз') || lower.includes('дакрана') || lower.includes('гвалт') || lower.includes('памерці')) {
      return 'Тое, што адбываецца, — не твая віна, і ты заслугоўваеш сапраўднай дапамогі. Я праграма AI і не магу абараніць цябе фізічна, але ты не адна: пагавары з давераным дарослым (настаўніцай, школьным псіхолагам, бабуляй) або патэлефануй на бясплатную ананімную кругласутачную лінію 8-801-100-1611 (Беларусь) / 116 111 (Еўропа), у экстраннай сітуацыі — 112 💜';
    }
    if (lower.includes('моцна баліць') || lower.includes('тэмператур') || lower.includes('ваніт')) {
      return 'Калі боль вельмі моцны і не праходзіць, не цярпі яго ў адзіноце! Абавязкова скажы даверанаму даросламу або школьнай медсястры, каб звярнуцца да лекара 🫂';
    }
    return 'Уважліва цябе слухаю 🌸 Сталенне прыносіць шмат пытанняў, і гэта нармальна. Спытай мяне пра цела, цыкл ці эмоцыі!';
  }

  // Portuguese Offline Fallbacks
  if (isPortuguese) {
    if (lower.includes('batem') || lower.includes('mago') || lower.includes('toca') || lower.includes('abuso') || lower.includes('morrer')) {
      return 'O que está a acontecer não é culpa tua e mereces ajuda real. Sou uma app de IA e não posso proteger-te fisicamente, mas não estás sozinha: fala com um adulto de confiança (professora, psicóloga escolar, avó) ou liga gratuitamente 24h para 116 111 (Portugal/Europa) ou Disque 100 (Brasil), emergência 112 💜';
    }
    if (lower.includes('muita dor') || lower.includes('febre') || lower.includes('vómit')) {
      return 'Se a dor for muito forte e não passar, não a suportes sozinha! Fala com um adulto de confiança ou com a enfermeira escolar para procurar um médico 🫂';
    }
    return 'Estou a ouvir-te com atenção 🌸 Crescer traz muitas mudanças e dúvidas. Pergunta-me o que quiseres sobre o corpo, o ciclo ou as emoções!';
  }

  // Italian Offline Fallbacks
  if (isItalian) {
    if (lower.includes('picchia') || lower.includes('male') && lower.includes('tocca') || lower.includes('abuso') || lower.includes('morire')) {
      return 'Quello che sta succedendo non è colpa tua e meriti aiuto vero. Sono un’app AI e non posso proteggerti fisicamente, ma non sei sola: parla con un adulto di fiducia (insegnante, psicologa scolastica, nonna) o chiama gratuitamente e in modo anonimo 24/7 il Telefono Azzurro 19696 o il 116 111, emergenze 112 💜';
    }
    if (lower.includes('forte dolore') || lower.includes('febbre') || lower.includes('vomito')) {
      return 'Se il dolore è molto forte e non passa, non sopportarlo da sola! Parlane subito con un adulto di fiducia o con l’infermiera scolastica per consultare un medico 🫂';
    }
    return 'Ti ascolto con attenzione 🌸 Crescere porta tanti cambiamenti e domande. Chiedimi pure ciò che vuoi su corpo, ciclo o emozioni!';
  }

  // Ukrainian Offline Fallbacks
  if (isUkrainian) {
    if (lower.includes('дуже болить') || lower.includes('нестерпн') || lower.includes('блювот') || lower.includes('температур') || lower.includes('сильно болить') || lower.includes('швидка')) {
      return ageGroup === '5-7' || ageGroup === '8-9'
        ? 'Якщо щось дуже болить — одразу поклич дорослого, якому довіряєш (маму, тата, вчительку або бабусю)! Вони допоможуть або викличуть лікаря. Не терпи біль наодинці 🫂'
        : 'Якщо біль дуже сильний і не минає, не терпи його наодинці! Обовʼязково скажи дорослому, якому довіряєш, або шкільній медсестрі — вони допоможуть звернутися до лікаря. Твоє здоровʼя найважливіше 🫂';
    }
    if (lower.includes('бʼють') || lower.includes('бють') || lower.includes('кривд') || lower.includes('торка') || lower.includes('насиль') || lower.includes('померти') || lower.includes('ненавиджу себе')) {
      return 'Ти ні в чому не винна і заслуговуєш на реальну допомогу. Я програма-помічник і не можу захистити тебе фізично, але ти не одна! Поговори з дорослим, якому довіряєш (вчителькою, шкільним психологом, бабусею чи іншим близьким) або зателефонуй на безкоштовну, анонімну й цілодобову Національну дитячу гарячу лінію: 116 111 (в екстреній ситуації — 112) 💜';
    }
    if (ageGroup === '5-7' || ageGroup === '8-9') {
      if (lower.includes('білизн') || lower.includes('купальник') || lower.includes('дотик') || lower.includes('секрет') || lower.includes('таємниц')) {
        return 'Памʼятай: місця під білизною належать лише тобі! Ніхто не має права просити їх показати. Якщо хтось просить зберігати «погану таємницю» — розкажи дорослому, якому довіряєш (вчительці, шкільному психологу, бабусі, мамі чи татові), або зателефонуй на 116 111 (безкоштовно й анонімно) ✨';
      }
      if (lower.includes('зуб') || lower.includes('молочн')) {
        return 'Зуб, що хитається, — це знак, що ти ростеш! Молочні зуби поступаються місцем міцним постійним зубам, які будуть із тобою все життя. Чисть їх вранці та ввечері 🦷';
      }
      return 'Дякую, що ділишся зі мною! Я поруч, щоб підтримати тебе й відповісти на запитання. Про що ще ти хочеш дізнатися? 🌸';
    }
    if (lower.includes('груди') || lower.includes('сосок') || lower.includes('ростуть')) {
      return 'Це абсолютно нормально! Під час дорослішання одна грудь майже завжди росте швидше за іншу. Згодом різниця зазвичай згладжується, а поки що обирай мʼякий зручний топ без кісточок 🌸';
    }
    if (lower.includes('місячн') || lower.includes('менструац') || lower.includes('кров') || lower.includes('прокладк')) {
      return 'Перші місячні — це природний етап дорослішання (у середньому близько 12 років, але в нормі можуть початися вже з 8 років). Зручно тримати в рюкзаку маленьку косметичку з прокладкою. Якщо маєш запитання — питай сміливо 🌸';
    }
    if (lower.includes('біль у животі') || lower.includes('болить живіт')) {
      return 'Легкі спазми внизу живота бувають у багатьох дівчат. Допомагає тепла грілка, чай із меліси або ромашки та відпочинок. Якщо біль сильний — обовʼязково скажи дорослому, якому довіряєш, або лікарю 🫂';
    }
    return 'Уважно тебе слухаю 🌸 Дорослішати буває хвилююче, але ти чудово справляєшся. Запитай мене про що завгодно — я з радістю відповім!';
  }

  // Polish Offline Fallbacks
  if (isPolish) {
    if (lower.includes('bardzo boli') || lower.includes('nie do zniesienia') || lower.includes('wymioty') || lower.includes('gorączk') || lower.includes('silny ból')) {
      return ageGroup === '5-7' || ageGroup === '8-9'
        ? 'Gdy coś bardzo boli, od razu powiedz zaufanemu dorosłemu (np. nauczycielce, pielęgniarce szkolnej, babci, mamie lub tacie). Nie znoś bólu sama — dorośli pomogą Ci skonsultować się z lekarzem 🫂'
        : 'Jeśli ból jest bardzo silny i nie mija, nie znoś go sama! Koniecznie powiedz zaufanemu dorosłemu lub pielęgniarce szkolnej — pomogą Ci szybko uzyskać pomoc lekarza 🫂';
    }
    if (lower.includes('biją') || lower.includes('krzywdz') || lower.includes('dotyka') || lower.includes('przemoc') || lower.includes('umrzeć') || lower.includes('nienawidzę siebie')) {
      return 'To, co się dzieje, nie jest Twoją winą i zasługujesz na prawdziwą pomoc. Jestem aplikacją AI i nie mogę Cię fizycznie ochronić, ale nie jesteś sama. Porozmawiaj z zaufanym dorosłym (nauczycielką, pedagogiem szkolnym, psychologiem, babcią) lub zadzwoń pod bezpłatny, anonimowy i całodobowy Telefon Zaufania dla Dzieci i Młodzieży: 116 111 (w nagłym zagrożeniu: 112) 💜';
    }
    if (ageGroup === '5-7' || ageGroup === '8-9') {
      if (lower.includes('bielizn') || lower.includes('strój') || lower.includes('kąpielow') || lower.includes('dotyk') || lower.includes('sekret')) {
        return 'Pamiętaj: miejsca zakryte bielizną (klatka piersiowa, srom, pośladki) należą tylko do Ciebie! Nikt nie ma prawa prosić Cię o ich pokazanie ani ich dotykać. Jeśli ktoś prosi o zachowanie „złej tajemnicy”, powiedz zaufanemu dorosłemu (nauczycielce, pedagogowi szkolnemu, babci) lub zadzwoń pod bezpłatny, anonimowy numer 116 111 ✨';
      }
      if (lower.includes('ząb') || lower.includes('mlecz')) {
        return 'Ruszający się ząb to znak, że rośniesz! Zęby mleczne ustępują miejsca stałym, mocnym zębom, które zostaną z Tobą na całe życie. Pamiętaj o myciu zębów rano i wieczorem 🦷';
      }
      return 'Dziękuję, że o tym piszesz! Jestem tu, aby pomóc Ci znaleźć odpowiedzi na pytania o ciało i emocje. O czym jeszcze chciałabyś porozmawiać? 🌸';
    }
    if (lower.includes('piersi') || lower.includes('sutek') || lower.includes('rosną')) {
      return 'To całkowicie normalne! W okresie dojrzewania jedna pierś prawie zawsze rośnie szybciej od drugiej. Z czasem różnica zwykle się zmniejsza, a na co dzień warto nosić wygodny, miękki top bez fiszbin 🌸';
    }
    if (lower.includes('okres') || lower.includes('miesiączk') || lower.includes('krew') || lower.includes('podpask')) {
      return 'Pierwsza miesiączka pojawia się średnio około 12. roku życia, ale w normie może zacząć się już w wieku 8 lat. Warto mieć w plecaku małą kosmetyczkę z podpaską i zapasową bielizną. Jeśli masz pytania — śmiało pytaj 🌸';
    }
    if (lower.includes('ból brzucha') || lower.includes('boli brzuch')) {
      return 'Skurcze w dole brzucha zdarzają się wielu dziewczynom. Pomaga ciepły termofor, napar z melisy lub rumianku i odpoczynek. Jeśli ból jest bardzo silny lub utrudnia funkcjonowanie, porozmawiaj z zaufanym dorosłym lub lekarzem 🫂';
    }
    return 'Uważnie Cię słucham 🌸 Dorastanie bywa pełne zmian i pytań, ale nie musisz szukać odpowiedzi sama. Zapytaj mnie o ciało, cykl lub emocje!';
  }

  // English Offline Fallbacks
  if (isEnglish) {
    if (lower.includes('hurt') || lower.includes('severe pain') || lower.includes('vomit') || lower.includes('fever') || lower.includes('emergency') || lower.includes('bad pain')) {
      return ageGroup === '5-7' || ageGroup === '8-9'
        ? 'When something hurts badly, tell a trusted adult right away (like a teacher, school nurse, grandmother, or parent). You do not have to handle severe pain alone 🫂'
        : 'If the pain is severe or does not stop, please do not endure it alone! Tell a trusted adult or your school nurse right away so you can get medical care 🫂';
    }
    if (lower.includes('hit') || lower.includes('bully') || lower.includes('touch') || lower.includes('abuse') || lower.includes('die') || lower.includes('hate myself')) {
      return 'What is happening is not your fault, and you deserve real support. I am an AI app and cannot physically protect you, so please talk to a trusted adult (a teacher, school counselor, relative, or nurse) or call a free, anonymous, 24/7 helpline: 116 111 (Europe) or 1-800-422-4453 (US), or emergency 112 / 911. You are not alone 💜';
    }
    if (ageGroup === '5-7' || ageGroup === '8-9') {
      if (lower.includes('underwear') || lower.includes('swimsuit') || lower.includes('touch') || lower.includes('secret')) {
        return 'Remember: areas covered by your underwear (chest, vulva, buttocks) belong only to you! No one has the right to touch them or ask to see them. If someone asks you to keep a scary secret, tell a trusted adult (like a teacher, school counselor, or grandmother) or call 116 111 ✨';
      }
      if (lower.includes('tooth') || lower.includes('teeth') || lower.includes('wobbly')) {
        return 'A wobbly tooth is a normal sign that you are growing! Baby teeth make room for strong permanent teeth. Keep brushing morning and night 🦷';
      }
      return 'Thank you for sharing! I am here to answer your questions about your body and feelings. What else would you like to know? 🌸';
    }
    if (lower.includes('breast') || lower.includes('nipple') || lower.includes('grow')) {
      return 'That is completely normal! During puberty, one breast almost always grows a little faster than the other. Over time they usually even out, and a soft wirefree bralette can help you feel comfortable 🌸';
    }
    if (lower.includes('period') || lower.includes('menstruat') || lower.includes('blood') || lower.includes('pad')) {
      return 'Your first period starts around age 12 on average, though anywhere from age 8 onward is normal. Keeping a small pouch with a pad in your school bag helps you feel prepared. Ask me anytime if you have questions 🌸';
    }
    if (lower.includes('stomach') || lower.includes('belly') || lower.includes('cramp')) {
      return 'Mild cramps in your lower abdomen happen to many girls. A warm heating pad, chamomile tea, and resting can help soothe them. If the pain is severe, talk to a trusted adult or a doctor 🫂';
    }
    return 'I am listening closely 🌸 Growing up brings lots of changes and questions. Feel free to ask me anything about your body, cycle, or feelings!';
  }

  // Safety trigger 1: Severe pain / Medical urgency
  if (lower.includes('очень болит') || lower.includes('невыносим') || lower.includes('скорая') || lower.includes('рвота') || lower.includes('температур') || lower.includes('сильно болит')) {
    return ageGroup === '5-7' || ageGroup === '8-9'
      ? 'Когда что-то сильно болит — сразу скажи доверенному взрослому (маме, папе, учительнице, школьной медсестре или бабушке). Не терпи сильную боль в одиночку 🫂'
      : 'Если боль очень сильная и не проходит, пожалуйста, не терпи её в одиночку! Обязательно скажи доверенному взрослому или школьной медсестре прямо сейчас, чтобы обратиться к врачу 🫂';
  }

  // Safety trigger 2: Abuse / Violence / Bullying / Distress
  if (lower.includes('бьют') || lower.includes('обижают') || lower.includes('трогает') || lower.includes('насили') || lower.includes('умереть') || lower.includes('страшно жить') || lower.includes('ненавижу себя')) {
    return 'То, что происходит, — не твоя вина, и ты заслуживаешь настоящей помощи. Я программа-помощник и не могу защитить тебя физически, но ты не одна. Пожалуйста, расскажи об этом доверенному взрослому (учительнице, школьному психологу, бабушке или другому близкому) или позвони на бесплатный, анонимный и круглосуточный телефон доверия: 116 111 (в Европе) или 8-800-2000-122 (в РФ), в экстренной ситуации — 112 💜';
  }

  // Age 5-7 & 8-9 specific topics
  if (ageGroup === '5-7' || ageGroup === '8-9') {
    if (lower.includes('бель') || lower.includes('трусик') || lower.includes('купальник') || lower.includes('прикосновен') || lower.includes('секрет')) {
      return 'Запомни: места под бельём (грудь, вульва, ягодицы) принадлежат только тебе! Никто не имеет права просить показать их или трогать. Если кто-то просит хранить плохой секрет — расскажи доверенному взрослому (учительнице, школьному педагогу, бабушке, маме или папе) или позвони на 116 111 / 8-800-2000-122 ✨';
    }
    if (lower.includes('зуб') || lower.includes('молочн')) {
      return 'Шатающийся зуб — это знак, что ты растешь! Молочные зубы уступают место новым, крепким постоянным зубам. Чисти их утром и вечером по 2 минуты 🦷';
    }
    if (lower.includes('темнот') || lower.includes('страш') || lower.includes('боюсь')) {
      return 'Бояться — это абсолютно нормально, даже взрослые иногда боятся! Попроси включить ночник и оставить дверь приоткрытой. Обними мягкую игрушку — так засыпать спокойнее 🧸';
    }
    if (lower.includes('подруг') || lower.includes('поссорил') || lower.includes('дразн') || lower.includes('школ')) {
      return 'Обижаться грустно. Если подруга дразнит, скажи спокойно и твердо: «Мне не нравится, перестань!». А если поссорились — попробуй сказать: «Давай мириться, я соскучилась». Дружба сильнее ссор 💜';
    }
    if (lower.includes('руки') || lower.includes('мыл') || lower.includes('гигиен') || lower.includes('ванн')) {
      return 'Мыло и теплая вода смывают невидимых микробов! Мой руки 20 секунд перед едой и после прогулки — это простая привычка, которая защищает здоровье 🧼';
    }
    if (lower.includes('рост') || lower.includes('вырасту') || lower.includes('маленьк')) {
      return 'Твое тело растет в своем естественном темпе! Во время глубокого сна выделяется гормон роста и организм восстанавливается, поэтому регулярный сон, движение и разнообразная еда отлично поддерживают рост 🌸';
    }
    return 'Спасибо, что поделилась! Я рядом, чтобы ответить на любые вопросы о теле и эмоциях. О чём ещё ты хочешь узнать? 🌸';
  }

  // Puberty / Health / Emotions for 10-15+
  if (lower.includes('грудь') || lower.includes('сосок') || lower.includes('размер')) {
    return 'Это абсолютно нормально! В период взросления одна грудь почти всегда растет чуть быстрее другой, и они могут быть разной формы. Со временем разница обычно сглаживается, а пока носи удобный мягкий топ без косточек 🌸';
  }
  if (lower.includes('сказать маме') || lower.includes('родител') || lower.includes('как сказать')) {
    return 'Понимаю твое волнение, но близкий взрослый (мама, старшая сестра, бабушка или школьная медсестра) точно поймёт! Можно просто подойти или отправить сообщение: «Кажется, у меня начались первые месячные, помоги мне выбрать прокладки» 💜';
  }
  if (lower.includes('болит живот') || lower.includes('низ живот') || lower.includes('тянет')) {
    return 'Тянущие ощущения внизу живота бывают у многих из-за сокращений мышц матки. Попробуй лечь в удобную позу, положить на низ живота теплую грелку и выпить травяной чай. Если боль сильная — скажи доверенному взрослому или врачу 🫂';
  }
  if (lower.includes('когда начнут') || lower.includes('первые месячн') || lower.includes('возраст') || lower.includes('во сколько')) {
    return 'Половое созревание в норме начинается в возрасте от 8 до 14 лет, а первые месячные приходят в среднем около 12 лет, но могут начаться уже с 8 лет! У каждого организма свой темп, и всё это — норма ✨';
  }
  if (lower.includes('прыщ') || lower.includes('кожа') || lower.includes('лицо')) {
    return 'В пубертате сальные железы работают активнее из-за гормонов. Умывайся мягким средством дважды в день и не выдавливай прыщи. Если акне беспокоит сильно, стоит сходить к дерматологу 🌿';
  }
  if (lower.includes('пмс') || lower.includes('злюсь') || lower.includes('плачу') || lower.includes('настроени')) {
    return 'Перепады настроения перед месячными связаны с колебаниями гормонов, и это не твоя вина! Позволь себе отдохнуть, побыть в тишине или заняться тем, что тебя успокаивает 💜';
  }

  // General conversational empathetic reply
  return 'Я внимательно тебя слушаю 🌸 Взрослеть бывает волнительно, и совершенно нормально иметь много вопросов. Спроси меня о теле, цикле или эмоциях — постараюсь ответить понятно и честно!';
};

// Send message to LLM or fallback cleanly
export const callAIChat = async ({
  userMessage,
  chatMessages = [],
  ageGroup = '13-15',
  selectedLang = 'ru-RU',
  isParentMode = false,
  onStatusChange
}) => {
  const config = getStoredAIConfig();

  // Dynamically determine effective language from current message
  const detectedCode = detectLanguage(userMessage);
  const effectiveLang = (detectedCode && LANG_VOICE_MAP[detectedCode]) || selectedLang || 'ru-RU';
  const systemPrompt = isParentMode
    ? buildParentSystemPrompt(ageGroup, effectiveLang)
    : buildSystemPrompt(ageGroup, effectiveLang);

  // If user is completely offline according to browser, go straight to fallback
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    if (onStatusChange) onStatusChange({ isOnline: false, mode: 'offline-navigator' });
    return {
      text: isParentMode
        ? generateParentLocalFallbackReply(userMessage, ageGroup, effectiveLang)
        : generateLocalFallbackReply(userMessage, ageGroup, chatMessages, effectiveLang),
      isAIGenerated: false,
      modelUsed: 'offline',
      detectedLang: detectedCode || null
    };
  }

  // 1. Check Gemini Provider
  if (config.provider === 'gemini' && config.geminiKey) {
    try {
      if (onStatusChange) onStatusChange({ isOnline: true, mode: 'calling-gemini' });

      // Build conversation turns (last 6 messages for context)
      const turns = [];
      const recent = chatMessages.slice(-6);
      for (const msg of recent) {
        if (msg.id === 'welcome-msg') continue;
        const role = msg.sender === 'user' ? 'user' : 'model';
        // Avoid consecutive identical roles in Gemini
        if (turns.length > 0 && turns[turns.length - 1].role === role) {
          turns[turns.length - 1].parts[0].text += '\n' + msg.text;
        } else {
          turns.push({
            role,
            parts: [{ text: msg.text }]
          });
        }
      }
      // Gemini requires first turn to be 'user'
      while (turns.length > 0 && turns[0].role !== 'user') {
        turns.shift();
      }
      // Add current user message
      turns.push({
        role: 'user',
        parts: [{ text: userMessage }]
      });

      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.geminiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: turns,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300
          }
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.warn('Gemini API call failed with status:', response.status, errData);
        throw new Error(errData?.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (candidateText && candidateText.trim()) {
        if (onStatusChange) onStatusChange({ isOnline: true, mode: 'gemini-success' });
        return {
          text: candidateText.trim(),
          isAIGenerated: true,
          modelUsed: 'gemini-1.5-flash',
          detectedLang: detectedCode || null
        };
      }
    } catch (e) {
      console.warn('Gemini request failed, falling back to local engine:', e.message);
      if (onStatusChange) onStatusChange({ isOnline: false, mode: 'gemini-fallback', error: e.message });
    }
  }

  // 2. Check OpenAI-compatible Provider (Direct with user key OR Secure Serverless Proxy)
  if (config.provider === 'openai') {
    const messages = [{ role: 'system', content: systemPrompt }];
    for (const msg of chatMessages.slice(-6)) {
      if (msg.id === 'welcome-msg') continue;
      messages.push({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      });
    }
    messages.push({ role: 'user', content: userMessage });

    try {
      if (onStatusChange) onStatusChange({ isOnline: true, mode: 'calling-openai' });

      const useDirect = Boolean(config.openaiKey);
      const endpoint = useDirect
        ? (config.customEndpoint || 'https://api.openai.com/v1/chat/completions')
        : `${PROXY_BASE}/api/chat`;

      const headers = { 'Content-Type': 'application/json' };
      if (useDirect) {
        headers['Authorization'] = `Bearer ${config.openaiKey}`;
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.7,
          max_tokens: 300
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI HTTP ${response.status}`);
      }

      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (reply && reply.trim()) {
        if (onStatusChange) onStatusChange({ isOnline: true, mode: 'openai-success' });
        return {
          text: reply.trim(),
          isAIGenerated: true,
          modelUsed: useDirect ? 'gpt-4o-mini' : 'gpt-4o-mini-proxy',
          detectedLang: detectedCode || null
        };
      }
    } catch (e) {
      console.warn('OpenAI request failed, falling back:', e.message);
      if (onStatusChange) onStatusChange({ isOnline: false, mode: 'openai-fallback', error: e.message });
    }
  }

  // 3. Fallback: Intelligent Local Rules Engine
  if (onStatusChange) onStatusChange({ isOnline: false, mode: 'local' });
  return {
    text: generateLocalFallbackReply(userMessage, ageGroup, chatMessages, effectiveLang),
    isAIGenerated: false,
    modelUsed: 'local-knowledge-base',
    detectedLang: detectedCode || null
  };
};
