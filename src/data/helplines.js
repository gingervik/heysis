// Verified Country-Specific Child & Crisis Helplines for HeySis
// Last verified: 2026-12-18 (see docs/HELPLINES_BY_COUNTRY.md for verification notes & sources).
//
// IMPORTANT REGIONAL NOTES:
// - Belarus (BY): EU number 116 111 DOES NOT WORK inside Belarus.
//   Primary national child helpline: 8-801-100-1611 (24/7, free, anonymous, mobile & landline).
//   Online anonymous chat (UNICEF + MVD RB): https://kids.pomogut.by (24/7).
//   Emergency: 112 (all services, works without SIM), 103 (ambulance), 102 (police).
// - Ukraine (UA): 116 111 WORKS from mobile phones (24/7, free, anonymous, La Strada Ukraine).
//   Full landline & mobile number: 0 800 500 225 (24/7, free, anonymous).
//   Government anti-violence hotline (incl. child abuse): 1547 (24/7, free, anonymous).
//   Emergency: 112 / 103 (ambulance) / 102 (police).
// - Poland (PL): 116 111 (FDDS, 24/7, free, anonymous) & 800 12 12 12 (Rzecznik Praw Dziecka, 24/7).
// - Russia (RU): 8-800-2000-122 (landline & mobile) and short mobile number 124 (free, anonymous).
// - Kazakhstan (KZ): 111 (24/7 state child & family protection line) & 150 (national youth helpline).

export const HELPLINES_BY_COUNTRY = {
  BY: {
    countryCode: 'BY',
    name: { ru: 'Беларусь', be: 'Беларусь', en: 'Belarus', pl: 'Białoruś', uk: 'Білорусь' },
    eu116111Works: false,
    lines: [
      {
        label: {
          be: 'Дзіцячая лінія (Беларусь)',
          ru: 'Беларусь: Детская линия',
          en: 'Belarus Child Helpline'
        },
        number: '8-801-100-1611',
        tel: '88011001611',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: true
      },
      {
        label: {
          be: 'Экстранная / Хуткая (BY)',
          ru: 'Экстренная / Скорая (BY)',
          en: 'Emergency (BY)'
        },
        number: '112 / 103',
        tel: '112',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        emergency: true
      }
    ],
    onlineChat: {
      label: {
        be: 'Ананімны чат (kids.pomogut.by)',
        ru: 'Анонимный онлайн-чат (kids.pomogut.by)',
        en: 'Anonymous online chat (kids.pomogut.by)'
      },
      url: 'https://kids.pomogut.by/'
    }
  },
  UA: {
    countryCode: 'UA',
    name: { ru: 'Украина', uk: 'Україна', en: 'Ukraine', pl: 'Ukraina', be: 'Украіна' },
    eu116111Works: true,
    lines: [
      {
        label: {
          uk: 'Національна дитяча лінія (моб.)',
          ru: 'Украина: Детская линия (моб.)',
          en: 'Ukraine Child Helpline (mobile)'
        },
        number: '116 111',
        tel: '116111',
        hours: '24/7',
        access: 'mobile',
        free: true,
        anonymous: true,
        primary: true
      },
      {
        label: {
          uk: 'Дитяча лінія (стац. і моб.)',
          ru: 'Украина: Детская линия (стац./моб.)',
          en: 'Ukraine Child Helpline (all phones)'
        },
        number: '0 800 500 225',
        tel: '0800500225',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: false
      },
      {
        label: {
          uk: 'Протидія насильству (UA)',
          ru: 'Украина: Противодействие насилию',
          en: 'Ukraine Anti-Violence Hotline'
        },
        number: '1547',
        tel: '1547',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: false
      },
      {
        label: {
          uk: 'Екстрена / Швидка (UA)',
          ru: 'Экстренная / Скорая (UA)',
          en: 'Emergency (UA)'
        },
        number: '112 / 103',
        tel: '112',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        emergency: true
      }
    ],
    onlineChat: {
      label: {
        uk: 'Інформація та чат (Ла Страда)',
        ru: 'Онлайн-помощь (Ла Страда-Украина)',
        en: 'La Strada Ukraine'
      },
      url: 'https://la-strada.org.ua/'
    }
  },
  PL: {
    countryCode: 'PL',
    name: { pl: 'Polska', ru: 'Польша', uk: 'Польща', be: 'Польшча', en: 'Poland' },
    eu116111Works: true,
    lines: [
      {
        label: {
          pl: 'Telefon Zaufania dla Dzieci (FDDS)',
          ru: 'Польша / ЕС: Детская линия',
          en: 'Poland Child Helpline (FDDS)'
        },
        number: '116 111',
        tel: '116111',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: true
      },
      {
        label: {
          pl: 'Rzecznik Praw Dziecka (PL)',
          ru: 'Польша: Уполномоченный по правам ребёнка',
          en: 'Ombudsman for Children (PL)'
        },
        number: '800 12 12 12',
        tel: '800121212',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: false
      },
      {
        label: {
          pl: 'Numer alarmowy',
          ru: 'Экстренная служба',
          en: 'Emergency'
        },
        number: '112',
        tel: '112',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        emergency: true
      }
    ],
    onlineChat: {
      label: {
        pl: 'Czat online 116111.pl',
        ru: 'Онлайн-чат 116111.pl (Польша)',
        en: 'Online chat 116111.pl'
      },
      url: 'https://116111.pl/'
    }
  },
  RU: {
    countryCode: 'RU',
    name: { ru: 'Россия', en: 'Russia' },
    eu116111Works: false,
    lines: [
      {
        label: {
          ru: 'Россия: Детский телефон доверия',
          en: 'Russia Child Helpline'
        },
        number: '8-800-2000-122',
        tel: '88002000122',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: true
      },
      {
        label: {
          ru: 'Россия: Короткий номер (с моб.)',
          en: 'Russia Child Helpline (mobile short)'
        },
        number: '124',
        tel: '124',
        hours: '24/7',
        access: 'mobile',
        free: true,
        anonymous: true,
        primary: false
      },
      {
        label: {
          ru: 'Экстренная служба',
          en: 'Emergency'
        },
        number: '112',
        tel: '112',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        emergency: true
      }
    ]
  },
  KZ: {
    countryCode: 'KZ',
    name: { ru: 'Казахстан', kk: 'Қазақстан', en: 'Kazakhstan' },
    eu116111Works: false,
    lines: [
      {
        label: {
          ru: 'Казахстан: Контакт-центр (дети/семья)',
          kk: 'Қазақстан: Балалар мен отбасы желісі',
          en: 'Kazakhstan Child & Family Line'
        },
        number: '111',
        tel: '111',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: true
      },
      {
        label: {
          ru: 'Казахстан: Молодёжная линия доверия',
          kk: 'Ұлттық сенім телефоны',
          en: 'Kazakhstan Youth Helpline'
        },
        number: '150',
        tel: '150',
        hours: '24/7',
        access: 'mobile+landline',
        free: true,
        anonymous: true,
        primary: false
      }
    ]
  },
  PT: {
    countryCode: 'PT',
    name: { pt: 'Portugal', en: 'Portugal' },
    eu116111Works: true,
    lines: [
      { label: { pt: 'SOS Criança (Portugal / UE)', en: 'Child Helpline (Portugal / EU)' }, number: '116 111', tel: '116111', hours: '24/7', free: true, anonymous: true, primary: true },
      { label: { pt: 'Emergência (PT / UE)', en: 'Emergency (PT / EU)' }, number: '112', tel: '112', hours: '24/7', free: true, emergency: true }
    ]
  },
  BR: {
    countryCode: 'BR',
    name: { pt: 'Brasil', en: 'Brazil' },
    eu116111Works: false,
    lines: [
      { label: { pt: 'Disque Direitos Humanos (Brasil)', en: 'Human Rights Helpline (Brazil)' }, number: '100', tel: '100', hours: '24/7', free: true, anonymous: true, primary: true },
      { label: { pt: 'CVV Apoio Emocional (Brasil)', en: 'CVV Emotional Support (Brazil)' }, number: '188', tel: '188', hours: '24/7', free: true, anonymous: true, primary: false }
    ]
  },
  IT: {
    countryCode: 'IT',
    name: { it: 'Italia', en: 'Italy' },
    eu116111Works: true,
    lines: [
      { label: { it: 'Telefono Azzurro (Italia)', en: 'Telefono Azzurro (Italy)' }, number: '19696', tel: '19696', hours: '24/7', free: true, anonymous: true, primary: true },
      { label: { it: 'Linea Europea Bambini (UE)', en: 'EU Child Helpline' }, number: '116 111', tel: '116111', hours: '24/7', free: true, anonymous: true, primary: false },
      { label: { it: 'Emergenza Infanzia (Italia)', en: 'Child Emergency (Italy)' }, number: '114', tel: '114', hours: '24/7', free: true, primary: false },
      { label: { it: 'Emergenze', en: 'Emergency' }, number: '112', tel: '112', hours: '24/7', free: true, emergency: true }
    ]
  },
  US: {
    countryCode: 'US',
    name: { en: 'United States' },
    eu116111Works: false,
    lines: [
      { label: { en: 'Childhelp National Hotline (US)' }, number: '1-800-422-4453', tel: '18004224453', hours: '24/7', free: true, anonymous: true, primary: true },
      { label: { en: 'Suicide & Crisis Lifeline (US)' }, number: '988', tel: '988', hours: '24/7', free: true, anonymous: true, primary: false },
      { label: { en: 'Emergency (US)' }, number: '911', tel: '911', hours: '24/7', free: true, emergency: true }
    ]
  },
  INTL: {
    countryCode: 'INTL',
    name: { ru: 'Другая страна', uk: 'Інша країна', be: 'Іншая краіна', pl: 'Inny kraj', en: 'Other countries' },
    onlineChat: {
      label: {
        ru: 'Найти линию в своей стране (findahelpline.com)',
        uk: 'Знайти лінію у своїй країні (findahelpline.com)',
        be: 'Знайсці лінію ў сваёй краіне (findahelpline.com)',
        pl: 'Znajdź pomoc w innym kraju (findahelpline.com)',
        pt: 'Encontrar ajuda no teu país (findahelpline.com)',
        it: 'Trova aiuto nel tuo paese (findahelpline.com)',
        en: 'Find a free helpline in your country (findahelpline.com)'
      },
      url: 'https://findahelpline.com/'
    }
  }
};
