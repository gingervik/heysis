import { getCoreLocaleSync } from '../i18n/localeLoader.js';

// Verified Evidence Knowledge Base (RAG) grounded in WHO, UNICEF, NHS, NIH & Council of Europe guidelines.
// Automatically combines curated clinical/pedagogical guidelines with educational slides from STORIES_DATA,
// so any new educational content added to the app is immediately available to the AI retriever.

export const VERIFIED_GUIDELINES_KB = [
  {
    id: 'coe-underwear-rule',
    source: 'Council of Europe — The Underwear Rule (PANTS)',
    url: 'https://www.coe.int/en/web/children/the-underwear-rule',
    targetAges: ['5-7', '8-9', '10-12'],
    audience: 'both',
    keywords: [
      'бель', 'трус', 'купальник', 'границ', 'секрет', 'трога', 'обнима', 'щекот', 'стоп', 'вульв', 'интим',
      'білизн', 'купальник', 'кордон', 'меж', 'таємниц', 'дотик', 'обійм',
      'bielizn', 'strój', 'granic', 'sekret', 'tajemnic', 'dotyk', 'srom',
      'бялізн', 'меж', 'сакрэт',
      'underwear', 'swimsuit', 'boundary', 'boundaries', 'secret', 'private', 'touch', 'hug', 'tickle', 'vulva',
      'roupa íntima', 'limites', 'segredo', 'biancheria', 'confini', 'segreto'
    ],
    facts:
      'Правило белья (The Underwear Rule Совета Европы): части тела под бельём (грудь, вульва, ягодицы) интимны и принадлежат только самому ребёнку. Никто не имеет права трогать их или просить показать (исключение — необходимая помощь доверенного взрослого малышам при гигиене или осмотр врача в присутствии доверенного взрослого). Ребёнок имеет полное право сказать «Нет» или «Стоп» любым неприятным объятиям или щекотке даже близким родственникам. Хорошие секреты — это радостные сюрпризы (подарок), а плохие/тревожные секреты (когда пугают, стыдят или просят молчать о прикосновениях) хранить нельзя: нужно сразу рассказать доверенному взрослому (учительнице, школьному психологу, бабушке, родителям) или позвонить на бесплатный анонимный номер 116 111.'
  },
  {
    id: 'who-nhs-intimate-hygiene',
    source: 'NHS & WHO — Daily & Intimate Hygiene Guidelines',
    url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/',
    targetAges: ['5-7', '8-9', '10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'гигиен', 'подмыв', 'мыт', 'мыл', 'вод', 'душ', 'туалет', 'салфет', 'запах', 'рук', 'чистот',
      'гігієн', 'підмив', 'мит', 'мил', 'вод', 'туалет', 'чистот',
      'higien', 'podmyw', 'myć', 'myci', 'mydł', 'wod', 'toalet',
      'гігіен', 'падмыв', 'мыл',
      'hygiene', 'wash', 'soap', 'water', 'wipe', 'front to back', 'clean', 'smell', 'odor', 'douch',
      'higiene', 'lavar', 'sabão', 'igiene', 'lavare', 'sapone'
    ],
    facts:
      'По клиническим рекомендациям NHS и ВОЗ: подмывать вульву (только снаружи!) и вытираться после туалета нужно строго по направлению спереди назад (от уретры и вульвы к ягодицам), чтобы бактерии из кишечника не попадали в мочевыводящие пути. Для ежедневного подмывания вульвы достаточно чистой тёплой проточной воды (либо мягкого детского/аптечного средства без отдушек снаружи). Обычное ароматизированное мыло, гели для душа и спринцевание (промывание внутри влагалища) нарушают естественную защитную микрофлору и вызывают раздражение — влагалище очищается самостоятельно. Важно менять хлопковое дышащее бельё каждый день и мыть руки водой с мылом не менее 20 секунд.'
  },
  {
    id: 'nhs-puberty-timeline-thelarche',
    source: 'NHS — Stages of Puberty & Breast Development',
    url: 'https://www.nhs.uk/conditions/puberty/',
    targetAges: ['8-9', '10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'созреван', 'пубертат', 'взрослен', 'груд', 'сосок', 'соски', 'бюстгальтер', 'лифчик', 'топ', 'волос', 'подмышк', 'пот', 'дезодорант', 'асимметр', 'разного размер',
      'дозріван', 'груди', 'бюстгальтер', 'топік', 'волос', 'піт', 'дезодорант',
      'dojrzewan', 'piersi', 'sutek', 'stanik', 'biustonosz', 'włos', 'pot', 'dezodorant',
      'сталенн', 'грудз', 'валас',
      'puberty', 'breast', 'nipple', 'bra', 'bralette', 'hair', 'underarm', 'sweat', 'deodorant', 'uneven', 'grow',
      'puberdade', 'peito', 'sutiã', 'suor', 'pubertà', 'seno', 'reggiseno', 'sudore'
    ],
    facts:
      'По данным NHS: нормальный возраст начала полового созревания у девочек — от 8 до 14 лет (в среднем около 11 лет). Обычно первым признаком является начало роста груди (телархе) — появление небольших чувствительных уплотнений («почек») под сосками. Очень часто одна грудь начинает расти раньше или быстрее другой — лёгкая асимметрия в период роста абсолютно нормальна и со временем сглаживается. Для комфорта лучше выбирать мягкий хлопковый топ/бралетт без косточек и жёсткого поролона. Также ускоряется рост тела, появляются волосы под мышками и в зоне лобка, усиливается потоотделение (помогает ежедневный душ и мягкий дезодорант-роллер).'
  },
  {
    id: 'nhs-physiological-discharge',
    source: 'NHS — Vaginal Discharge in Puberty',
    url: 'https://www.nhs.uk/conditions/vaginal-discharge/',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'выделен', 'бели', 'пятн', 'белые', 'прозрачн', 'слиз', 'ежедневк', 'зуд',
      'виділен', 'білі', 'плям', 'свербіж',
      'wydzielin', 'śluz', 'upław', 'plam', 'swędz',
      'выдзяленн', 'плям',
      'discharge', 'white', 'clear', 'mucus', 'underwear stain', 'itching', 'pantyliner',
      'corrimento', 'perdite', 'bianche'
    ],
    facts:
      'По данным NHS: прозрачные или молочно-белые выделения без резкого неприятного запаха (физиологические бели) — это здоровый естественный секрет, с помощью которого влагалище увлажняется и самоочищается. У девочек такие выделения обычно появляются за 6–12 месяцев до первой менструации (менархе). При обильных выделениях лучше чаще менять хлопковое бельё (дышащие ежедневные прокладки без отдушек использовать только при необходимости). Обратиться к врачу нужно, если выделения изменили цвет на зеленоватый/сероватый, стали творожистыми, появился резкий неприятный запах, зуд, жжение или боль.'
  },
  {
    id: 'nhs-unicef-menarche-kit',
    source: 'NHS & UNICEF — Starting Your Periods & School Readiness',
    url: 'https://www.nhs.uk/conditions/periods/starting-periods/',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'перв', 'месячн', 'менархе', 'менструац', 'кров', 'коричнев', 'сумочк', 'косметичк', 'школ', 'рюкзак', 'протек', 'когда начн',
      'перш', 'місячн', 'менархе', 'менструац', 'кров', 'сумочк', 'косметичк', 'школ',
      'pierwsz', 'miesiączk', 'okres', 'menarche', 'krew', 'kosmetyczk', 'saszetk', 'szkoł',
      'перш', 'месячн', 'кроў', 'школ',
      'first period', 'menarche', 'start period', 'brown', 'spot', 'school kit', 'pouch', 'backpack', 'leak',
      'primeira menstruação', 'kit escolar', 'primo ciclo', 'prime mestruazioni'
    ],
    facts:
      'По руководствам NHS и UNICEF (Menstrual Health and Hygiene): первая менструация (менархе) начинается в среднем около 12 лет, но нормой считается любой возраст от 8 до 15 лет (обычно через 2–2,5 года после начала роста груди). Первые выделения могут быть не ярко-красными, а красновато-коричневыми — это абсолютно нормально (кровь просто успела окислиться на воздухе). Чтобы не волноваться в школе, рекомендуется заранее собрать небольшую «сумочку уверенности» в рюкзак: 2–3 дневные прокладки, влажные салфетки без спирта/отдушек, запасные хлопковые трусики и маленький пакетик. Обратиться к педиатру стоит, если месячные начались раньше 8 лет или не начались к 15–16 годам.'
  },
  {
    id: 'nih-nidirect-cycle-volume',
    source: 'NIH / ACOG & NI Direct (NHS) — Adolescent Cycle Length & Blood Volume',
    url: 'https://www.nidirect.gov.uk/conditions/periods',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'цикл', 'нерегулярн', 'задержк', 'дней', 'сколько длит', 'сколько кров', 'объем', 'мл', 'ложек', 'обильн',
      'цикл', 'нерегулярн', 'затримк', 'днів', 'скільки трив', 'обʼєм',
      'cykl', 'nieregularn', 'spóźn', 'ile trwa', 'ile krwi', 'obfit',
      'цыкл', 'нерэгулярн', 'колькі',
      'cycle', 'irregular', 'late', 'missed', 'how many days', 'how much blood', 'volume', 'teaspoon', 'heavy',
      'ciclo', 'irregular', 'atraso', 'ritardo', 'irregolare'
    ],
    facts:
      'По клиническим данным NIH / ACOG и NI Direct (NHS): в первые 1–2 года после первой менструации нерегулярный цикл — физиологическая норма, так как гормональная связь между мозгом и яичниками (гипоталамо-гипофизарно-яичниковая ось) ещё созревает. У подростков нормальная длина цикла составляет от 21 до 45 дней (считается от первого дня одних месячных до первого дня следующих), а у взрослых — 21–35 дней. Сама менструация обычно длится от 2 до 7 дней. За весь период обычно выделяется менее 80 мл жидкости (в среднем 30–50 мл, или около 6–8 чайных ложек, хотя визуально кажется больше из-за слизи). Повод обратиться к врачу: кровотечение дольше 7 дней, паузы между месячными более 90 дней, цикл короче 21 дня или промокание прокладки насквозь каждый час-два.'
  },
  {
    id: 'nhsinform-pads-tampons-tss',
    source: 'NHS Inform & UNICEF — Menstrual Products & Tampon Safety (TSS)',
    url: 'https://www.unicef.org/documents/guidance-menstrual-health-and-hygiene',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'прокладк', 'тампон', 'трусы для месячн', 'чаш', 'плава', 'бассейн', 'купаться', 'стш', 'токсическ', 'сколько часов', 'менят',
      'прокладк', 'тампон', 'басейн', 'плава', 'стш', 'мінят',
      'podpask', 'tampon', 'majtki menstruacyjn', 'basen', 'pływa', 'tss', 'wstrząs', 'zmienia',
      'пракладк', 'тампон', 'басейн',
      'pad', 'tampon', 'period underwear', 'cup', 'swim', 'pool', 'tss', 'toxic shock', 'absorbency', 'how often change',
      'pensos', 'absorvente', 'tampão', 'piscina', 'assorbenti', 'tampone'
    ],
    facts:
      'По рекомендациям NHS Inform и UNICEF: начинать удобнее всего с обычных прокладок или впитывающих менструальных трусов. Прокладку меняют каждые 3–4 часа (или чаще при обильных выделениях), чтобы сохранять сухость и предотвращать запах. Тампонами медицински допустимо пользоваться с любого возраста после начала месячных (например, для плавания в бассейне), если девочке комфортно. Правила безопасности при использовании тампонов для профилактики редкого, но опасного синдрома токсического шока (СТШ / TSS): тщательно мыть руки до и после введения, выбирать минимальную необходимую впитываемость (mini/light), менять каждые 4–6 часов и НИКОГДА не оставлять тампон дольше 8 часов. На ночь безопаснее использовать ночную прокладку или менструальное бельё.'
  },
  {
    id: 'nhs-who-dysmenorrhea-relief',
    source: 'NHS & WHO — Period Pain (Dysmenorrhea) & Safe Relief',
    url: 'https://www.nhs.uk/conditions/period-pain/',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'болит живот', 'низ живот', 'тянет', 'спазм', 'боль при месячн', 'грелк', 'таблетк', 'обезбол', 'дисменоре',
      'болить живіт', 'низ живот', 'спазм', 'грілк', 'знеболюв',
      'ból brzucha', 'boli brzuch', 'skurcz', 'termofor', 'tabletk', 'okres boli',
      'баліць жывот', 'спазм', 'грэлк',
      'cramp', 'period pain', 'stomach ache', 'belly hurt', 'lower abdomen', 'heating pad', 'dysmenorrhea', 'painkiller',
      'cólica', 'dor na barriga', 'crampi', 'mal di pancia'
    ],
    facts:
      'По рекомендациям NHS и ВОЗ: умеренные тянущие боли или спазмы внизу живота и пояснице в первые 1–2 дня месячных (первичная дисменорея) вызываются простагландинами — веществами, помогающими матке мягко сокращаться. Безопасные немедикаментозные способы облегчить состояние: тёплая (не обжигающая) грелка на низ живота или тёплый душ, отдых в удобной позе на боку с подтянутыми коленями, тёплое питьё, лёгкая растяжка или спокойная прогулка. Любые обезболивающие препараты несовершеннолетним даются только по согласованию с родителями и педиатром/врачом. Если боль мешает ходить в школу, сопровождается рвотой, обмороком или усиливается от цикла к циклу — необходима консультация врача.'
  },
  {
    id: 'unicef-emotional-wellbeing-pms',
    source: 'UNICEF — Adolescent Mental Health & Emotional Regulation',
    url: 'https://www.unicef.org/parenting/mental-health',
    targetAges: ['5-7', '8-9', '10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'настроен', 'эмоц', 'грустн', 'страшн', 'боюсь', 'темнот', 'злюсь', 'злост', 'плач', 'слез', 'пмс', 'тревог', 'ссор', 'подруг', 'дыхан',
      'настрі', 'емоц', 'сумно', 'страшн', 'боюся', 'зліст', 'плач', 'пмс', 'тривог', 'подруг',
      'nastrój', 'emocj', 'smutn', 'boję', 'złość', 'płacz', 'pms', 'lęk', 'kłótn', 'koleżank',
      'настрой', 'эмоц', 'страшн', 'плач', 'сяброўк',
      'mood', 'emotion', 'sad', 'scared', 'afraid', 'dark', 'angry', 'cry', 'pms', 'anxious', 'friend', 'quarrel', 'breath',
      'humor', 'emoções', 'triste', 'medo', 'ansiedade', 'umore', 'emozioni', 'paura', 'ansia'
    ],
    facts:
      'По материалам UNICEF по психическому здоровью детей и подростков: любые эмоции (злость, грусть, страх, обида) нормальны и не заслуживают стыда. Для детей 5–9 лет при страхе или обиде помогает медленное дыхание «Цветочек и свечка» (спокойный вдох носом, длинный мягкий выдох ртом 3–5 раз) и разговор с доверенным взрослым. В подростковом возрасте за несколько дней до месячных могут возникать симптомы ПМС (раздражительность, плаксивость, усталость, чувствительность груди) из-за естественных колебаний эстрогена и прогестерона. Помогают полноценный сон (8–10 часов для подростков), снижение нагрузки, движение и бережное отношение к себе. Родителям важно не обесценивать чувства подростка фразами «это просто гормоны».'
  },
  {
    id: 'who-growth-teeth-sleep',
    source: 'WHO & Pediatric Guidelines — Healthy Growth, Baby Teeth & Sleep',
    url: 'https://www.who.int/health-topics/adolescent-health',
    targetAges: ['5-7', '8-9', '10-12'],
    audience: 'both',
    keywords: [
      'зуб', 'молочн', 'шатает', 'рост', 'выраст', 'маленьк', 'высок', 'сон', 'спать',
      'зуб', 'молочн', 'хитає', 'зріст', 'сон', 'спати',
      'ząb', 'zęb', 'mlecz', 'rusza', 'wzrost', 'rosn', 'sen', 'spać',
      'зуб', 'рост', 'сон',
      'tooth', 'teeth', 'wobbly', 'baby teeth', 'height', 'tall', 'short', 'sleep',
      'dente', 'crescer', 'sono', 'denti', 'crescere', 'sonno'
    ],
    facts:
      'По педиатрическим стандартам и рекомендациям ВОЗ: смена молочных зубов на постоянные обычно происходит в возрасте от 6 до 12 лет — шатающийся молочный зуб расшатывается естественно, вырывать его силой не нужно; зубы чистят утром и вечером по 2 минуты пастой с возрастным содержанием фторидов. Каждый ребёнок растёт по своему генетическому графику: сравнение роста с одноклассниками не отражает здоровья. Гормон роста активно вырабатывается в фазе глубокого ночного сна, поэтому детям 6–12 лет необходимо 9–11 часов сна, ежедневные игры на воздухе и разнообразное питание.'
  },
  {
    id: 'who-nhs-skincare-nutrition',
    source: 'NHS & WHO — Adolescent Skincare (Acne) & Balanced Nutrition',
    url: 'https://www.nhs.uk/conditions/acne/',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'прыщ', 'акне', 'угр', 'кожа', 'лиц', 'жирн', 'выдавлива', 'питани', 'желез', 'слабост', 'диет', 'вес', 'фигур',
      'прищ', 'акне', 'шкір', 'облич', 'харчуван', 'заліз', 'ваг', 'фігур',
      'pryszcz', 'trądzik', 'skór', 'twarz', 'wyciska', 'żelaz', 'odżywian', 'wag',
      'прышч', 'скура', 'твар',
      'acne', 'pimple', 'skin', 'face', 'oily', 'pop', 'squeeze', 'iron', 'nutrition', 'weight', 'body image',
      'espinha', 'pele', 'ferro', 'brufoli', 'pelle'
    ],
    facts:
      'По рекомендациям NHS и ВОЗ: в пубертате гормоны усиливают работу сальных желёз кожи и головы, из-за чего появляются комедоны и акне — это происходит у большинства подростков и не связано с «грязью». Достаточно умываться 1–2 раза в день мягкой пенкой/гелем без спирта и жёстких скрабов; выдавливать прыщи нельзя из-за риска воспаления и рубцов. При выраженном акне помогает дерматолог. Во время роста и менструаций подросткам категорически вредны жёсткие диеты: организму необходимы белок, кальций, вода и продукты, богатые железом (мясо, бобовые, гречка, зелень в сочетании с витамином C) для профилактики дефицита железа.'
  },
  {
    id: 'who-acog-gynecologist-consent-16',
    source: 'WHO & Adolescent Health — Preventive Checkups, Privacy & Consent',
    url: 'https://www.who.int/health-topics/adolescent-health',
    targetAges: ['16+'],
    audience: 'both',
    keywords: [
      'гинеколог', 'врач', 'осмотр', 'отношен', 'парень', 'парн', 'согласи', 'свидан', 'люб', 'экзамен', 'стресс', 'выгоран',
      'гінеколог', 'лікар', 'огляд', 'стосунк', 'хлоп', 'згод', 'іспит', 'стрес',
      'ginekolog', 'lekarz', 'badani', 'relacj', 'chłopak', 'zgod', 'egzamin', 'matur', 'stres',
      'гінеколаг', 'лекар', 'адносін', 'экзамен',
      'gynecologist', 'doctor', 'checkup', 'exam', 'relationship', 'boyfriend', 'dating', 'consent', 'stress', 'burnout',
      'ginecologista', 'namoro', 'consentimento', 'ginecologo', 'relazione', 'consenso'
    ],
    facts:
      'По стандартам дружественной к молодёжи медицины ВОЗ: профилактический визит к гинекологу в старшем подростковом возрасте — это спокойная беседа о регулярности цикла, самочувствии и бережной заботе о здоровье; если нет жалоб и половой жизни, внутренний осмотр на кресле обычно не требуется (достаточно беседы или УЗИ через живот). Девушка вправе выбрать деликатного специалиста и решить, зайти в кабинет одной или с близким взрослым. В романтических отношениях базовый стандарт безопасности — добровольное, осознанное и отзываемое согласие (consent): право сказать «нет» в любой момент без чувства вины и давления.'
  },
  {
    id: 'pl-rozowa-skrzyneczka',
    source: 'Fundacja Różowa Skrzyneczka & Akcja Menstruacja — Darmowe środki higieny w Polsce',
    url: 'https://rozowaskrzyneczka.pl',
    targetAges: ['10-12', '13-15', '16+'],
    audience: 'both',
    keywords: [
      'różow', 'rozow', 'skrzyneczk', 'darmow', 'bezpłatn', 'akcja menstruacja', 'nie mam podpaski', 'zapomniałam podpaski', 'polsk', 'warszaw', 'kraków', 'krakow', 'wrocław',
      'рожев', 'скриньк', 'безкоштовн', 'немає прокладки', 'забула прокладку', 'польщ', 'варшав', 'краків',
      'розов', 'ящич', 'шкафчик', 'бесплатн', 'нет прокладки', 'забыла прокладку', 'польш',
      'ружов', 'скрынк', 'бясплатн', 'польшч',
      'pink box', 'free pad', 'no pad', 'forgot pad', 'poland'
    ],
    facts:
      'В Польше действует сеть из более чем 8 500 бесплатных точек «Różowa Skrzyneczka» (розовые металлические ящички в школьных туалетах, библиотеках, домах культуры, вузах и кафе) и «Punkty Pomocy Okresowej» (Akcja Menstruacja). В них любая девочка или подросток может совершенно бесплатно и анонимно взять прокладку или тампон, если месячные начались внезапно или нет возможности купить средства гигиены. Прямо внутри приложения HeySis встроен приватный офлайн-поиск ближайших ящичков Różowa Skrzyneczka по всей Польше и интерактивная карта.'
  },
  {
    id: 'unicef-parenting-trust-dads',
    source: 'UNICEF Parenting & AI for Children — Building Trust & Role of Dads',
    url: 'https://www.unicef.org/innocenti/reports/policy-guidance-ai-children',
    targetAges: ['5-7', '8-9', '10-12', '13-15', '16+'],
    audience: 'parent',
    keywords: [
      'родител', 'мам', 'пап', 'отец', 'дочк', 'дочер', 'поговорит', 'стесня', 'закрывает двер', 'телефон', 'переписк', 'довери',
      'батьк', 'мам', 'тат', 'доньк', 'поговорит', 'соромит', 'двер', 'телефон', 'довір',
      'rodzic', 'mam', 'tat', 'ojciec', 'córk', 'rozmow', 'wstyd', 'drzwi', 'prywatn', 'zaufan',
      'бацьк', 'тат', 'дачк', 'размов', 'давер',
      'parent', 'mom', 'dad', 'father', 'daughter', 'talk', 'shy', 'door', 'privacy', 'phone', 'trust',
      'pais', 'pai', 'mãe', 'filha', 'privacidade', 'genitori', 'papà', 'figlia'
    ],
    facts:
      'По рекомендациям UNICEF для родителей: вместо одного «большого серьёзного разговора» гораздо эффективнее короткие, тёплые и естественные беседы в быту без стыда и запугивания. В 5–9 лет родители закладывают телесную автономию и правильные анатомические названия; в 10–12 лет заранее готовят к менархе до её наступления; в 13–16+ лет уважают закрытую дверь комнаты (всегда стучать и ждать ответа) и приватность переписок в телефоне. Роль папы критически важна: спокойное принятие взросления дочери, покупка средств гигиены без неловких шуток и уважение к её границам формируют здоровую самооценку.'
  }
];

function tokenizeQuery(text) {
  if (!text || typeof text !== 'string') return [];
  return text
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'«»„“—–!?]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

/**
 * Dynamically indexes educational stories from STORIES_DATA so as new topics/slides
 * are added to HeySis, RAG automatically includes their verified facts and sources.
 */
function buildStoryChunks(lang = 'en') {
  const stories = getCoreLocaleSync(lang)?.stories;
  if (!Array.isArray(stories)) return [];
  const chunks = [];

  for (const story of stories) {
    const factSlides = (story.slides || []).filter(
      (s) => (s.type === 'fact' || s.type === 'quiz') && (s.text || s.explanation)
    );
    if (factSlides.length === 0) continue;

    const combinedFacts = factSlides
      .map((s) => {
        const parts = [];
        if (s.title && s.type === 'fact') parts.push(`${s.title}:`);
        if (s.text) parts.push(s.text);
        if (s.tip) parts.push(s.tip);
        if (s.explanation) parts.push(s.explanation);
        return parts.join(' ');
      })
      .join(' ');

    const sourceLabel =
      Array.isArray(story.sources) && story.sources.length > 0
        ? story.sources.map((src) => src.label).join('; ')
        : `HeySis Educational Module — ${story.title}`;
    const primaryUrl =
      Array.isArray(story.sources) && story.sources.length > 0 ? story.sources[0].url : '';

    const titleTokens = tokenizeQuery(`${story.title || ''} ${story.subtitle || ''} ${story.categoryTitle || ''}`);

    chunks.push({
      id: `story-${story.id}`,
      source: sourceLabel,
      url: primaryUrl,
      targetAges: story.targetAges || ['10-12', '13-15'],
      audience: 'child',
      keywords: titleTokens,
      facts: combinedFacts.slice(0, 950)
    });
  }

  return chunks;
}

const cachedStoryChunksByLang = new Map();
function getAllKnowledgeChunks(lang = 'en') {
  if (!cachedStoryChunksByLang.has(lang)) {
    const built = buildStoryChunks(lang);
    if (built.length > 0) {
      cachedStoryChunksByLang.set(lang, built);
    }
    return [...VERIFIED_GUIDELINES_KB, ...built];
  }
  return [...VERIFIED_GUIDELINES_KB, ...cachedStoryChunksByLang.get(lang)];
}

/**
 * Retrieve top verified WHO/UNICEF/NHS knowledge passages matching user's question & age group.
 */
export function retrieveVerifiedPassages({
  query = '',
  recentMessages = [],
  ageGroup = '13-15',
  isParentMode = false,
  topK = 3
}) {
  const recentContext = Array.isArray(recentMessages)
    ? recentMessages
        .slice(-2)
        .map((m) => m?.content || m?.text || '')
        .join(' ')
    : '';

  const primaryTokens = tokenizeQuery(query);
  const contextTokens = tokenizeQuery(recentContext);
  const lowerQuery = (query || '').toLowerCase();

  if (primaryTokens.length === 0 && contextTokens.length === 0) {
    return { passages: [], formattedContext: '', sources: [] };
  }

  const allChunks = getAllKnowledgeChunks();
  const scored = [];

  for (const chunk of allChunks) {
    // Strict age safety filtering for Child Mode: never leak older-age topics into 5-7 or 8-9
    if (!isParentMode && Array.isArray(chunk.targetAges) && !chunk.targetAges.includes(ageGroup)) {
      continue;
    }

    // Audience filtering: skip parent-only guidance in child mode
    if (!isParentMode && chunk.audience === 'parent') {
      continue;
    }

    let score = 0;

    // 1. Match against curated multilingual stems/keywords
    for (const kw of chunk.keywords || []) {
      const kwLower = kw.toLowerCase();
      if (kwLower.includes(' ')) {
        if (lowerQuery.includes(kwLower)) score += 6;
      } else {
        for (const tok of primaryTokens) {
          if (
            (kwLower.length >= 3 && tok.startsWith(kwLower)) ||
            (tok.length >= 4 && kwLower.startsWith(tok))
          ) {
            score += 4;
          }
        }
        for (const cTok of contextTokens) {
          if (kwLower.length >= 3 && cTok.startsWith(kwLower)) {
            score += 1;
          }
        }
      }
    }

    // 2. Match against chunk facts text directly (helps dynamically indexed STORIES_DATA)
    const lowerFacts = chunk.facts.toLowerCase();
    for (const tok of primaryTokens) {
      if (tok.length >= 5 && lowerFacts.includes(tok.slice(0, Math.min(tok.length, 6)))) {
        score += 1.5;
      }
    }

    // Slight boost for canonical WHO/UNICEF/NHS chunks over raw story slides when tied
    if (score > 0 && !chunk.id.startsWith('story-')) {
      score += 1.0;
    }

    // Boost exact age-group match in parent mode too
    if (score > 0 && Array.isArray(chunk.targetAges) && chunk.targetAges.includes(ageGroup)) {
      score += 0.5;
    }

    if (score >= 4.0) {
      scored.push({ chunk, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const selected = scored.slice(0, topK).map((item) => item.chunk);

  if (selected.length === 0) {
    return { passages: [], formattedContext: '', sources: [] };
  }

  const formattedContext = selected
    .map(
      (c, idx) =>
        `[${idx + 1}] Источник: ${c.source}${c.url ? ` (${c.url})` : ''}\nПроверенные данные: ${c.facts}`
    )
    .join('\n\n');

  const uniqueSources = [];
  const seenLabels = new Set();
  for (const c of selected) {
    if (!seenLabels.has(c.source)) {
      seenLabels.add(c.source);
      uniqueSources.push({
        id: c.id,
        label: c.source,
        url: c.url || ''
      });
    }
  }

  return {
    passages: selected,
    formattedContext,
    sources: uniqueSources
  };
}

/**
 * Determines whether to surface the interactive 1-tap "Find Free Pads in Poland (Różowa Skrzyneczka)"
 * action button under the AI response.
 */
export function shouldSuggestPinkBoxFinder({ query = '', sources = [], ageGroup = '13-15' } = {}) {
  if (ageGroup === '5-7' || ageGroup === '8-9') return false;

  if (Array.isArray(sources) && sources.some((s) => s.id === 'pl-rozowa-skrzyneczka')) {
    return true;
  }

  const lower = (query || '').toLowerCase();
  return /(różow|rozow|skrzyneczk|akcja\s+menstruacja|darmow\S*\s+podpask|bezpłatn\S*\s+podpask|nie\s+mam\s+podpask|zapomniałam\s+podpask|рожев\S*\s+скриньк|безкоштовн\S*\s+прокладк|немає\s+прокладк|забула\s+прокладк|бесплатн\S*\s+прокладк|нет\s+прокладк|забыла\s+прокладк|free\s+pad|pink\s+box)/i.test(
    lower
  );
}

