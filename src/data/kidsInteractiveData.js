/**
 * Interactive data for younger girls (5-7 & 8-9) — and Calm Bubble for all ages.
 * 7 languages: ru, uk, pl, be, pt, it, en
 * Grounded in Council of Europe "The Underwear Rule" & WHO/UNICEF child wellbeing guidance.
 */

export const CALM_EMOTIONS = [
  {
    id: 'angry',
    emoji: '😠',
    color: 'from-rose-50 to-orange-50 border-rose-200 text-rose-900',
    activeRing: 'ring-2 ring-rose-400 bg-rose-100/80',
    label: {
      ru: 'Злюсь',
      uk: 'Злюся',
      pl: 'Złoszczę się',
      be: 'Злуюся',
      pt: 'Com raiva',
      it: 'Arrabbiata',
      en: 'Angry'
    },
    comfort: {
      ru: 'Злиться — это нормально. Давай выдохнем жар, как дракончик, и телу станет легче.',
      uk: 'Злитися — це нормально. Давай видихнемо жар, як дракончик, і тілу стане легше.',
      pl: 'Złość jest w porządku. Wypuśćmy gorące powietrze jak mały smok — ciało się rozluźni.',
      be: 'Злавацца — гэта нармальна. Давай выдыхнем жар, як цмочак, і целу стане лягчэй.',
      pt: 'Sentir raiva é normal. Vamos soprar o calor para fora bem devagar para o corpo relaxar.',
      it: 'Arrabbiarsi è normale. Soffiamo fuori il calore piano piano così il corpo si rilassa.',
      en: 'Feeling angry is okay. Let’s breathe out the heat slowly like a little dragon so your body softens.'
    }
  },
  {
    id: 'scared',
    emoji: '😰',
    color: 'from-lavender-50 to-indigo-50 border-lavender-200 text-lavender-900',
    activeRing: 'ring-2 ring-lavender-400 bg-lavender-100/80',
    label: {
      ru: 'Страшно',
      uk: 'Страшно',
      pl: 'Boję się',
      be: 'Страшна',
      pt: 'Com medo',
      it: 'Spaventata',
      en: 'Scared'
    },
    comfort: {
      ru: 'Сейчас ты в безопасности. Почувствуй, как ноги стоят на полу, и сделай мягкий вдох.',
      uk: 'Зараз ти в безпеці. Відчуй, як ноги стоять на підлозі, і зроби м’який вдих.',
      pl: 'Teraz jesteś bezpieczna. Poczuj stopy na podłodze i weź spokojny, miękki wdech.',
      be: 'Зараз ты ў бяспецы. Адчуй, як ногі стаяць на падлозе, і зрабі мяккі ўдых.',
      pt: 'Agora estás em segurança. Sente os pés no chão e faz uma respiração suave.',
      it: 'Ora sei al sicuro. Senti i piedi ben appoggiati a terra e fai un respiro morbido.',
      en: 'You are safe right now. Feel your feet on the floor and take a soft, slow breath.'
    }
  },
  {
    id: 'sad',
    emoji: '😢',
    color: 'from-sky-50 to-mint-50 border-sky-200 text-sky-900',
    activeRing: 'ring-2 ring-sky-400 bg-sky-100/80',
    label: {
      ru: 'Грустно',
      uk: 'Сумно',
      pl: 'Smutno mi',
      be: 'Сумна',
      pt: 'Triste',
      it: 'Triste',
      en: 'Sad'
    },
    comfort: {
      ru: 'Плакать и грустить можно. Обними себя за плечи и подыши вместе с пузырём.',
      uk: 'Плакати й сумувати можна. Обійми себе за плечі й подихай разом із бульбашкою.',
      pl: 'Można płakać i być smutną. Przytul się mocno za ramiona i pooddychaj z bańką.',
      be: 'Плакаць і сумаваць можна. Абдымі сябе за плечы і падыхай разам з бурбалкай.',
      pt: 'Não faz mal chorar ou ficar triste. Dá um abraço a ti mesma e respira com a bolha.',
      it: 'Piangere ed essere tristi va bene. Abbracciati le spalle e respira insieme alla bolla.',
      en: 'It is okay to cry and feel sad. Give yourself a gentle hug and breathe with the bubble.'
    }
  },
  {
    id: 'overwhelmed',
    emoji: '😵‍💫',
    color: 'from-peach-50 to-amber-50 border-peach-200 text-amber-950',
    activeRing: 'ring-2 ring-amber-400 bg-amber-100/80',
    label: {
      ru: 'Всё бесит / шумно',
      uk: 'Забагато всього',
      pl: 'Za dużo wszystkiego',
      be: 'Зашмат усяго',
      pt: 'Sobrecarregada',
      it: 'Troppo confusa',
      en: 'Overwhelmed'
    },
    comfort: {
      ru: 'Давай поставим мир на паузу на одну минуту. Три спокойных вдоха — и мысли улягутся.',
      uk: 'Давай поставимо світ на паузу на одну хвилину. Три спокійні вдихи — і думки вляжуться.',
      pl: 'Zatrzymajmy świat na minutę. Trzy spokojne oddechy pomogą ułożyć myśli.',
      be: 'Давай паставім свет на паўзу на адну хвіліну. Тры спакойныя ўдыхі — і думкі супакояцца.',
      pt: 'Vamos pôr o mundo em pausa por um minuto. Três respirações calmas acalmam a mente.',
      it: 'Mettiamo il mondo in pausa per un minuto. Tre respiri calmi rimetteranno ordine.',
      en: 'Let’s pause the world for one minute. Three slow breaths will help your thoughts settle.'
    }
  }
];

export const BOUNDARY_SCENARIOS = [
  {
    id: 'tickle-relative',
    emoji: '🤗',
    badge: {
      ru: 'Личные границы',
      uk: 'Особисті кордони',
      pl: 'Granice osobiste',
      be: 'Асабістыя межы',
      pt: 'Limites pessoais',
      it: 'Confini personali',
      en: 'Personal boundaries'
    },
    situation: {
      ru: 'Тётя или знакомый взрослый хочет тебя крепко обнять и пощекотать, а тебе сейчас совсем не хочется.',
      uk: 'Тітка або знайомий дорослий хоче тебе міцно обійняти й полоскотати, а тобі зараз зовсім не хочеться.',
      pl: 'Ciocia lub znajomy dorosły chce Cię mocno przytulić i połaskotać, a Ty wcale nie masz na to ochoty.',
      be: 'Цётка або знаёмы дарослы хоча цябе моцна абняць і паказытаць, а табе зусім не хочацца.',
      pt: 'Uma tia ou adulto conhecido quer abraçar-te e fazer cócegas, mas tu não te sentes confortável agora.',
      it: 'Una zia o un adulto conosciuto vuole abbracciarti forte e farti il solletico, ma tu non hai voglia.',
      en: 'An aunt or family friend wants to give you a big hug and tickle you, and you really don’t feel like it.'
    },
    options: [
      {
        isCorrect: false,
        text: {
          ru: 'Потерпеть, чтобы никого не обидеть',
          uk: 'Потерпіти, щоб нікого не образити',
          pl: 'Wytrzymać, żeby nikomu nie było przykro',
          be: 'Пацярпець, каб нікога не пакрыўдзіць',
          pt: 'Aguentar para não deixar ninguém triste',
          it: 'Sopportare per non offendere nessuno',
          en: 'Put up with it so nobody feels hurt'
        }
      },
      {
        isCorrect: true,
        text: {
          ru: 'Сказать: «Я не хочу обниматься, давай лучше пять!»',
          uk: 'Сказати: «Я не хочу обійматися, давай краще п’ять!»',
          pl: 'Powiedzieć: „Nie chcę się teraz przytulać, przybijmy piątkę!”',
          be: 'Сказаць: «Я не хачу абдымацца, давай лепш пяць!»',
          pt: 'Dizer: “Agora não quero abraço, podemos dar um toca aqui!”',
          it: 'Dire: “Adesso non voglio abbracci, diamoci il cinque!”',
          en: 'Say: “I don’t want a hug right now, let’s high-five instead!”'
        }
      }
    ],
    bravePhrase: {
      ru: '«Стоп, мне не хочется обниматься. Давай лучше пять!»',
      uk: '«Стоп, мені не хочеться обійматися. Давай краще п’ять!»',
      pl: '„Stop, nie chcę się przytulać. Przybijmy piątkę!”',
      be: '«Стоп, мне не хочацца абдымацца. Давай лепш пяць!»',
      pt: '“Para, não quero abraço agora. Vamos dar um toca aqui!”',
      it: '“Stop, non voglio abbracci adesso. Diamoci il cinque!”',
      en: '“Stop, I don’t want a hug right now. Let’s high-five!”'
    },
    feedback: {
      ru: 'Точно! Твоё тело принадлежит только тебе. Вежливость никогда не требует терпеть неприятные прикосновения.',
      uk: 'Точно! Твоє тіло належить лише тобі. Ввічливість ніколи не вимагає терпіти неприємні дотики.',
      pl: 'Brawo! Twoje ciało należy tylko do Ciebie. Grzeczność nigdy nie wymaga znoszenia niechcianego dotyku.',
      be: 'Дакладна! Тваё цела належыць толькі табе. Ветлівасць ніколі не патрабуе цярпець непрыемныя дотыкі.',
      pt: 'Exato! O teu corpo é só teu. Ser educada nunca significa aguentar toques que não queres.',
      it: 'Esatto! Il tuo corpo appartiene solo a te. Essere gentili non significa mai sopportare contatti indesiderati.',
      en: 'Spot on! Your body belongs to you. Being polite never means putting up with touches you don’t want.'
    }
  },
  {
    id: 'birthday-secret',
    emoji: '🎁',
    badge: {
      ru: 'Хороший или плохой секрет?',
      uk: 'Хороший чи поганий секрет?',
      pl: 'Dobra czy zła tajemnica?',
      be: 'Добры ці дрэнны сакрэт?',
      pt: 'Segredo bom ou mau?',
      it: 'Segreto buono o cattivo?',
      en: 'Good or bad secret?'
    },
    situation: {
      ru: 'Папа попросил не рассказывать маме до вечера, какой торт вы купили ей на день рождения.',
      uk: 'Тато попросив не розповідати мамі до вечора, який торт ви купили їй на день народження.',
      pl: 'Tata poprosił, żeby do wieczora nie mówić mamie, jaki tort kupiliście jej na urodziny.',
      be: 'Тата папрасіў не расказваць маме да вечара, які торт вы купілі ёй на дзень нараджэння.',
      pt: 'O pai pediu para não contares à mãe até à noite qual é o bolo de aniversário surpresa.',
      it: 'Papà ti ha chiesto di non dire alla mamma fino a stasera che torta avete comprato per il suo compleanno.',
      en: 'Dad asked you not to tell Mom until tonight what birthday cake you bought for her surprise.'
    },
    options: [
      {
        isCorrect: true,
        text: {
          ru: 'Хороший секрет — это весёлый сюрприз, который скоро откроется!',
          uk: 'Хороший секрет — це веселий сюрприз, який скоро відкриється!',
          pl: 'Dobra tajemnica — to miła niespodzianka, która zaraz się skończy!',
          be: 'Добры сакрэт — гэта вясёлы сюрпрыз, які хутка адкрыецца!',
          pt: 'Segredo bom — é uma surpresa feliz que acaba logo!',
          it: 'Segreto buono — è una sorpresa felice che finisce presto!',
          en: 'Good secret — it’s a happy surprise that ends soon!'
        }
      },
      {
        isCorrect: false,
        text: {
          ru: 'Плохой секрет — сюрпризы нельзя делать',
          uk: 'Поганий секрет — сюрпризи не можна робити',
          pl: 'Zła tajemnica — nie wolno robić niespodzianek',
          be: 'Дрэнны сакрэт — сюрпрызы нельга рабіць',
          pt: 'Segredo mau — nunca se pode fazer surpresas',
          it: 'Segreto cattivo — non si possono fare sorprese',
          en: 'Bad secret — surprises are never allowed'
        }
      }
    ],
    bravePhrase: {
      ru: 'Хороший секрет радует и скоро заканчивается. Плохой — пугает или стыдит.',
      uk: 'Хороший секрет радує і скоро закінчується. Поганий — лякає або соромить.',
      pl: 'Dobra tajemnica cieszy i szybko się kończy. Zła — straszy albo zawstydza.',
      be: 'Добры сакрэт радуе і хутка заканчваецца. Дрэнны — палохае або сароміць.',
      pt: 'Um segredo bom traz alegria e acaba rápido. Um mau assusta ou envergonha.',
      it: 'Un segreto buono fa sorridere e dura poco. Uno cattivo spaventa o mette a disagio.',
      en: 'A good secret feels happy and ends soon. A bad secret makes you feel scared or uneasy.'
    },
    feedback: {
      ru: 'Верно! Сюрприз на праздник — это хороший секрет: от него радостно, и о нём все узнают уже вечером.',
      uk: 'Вірно! Сюрприз на свято — це хороший секрет: від нього радісно, і про нього всі дізнаються вже ввечері.',
      pl: 'Zgadza się! Urodzinowa niespodzianka to dobra tajemnica — cieszy i wieczorem wszyscy się o niej dowiedzą.',
      be: 'Правільна! Сюрпрыз на свята — гэта добры сакрэт: ад яго радасна, і ўвечары ўсе пра яго даведаюцца.',
      pt: 'Certo! Uma surpresa de aniversário é um segredo bom — traz alegria e termina à noite.',
      it: 'Giusto! Una sorpresa di compleanno è un segreto buono: fa stare bene e finisce in serata.',
      en: 'Right! A birthday surprise is a good secret — it feels joyful and everyone finds out tonight.'
    }
  },
  {
    id: 'bad-secret-game',
    emoji: '🔒',
    badge: {
      ru: 'Правило белья',
      uk: 'Правило білизни',
      pl: 'Zasada bielizny',
      be: 'Правіла бялізны',
      pt: 'Regra da roupa interior',
      it: 'Regola della biancheria',
      en: 'The Underwear Rule'
    },
    situation: {
      ru: 'Кто-то предлагает сыграть в «тайную игру», просит снять одежду и говорит: «Только никому не рассказывай, иначе тебя поругают».',
      uk: 'Хтось пропонує зіграти в «таємну гру», просить зняти одяг і каже: «Тільки нікому не розповідай, інакше тебе посварять».',
      pl: 'Ktoś proponuje „tajną zabawę”, prosi o zdjęcie ubrania i mówi: „Nikomu nie mów, bo dostaniesz karę”.',
      be: 'Хтосьці прапануе згуляць у «таемную гульню», просіць зняць вопратку і кажа: «Нікому не расказвай, інакше цябе пасвараць».',
      pt: 'Alguém propõe um “jogo secreto”, pede para tirares a roupa e diz: “Não contes a ninguém senão vão zangar-se contigo”.',
      it: 'Qualcuno propone un “gioco segreto”, chiede di togliere i vestiti e dice: “Non dirlo a nessuno o ti sgrideranno”.',
      en: 'Someone suggests a “secret game”, asks you to take off clothes, and says: “Don’t tell anyone or you’ll get in trouble.”'
    },
    options: [
      {
        isCorrect: false,
        text: {
          ru: 'Промолчать, чтобы не поругали',
          uk: 'Промовчати, щоб не посварили',
          pl: 'Nic nie mówić, żeby uniknąć kary',
          be: 'Прамаўчаць, каб не пасварылі',
          pt: 'Ficar calada para não levar ralhete',
          it: 'Stare zitta per non essere sgridata',
          en: 'Stay quiet so you don’t get in trouble'
        }
      },
      {
        isCorrect: true,
        text: {
          ru: 'Уйти, сказать «НЕТ!» и сразу рассказать доверенному взрослому',
          uk: 'Піти, сказати «НІ!» і одразу розповісти довіреному дорослому',
          pl: 'Odejść, powiedzieć „NIE!” i od razu powiedzieć zaufanemu dorosłemu',
          be: 'Пайсці, сказаць «НЕ!» і адразу расказаць даверанаму даросламу',
          pt: 'Afastar-te, dizer “NÃO!” e contar logo a um adulto de confiança',
          it: 'Allontanarti, dire “NO!” e raccontarlo subito a un adulto di fiducia',
          en: 'Walk away, say “NO!” and tell a trusted adult right away'
        }
      }
    ],
    bravePhrase: {
      ru: '«Нет! Я так играть не буду!» — и сразу рассказать маме, учительнице или другому доверенному взрослому.',
      uk: '«Ні! Я так гратися не буду!» — і одразу розповісти мамі, вчительці чи іншому довіреному дорослому.',
      pl: '„Nie! Nie będę się tak bawić!” — i od razu powiedzieć mamie, nauczycielce lub innemu zaufanemu dorosłemu.',
      be: '«Не! Я так гуляць не буду!» — і адразу расказаць маме, настаўніцы ці іншаму даверанаму даросламу.',
      pt: '“Não! Não vou brincar assim!” — e contar logo a um adulto de confiança.',
      it: '“No! Non gioco così!” — e dirlo subito a un adulto di fiducia.',
      en: '“No! I’m not playing that!” — and tell a trusted adult right away.'
    },
    feedback: {
      ru: 'Молодец! Это ПЛОХОЙ секрет. Ты никогда не виновата, если кто-то нарушает Правило белья — плохие секреты обязательно рассказывают взрослым.',
      uk: 'Молодець! Це ПОГАНИЙ секрет. Ти ніколи не винна, якщо хтось порушує Правило білизни — погані секрети обов’язково розповідають дорослим.',
      pl: 'Świetnie! To ZŁA tajemnica. Nigdy nie jesteś winna, gdy ktoś łamie Zasadę bielizny — o złych tajemnicach zawsze mówimy dorosłym.',
      be: 'Малайчына! Гэта ДРЭННЫ сакрэт. Ты ніколі не вінаватая, калі хтосьці парушае Правіла бялізны — дрэнныя сакрэты абавязкова расказваюць дарослым.',
      pt: 'Muito bem! Esse é um MAU segredo. Nunca tens culpa quando alguém quebra a regra — conta sempre a um adulto de confiança.',
      it: 'Bravissima! È un CATTIVO segreto. Non è mai colpa tua: i cattivi segreti si raccontano sempre a un adulto di fiducia.',
      en: 'Great job! That is a BAD secret. It is never your fault — bad secrets must always be shared with a trusted adult.'
    }
  },
  {
    id: 'stranger-puppy',
    emoji: '🐶',
    badge: {
      ru: 'Безопасность на улице',
      uk: 'Безпека на вулиці',
      pl: 'Bezpieczeństwo na ulicy',
      be: 'Бяспека на вуліцы',
      pt: 'Segurança na rua',
      it: 'Sicurezza fuori casa',
      en: 'Street safety'
    },
    situation: {
      ru: 'Незнакомый человек во дворе просит помочь найти потерявшегося щенка за углом дома.',
      uk: 'Незнайома людина у дворі просить допомогти знайти загублене цуценя за рогом будинку.',
      pl: 'Nieznajomy na podwórku prosi, żebyś pomogła mu szukać zagubionego szczeniaka za rogiem.',
      be: 'Незнаёмы чалавек у двары просіць дапамагчы знайсці згубленае шчаня за вуглом дома.',
      pt: 'Um desconhecido pede-te para ires atrás do prédio ajudar a procurar um cachorrinho perdido.',
      it: 'Uno sconosciuto ti chiede di andare dietro l’angolo per aiutarlo a cercare un cucciolo perso.',
      en: 'A stranger outside asks you to walk around the corner to help look for a lost puppy.'
    },
    options: [
      {
        isCorrect: true,
        text: {
          ru: 'Никуда не идти: взрослые просят помощь у других взрослых, а не у детей',
          uk: 'Нікуди не йти: дорослі просять допомоги в інших дорослих, а не в дітей',
          pl: 'Nigdzie nie iść: dorośli proszą o pomoc innych dorosłych, nie dzieci',
          be: 'Нікуды не ісці: дарослыя просяць дапамогі ў іншых дарослых, а не ў дзяцей',
          pt: 'Não ir: adultos pedem ajuda a outros adultos, não a crianças',
          it: 'Non andare: gli adulti chiedono aiuto ad altri adulti, non ai bambini',
          en: 'Don’t go: safe adults ask other adults for help, never kids'
        }
      },
      {
        isCorrect: false,
        text: {
          ru: 'Пойти вместе, ведь щенку нужна помощь',
          uk: 'Піти разом, адже цуценяті потрібна допомога',
          pl: 'Pójść razem, bo szczeniak potrzebuje pomocy',
          be: 'Пайсці разам, бо шчаняці патрэбна дапамога',
          pt: 'Ir junto porque o cachorrinho precisa de ajuda',
          it: 'Andare insieme perché il cucciolo ha bisogno di aiuto',
          en: 'Go along because the puppy needs help'
        }
      }
    ],
    bravePhrase: {
      ru: '«Я не хожу с незнакомыми!» — отойди к людям и позови своего взрослого.',
      uk: '«Я не ходжу з незнайомими!» — відійди до людей і поклич свого дорослого.',
      pl: '„Nie chodzę z nieznajomymi!” — odejdź tam, gdzie są ludzie, i zawołaj swojego dorosłego.',
      be: '«Я не хаджу з незнаёмымі!» — адыдзі да людзей і пакліч свайго дарослага.',
      pt: '“Eu não vou com desconhecidos!” — afasta-te para perto de pessoas e chama o teu adulto.',
      it: '“Non vado con gli sconosciuti!” — torna dove ci sono persone e chiama il tuo adulto.',
      en: '“I don’t go with strangers!” — step back toward people and call your trusted adult.'
    },
    feedback: {
      ru: 'Супер! Запомни золотое правило: настоящий взрослый никогда не просит помощи у незнакомого ребёнка — он обратится к другим взрослым.',
      uk: 'Супер! Запам’ятай золоте правило: дорослий ніколи не просить допомоги в незнайомої дитини — він звернеться до інших дорослих.',
      pl: 'Super! Złota zasada: bezpieczny dorosły nigdy nie prosi obcego dziecka o pomoc — poprosi innego dorosłego.',
      be: 'Супер! Запомні залатое правіла: дарослы ніколі не просіць дапамогі ў незнаёмага дзіцяці — ён звернецца да іншых дарослых.',
      pt: 'Excelente! Regra de ouro: um adulto seguro pede ajuda a outros adultos, nunca a uma criança desconhecida.',
      it: 'Bravissima! Regola d’oro: un adulto sicuro chiede aiuto ad altri adulti, mai a una bambina sconosciuta.',
      en: 'Awesome! Golden rule: safe adults ask other adults for help, never a child they don’t know.'
    }
  },
  {
    id: 'friend-push',
    emoji: '🤝',
    badge: {
      ru: 'Дружба без обид',
      uk: 'Дружба без образ',
      pl: 'Przyjaźń bez krzywdy',
      be: 'Сяброўства без крыўд',
      pt: 'Amizade com respeito',
      it: 'Amicizia e rispetto',
      en: 'Kind friendships'
    },
    situation: {
      ru: 'Одноклассница забрала твой карандаш без спроса и смеётся, когда ты просишь вернуть.',
      uk: 'Однокласниця забрала твій олівець без дозволу і сміється, коли ти просиш повернути.',
      pl: 'Koleżanka z klasy zabrała Twój ołówek bez pytania i śmieje się, gdy prosisz o zwrot.',
      be: 'Аднакласніца забрала твой аловак без дазволу і смяецца, калі ты просіш вярнуць.',
      pt: 'Uma colega tirou o teu lápis sem pedir e ri-se quando pedes de volta.',
      it: 'Una compagna ha preso la tua matita senza chiedere e ride quando la rivuoi indietro.',
      en: 'A classmate took your pencil without asking and laughs when you ask for it back.'
    },
    options: [
      {
        isCorrect: true,
        text: {
          ru: 'Спокойно и твёрдо сказать: «Мне не нравится, верни, пожалуйста» — и если не отдаёт, позвать учительницу',
          uk: 'Спокійно й твердо сказати: «Мені не подобається, поверни, будь ласка» — і якщо не віддає, покликати вчительку',
          pl: 'Spokojnie i stanowczo powiedzieć: „Nie podoba mi się to, oddaj proszę” — a jeśli nie odda, poprosić nauczycielkę',
          be: 'Спакойна і цвёрда сказаць: «Мне не падабаецца, вярні, калі ласка» — і калі не аддае, паклікаць настаўніцу',
          pt: 'Dizer com calma e firmeza: “Não gosto disso, devolve por favor” — e se não devolver, pedir ajuda à professora',
          it: 'Dire con calma e fermezza: “Non mi piace, ridammela per favore” — e se non la ridà, chiedere alla maestra',
          en: 'Say calmly and firmly: “I don’t like that, give it back please” — and ask the teacher if needed'
        }
      },
      {
        isCorrect: false,
        text: {
          ru: 'Толкнуть её в ответ или молча расплакаться',
          uk: 'Штовхнути її у відповідь або мовчки розплакатися',
          pl: 'Popchnąć ją albo nic nie powiedzieć',
          be: 'Штурхнуць яе ў адказ або моўчкі расплакацца',
          pt: 'Empurrá-la ou ficar calada sem pedir ajuda',
          it: 'Spingerla oppure restare in silenzio senza chiedere aiuto',
          en: 'Push her back or stay silent without asking for help'
        }
      }
    ],
    bravePhrase: {
      ru: '«Мне это не нравится. Верни мою вещь, пожалуйста.»',
      uk: '«Мені це не подобається. Поверни мою річ, будь ласка.»',
      pl: '„Nie podoba mi się to. Oddaj proszę moją rzecz.”',
      be: '«Мне гэта не падабаецца. Вярні маю рэч, калі ласка.»',
      pt: '“Não gosto disso. Devolve o que é meu, por favor.”',
      it: '“Non mi piace. Ridammi la mia cosa, per favore.”',
      en: '“I don’t like that. Please give my thing back.”'
    },
    feedback: {
      ru: 'Отлично! Спокойный твёрдый голос и помощь взрослого — это не «ябедничать», а защищать свои границы.',
      uk: 'Чудово! Спокійний твердий голос і допомога дорослого — це не «ябедничати», а захищати свої кордони.',
      pl: 'Świetnie! Stanowczy głos i poproszenie dorosłego o pomoc to nie skarżenie — to dbanie o swoje granice.',
      be: 'Выдатна! Спакойны цвёрды голас і дапамога дарослага — гэта не «ябеднічаць», а абараняць свае межы.',
      pt: 'Muito bem! Falar firme e pedir ajuda a um adulto não é fazer queixa — é proteger os teus limites.',
      it: 'Benissimo! Usare una voce ferma e chiedere aiuto a un adulto non è fare la spia: è difendere i tuoi confini.',
      en: 'Well done! Using a firm voice and asking a teacher for help isn’t tattling — it’s protecting your boundaries.'
    }
  }
];
