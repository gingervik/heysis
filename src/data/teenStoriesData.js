/**
 * Dedicated educational stories for older girls (13-15 & 16+)
 * Localized in all 7 languages: ru, uk, pl, be, pt, it, en
 * Grounded in NHS, WHO, UNICEF, and ACOG public guidance.
 */

const pick = (map, lang) => map[lang] || map.en;

const TEEN_STORY_DEFS = [
  {
    id: 'skin-acne-13',
    targetAges: ['13-15', '16+'],
    categoryId: 'hygiene',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    categoryTitle: {
      ru: 'Кожа и уход',
      uk: 'Шкіра та догляд',
      pl: 'Skóra i pielęgnacja',
      be: 'Скура і догляд',
      pt: 'Pele e cuidado',
      it: 'Pelle e cura',
      en: 'Skin & Care'
    },
    title: {
      ru: 'Кожа, акне и уход без мифов из TikTok',
      uk: 'Шкіра, акне та догляд без міфів із TikTok',
      pl: 'Skóra, trądzik i pielęgnacja bez mitów z TikToka',
      be: 'Скура, акнэ і догляд без міфаў з TikTok',
      pt: 'Pele, acne e cuidados sem mitos do TikTok',
      it: 'Pelle, acne e skincare senza miti da TikTok',
      en: 'Skin, Acne & Care Without TikTok Myths'
    },
    subtitle: {
      ru: 'Почему появляются прыщи, что реально помогает, а что только вредит',
      uk: 'Чому з’являються прищі, що справді допомагає, а що лише шкодить',
      pl: 'Skąd bierze się trądzik, co naprawdę pomaga, a co szkodzi',
      be: 'Чаму з’яўляюцца прышчы, што сапраўды дапамагае, а што шкодзіць',
      pt: 'Porque aparece a acne, o que resulta e o que só irrita a pele',
      it: 'Perché compare l’acne, cosa aiuta davvero e cosa peggiora la pelle',
      en: 'Why breakouts happen, what actually works, and what makes skin worse'
    },
    readTime: { ru: '3 мин', uk: '3 хв', pl: '3 min', be: '3 хв', pt: '3 min', it: '3 min', en: '3 min' },
    badge: { ru: 'Для 13–16+', uk: 'Для 13–16+', pl: 'Dla 13–16+', be: 'Для 13–16+', pt: '13–16+', it: '13–16+', en: 'Ages 13–16+' },
    sources: [
      { label: 'NHS — Acne: Causes & Treatment', url: 'https://www.nhs.uk/conditions/acne/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        illustration: 'shield-heart',
        title: {
          ru: 'Прыщи — это не про «грязное лицо» ✨',
          uk: 'Прищі — це не про «брудне обличчя» ✨',
          pl: 'Trądzik nie wynika z „brudnej twarzy” ✨',
          be: 'Прышчы — гэта не пра «брудны твар» ✨',
          pt: 'Acne não significa “rosto sujo” ✨',
          it: 'L’acne non significa “viso sporco” ✨',
          en: 'Breakouts are NOT about a “dirty face” ✨'
        },
        subtitle: {
          ru: 'Около 80% подростков сталкиваются с акне',
          uk: 'Близько 80% підлітків стикаються з акне',
          pl: 'Około 80% nastolatków doświadcza trądziku',
          be: 'Каля 80% падлеткаў сутыкаюцца з акнэ',
          pt: 'Cerca de 80% dos adolescentes têm acne',
          it: 'Circa l’80% degli adolescenti ha l’acne',
          en: 'Around 80% of teens experience acne'
        },
        text: {
          ru: 'В пубертате гормоны усиливают работу сальных желёз. Поры забиваются кожным салом и клетками — это естественный процесс, а не твоя вина.',
          uk: 'У пубертаті гормони посилюють роботу сальних залоз. Пори забиваються шкірним салом — це природний процес, а не твоя провина.',
          pl: 'W okresie dojrzewania hormony pobudzają gruczoły łojowe. To naturalna biologia, nigdy Twoja wina.',
          be: 'У пубертаце гармоны ўзмацняюць працу сальных залоз. Гэта натуральны працэс, а не твая віна.',
          pt: 'Na puberdade as hormonas aumentam a oleosidade natural da pele. É biologia, não culpa tua.',
          it: 'In pubertà gli ormoni aumentano la produzione di sebo. È biologia naturale, mai colpa tua.',
          en: 'During puberty, hormones boost oil glands. Clogged pores are normal biology — never your fault.'
        }
      },
      {
        id: 2,
        type: 'fact',
        illustration: 'swimsuit',
        title: {
          ru: 'Базовый уход из 3 шагов лучше 10 банок',
          uk: 'Базовий догляд із 3 кроків кращий за 10 баночок',
          pl: 'Prosta pielęgnacja (3 kroki) bije na głowę 10 kosmetyków',
          be: 'Базавы догляд з 3 крокаў лепшы за 10 слоічкаў',
          pt: '3 passos simples resultam melhor do que 10 produtos',
          it: '3 passi semplici battono 10 prodotti costosi',
          en: '3 simple steps beat a 10-step routine'
        },
        text: {
          ru: 'Достаточно мягкой умывалки утром и вечером, лёгкого некомедогенного крема и SPF днём. Жёсткие скрабы, зубная паста и спирт разрушают защитный барьер и усиливают воспаление.',
          uk: 'Достатньо м’якого вмивання вранці й увечері, легкого крему та SPF удень. Жорсткі скраби, зубна паста та спирт лише погіршують запалення.',
          pl: 'Wystarczy łagodny żel rano i wieczorem, lekki krem nawilżający i SPF w dzień. Ostre peelingi, pasta do zębów czy alkohol tylko nasilają zmiany.',
          be: 'Дастаткова мяккага гелю раніцай і ўвечары, лёгкага крэму і SPF удзень. Жорсткія скрабы і спірт толькі ўзмацняюць запаленне.',
          pt: 'Basta um gel suave de manhã e à noite, hidratante leve e protetor solar (SPF). Esfoliantes agressivos, pasta de dentes ou álcool pioram a inflamação.',
          it: 'Basta un detergente delicato mattina e sera, crema leggera e SPF di giorno. Scrub aggressivi, dentifricio o alcol peggiorano l’infiammazione.',
          en: 'A gentle cleanser morning & night, light non-comedogenic moisturizer, and daytime SPF are enough. Harsh scrubs, toothpaste, or alcohol damage your skin barrier.'
        },
        highlight: {
          ru: 'Мягкость + терпение важнее трендов',
          uk: 'М’якість + терпіння важливіші за тренди',
          pl: 'Delikatność + cierpliwość wygrywają z trendami',
          be: 'Мяккасць + цярпенне важнейшыя за трэнды',
          pt: 'Suavidade + paciência vencem modas virais',
          it: 'Delicatezza + pazienza vincono sui trend',
          en: 'Gentle + consistent beats viral hacks'
        },
        tip: {
          ru: 'Если прыщи болезненные, глубокие или оставляют следы — дерматолог подберёт рабочее средство с доказанной эффективностью.',
          uk: 'Якщо висипання болючі, глибокі або залишають сліди — дерматолог підбере дієвий догляд.',
          pl: 'Jeśli zmiany są bolesne, głębokie lub zostawiają ślady — dermatolog dobierze skuteczne leczenie.',
          be: 'Калі высыпанні балючыя, глыбокія ці пакідаюць сляды — дэрматолаг падбярэ эфектыўны сродак.',
          pt: 'Se a acne for dolorosa, profunda ou deixar marcas, um dermatologista pode indicar tratamento eficaz.',
          it: 'Se i brufoli sono dolorosi, profondi o lasciano segni, un dermatologo può consigliare cure efficaci.',
          en: 'If breakouts are painful, deep, or leaving marks, a doctor or dermatologist can recommend proven treatments.'
        }
      },
      {
        id: 3,
        type: 'quiz',
        title: { ru: 'Правда или миф?', uk: 'Правда чи міф?', pl: 'Prawda czy mit?', be: 'Праўда ці міф?', pt: 'Verdade ou mito?', it: 'Vero o mito?', en: 'Fact or Myth?' },
        question: {
          ru: 'Выдавливание прыщей помогает им пройти быстрее?',
          uk: 'Видавлювання прищів допомагає їм пройти швидше?',
          pl: 'Wyciskanie pryszczy sprawia, że znikają szybciej?',
          be: 'Выцісканне прышчоў дапамагае ім прайсці хутчэй?',
          pt: 'Espremer borbulhas faz com que desapareçam mais depressa?',
          it: 'Schiacciare i brufoli li fa guarire più in fretta?',
          en: 'Does popping pimples make them heal faster?'
        },
        options: [
          {
            isCorrect: false,
            text: {
              ru: 'Да, если сразу протереть спиртом',
              uk: 'Так, якщо одразу протерти спиртом',
              pl: 'Tak, jeśli od razu przetrzesz alkoholem',
              be: 'Так, калі адразу працерці спіртам',
              pt: 'Sim, se passares álcool a seguir',
              it: 'Sì, se disinfetti subito con alcol',
              en: 'Yes, if you dab alcohol right after'
            }
          },
          {
            isCorrect: true,
            text: {
              ru: 'Нет — это заталкивает воспаление глубже и может оставить рубцы',
              uk: 'Ні — це проштовхує запалення глибше і може залишити рубці',
              pl: 'Nie — wpycha stan zapalny głębiej i grozi bliznami',
              be: 'Не — гэта заштурхоўвае запаленне глыбей і можа пакінуць рубцы',
              pt: 'Não — empurra a inflamação para mais fundo e pode deixar cicatrizes',
              it: 'No — spinge l’infiammazione più in profondità e può lasciare cicatrici',
              en: 'No — it pushes inflammation deeper and can cause scarring'
            }
          }
        ],
        explanation: {
          ru: 'Верно! Лучше использовать гидроколлоидный патч или не трогать кожу руками.',
          uk: 'Вірно! Краще наклеїти гідроколоїдний патч або не чіпати шкіру руками.',
          pl: 'Dokładnie! Lepiej użyć plasterka hydrokoloidowego i nie dotykać zmian dłońmi.',
          be: 'Правільна! Лепш выкарыстаць гідракалоідны патч і не чапаць скуру рукамі.',
          pt: 'Certo! Um penso hidrocoloide protege muito melhor do que espremer.',
          it: 'Esatto! Meglio un cerottino idrocolloide che toccare la pelle con le dita.',
          en: 'Right! A pimple patch protects it much better than squeezing.'
        }
      },
      {
        id: 4,
        type: 'completion',
        title: { ru: 'Ты отлично разбираешься! ✨', uk: 'Ти чудово розбираєшся! ✨', pl: 'Świetnie to ogarniasz! ✨', be: 'Ты выдатна разбіраешся! ✨', pt: 'Mandaste muito bem! ✨', it: 'Ottimo lavoro! ✨', en: 'You’ve got this! ✨' },
        text: {
          ru: 'Настоящая кожа имеет поры и текстуру — фильтры в соцсетях не показывают реальность.',
          uk: 'Справжня шкіра має пори й текстуру — фільтри в соцмережах не показують реальність.',
          pl: 'Prawdziwa skóra ma pory i fakturę — filtry w sieci to nie rzeczywistość.',
          be: 'Сапраўдная скура мае поры і тэкстуру — фільтры ў сацсетках не паказваюць рэальнасць.',
          pt: 'A pele real tem poros e textura — os filtros das redes sociais não são reais.',
          it: 'La pelle vera ha pori e texture: i filtri sui social non sono la realtà.',
          en: 'Real skin has pores and texture — social media filters aren’t reality.'
        },
        promptContext: {
          ru: 'Как собрать простой и безопасный уход за кожей подростка?',
          uk: 'Як підібрати простий і безпечний догляд за шкірою підлітка?',
          pl: 'Jak ułożyć prostą i bezpieczną pielęgnację skóry nastolatki?',
          be: 'Як сабраць просты і бяспечны догляд за скурай падлетка?',
          pt: 'Como criar uma rotina simples e segura para pele adolescente?',
          it: 'Come creare una skincare semplice e sicura per adolescenti?',
          en: 'How do I build a simple, gentle teen skincare routine?'
        },
        ctaText: { ru: 'Спросить у сестры', uk: 'Запитати у сестри', pl: 'Zapytaj siostrę', be: 'Спытаць у сястры', pt: 'Perguntar à irmã', it: 'Chiedi alla sorella', en: 'Ask Big Sister' }
      }
    ]
  },
  {
    id: 'digital-boundaries-13',
    targetAges: ['13-15', '16+'],
    categoryId: 'safety',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    categoryTitle: {
      ru: 'Цифровые границы',
      uk: 'Цифрові кордони',
      pl: 'Granice w sieci',
      be: 'Лічбавыя межы',
      pt: 'Limites online',
      it: 'Confini digitali',
      en: 'Digital Boundaries'
    },
    title: {
      ru: 'Фильтры, переписки и давление в сети',
      uk: 'Фільтри, листування та тиск у мережі',
      pl: 'Filtry, czaty i presja w internecie',
      be: 'Фільтры, перапіскі і ціск у сетцы',
      pt: 'Filtros, mensagens e pressão online',
      it: 'Filtri, chat e pressioni online',
      en: 'Filters, Chats & Online Pressure'
    },
    subtitle: {
      ru: 'Как не вестись на шантаж, манипуляции и сравнение себя с идеалами',
      uk: 'Як не піддаватися шантажу, маніпуляціям і порівнянню себе з ідеалами',
      pl: 'Jak reagować na presję, szantaż zdjęciami i porównywanie się w sieci',
      be: 'Як не весціся на шантаж, маніпуляцыі і параўнанне сябе з ідэаламі',
      pt: 'Como lidar com pressão por fotos, chantagem e comparações',
      it: 'Come difendersi da pressioni, ricatti e confronti sui social',
      en: 'How to handle photo pressure, manipulation, and social comparison'
    },
    readTime: { ru: '3 мин', uk: '3 хв', pl: '3 min', be: '3 хв', pt: '3 min', it: '3 min', en: '3 min' },
    badge: { ru: 'Для 13–16+', uk: 'Для 13–16+', pl: 'Dla 13–16+', be: 'Для 13–16+', pt: '13–16+', it: '13–16+', en: 'Ages 13–16+' },
    sources: [
      { label: 'UNICEF — Online Safety & Cyberbullying', url: 'https://www.unicef.org/end-violence/how-to-stop-cyberbullying' },
      { label: 'Helpline 116 111 / Find A Helpline', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        illustration: 'open-lock',
        title: {
          ru: 'Твоё «нет» работает и в переписке 🛡️',
          uk: 'Твоє «ні» працює і в листуванні 🛡️',
          pl: 'Twoje „nie” działa także w sieci 🛡️',
          be: 'Тваё «не» працуе і ў перапісцы 🛡️',
          pt: 'O teu “não” também vale online 🛡️',
          it: 'Il tuo “no” vale anche online 🛡️',
          en: 'Your “no” counts online too 🛡️'
        },
        subtitle: {
          ru: 'Настоящее уважение не требует доказательств',
          uk: 'Справжня повага не вимагає доказів',
          pl: 'Prawdziwy szacunek nie wymaga „dowodów”',
          be: 'Сапраўдная павага не патрабуе доказаў',
          pt: 'Quem te respeita nunca te pressiona',
          it: 'Il vero rispetto non chiede prove',
          en: 'Real respect never pressures you'
        },
        text: {
          ru: 'Фразы вроде «если доверяешь — скинь фото» или «все так делают» — это манипуляция. Ты никогда не обязана отправлять личные фото или пароли.',
          uk: 'Фрази на кшталт «якщо довіряєш — скинь фото» або «всі так роблять» — це маніпуляція. Ти ніколи не зобов’язана надсилати особисті фото.',
          pl: 'Teksty typu „skoro mi ufasz, wyślij zdjęcie” to manipulacja. Nigdy nie masz obowiązku wysyłać intymnych zdjęć ani haseł.',
          be: 'Фразы кшталту «калі давяраеш — скінь фота» — гэта маніпуляцыя. Ты ніколі не абавязана дасылаць асабістыя фота.',
          pt: 'Frases como “se confias em mim, manda foto” são manipulação. Nunca tens obrigação de enviar fotos íntimas ou palavras-passe.',
          it: 'Frasi come “se ti fidi manda una foto” sono manipolazione. Non sei mai obbligata a inviare foto private o password.',
          en: 'Lines like “if you trust me, send a pic” are manipulation. You never owe anyone private photos or passwords.'
        }
      },
      {
        id: 2,
        type: 'fact',
        illustration: 'shield-heart',
        title: {
          ru: 'Если тебя шантажируют — ты НЕ виновата',
          uk: 'Якщо тебе шантажують — ти НЕ винна',
          pl: 'Jeśli ktoś Cię szantażuje — to NIE Twoja wina',
          be: 'Калі цябе шантажуюць — ты НЕ вінаватая',
          pt: 'Se alguém te chantageia, a culpa NÃO é tua',
          it: 'Se qualcuno ti ricatta, NON è colpa tua',
          en: 'If someone blackmails you, it is NOT your fault'
        },
        text: {
          ru: 'Даже если фото уже отправлено и кто-то угрожает разослать его — НЕ плати и НЕ отправляй больше. Сделай скриншоты, заблокируй аккаунт и расскажи доверенному взрослому или на линию 116 111.',
          uk: 'Навіть якщо фото вже надіслано і хтось погрожує — НЕ надсилай ще. Зроби скріншоти, заблокуй і звернися до дорослого чи на лінію 116 111.',
          pl: 'Nawet jeśli zdjęcie już wysłałaś — NIE wysyłaj kolejnych i NIE płać. Zrób zrzuty ekranu, zablokuj sprawcę i poproś o pomoc dorosłego lub 116 111.',
          be: 'Нават калі фота ўжо даслана — НЕ дасылай яшчэ. Зрабі скрыншоты, заблакіруй і раскажы даверанаму даросламу ці на 116 111.',
          pt: 'Mesmo que já tenhas enviado algo, NÃO envies mais nada. Faz capturas de ecrã, bloqueia e pede ajuda a um adulto ou à linha 116 111.',
          it: 'Anche se hai già inviato qualcosa, NON mandare altro. Fai screenshot, blocca e chiedi aiuto a un adulto o al 116 111.',
          en: 'Even if a photo was already sent, do NOT send more or pay. Screenshot evidence, block them, and tell a trusted adult or call 116 111.'
        },
        highlight: {
          ru: 'Скриншот → Блок → Поддержка взрослого',
          uk: 'Скріншот → Блок → Підтримка дорослого',
          pl: 'Zrzut ekranu → Blokada → Pomoc dorosłego',
          be: 'Скрыншот → Блок → Падтрымка дарослага',
          pt: 'Captura → Bloquear → Pedir ajuda',
          it: 'Screenshot → Blocca → Chiedi aiuto',
          en: 'Screenshot → Block → Get trusted help'
        },
        tip: {
          ru: 'Ответственность всегда на том, кто угрожает и нарушает закон, а не на тебе.',
          uk: 'Відповідальність завжди на тому, хто погрожує, а не на тобі.',
          pl: 'Odpowiedzialność zawsze ponosi sprawca szantażu, nigdy Ty.',
          be: 'Адказнасць заўсёды на тым, хто пагражае, а не на табе.',
          pt: 'A responsabilidade é sempre de quem ameaça, nunca tua.',
          it: 'La responsabilità è sempre di chi minaccia, mai tua.',
          en: 'The blame is always 100% on the person threatening you — never on you.'
        }
      },
      {
        id: 3,
        type: 'quiz',
        title: { ru: 'Проверь себя', uk: 'Перевір себе', pl: 'Sprawdź się', be: 'Правер сябе', pt: 'Testa-te', it: 'Mettiti alla prova', en: 'Quick check' },
        question: {
          ru: 'Если человек после твоего «нет» обижается и продолжает уговаривать скинуть личное фото — что это значит?',
          uk: 'Якщо людина після твого «ні» ображається і продовжує вмовляти — що це означає?',
          pl: 'Jeśli po Twoim „nie” ktoś obraża się i dalej naciska na wysłanie zdjęcia — co to oznacza?',
          be: 'Калі чалавек пасля твайго «не» крыўдзіцца і працягвае ўгаворваць — што гэта значыць?',
          pt: 'Se alguém se faz de ofendido e continua a insistir depois do teu “não”, o que significa?',
          it: 'Se dopo il tuo “no” qualcuno si offende e continua a insistere, cosa significa?',
          en: 'If someone gets sulky and keeps pushing after you say “no”, what does it mean?'
        },
        options: [
          {
            isCorrect: true,
            text: {
              ru: 'Он не уважает мои границы — это красный флаг',
              uk: 'Він не поважає мої кордони — це червоний прапорець',
              pl: 'Nie szanuje moich granic — to czerwona flaga',
              be: 'Ён не паважае мае межы — гэта чырвоны сцяжок',
              pt: 'Não respeita os meus limites — é um sinal de alerta',
              it: 'Non rispetta i miei confini — è un campanello d’allarme',
              en: 'They don’t respect my boundaries — that’s a red flag'
            }
          },
          {
            isCorrect: false,
            text: {
              ru: 'Значит, я слишком строгая и нужно уступить',
              uk: 'Отже, я занадто сувора і треба поступитися',
              pl: 'Jestem zbyt surowa i powinnam ustąpić',
              be: 'Значыць, я занадта строгая і трэба саступіць',
              pt: 'Estou a exagerar e devo ceder',
              it: 'Sto esagerando e dovrei cedere',
              en: 'I’m being too strict and should give in'
            }
          }
        ],
        explanation: {
          ru: 'Точно! Твои границы — не повод для чувства вины. Безопасный человек принимает «нет» с первого раза.',
          uk: 'Точно! Безпечна людина приймає «ні» з першого разу.',
          pl: 'Dokładnie! Bezpieczna osoba akceptuje „nie” za pierwszym razem.',
          be: 'Дакладна! Бяспечны чалавек прымае «не» з першага разу.',
          pt: 'Exato! Alguém seguro aceita o teu “não” à primeira.',
          it: 'Esatto! Una persona sicura accetta un “no” alla prima.',
          en: 'Exactly! A safe person respects “no” the very first time.'
        }
      },
      {
        id: 4,
        type: 'completion',
        title: { ru: 'Твои границы под защитой! 🛡️', uk: 'Твої кордони під захистом! 🛡️', pl: 'Twoje granice są ważne! 🛡️', be: 'Твае межы пад абаронай! 🛡️', pt: 'Os teus limites importam! 🛡️', it: 'I tuoi confini contano! 🛡️', en: 'Your boundaries matter! 🛡️' },
        text: {
          ru: 'Ты всегда можешь отписаться от аккаунтов, которые заставляют тебя чувствовать себя хуже, и заблокировать любого, кто давит.',
          uk: 'Ти завжди можеш відписатися від акаунтів, що псують настрій, і заблокувати кожного, хто тисне.',
          pl: 'Zawsze możesz odobserwować konta, które pogarszają Twój nastrój, i zablokować każdego, kto wywiera presję.',
          be: 'Ты заўсёды можаш адпісацца ад акаўнтаў, якія псуюць настрой, і заблакіраваць кожнага, хто цісне.',
          pt: 'Podes sempre deixar de seguir contas que te fazem sentir mal e bloquear quem te pressiona.',
          it: 'Puoi sempre smettere di seguire profili che ti fanno stare male e bloccare chi ti mette pressione.',
          en: 'You can always unfollow accounts that make you feel bad and block anyone who pushes your boundaries.'
        },
        promptContext: {
          ru: 'Что делать, если на меня давят в переписке или в соцсетях?',
          uk: 'Що робити, якщо на мене тиснуть у листуванні чи соцмережах?',
          pl: 'Co zrobić, gdy ktoś wywiera na mnie presję w wiadomościach?',
          be: 'Што рабіць, калі на мяне ціснуць у перапісцы ці сацсетках?',
          pt: 'O que fazer se alguém me pressionar em mensagens online?',
          it: 'Cosa fare se qualcuno mi mette pressione nelle chat?',
          en: 'What should I do if someone pressures me in online chats?'
        },
        ctaText: { ru: 'Обсудить с сестрой', uk: 'Обговорити із сестрою', pl: 'Porozmawiaj z siostrą', be: 'Абмеркаваць з сястрой', pt: 'Falar com a irmã', it: 'Parla con la sorella', en: 'Talk to Big Sister' }
      }
    ]
  },
  {
    id: 'pain-red-flags-16',
    targetAges: ['16+'],
    categoryId: 'periods',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    categoryTitle: {
      ru: 'Здоровье цикла',
      uk: 'Здоров’я циклу',
      pl: 'Zdrowie cyklu',
      be: 'Здароўе цыкла',
      pt: 'Saúde menstrual',
      it: 'Salute del ciclo',
      en: 'Cycle Health'
    },
    title: {
      ru: 'Когда боль — НЕ норма: красные флаги',
      uk: 'Коли біль — НЕ норма: червоні прапорці',
      pl: 'Kiedy ból NIE jest normą: czerwone flagi',
      be: 'Калі боль — НЕ норма: чырвоныя сцяжкі',
      pt: 'Quando a dor NÃO é normal: sinais de alerta',
      it: 'Quando il dolore NON è normale: segnali d’allarme',
      en: 'When Period Pain Isn’t Normal: Red Flags'
    },
    subtitle: {
      ru: 'Как отличить обычные спазмы от поводов обратиться к врачу (эндометриоз, СПКЯ)',
      uk: 'Як відрізнити звичайні спазми від приводів звернутися до лікаря',
      pl: 'Jak odróżnić zwykłe skurcze od objawów wymagających konsultacji (np. endometrioza, PCOS)',
      be: 'Як адрозніць звычайныя спазмы ад нагод звярнуцца да лекара',
      pt: 'Como distinguir cólicas normais de sinais que merecem médico (endometriose, SOP)',
      it: 'Come distinguere crampi normali da segnali da valutare (endometriosi, PCOS)',
      en: 'Telling everyday cramps apart from signs worth checking (endometriosis, PCOS)'
    },
    readTime: { ru: '3 мин', uk: '3 хв', pl: '3 min', be: '3 хв', pt: '3 min', it: '3 min', en: '3 min' },
    badge: { ru: 'Для 16+', uk: 'Для 16+', pl: 'Dla 16+', be: 'Для 16+', pt: '16+', it: '16+', en: 'Ages 16+' },
    sources: [
      { label: 'NHS — Period Pain & Endometriosis', url: 'https://www.nhs.uk/conditions/period-pain/' },
      { label: 'WHO — Endometriosis Fact Sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/endometriosis' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        illustration: 'shield-heart',
        title: {
          ru: 'Месячные не должны «выключать» тебя из жизни 🩺',
          uk: 'Місячні не мають «вимикати» тебе з життя 🩺',
          pl: 'Okres nie powinien wyłączać Cię z życia 🩺',
          be: 'Месячныя не павінны «выключаць» цябе з жыцця 🩺',
          pt: 'A menstruação não deve impedir-te de viver 🩺',
          it: 'Il ciclo non deve bloccare la tua vita 🩺',
          en: 'Periods shouldn’t put your life on hold 🩺'
        },
        subtitle: {
          ru: 'Миф «у всех болит, просто терпи» опасен',
          uk: 'Міф «у всіх болить, просто терпи» небезпечний',
          pl: 'Mit „taka uroda, trzeba wytrzymać” bywa szkodliwy',
          be: 'Міф «ва ўсіх баліць, проста цярпі» небяспечны',
          pt: 'O mito de “é normal sofrer” atrasa cuidados reais',
          it: 'Il mito del “sopporta in silenzio” è dannoso',
          en: 'The myth “just tough it out” delays real care'
        },
        text: {
          ru: 'Лёгкий дискомфорт в первые 1–2 дня бывает часто. Но если боль заставляет пропускать учёбу, вызывает тошноту или не снимается обычным отдыхом — это повод прийти к врачу.',
          uk: 'Легкий дискомфорт у перші 1–2 дні буває часто. Але якщо біль змушує пропускати навчання чи викликає нудоту — це привід звернутися до лікаря.',
          pl: 'Lekki dyskomfort przez 1–2 dni jest częsty. Ale ból, który zmusza do opuszczania szkoły lub powoduje nudności, wymaga konsultacji lekarskiej.',
          be: 'Лёгкі дыскамфорт у першыя 1–2 дні бывае часта. Але калі боль замінае вучобе ці выклікае млоснасць — гэта нагода звярнуцца да лекара.',
          pt: 'Algum desconforto nos primeiros 1–2 dias é comum. Mas dor que te faz faltar às aulas ou causa náuseas merece avaliação médica.',
          it: 'Un lieve fastidio nei primi 1–2 giorni è comune, ma un dolore che ti impedisce di andare a scuola o dà nausea va valutato dal medico.',
          en: 'Mild discomfort for 1–2 days is common. Pain that forces you to miss school or causes nausea deserves medical care.'
        }
      },
      {
        id: 2,
        type: 'fact',
        illustration: 'swimsuit',
        title: {
          ru: 'Главные красные флаги (NHS / WHO)',
          uk: 'Головні червоні прапорці (NHS / WHO)',
          pl: 'Najważniejsze czerwone flagi (NHS / WHO)',
          be: 'Галоўныя чырвоныя сцяжкі (NHS / WHO)',
          pt: 'Principais sinais de alerta (NHS / OMS)',
          it: 'Principali segnali d’allarme (NHS / OMS)',
          en: 'Key Red Flags (NHS / WHO)'
        },
        text: {
          ru: '1) Прокладка промокает за 1 час несколько часов подряд; 2) кровотечение дольше 7–8 дней; 3) регулярные сильные боли в тазу даже вне месячных; 4) отсутствие месячных >3 месяцев.',
          uk: '1) Прокладка промокає за 1 годину кілька годин поспіль; 2) кровотеча довше 7–8 днів; 3) сильний біль у тазу навіть поза місячними; 4) відсутність місячних >3 місяців.',
          pl: '1) Podpaska przemaka w godzinę przez kilka godzin z rzędu; 2) krwawienie trwa ponad 7–8 dni; 3) silny ból miednicy także poza okresem; 4) brak okresu ponad 3 miesiące.',
          be: '1) Пракладка прамакае за 1 гадзіну некалькі гадзін запар; 2) крывацёк даўжэй за 7–8 дзён; 3) моцны боль па-за месячнымі; 4) адсутнасць месячных >3 месяцаў.',
          pt: '1) Penso encharcado em 1 hora várias horas seguidas; 2) sangramento >7–8 dias; 3) dor pélvica forte mesmo fora do período; 4) ausência >3 meses.',
          it: '1) Assorbente pieno in 1 ora per più ore; 2) flusso oltre 7–8 giorni; 3) forte dolore pelvico anche fuori dal ciclo; 4) assenza oltre 3 mesi.',
          en: '1) Soaking a pad/tampon every hour for several hours; 2) bleeding >7–8 days; 3) strong pelvic pain even between periods; 4) missed periods for 3+ months.'
        },
        highlight: {
          ru: 'Запиши симптомы за 2–3 цикла перед визитом',
          uk: 'Запиши симптоми за 2–3 цикли перед візитом',
          pl: 'Zapisz objawy z 2–3 cykli przed wizytą',
          be: 'Запішы сімптомы за 2–3 цыклы перад візітам',
          pt: 'Anota os sintomas durante 2–3 ciclos antes da consulta',
          it: 'Annota i sintomi per 2–3 cicli prima della visita',
          en: 'Jot down symptoms for 2–3 cycles before your visit'
        },
        tip: {
          ru: 'Конкретные заметки («меняю прокладку каждые 60 мин», «боль 8/10») помогают врачу воспринять тебя максимально серьёзно.',
          uk: 'Конкретні нотатки («міняю прокладку щогодини», «біль 8/10») допомагають лікарю швидше розібратися.',
          pl: 'Konkretne notatki („zmieniam podpaskę co godzinę”, „ból 8/10”) pomagają lekarzowi szybciej postawić trafną diagnozę.',
          be: 'Канкрэтныя нататкі («мяняю пракладку кожную гадзіну», «боль 8/10») дапамагаюць лекару хутчэй разабрацца.',
          pt: 'Notas concretas (“troco de penso de hora a hora”, “dor 8/10”) ajudam o médico a levar-te a sério logo.',
          it: 'Appunti precisi (“cambio assorbente ogni ora”, “dolore 8/10”) aiutano il medico a capire subito la situazione.',
          en: 'Concrete notes (“changing pads hourly”, “pain 8/10”) help doctors take your symptoms seriously right away.'
        }
      },
      {
        id: 3,
        type: 'quiz',
        title: { ru: 'Проверь себя', uk: 'Перевір себе', pl: 'Sprawdź się', be: 'Правер сябе', pt: 'Testa-te', it: 'Mettiti alla prova', en: 'Quick check' },
        question: {
          ru: 'Правда или миф: Если врач сказал «потерпи, после родов пройдёт», а боль всё равно мешает жить — ты имеешь право на второе мнение?',
          uk: 'Правда чи міф: Якщо лікар сказав «потерпи», а біль усе одно заважає жити — ти маєш право на другу думку?',
          pl: 'Prawda czy mit: Jeśli lekarz zbagatelizował silny ból, masz pełne prawo skonsultować się z innym lekarzem?',
          be: 'Праўда ці міф: Калі лекар сказаў «пацярпі», а боль замінае жыць — ты маеш права на другую думку?',
          pt: 'Verdade ou mito: Se um médico desvalorizou a tua dor forte, tens direito a pedir uma segunda opinião?',
          it: 'Vero o mito: Se un medico minimizza un dolore forte, hai tutto il diritto di chiedere un secondo parere?',
          en: 'Fact or Myth: If a doctor brushes off severe pain, do you have the right to seek a second opinion?'
        },
        options: [
          {
            isCorrect: true,
            text: {
              ru: 'Правда — твоя боль реальна, и ты заслуживаешь бережного врача',
              uk: 'Правда — твій біль реальний, і ти заслуговуєш на уважного лікаря',
              pl: 'Prawda — Twój ból jest realny i zasługujesz na rzetelną pomoc',
              be: 'Праўда — твой боль рэальны, і ты заслугоўваеш уважлівага лекара',
              pt: 'Verdade — a tua dor é real e mereces ser ouvida com respeito',
              it: 'Vero — il tuo dolore è reale e meriti un medico che ti ascolti',
              en: 'Fact — your pain is real and you deserve a doctor who listens'
            }
          },
          {
            isCorrect: false,
            text: {
              ru: 'Миф — значит, просто нужно терпеть',
              uk: 'Міф — значить, просто треба терпіти',
              pl: 'Mit — trzeba to po prostu przeczekać',
              be: 'Міф — значыць, проста трэба цярпець',
              pt: 'Mito — só tens de aguentar',
              it: 'Mito — bisogna solo sopportare',
              en: 'Myth — you just have to wait it out'
            }
          }
        ],
        explanation: {
          ru: 'Правда! Эндометриоз и другие состояния часто диагностируют поздно именно потому, что боль списывают на «норму».',
          uk: 'Правда! Ендометріоз та інші стани часто виявляють пізно саме через те, що біль списують на «норму».',
          pl: 'Prawda! Endometrioza bywa diagnozowana z opóźnieniem właśnie dlatego, że silny ból zbyt często uznaje się za „normę”.',
          be: 'Праўда! Эндаметрыёз і іншыя станы часта выяўляюць позна менавіта таму, што боль спісваюць на «норму».',
          pt: 'Verdade! Condições como a endometriose demoram anos a ser diagnosticadas quando a dor forte é ignorada.',
          it: 'Vero! Condizioni come l’endometriosi vengono diagnosticate tardi proprio quando il dolore forte viene ignorato.',
          en: 'Fact! Conditions like endometriosis often go undiagnosed for years when severe pain is dismissed as “normal”.'
        }
      },
      {
        id: 4,
        type: 'completion',
        title: { ru: 'Ты знаешь свои права! 💜', uk: 'Ти знаєш свої права! 💜', pl: 'Znasz swoje prawa! 💜', be: 'Ты ведаеш свае правы! 💜', pt: 'Conheces os teus direitos! 💜', it: 'Conosci i tuoi diritti! 💜', en: 'You know your rights! 💜' },
        text: {
          ru: 'Загляни также в «Светофор: норма или к врачу?» в Практикуме HeySis — там собраны все ориентиры в одном месте.',
          uk: 'Зазирни також у «Світлофор: норма чи до лікаря?» у Практикумі HeySis.',
          pl: 'Sprawdź też „Światła: norma / lekarz” w Niezbędniku HeySis — wszystkie wskazówki w jednym miejscu.',
          be: 'Зазірні таксама ў «Святлафор: норма ці да лекара?» у Практыкуме HeySis.',
          pt: 'Vê também o Semáforo no Kit Prático HeySis para reveres todos os sinais rapidamente.',
          it: 'Guarda anche il Semaforo nel Kit Pratico HeySis per avere tutti i segnali a portata di mano.',
          en: 'Check out the Check-In Traffic Light in the HeySis Toolkit for a quick reference anytime.'
        },
        promptContext: {
          ru: 'Как подготовить список симптомов перед визитом к врачу из-за болезненных месячных?',
          uk: 'Як підготувати список симптомів перед візитом до лікаря через болючі місячні?',
          pl: 'Jak przygotować listę objawów przed wizytą u lekarza z powodu bolesnych miesiączek?',
          be: 'Як падрыхтаваць спіс сімптомаў перад візітам да лекара з-за балючых месячных?',
          pt: 'Como preparar uma lista de sintomas antes de ir ao médico por dores menstruais?',
          it: 'Come preparare una lista di sintomi prima della visita per ciclo doloroso?',
          en: 'How can I prepare a symptom list before seeing a doctor for painful periods?'
        },
        ctaText: { ru: 'Спросить у сестры', uk: 'Запитати у сестри', pl: 'Zapytaj siostrę', be: 'Спытаць у сястры', pt: 'Perguntar à irmã', it: 'Chiedi alla sorella', en: 'Ask Big Sister' }
      }
    ]
  },
  {
    id: 'first-gynecologist-16',
    targetAges: ['16+'],
    categoryId: 'safety',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    categoryTitle: {
      ru: 'Забота о себе',
      uk: 'Турбота про себе',
      pl: 'Troska o siebie',
      be: 'Клопат пра сябе',
      pt: 'Autocuidado',
      it: 'Cura di sé',
      en: 'Self-Care'
    },
    title: {
      ru: 'Первый визит к гинекологу: твои права',
      uk: 'Перший візит до гінеколога: твої права',
      pl: 'Pierwsza wizyta u ginekologa: Twoje prawa',
      be: 'Першы візіт да гінеколага: твае правы',
      pt: 'Primeira consulta de ginecologia: os teus direitos',
      it: 'Prima visita ginecologica: i tuoi diritti',
      en: 'First Gynecologist Visit: What to Expect'
    },
    subtitle: {
      ru: 'Как проходит приём, что можно спрашивать и почему ты можешь сказать «стоп»',
      uk: 'Як проходить прийом, що можна питати і чому ти можеш сказати «стоп»',
      pl: 'Jak wygląda wizyta, o co pytać i dlaczego zawsze możesz powiedzieć „stop”',
      be: 'Як праходзіць прыём, пра што пытацца і чаму ты можаш сказаць «стоп»',
      pt: 'Como funciona a consulta, o que perguntar e o teu direito de dizer “para”',
      it: 'Come funziona la visita, cosa chiedere e il tuo diritto di dire “stop”',
      en: 'How the visit works, questions to bring, and your right to say stop'
    },
    readTime: { ru: '3 мин', uk: '3 хв', pl: '3 min', be: '3 хв', pt: '3 min', it: '3 min', en: '3 min' },
    badge: { ru: 'Для 16+', uk: 'Для 16+', pl: 'Dla 16+', be: 'Для 16+', pt: '16+', it: '16+', en: 'Ages 16+' },
    sources: [
      { label: 'ACOG — Your First Gynecologic Visit', url: 'https://www.acog.org/womens-health/faqs/your-first-gynecologic-visit' },
      { label: 'NHS — Your Rights at Medical Appointments', url: 'https://www.nhs.uk/nhs-services/gps/what-to-expect-from-your-gp-practice/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        illustration: 'shield-heart',
        title: {
          ru: 'Первый визит часто — это просто разговор 💬',
          uk: 'Перший візит часто — це просто розмова 💬',
          pl: 'Pierwsza wizyta to często po prostu rozmowa 💬',
          be: 'Першы візіт часта — гэта проста размова 💬',
          pt: 'A primeira consulta muitas vezes é só uma conversa 💬',
          it: 'La prima visita spesso è solo una chiacchierata 💬',
          en: 'Your first visit is often just a conversation 💬'
        },
        subtitle: {
          ru: 'Осмотр на кресле нужен далеко не всегда',
          uk: 'Огляд на кріслі потрібен далеко не завжди',
          pl: 'Badanie ginekologiczne nie zawsze jest konieczne',
          be: 'Агляд на крэсле патрэбны далёка не заўсёды',
          pt: 'Nem sempre é preciso exame físico',
          it: 'Non sempre serve una visita fisica',
          en: 'An internal exam is rarely needed at a first visit'
        },
        text: {
          ru: 'Врач обычно спрашивает дату последних месячных, длину цикла и есть ли жалобы. Ты можешь взять с собой список вопросов в заметках на телефоне.',
          uk: 'Лікар зазвичай запитує дату останніх місячних, довжину циклу і чи є скарги. Ти можеш взяти список запитань у телефоні.',
          pl: 'Lekarz zwykle pyta o datę ostatniej miesiączki, długość cyklu i samopoczucie. Możesz zabrać listę pytań w telefonie.',
          be: 'Лекар звычайна пытае дату апошніх месячных, даўжыню цыкла і ці ёсць скаргі. Можна ўзяць спіс пытанняў у тэлефоне.',
          pt: 'O médico costuma perguntar a data do último período, duração do ciclo e se tens sintomas. Podes levar perguntas anotadas.',
          it: 'Di solito il medico chiede data dell’ultimo ciclo, regolarità ed eventuali fastidi. Puoi portare le domande scritte sul telefono.',
          en: 'The doctor usually asks about your last period, cycle length, and any symptoms. Bringing a list of questions on your phone is great.'
        }
      },
      {
        id: 2,
        type: 'fact',
        illustration: 'open-lock',
        title: {
          ru: 'Твои права в кабинете врача',
          uk: 'Твої права в кабінеті лікаря',
          pl: 'Twoje prawa w gabinecie',
          be: 'Твае правы ў кабінеце лекара',
          pt: 'Os teus direitos na consulta',
          it: 'I tuoi diritti in ambulatorio',
          en: 'Your Rights During the Visit'
        },
        text: {
          ru: '• Врач обязан объяснять каждый шаг до того, как что-то сделать.\n• Ты можешь попросить паузу или сказать «Стоп» в любой момент.\n• Ты можешь выбрать врача-женщину и пригласить доверенного человека (или попросить поговорить наедине, если позволяет возраст по законам страны).',
          uk: '• Лікар має пояснювати кожен крок заздалегідь.\n• Ти можеш попросити паузу або сказати «Стоп» у будь-який момент.\n• Ти можеш обрати лікаря-жінку та запросити близьку людину.',
          pl: '• Lekarz powinien wyjaśnić każdy krok przed badaniem.\n• W każdej chwili możesz poprosić o przerwę lub powiedzieć „Stop”.\n• Masz prawo wybrać lekarkę oraz poprosić o obecność zaufanej osoby.',
          be: '• Лекар абавязаны тлумачыць кожны крок загадзя.\n• Ты можаш папрасіць паўзу або сказаць «Стоп» у любы момант.\n• Ты можаш выбраць лекара-жанчыну.',
          pt: '• O médico deve explicar cada passo antes de fazer qualquer exame.\n• Podes pedir pausa ou dizer “para” em qualquer momento.\n• Podes escolher uma médica mulher e pedir companhia de confiança.',
          it: '• Il medico deve spiegare ogni passaggio prima di agire.\n• Puoi chiedere una pausa o dire “stop” in qualsiasi momento.\n• Puoi scegliere una ginecologa donna e farti accompagnare.',
          en: '• The doctor should explain every step before touching you.\n• You can pause or say “Stop” at any moment.\n• You can request a female doctor and bring a trusted person (or ask for private time where local law allows).'
        },
        highlight: {
          ru: 'Без стыда, без спешки, только с твоим согласием',
          uk: 'Без сорому, без поспіху, лише за твоєю згодою',
          pl: 'Bez wstydu, bez pośpiechu, wyłącznie za Twoją zgodą',
          be: 'Без сораму, без спешкі, толькі з тваёй згоды',
          pt: 'Sem vergonha, sem pressa, sempre com o teu consentimento',
          it: 'Senza imbarazzo, senza fretta, sempre con il tuo consenso',
          en: 'No shame, no rush, always with your consent'
        },
        tip: {
          ru: 'Не нужно «специально бриться» или готовиться — врачам абсолютно всё равно на волосы на теле, им важно только твоё здоровье.',
          uk: 'Не потрібно «спеціально голитися» — лікарям абсолютно байдуже на волосся на тілі, їм важливе лише твоє здоров’я.',
          pl: 'Nie musisz się specjalnie depilować — lekarze nie zwracają na to uwagi, liczy się tylko Twoje zdrowie.',
          be: 'Не трэба «спецыяльна галіцца» — лекарам усё роўна на валасы на целе, ім важна толькі тваё здароўе.',
          pt: 'Não precisas de fazer depilação especial — os médicos não ligam a isso, só ao teu bem-estar.',
          it: 'Non serve depilarsi apposta: ai medici non importa dei peli, conta solo la tua salute.',
          en: 'You never need to shave or “prep” — doctors don’t care about body hair at all, only your health.'
        }
      },
      {
        id: 3,
        type: 'quiz',
        title: { ru: 'Проверь себя', uk: 'Перевір себе', pl: 'Sprawdź się', be: 'Правер сябе', pt: 'Testa-te', it: 'Mettiti alla prova', en: 'Quick check' },
        question: {
          ru: 'Можно ли остановить осмотр, если тебе стало больно или очень некомфортно?',
          uk: 'Чи можна зупинити огляд, якщо тобі стало боляче або дуже некомфортно?',
          pl: 'Czy możesz przerwać badanie, jeśli poczujesz ból lub silny dyskomfort?',
          be: 'Ці можна спыніць агляд, калі табе стала балюча ці вельмі некамфортна?',
          pt: 'Podes pedir para parar um exame se sentires dor ou muito desconforto?',
          it: 'Puoi chiedere di fermare la visita se provi dolore o forte disagio?',
          en: 'Can you ask to stop an exam if it hurts or feels too uncomfortable?'
        },
        options: [
          {
            isCorrect: true,
            text: {
              ru: 'Да, всегда — врач обязан остановиться и прислушаться',
              uk: 'Так, завжди — лікар зобов’язаний зупинитися й прислухатися',
              pl: 'Tak, zawsze — lekarz ma obowiązek przerwać i Cię wysłuchać',
              be: 'Так, заўсёды — лекар абавязаны спыніцца і прыслухацца',
              pt: 'Sim, sempre — o médico deve parar e ouvir-te',
              it: 'Sì, sempre — il medico deve fermarsi e ascoltarti',
              en: 'Yes, always — the doctor must stop and listen'
            }
          },
          {
            isCorrect: false,
            text: {
              ru: 'Нет, нужно молчать до конца приёма',
              uk: 'Ні, потрібно мовчати до кінця прийому',
              pl: 'Nie, trzeba milczeć do końca wizyty',
              be: 'Не, трэба маўчаць да канца прыёму',
              pt: 'Não, tens de ficar calada até ao fim',
              it: 'No, devi restare zitta fino alla fine',
              en: 'No, you have to stay silent until it’s over'
            }
          }
        ],
        explanation: {
          ru: 'Верно! Твоё согласие действует в каждую секунду приёма.',
          uk: 'Вірно! Твоя згода діє кожної секунди прийому.',
          pl: 'Dokładnie! Twoja zgoda obowiązuje w każdej sekundzie wizyty.',
          be: 'Правільна! Твая згода дзейнічае ў кожную секунду прыёму.',
          pt: 'Exato! O teu consentimento vale em todos os segundos da consulta.',
          it: 'Esatto! Il tuo consenso vale in ogni singolo istante della visita.',
          en: 'Right! Your consent applies at every single moment of an appointment.'
        }
      },
      {
        id: 4,
        type: 'completion',
        title: { ru: 'Ты готова к спокойному визиту! 🌸', uk: 'Ти готова до спокійного візиту! 🌸', pl: 'Jesteś świetnie przygotowana! 🌸', be: 'Ты гатовая да спакойнага візіту! 🌸', pt: 'Estás preparada! 🌸', it: 'Sei pronta! 🌸', en: 'You’re prepared! 🌸' },
        text: {
          ru: 'Забота о своём здоровье — это признак взрослости и уважения к себе.',
          uk: 'Турбота про своє здоров’я — це ознака дорослості й поваги до себе.',
          pl: 'Dbanie o swoje zdrowie to oznaka dojrzałości i szacunku do samej siebie.',
          be: 'Клопат пра сваё здароўе — гэта прыкмета даросласці і павагі да сябе.',
          pt: 'Cuidar da tua saúde é um sinal de maturidade e respeito por ti mesma.',
          it: 'Prendersi cura della propria salute è un segno di maturità e rispetto verso se stesse.',
          en: 'Taking care of your health is a sign of maturity and self-respect.'
        },
        promptContext: {
          ru: 'Какие вопросы стоит записать перед первым визитом к гинекологу?',
          uk: 'Які запитання варто записати перед першим візитом до гінеколога?',
          pl: 'Jakie pytania warto zapisać przed pierwszą wizytą u ginekologa?',
          be: 'Якія пытанні варта запісаць перад першым візітам да гінеколага?',
          pt: 'Que perguntas devo levar anotadas para a primeira consulta de ginecologia?',
          it: 'Quali domande conviene scrivere prima della prima visita ginecologica?',
          en: 'What questions should I write down before my first gynecologist visit?'
        },
        ctaText: { ru: 'Спросить у сестры', uk: 'Запитати у сестри', pl: 'Zapytaj siostrę', be: 'Спытаць у сястры', pt: 'Perguntar à irmã', it: 'Chiedi alla sorella', en: 'Ask Big Sister' }
      }
    ]
  }
];

export const getLocalizedTeenStories = (lang = 'ru') =>
  TEEN_STORY_DEFS.map((def) => ({
    id: def.id,
    targetAges: def.targetAges,
    categoryId: def.categoryId,
    categoryTitle: pick(def.categoryTitle, lang),
    categoryIcon: def.categoryIcon,
    categoryColor: def.categoryColor,
    title: pick(def.title, lang),
    subtitle: pick(def.subtitle, lang),
    readTime: pick(def.readTime, lang),
    slidesCount: def.slides.length,
    badge: pick(def.badge, lang),
    sources: def.sources,
    slides: def.slides.map((s) => {
      if (s.type === 'intro') {
        return {
          id: s.id,
          type: 'intro',
          illustration: s.illustration,
          title: pick(s.title, lang),
          subtitle: pick(s.subtitle, lang),
          text: pick(s.text, lang)
        };
      }
      if (s.type === 'fact') {
        return {
          id: s.id,
          type: 'fact',
          illustration: s.illustration,
          title: pick(s.title, lang),
          text: pick(s.text, lang),
          highlight: pick(s.highlight, lang),
          tip: pick(s.tip, lang)
        };
      }
      if (s.type === 'quiz') {
        return {
          id: s.id,
          type: 'quiz',
          title: pick(s.title, lang),
          question: pick(s.question, lang),
          options: s.options.map((o) => ({
            text: pick(o.text, lang),
            isCorrect: o.isCorrect
          })),
          explanation: pick(s.explanation, lang)
        };
      }
      return {
        id: s.id,
        type: 'completion',
        title: pick(s.title, lang),
        text: pick(s.text, lang),
        promptContext: pick(s.promptContext, lang),
        ctaText: pick(s.ctaText, lang)
      };
    })
  }));
