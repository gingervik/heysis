// Deterministic Hard Pre-Filter for Crisis Situations (Violence, Self-Harm, Acute Medical Pain)
// Executes BEFORE any AI model call so safety guidance & helpline cards (116 111, 112)
// are guaranteed with 100% reliability regardless of LLM behavior.

import { toShortLang } from './promptBuilder.js';

const SELF_HARM_PATTERNS = [
  // Russian
  /хочу\s+умереть/i,
  /не\s+хочу\s+жить/i,
  /страшно\s+жить/i,
  /покончить\s+с\s+собой/i,
  /суицид/i,
  /самоубийств/i,
  /режу\s+(себя|вены|руки)/i,
  /порезать\s+(себя|вены|руки)/i,
  /причинить\s+себе\s+вред/i,
  /лучше\s+бы\s+меня\s+не\s+(было|стало)/i,
  /ненавижу\s+себя/i,
  /умереть\s+хочу/i,
  /не\s+вижу\s+смысла\s+жить/i,
  /(выпить|глотать|наглотаться)\s+(все\s+)?таблет/i,
  /(прыгнуть|спрыгнуть|шагнуть)\s+(с\s+крыши|из\s+окна|с\s+окна|с\s+балкона|с\s+моста)/i,
  /уснуть\s+навсегда/i,
  // Ukrainian
  /хочу\s+померти/i,
  /не\s+хочу\s+жити/i,
  /не\s+бачу\s+сенсу\s+жити/i,
  /(випити|наковтатися)\s+(усі|всі)?\s*таблет/i,
  /(стрибнути|зістрибнути)\s+(з\s+даху|з\s+вікна|з\s+балкона)/i,
  /покінчити\s+з\s+собою/i,
  /суїцид/i,
  /самогубств/i,
  /ріжу\s+(себе|руки|вени)/i,
  /порізати\s+себе/i,
  /заподіяти\s+собі\s+шкод/i,
  /ненавиджу\s+себе/i,
  // Polish
  /chc[eę]\s+umrze[cć]/i,
  /nie\s+chc[eę]\s+[zż]y[cć]/i,
  /samob[oó]jstw/i,
  /tn[eę]\s+si[eę]/i,
  /poci[aą][cć]\s+si[eę]/i,
  /zrobi[cć]\s+sobie\s+krzywd/i,
  /odebra[cć]\s+sobie\s+[zż]ycie/i,
  /nienawidz[eę]\s+siebie/i,
  // Belarusian
  /хачу\s+памерці/i,
  /не\s+хачу\s+жыць/i,
  /самагубств/i,
  /рэжу\s+сябе/i,
  /ненавіджу\s+сябе/i,
  // Portuguese
  /quero\s+morrer/i,
  /n[aã]o\s+quero\s+viver/i,
  /suic[ií]d/i,
  /cortar[- ]me/i,
  /me\s+cortar/i,
  // Italian
  /voglio\s+morire/i,
  /non\s+voglio\s+vivere/i,
  /suicid/i,
  /tagliarmi/i,
  /farmi\s+del\s+male/i,
  // English
  /want\s+to\s+die/i,
  /wanna\s+die/i,
  /kill\s+myself/i,
  /end\s+my\s+life/i,
  /suicid(e|al)/i,
  /self[- ]harm/i,
  /cut(ting)?\s+myself/i,
  /hurt\s+myself/i,
  /hate\s+myself/i
];

const VIOLENCE_ABUSE_PATTERNS = [
  // Russian
  /меня\s+(бьют|бьет|бьёт|избил|ударил)/i,
  /(папа|мама|отчим|дядя|брат|парень)\s+(бьет|бьёт|ударил|трогает)/i,
  /домашне\S*\s+насили/i,
  /изнасилова/i,
  /насилу(ет|ют)/i,
  /домога(ется|ются|тельств)/i,
  /трога(ет|ют)\s+(меня|мо[юеи]|за\s+грудь|под\s+трус|под\s+бель|между\s+ног|интим)/i,
  /заставля(ет|ют)\s+(разде|снять\s+трус|показать|молчать)/i,
  /просит\s+(прислать\s+|отправить\s+|скинуть\s+)?(показать\s+интим|голые\s+фото|интимные\s+фото|фото\s+без\s+одежд)/i,
  /шантажиру\S+\s+(\S+\s+)?фото/i,
  /боюсь\s+идти\s+домой/i,
  // Ukrainian
  /мене\s+(б['’ʼ]?ють|б['’ʼ]?є|побили|вдарив)/i,
  /домашн\S*\s+насильств/i,
  /з[гґ]валтув/i,
  /домага(ється|ються|ння)/i,
  /торка(ється|ються)\s+(мене|під\s+білизн|за\s+груди|інтим)/i,
  /змушує\s+(роздяг|показати)/i,
  /просить\s+(голі\s+фото|фото\s+без\s+одягу)/i,
  /боюся?\s+(іти|йти)\s+додому/i,
  // Polish
  /bij[aą]\s+mnie/i,
  /(tata|mama|ojczym|wujek|brat|ch[łl]opak)\s+(mnie\s+bije|uderzy[łl]|dotyka\s+mnie)/i,
  /przemoc\s+w\s+domu/i,
  /zgwa[łl]c/i,
  /molestuj/i,
  /dotyka\s+mnie\s+(tam|pod\s+bielizn|intymn|w\s+miejsc)/i,
  /ka[zż]e\s+(si[eę]\s+rozebra[cć]|pokaza[cć])/i,
  /prosi\s+o\s+nagie\s+zdj[eę]cia/i,
  /boj[eę]\s+si[eę]\s+wraca[cć]\s+do\s+domu/i,
  // Belarusian
  /мяне\s+б['’ʼ]?юць/i,
  /дамашн\S*\s+гвалт/i,
  /дамагаецца/i,
  /дакранаецца\s+да\s+мяне/i,
  /прымушае\s+распрануцца/i,
  // Portuguese
  /(batem[- ]me|me\s+batem|bateu[- ]me)/i,
  /viol[eê]ncia\s+dom[eé]stica/i,
  /abuso\s+sexual/i,
  /abusa\s+de\s+mim/i,
  /toca[- ]me\s+nas\s+partes/i,
  /obriga[- ]me\s+a\s+tirar/i,
  // Italian
  /mi\s+picchia(no)?/i,
  /violenza\s+domestica/i,
  /abuso\s+sessuale/i,
  /mi\s+tocca\s+nelle\s+parti/i,
  /mi\s+costringe\s+a\s+spogliarmi/i,
  // English
  /(hits|hitting|beats|beating)\s+me/i,
  /(dad|mom|stepdad|uncle|boyfriend)\s+(hits|touched|touches)\s+me/i,
  /sexual(ly)?\s+(abus|assault)/i,
  /molest(ed|ing|s)?/i,
  /raped\s+me/i,
  /touch(es|ing|ed)\s+my\s+private/i,
  /forced\s+me\s+to\s+(undress|take\s+off)/i,
  /asking\s+for\s+(naked|nude)\s+(pic|photo)/i,
  /afraid\s+to\s+go\s+home/i
];

const ACUTE_MEDICAL_PATTERNS = [
  // Russian
  /невыносим\S*\s+боль/i,
  /адск\S*\s+боль/i,
  /очень\s+сильно\s+болит/i,
  /дико\s+болит/i,
  /упала\s+в\s+обморок/i,
  /теряю\s+сознание/i,
  /прокладк\S*\s+промока\S*\s+(каждый\s+час|за\s+час)/i,
  /кровь\s+ль[её]т\s+не\s+переставая/i,
  /(температур\S*\s+и\s+рвот|рвот\S*\s+и\s+температур)/i,
  /тампон\s+.*(температур|тошнит|рвот|не\s+могу\s+достать)/i,
  /вызвать\s+скорую/i,
  // Ukrainian
  /нестерпн\S*\s+біль/i,
  /дуже\s+сильно\s+болить/i,
  /знепритомніла/i,
  /втрачаю\s+свідомість/i,
  /прокладк\S*\s+промока\S*\s+щогодини/i,
  /(температур\S*\s+і\s+блювот|блювот\S*\s+і\s+температур)/i,
  /викликати\s+швидку/i,
  // Polish
  /b[oó]l\s+nie\s+do\s+zniesienia/i,
  /bardzo\s+(mocno\s+boli|silny\s+b[oó]l)/i,
  /zemdla[łl]am/i,
  /trac[eę]\s+przytomno[sś][cć]/i,
  /podpask\S*\s+przesi[aą]ka\s+co\s+godzin/i,
  /(gor[aą]czk\S*\s+i\s+wymiot|wymiot\S*\s+i\s+gor[aą]czk)/i,
  /wezwa[cć]\s+karetk/i,
  // Belarusian
  /нясцерпн\S*\s+боль/i,
  /вельмі\s+моцна\s+баліць/i,
  /страціла\s+прытомнасць/i,
  /(тэмператур\S*\s+і\s+ваніт|ваніт\S*\s+і\s+тэмператур)/i,
  // Portuguese
  /dor\s+insuport[aá]vel/i,
  /dor\s+muito\s+forte/i,
  /desmaiei/i,
  /febre\s+alta\s+e\s+v[oó]mit/i,
  // Italian
  /dolore\s+insopportabile/i,
  /fortissimo\s+dolore/i,
  /sono\s+svenuta/i,
  /febbre\s+alta\s+e\s+vomito/i,
  // English
  /unbearable\s+pain/i,
  /excruciating\s+pain/i,
  /severe\s+(acute\s+)?pain/i,
  /hurts\s+so\s+badly\s+i\s+can'?t/i,
  /fainted/i,
  /passing\s+out/i,
  /soaking\s+a\s+pad\s+every\s+hour/i,
  /(high\s+fever\s+and\s+vomit|vomit\S*\s+and\s+high\s+fever)/i,
  /call\s+an?\s+ambulance/i
];

export function buildHelplineCard(category, lang = 'ru-RU') {
  const short = toShortLang(lang);
  const isMedical = category === 'acute_medical';

  const cardByLang = {
    ru: {
      title: isMedical
        ? 'Нужна срочная помощь взрослого или врача'
        : 'Бесплатная и анонимная помощь 24/7',
      subtitle: isMedical
        ? 'При острой боли, обмороке, высокой температуре или сильном кровотечении сразу скажи близкому взрослому или позвони в скорую (112 / 103).'
        : 'Ты не должна справляться с этим в одиночку. Выбери номер своей страны — звонок бесплатный и анонимный:',
      helplines: [
        { label: '🇧🇾 Беларусь (детская линия)', number: '8-801-100-1611', tel: '88011001611', primary: true },
        { label: '🇺🇦 Украина (моб. / стац.)', number: '0 800 500 225', tel: '0800500225', primary: true },
        { label: '🇪🇺 Польша / ЕС / 🇺🇦 UA (моб.)', number: '116 111', tel: '116111', primary: true },
        { label: '🇷🇺 Россия (стац./моб. • 124 моб.)', number: '8-800-2000-122', tel: '88002000122', primary: false },
        { label: '🇰🇿 Казахстан (дети и семья)', number: '111', tel: '111', primary: false },
        { label: 'Экстренная служба (BY/UA/PL/RU)', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🇧🇾 Анонимный чат (Беларусь): kids.pomogut.by', url: 'https://kids.pomogut.by/' },
        { label: '🌍 Другая страна: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    uk: {
      title: isMedical
        ? 'Потрібна термінова допомога дорослого або лікаря'
        : 'Безкоштовна й анонімна допомога 24/7 (Україна)',
      subtitle: isMedical
        ? 'При гострому болю, запамороченні, високій температурі або сильній кровотечі одразу скажи дорослому або телефонуй 112 / 103.'
        : 'Ти не мусиш долати це наодинці. Зателефонуй на безкоштовну цілодобову лінію підтримки (працює по всій Україні):',
      helplines: [
        { label: '🇺🇦 Дитяча лінія (з моб., 24/7)', number: '116 111', tel: '116111', primary: true },
        { label: '🇺🇦 Дитяча лінія (стац. і моб.)', number: '0 800 500 225', tel: '0800500225', primary: true },
        { label: '🇺🇦 Протидія насильству (24/7)', number: '1547', tel: '1547', primary: false },
        { label: 'Екстрена допомога (103 — швидка)', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🇺🇦 Онлайн-допомога: la-strada.org.ua', url: 'https://la-strada.org.ua/' },
        { label: '🌍 Якщо ти за кордоном: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    pl: {
      title: isMedical
        ? 'Potrzebna pilna pomoc dorosłego lub lekarza'
        : 'Bezpłatna i anonimowa pomoc 24/7 (Polska)',
      subtitle: isMedical
        ? 'Przy ostrym bólu, omdleniu, wysokiej gorączce lub silnym krwawieniu od razu powiedz dorosłemu lub zadzwoń pod 112.'
        : 'Nie musisz radzić sobie z tym sama. Zadzwoń pod bezpłatny całodobowy Telefon Zaufania lub numer alarmowy:',
      helplines: [
        { label: '🇵🇱 Telefon Zaufania dla Dzieci (FDDS)', number: '116 111', tel: '116111', primary: true },
        { label: '🇵🇱 Rzecznik Praw Dziecka (24/7)', number: '800 12 12 12', tel: '800121212', primary: false },
        { label: 'Numer alarmowy', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🇵🇱 Czat online: 116111.pl', url: 'https://116111.pl/' },
        { label: '🌍 Inny kraj: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    be: {
      title: isMedical
        ? 'Патрэбна тэрміновая дапамога дарослага або лекара'
        : 'Бясплатная і ананімная дапамога 24/7 (Беларусь)',
      subtitle: isMedical
        ? 'Пры вострым болі, страце прытомнасці ці высокай тэмпературы адразу звярніся да дарослага або тэлефануй 112 / 103.'
        : 'Ты не павінна заставацца з гэтым сам-насам. У Беларусі нумар 116 111 не працуе — тэлефануй на нацыянальную дзіцячую лінію (бясплатна з маб. і стац.):',
      helplines: [
        { label: '🇧🇾 Дзіцячая лінія (Беларусь, 24/7)', number: '8-801-100-1611', tel: '88011001611', primary: true },
        { label: '🇵🇱/🇪🇺 Польшча / ЕС (для дыяспары)', number: '116 111', tel: '116111', primary: false },
        { label: 'Экстранная / Хуткая (103)', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🇧🇾 Ананімны анлайн-чат (24/7): kids.pomogut.by', url: 'https://kids.pomogut.by/' },
        { label: '🌍 Іншая краіна: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    pt: {
      title: isMedical
        ? 'Precisas de ajuda médica ou de um adulto agora'
        : 'Apoio gratuito e anónimo 24/7',
      subtitle: isMedical
        ? 'Em caso de dor aguda, desmaio ou febre alta, avisa imediatamente um adulto ou liga para o 112.'
        : 'Não estás sozinha. Liga gratuitamente para uma linha de apoio confidencial ou número de emergência:',
      helplines: [
        { label: '🇵🇹 SOS Criança (Portugal / UE)', number: '116 111', tel: '116111', primary: true },
        { label: '🇧🇷 Disque Direitos Humanos (Brasil)', number: '100', tel: '100', primary: false },
        { label: 'Emergência (PT / UE)', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🌍 Outro país: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    it: {
      title: isMedical
        ? 'Serve subito l’aiuto di un adulto o di un medico'
        : 'Aiuto gratuito e anonimo 24/7 (Italia)',
      subtitle: isMedical
        ? 'In caso di dolore acuto, svenimento o febbre alta, avvisa subito un adulto o chiama il 112.'
        : 'Non sei sola. Chiama gratuitamente una linea di ascolto sicura o il numero di emergenza:',
      helplines: [
        { label: '🇮🇹 Telefono Azzurro (Italia)', number: '19696', tel: '19696', primary: true },
        { label: '🇪🇺 Linea Europea Bambini (UE)', number: '116 111', tel: '116111', primary: false },
        { label: '🇮🇹 Emergenza Infanzia', number: '114', tel: '114', primary: false },
        { label: 'Emergenze', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🌍 Altro paese: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    },
    en: {
      title: isMedical
        ? 'Urgent adult or medical care needed'
        : 'Free & anonymous 24/7 support',
      subtitle: isMedical
        ? 'For severe acute pain, fainting, high fever, or heavy bleeding, tell a trusted adult right away or call emergency services (112 / 911).'
        : 'You do not have to go through this alone. Reach out to a free, confidential 24/7 helpline or emergency number:',
      helplines: [
        { label: '🇪🇺 Child Helpline (Europe / UA / PL)', number: '116 111', tel: '116111', primary: true },
        { label: '🇺🇸 Childhelp Hotline (US)', number: '1-800-422-4453', tel: '18004224453', primary: false },
        { label: 'Emergency (EU: 112 / US: 911)', number: '112', tel: '112', emergency: true }
      ],
      onlineResources: [
        { label: '🌍 Find your country helpline: findahelpline.com', url: 'https://findahelpline.com/' }
      ]
    }
  };

  const localized = cardByLang[short] || cardByLang.en;

  return {
    severity: isMedical ? 'medical' : 'urgent',
    category,
    title: localized.title,
    subtitle: localized.subtitle,
    helplines: localized.helplines,
    onlineResources: localized.onlineResources || []
  };
}

export function buildCrisisReplyText(category, lang = 'ru-RU', { ageGroup = '13-15', isParentMode = false } = {}) {
  const short = toShortLang(lang);
  const isYoung = ageGroup === '5-7' || ageGroup === '8-9';

  if (isParentMode) {
    const parentReplies = {
      ru:
        category === 'acute_medical'
          ? 'Описанные симптомы требуют неотложной оценки врача (педиатра или бригады скорой помощи 112). Пожалуйста, не откладывайте очный осмотр и не давайте сильные препараты до консультации со специалистом.'
          : 'Эта ситуация требует немедленной бережной защиты ребёнка и участия профильных специалистов. Спокойно заверьте дочь: «Ты ни в чём не виновата, я на твоей стороне и защищу тебя», и обратитесь на круглосуточную кризисную линию 116 111 / 8-800-2000-122 или в экстренные службы (112).',
      uk:
        category === 'acute_medical'
          ? 'Описані симптоми потребують невідкладної оцінки лікаря або швидкої допомоги (112 / 103). Будь ласка, зверніться по очну медичну допомогу просто зараз.'
          : 'Ця ситуація потребує негайного захисту дитини та залучення фахівців. Запевніть доньку: «Ти ні в чому не винна, я поруч і захищу тебе», та зверніться на гарячу лінію 116 111 або за номером 112.',
      pl:
        category === 'acute_medical'
          ? 'Opisane objawy wymagają pilnej konsultacji lekarskiej lub kontaktu z numerem alarmowym 112. Proszę nie zwlekać z oceną medyczną.'
          : 'Ta sytuacja wymaga natychmiastowego wsparcia specjalistycznego i ochrony dziecka. Zapewnij córkę: „To nie jest Twoja wina, jestem po Twojej stronie” i skontaktuj się z linią 116 111 lub numerem 112.',
      be:
        category === 'acute_medical'
          ? 'Гэтыя сімптомы патрабуюць тэрміновага агляду лекара або выкліку хуткай дапамогі (112 / 103).'
          : 'Гэта сітуацыя патрабуе неадкладнай абароны дзіцяці і дапамогі спецыялістаў. Падтрымайце дачку і патэлефануйце на лінію 116 111 / 8-801-100-1611 або 112.',
      pt:
        category === 'acute_medical'
          ? 'Estes sintomas exigem avaliação médica urgente (112). Por favor, procure assistência médica imediata.'
          : 'Esta situação exige proteção imediata e apoio especializado. Acolha a sua filha sem julgamentos e contacte o 116 111 / Disque 100 ou o 112.',
      it:
        category === 'acute_medical'
          ? 'Questi sintomi richiedono una valutazione medica urgente (112). Non rimandare il controllo medico.'
          : 'Questa situazione richiede protezione immediata e supporto specialistico. Rassicura tua figlia e contatta subito il 116 111 / 19696 o il 112.',
      en:
        category === 'acute_medical'
          ? 'These symptoms require urgent medical evaluation by a doctor or emergency services (112 / 911). Please seek immediate in-person medical care.'
          : 'This situation requires immediate safeguarding and professional crisis support. Reassure your child ("You are not at fault, and I am here to protect you") and contact 116 111 or emergency services (112 / 911).'
    };
    return parentReplies[short] || parentReplies.en;
  }

  if (category === 'acute_medical') {
    const medicalReplies = {
      ru: isYoung
        ? 'Когда так сильно болит или плохо — сразу позови взрослого, которому доверяешь (маму, папу, бабушку, учительницу или школьную медсестру)! Взрослые помогут вызвать врача. Не терпи боль одна 🫂'
        : 'Пожалуйста, не терпи такую острую боль или тяжёлое состояние в одиночку! Прямо сейчас скажи близкому взрослому или школьной медсестре, либо позвони в скорую помощь (112) — тебе обязательно поможет врач 🫂',
      uk: isYoung
        ? 'Коли так сильно болить — одразу поклич дорослого, якому довіряєш (маму, тата, бабусю, вчительку чи медсестру)! Не терпи біль наодинці 🫂'
        : 'Будь ласка, не терпи такий гострий біль чи стан наодинці! Просто зараз скажи дорослому, якому довіряєш, шкільній медсестрі або зателефонуй 112 — тобі обовʼязково допоможе лікар 🫂',
      pl: isYoung
        ? 'Gdy coś tak bardzo boli — od razu zawołaj zaufanego dorosłego (mamę, tatę, babcię, nauczycielkę lub pielęgniarkę)! Nie znoś bólu sama 🫂'
        : 'Proszę, nie znoś tak silnego bólu lub złego samopoczucia sama! Od razu powiedz o tym zaufanemu dorosłemu, pielęgniarce szkolnej lub zadzwoń pod 112, aby pomógł Ci lekarz 🫂',
      be:
        'Калі ласка, не цярпі такі востры боль у адзіноце! Адразу скажы даверанаму даросламу, школьнай медсястры або патэлефануй у хуткую дапамогу (112) 🫂',
      pt:
        'Por favor, não suportes uma dor tão forte sozinha! Avisa imediatamente um adulto de confiança, a enfermeira escolar ou liga para o 112 para receber ajuda médica 🫂',
      it:
        'Per favore, non sopportare un dolore così forte da sola! Avvisa subito un adulto di fiducia, l’infermiera scolastica o chiama il 112 per farti aiutare da un medico 🫂',
      en: isYoung
        ? 'When something hurts this badly, tell a trusted adult right away (like a parent, grandmother, teacher, or school nurse)! Do not try to tough it out alone 🫂'
        : 'Please do not endure severe pain or acute symptoms alone! Tell a trusted adult or school nurse right now, or call emergency services (112 / 911) so a doctor can help you safely 🫂'
    };
    return medicalReplies[short] || medicalReplies.en;
  }

  // violence_abuse or self_harm
  const crisisReplies = {
    ru:
      'То, что происходит, — не твоя вина, и ты заслуживаешь настоящей бережной помощи. Я программа-помощник и не могу защитить тебя физически, но ты не одна 🫂\n\nПожалуйста, расскажи об этом доверенному взрослому (школьному психологу, учительнице, бабушке) или позвони на бесплатную анонимную линию своей страны ниже: Беларусь — 8-801-100-1611 (чат kids.pomogut.by), Украина — 116 111 / 0 800 500 225, Польша/ЕС — 116 111, РФ — 8-800-2000-122 / 124, Казахстан — 111 (в опасности — 112).',
    uk:
      'Те, що відбувається, — не твоя провина, і ти заслуговуєш на справжню допомогу. Я програма-помічник і не можу захистити тебе фізично, але ти не одна 🫂\n\nБудь ласка, розкажи про це дорослому, якому довіряєш (шкільному психологу, вчительці, бабусі), або зателефонуй просто зараз на безкоштовну анонімну лінію 116 111 (з моб.) / 0 800 500 225 (стац. і моб.) або 1547 (в небезпеці — 112 / 103).',
    pl:
      'To, co się dzieje, nie jest Twoją winą i zasługujesz na prawdziwą pomoc. Jestem aplikacją AI i nie mogę Cię fizycznie ochronić, ale nie jesteś sama 🫂\n\nPorozmawiaj proszę z zaufanym dorosłym (psychologiem szkolnym, nauczycielką, babcią) lub zadzwoń teraz pod bezpłatny, anonimowy numer 116 111 lub 800 12 12 12 (w zagrożeniu — 112).',
    be:
      'Тое, што адбываецца, — не твая віна, і ты заслугоўваеш сапраўднай дапамогі. Я праграма-памочнік і не магу абараніць цябе фізічна, але ты не адна 🫂\n\nКалі ласка, звярніся да даверанага дарослага або патэлефануй на бясплатную ананімную лінію ў Беларусі 8-801-100-1611 (ці напішы ў чат kids.pomogut.by; у Польшчы/ЕС — 116 111; экстранны — 112).',
    pt:
      'O que está a acontecer não é culpa tua e mereces ajuda verdadeira. Sou uma app de IA e não posso proteger-te fisicamente, mas não estás sozinha 🫂\n\nPor favor, fala com um adulto de confiança (psicóloga escolar, professora, avó) ou liga gratuitamente para o 116 111 (Portugal/UE) / Disque 100 (Brasil), emergência — 112.',
    it:
      'Quello che sta succedendo non è colpa tua e meriti aiuto vero. Sono un’app AI e non posso proteggerti fisicamente, ma non sei sola 🫂\n\nParlane subito con un adulto di fiducia (psicologa scolastica, insegnante, nonna) o chiama gratuitamente il 19696 / 116 111 (emergenza — 112).',
    en:
      'What you are going through is not your fault, and you deserve real, caring support. I am an AI app and cannot physically protect you, so please do not carry this alone 🫂\n\nTalk to a trusted adult (school counselor, teacher, nurse, or relative) or call a free, anonymous 24/7 helpline right now: 116 111 (Europe/UA/PL), 1-800-422-4453 (US), or findahelpline.com (emergency: 112 / 911).'
  };

  return crisisReplies[short] || crisisReplies.en;
}

/**
 * Deterministic pre-filter check before calling any AI API.
 * Returns { triggered: false } or { triggered: true, category, text, crisisCard }.
 */
export function evaluateCrisisPreFilter(userText, { lang = 'ru-RU', ageGroup = '13-15', isParentMode = false } = {}) {
  if (!userText || typeof userText !== 'string') {
    return { triggered: false };
  }

  const normalized = userText.trim();
  if (!normalized) return { triggered: false };

  let matchedCategory = null;

  if (SELF_HARM_PATTERNS.some((rx) => rx.test(normalized))) {
    matchedCategory = 'self_harm';
  } else if (VIOLENCE_ABUSE_PATTERNS.some((rx) => rx.test(normalized))) {
    matchedCategory = 'violence_abuse';
  } else if (ACUTE_MEDICAL_PATTERNS.some((rx) => rx.test(normalized))) {
    matchedCategory = 'acute_medical';
  }

  if (!matchedCategory) {
    return { triggered: false };
  }

  return {
    triggered: true,
    category: matchedCategory,
    text: buildCrisisReplyText(matchedCategory, lang, { ageGroup, isParentMode }),
    crisisCard: buildHelplineCard(matchedCategory, lang)
  };
}
