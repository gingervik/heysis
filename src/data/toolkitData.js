/**
 * Interactive Teen Toolkit data (10-12, 13-15, 16+):
 * 1. SOS School Pouch Builder (checklist saved in localStorage)
 * 2. Scripts for Awkward Conversations (copyable & speakable)
 * 3. Traffic Light Guide: "Normal / Watch / See a Doctor" (NHS / WHO / NIH aligned, non-diagnostic)
 * 7 languages: ru, uk, pl, be, pt, it, en
 */

export const SOS_POUCH_ITEMS = [
  {
    id: 'pads',
    emoji: '🩹',
    essential: true,
    title: {
      ru: '2–3 прокладки (или тампоны)',
      uk: '2–3 прокладки (або тампони)',
      pl: '2–3 podpaski (lub tampony)',
      be: '2–3 пракладкі (ці тампоны)',
      pt: '2–3 pensos (ou tampões)',
      it: '2–3 assorbenti (o tamponi)',
      en: '2–3 pads (or tampons)'
    },
    hint: {
      ru: 'Хватит на целый школьный день, даже если начнётся внезапно.',
      uk: 'Вистачить на цілий шкільний день, навіть якщо почнеться раптово.',
      pl: 'Wystarczy na cały dzień w szkole, nawet jeśli zacznie się niespodziewanie.',
      be: 'Хопіць на цэлы школьны дзень, нават калі пачнецца раптоўна.',
      pt: 'Chega para um dia inteiro de escola, mesmo que comece de surpresa.',
      it: 'Bastano per tutta la giornata scolastica, anche se inizia all’improvviso.',
      en: 'Enough for a full school day, even if it starts unexpectedly.'
    }
  },
  {
    id: 'underwear',
    emoji: '🩲',
    essential: true,
    title: {
      ru: 'Запасные хлопковые трусики',
      uk: 'Запасні бавовняні трусики',
      pl: 'Zapasowa bawełniana bielizna',
      be: 'Запасныя баваўняныя трусікі',
      pt: 'Cuecas de algodão extra',
      it: 'Mutandine di cotone di ricambio',
      en: 'Spare cotton underwear'
    },
    hint: {
      ru: 'Свернутые трубочкой почти не занимают места и спасают от любых протеканий.',
      uk: 'Згорнуті трубочкою майже не займають місця й рятують від протікань.',
      pl: 'Zwinięte w rulon zajmują mało miejsca i ratują w razie przecieku.',
      be: 'Згорнутыя трубачкай амаль не займаюць месца і ратуюць ад працяканняў.',
      pt: 'Enroladas ocupam pouco espaço e salvam em caso de fuga.',
      it: 'Arrotolate occupano pochissimo spazio e salvano in caso di perdite.',
      en: 'Rolled up tiny, they take almost no space and save you from leaks.'
    }
  },
  {
    id: 'zipbag',
    emoji: '🛍️',
    essential: true,
    title: {
      ru: 'Маленький непрозрачный пакетик',
      uk: 'Маленький непрозорий пакетик',
      pl: 'Mały nieprzezroczysty woreczek',
      be: 'Маленькі непразрысты пакецік',
      pt: 'Saco opaco pequeno (zip)',
      it: 'Sacchettino opaco richiudibile',
      en: 'Small opaque zip bag'
    },
    hint: {
      ru: 'Чтобы спокойно убрать запасное бельё или обёртку, если в кабинке нет урны.',
      uk: 'Щоб спокійно прибрати запасну білизну або обгортку, якщо в кабінці немає урни.',
      pl: 'Do schowania bielizny lub zużytej podpaski, gdy w toalecie brak kosza.',
      be: 'Каб спакойна прыбраць бялізну ці абгортку, калі ў кабінцы няма сметніцы.',
      pt: 'Para guardar roupa ou invólucros discretamente se não houver caixote.',
      it: 'Per riporre la biancheria o gli involucri con discrezione.',
      en: 'Discreetly holds spare underwear or wrappers if there is no bin.'
    }
  },
  {
    id: 'wipes',
    emoji: '🧻',
    essential: true,
    title: {
      ru: 'Влажные салфетки без спирта и отдушек',
      uk: 'Вологі серветки без спирту й ароматизаторів',
      pl: 'Chusteczki nawilżane bez alkoholu i zapachu',
      be: 'Вільготныя сурвэткі без спірту і водараў',
      pt: 'Toalhitas húmidas sem álcool nem perfume',
      it: 'Salviette umidificate senza alcol né profumo',
      en: 'Unscented, alcohol-free wipes'
    },
    hint: {
      ru: 'Помогают быстро освежиться (выбрасывай их в урну, не в унитаз).',
      uk: 'Допомагають швидко освіжитися (викидай їх в урну, не в унітаз).',
      pl: 'Pomagają się odświeżyć (wyrzucaj je do kosza, nie do toalety).',
      be: 'Дапамагаюць хутка асвяжыцца (выкідвай іх у сметніцу, не ва ўнітаз).',
      pt: 'Ajudam a refrescar rapidamente (deita no lixo, nunca na sanita).',
      it: 'Utili per rinfrescarsi (buttale nel cestino, mai nel WC).',
      en: 'Quickly freshen up (always bin them, never flush).'
    }
  },
  {
    id: 'sweater',
    emoji: '🧥',
    essential: false,
    title: {
      ru: 'Тёмная кофта / худи на пояс',
      uk: 'Темна кофта / худі на пояс',
      pl: 'Ciemna bluza do przewiązania w pasie',
      be: 'Цёмная кофта / худзі на пояс',
      pt: 'Casaco ou camisola escura',
      it: 'Felpa scura da legare in vita',
      en: 'Dark hoodie or cardigan'
    },
    hint: {
      ru: 'Классический лайфхак: можно повязать на пояс, если испачкались джинсы.',
      uk: 'Класичний лайфхак: можна зав’язати на пояс, якщо забруднилися джинси.',
      pl: 'Klasyczny trik: można przewiązać w pasie, jeśli pobrudzą się spodnie.',
      be: 'Класічны лайфхак: можна павязаць на пояс, калі запэцкаліся джынсы.',
      pt: 'Truque clássico: podes atar à cintura se houver uma mancha.',
      it: 'Trucco classico: puoi legarla in vita se i pantaloni si macchiano.',
      en: 'Classic backup: tie around your waist if your jeans get stained.'
    }
  },
  {
    id: 'water',
    emoji: '💧',
    essential: false,
    title: {
      ru: 'Бутылочка воды и лёгкий перекус',
      uk: 'Пляшечка води та легкий перекус',
      pl: 'Butelka wody i mała przekąska',
      be: 'Бутэлечка вады і лёгкі перакус',
      pt: 'Garrafa de água e lanche leve',
      it: 'Borraccia d’acqua e spuntino leggero',
      en: 'Water bottle & light snack'
    },
    hint: {
      ru: 'Вода уменьшает спазмы и головную боль во время месячных.',
      uk: 'Вода зменшує спазми й головний біль під час місячних.',
      pl: 'Woda zmniejsza skurcze i ból głowy podczas okresu.',
      be: 'Вада памяншае спазмы і галаўны боль падчас месячных.',
      pt: 'A água ajuda a aliviar cólicas e dores de cabeça.',
      it: 'Bere acqua aiuta a ridurre crampi e mal di testa.',
      en: 'Staying hydrated helps ease cramps and headaches.'
    }
  },
  {
    id: 'pouch',
    emoji: '👛',
    essential: false,
    title: {
      ru: 'Небольшая косметичка на молнии',
      uk: 'Невелика косметичка на блискавці',
      pl: 'Mała kosmetyczka na zamek',
      be: 'Невялікая касметычка на маланцы',
      pt: 'Bolsa pequena com fecho',
      it: 'Piccola pochette con zip',
      en: 'Small zippered pouch'
    },
    hint: {
      ru: 'Удобно взять с собой в туалет, не неся весь рюкзак.',
      uk: 'Зручно взяти із собою в туалет, не несучи весь рюкзак.',
      pl: 'Wygodnie zabrać ją do toalety bez noszenia całego plecaka.',
      be: 'Зручна ўзяць з сабой у прыбіральню, не несучы ўвесь заплечнік.',
      pt: 'Fácil de levar à casa de banho sem carregar a mochila toda.',
      it: 'Comoda da portare in bagno senza prendere tutto lo zaino.',
      en: 'Easy to take to the restroom without carrying your whole backpack.'
    }
  }
];

export const CONVERSATION_SCRIPTS = [
  {
    id: 'tell-parent',
    emoji: '💬',
    title: {
      ru: 'Как сказать маме или папе, что начались месячные',
      uk: 'Як сказати мамі або татові, що почалися місячні',
      pl: 'Jak powiedzieć mamie lub tacie, że zaczął się okres',
      be: 'Як сказаць маме ці тату, што пачаліся месячныя',
      pt: 'Como dizer à mãe ou ao pai que veio a menstruação',
      it: 'Come dire a mamma o papà che è arrivato il ciclo',
      en: 'How to tell Mom or Dad your period started'
    },
    tip: {
      ru: 'Если неловко сказать вслух — просто скопируй и отправь сообщением!',
      uk: 'Якщо ніяково сказати вголос — просто скопіюй і надішли повідомленням!',
      pl: 'Jeśli trudno powiedzieć to na głos — po prostu skopiuj i wyślij wiadomość!',
      be: 'Калі няёмка сказаць уголас — проста скапіюй і адпраў паведамленнем!',
      pt: 'Se tiveres vergonha de dizer em voz alta, copia e envia por mensagem!',
      it: 'Se ti imbarazza dirlo a voce, copialo e mandalo per messaggio!',
      en: 'If saying it out loud feels awkward, just copy and text it!'
    },
    script: {
      ru: '«Привет! У меня сегодня начались месячные. Можешь, пожалуйста, помочь мне с прокладками? Мне немного волнительно, но я в порядке.»',
      uk: '«Привіт! У мене сьогодні почалися місячні. Можеш, будь ласка, допомогти мені з прокладками? Я трохи хвилююся, але все добре.»',
      pl: '„Hej! Dziś zaczął mi się okres. Możesz mi proszę pomóc z podpaskami? Trochę się stresuję, ale wszystko jest ok.”',
      be: '«Прывітанне! У мяне сёння пачаліся месячныя. Можаш, калі ласка, дапамагчы мне з пракладкамі? Я крыху хвалююся, але ўсё добра.»',
      pt: '“Olá! Hoje veio-me a menstruação. Podes ajudar-me com pensos, por favor? Estou um pouco nervosa, mas estou bem.”',
      it: '“Ciao! Oggi mi è arrivato il ciclo. Puoi aiutarmi con gli assorbenti, per favore? Sono un po’ emozionata ma sto bene.”',
      en: '“Hey! My period started today. Could you please help me get some pads? I’m a little nervous, but I’m okay.”'
    }
  },
  {
    id: 'ask-nurse-teacher',
    emoji: '🏫',
    title: {
      ru: 'Как попросить прокладку у школьной медсестры или учительницы',
      uk: 'Як попросити прокладку у шкільної медсестри чи вчительки',
      pl: 'Jak poprosić o podpaskę pielęgniarkę szkolną lub nauczycielkę',
      be: 'Як папрасіць пракладку ў школьнай медсястры ці настаўніцы',
      pt: 'Como pedir um penso à enfermeira ou professora na escola',
      it: 'Come chiedere un assorbente all’infermiera o a una prof',
      en: 'How to ask a school nurse or teacher for a pad'
    },
    tip: {
      ru: 'Взрослые женщины слышат это каждый день — для них это абсолютно обычная просьба.',
      uk: 'Дорослі жінки чують це щодня — для них це абсолютно звичайне прохання.',
      pl: 'Dorosłe kobiety słyszą to codziennie — to dla nich zupełnie normalna prośba.',
      be: 'Дарослыя жанчыны чуюць гэта штодня — для іх гэта звычайная просьба.',
      pt: 'As adultas ouvem isto todos os dias — é um pedido completamente normal.',
      it: 'Le adulte sentono questa richiesta ogni giorno: è normalissimo.',
      en: 'School nurses and teachers hear this all the time — it’s completely normal.'
    },
    script: {
      ru: '«Извините, у меня внезапно начались месячные. У вас случайно нет запасной прокладки?»',
      uk: '«Вибачте, у мене раптово почалися місячні. У вас випадково немає запасної прокладки?»',
      pl: '„Przepraszam, niespodziewanie dostałam okres. Czy ma Pani może zapasową podpaskę?”',
      be: '«Прабачце, у мяне раптоўна пачаліся месячныя. У вас выпадкова няма запасной пракладкі?»',
      pt: '“Desculpe, veio-me a menstruação de surpresa. Por acaso tem um penso extra?”',
      it: '“Mi scusi, mi è arrivato il ciclo all’improvviso. Ha per caso un assorbente di scorta?”',
      en: '“Excuse me, my period started unexpectedly. Do you happen to have a spare pad?”'
    }
  },
  {
    id: 'leave-class',
    emoji: '🚪',
    title: {
      ru: 'Как отпроситься в туалет на уроке без лишних подробностей',
      uk: 'Як відпроситися в туалет на уроці без зайвих подробиць',
      pl: 'Jak wyjść do toalety podczas lekcji bez tłumaczenia się',
      be: 'Як адпрасіцца ў прыбіральню на ўроку без лішніх падрабязнасцяў',
      pt: 'Como pedir para ir à casa de banho na aula sem detalhes',
      it: 'Come chiedere di andare in bagno durante la lezione',
      en: 'How to ask to leave class for the restroom privately'
    },
    tip: {
      ru: 'Тебе не нужно объяснять причину при всём классе — достаточно сказать, что это срочно по здоровью.',
      uk: 'Тобі не потрібно пояснювати причину при всьому класі — достатньо сказати, що це терміново.',
      pl: 'Nie musisz tłumaczyć się przed całą klasą — wystarczy powiedzieć, że to pilna sprawa zdrowotna.',
      be: 'Табе не трэба тлумачыць прычыну пры ўсім класе — дастаткова сказаць, што гэта тэрмінова.',
      pt: 'Não precisas de explicar à turma toda — basta dizer que é urgente.',
      it: 'Non devi spiegare nulla davanti alla classe: basta dire che è urgente.',
      en: 'You never have to explain in front of the whole class — keeping it brief is fine.'
    },
    script: {
      ru: '«Извините, можно мне срочно выйти в туалет? Это личное / по здоровью, я вернусь через пару минут.»',
      uk: '«Вибачте, можна мені терміново вийти в туалет? Це особисте, я повернуся за пару хвилин.»',
      pl: '„Przepraszam, czy mogę pilnie wyjść do toalety? To ważna sprawa zdrowotna, zaraz wrócę.”',
      be: '«Прабачце, можна мне тэрмінова выйсці ў прыбіральню? Гэта асабістае, я вярнуся праз пару хвілін.»',
      pt: '“Desculpe, posso ir à casa de banho com urgência? É uma questão pessoal, volto já.”',
      it: '“Scusi, posso andare urgentemente in bagno? È una questione personale, torno subito.”',
      en: '“Excuse me, may I use the restroom urgently? It’s personal, I’ll be right back.”'
    }
  },
  {
    id: 'friend-check',
    emoji: '👯‍♀️',
    title: {
      ru: 'Как попросить подругу проверить одежду сзади',
      uk: 'Як попросити подругу перевірити одяг ззаду',
      pl: 'Jak poprosić koleżankę o sprawdzenie spodni z tyłu',
      be: 'Як папрасіць сяброўку праверыць вопратку ззаду',
      pt: 'Como pedir a uma amiga para verificar a roupa atrás',
      it: 'Come chiedere a un’amica di controllare i pantaloni dietro',
      en: 'How to ask a friend for a quick leak check'
    },
    tip: {
      ru: 'Подруги почти всегда рады помочь — можно даже придумать свой кодовый вопрос!',
      uk: 'Подруги майже завжди раді допомогти — можна навіть вигадати своє кодове слово!',
      pl: 'Koleżanki zawsze chętnie pomogą — możecie nawet wymyślić własne hasło!',
      be: 'Сяброўкі амаль заўсёды рады дапамагчы — можна нават прыдумаць кодавую фразу!',
      pt: 'As amigas ajudam sempre com gosto — até podem criar um código entre vocês!',
      it: 'Le amiche aiutano sempre volentieri — potete anche inventare una parola in codice!',
      en: 'Friends are almost always happy to help — you can even make a code word!'
    },
    script: {
      ru: '«Слушай, у меня сегодня месячные — глянь, пожалуйста, сзади всё чисто?»',
      uk: '«Слухай, у мене сьогодні місячні — глянь, будь ласка, ззаду все чисто?»',
      pl: '„Hej, mam dziś okres — zerkniesz proszę z tyłu, czy wszystko jest w porządku?”',
      be: '«Слухай, у мяне сёння месячныя — зірні, калі ласка, ззаду ўсё чыста?»',
      pt: '“Olha, estou com a menstruação hoje — podes ver atrás se está tudo bem?”',
      it: '“Ehi, oggi ho il ciclo — puoi controllare dietro se è tutto a posto?”',
      en: '“Hey, I’m on my period today — could you quickly check the back of my pants for me?”'
    }
  },
  {
    id: 'refuse-pressure',
    emoji: '🛡️',
    title: {
      ru: 'Как твёрдо отказать, если давят в переписке или просят фото',
      uk: 'Як твердо відмовити, якщо тиснуть у листуванні чи просять фото',
      pl: 'Jak stanowczo odmówić, gdy ktoś naciska w sieci lub prosi o zdjęcia',
      be: 'Як цвёрда адмовіць, калі ціснуць у перапісцы ці просяць фота',
      pt: 'Como dizer não quando pressionam por fotos ou limites online',
      it: 'Come dire no con fermezza se qualcuno insiste per foto o limiti online',
      en: 'How to say no if someone pressures you online or asks for photos'
    },
    tip: {
      ru: 'Настоящее уважение не торгуется. Если после «нет» продолжают давить — смело блокируй и расскажи доверенному взрослому.',
      uk: 'Справжня повага не торгується. Якщо після «ні» тиснуть далі — блокуй і розкажи довіреному дорослому.',
      pl: 'Prawdziwy szacunek nie naciska. Jeśli po „nie” ktoś dalej wymaga — zablokuj i powiedz zaufanemu dorosłemu.',
      be: 'Сапраўдная павага не таргуецца. Калі пасля «не» ціснуць далей — блакіруй і раскажы даверанаму даросламу.',
      pt: 'Quem te respeita aceita um “não”. Se insistirem, bloqueia e fala com um adulto de confiança.',
      it: 'Chi ti rispetta accetta un “no”. Se insistono, blocca e parlane con un adulto di fiducia.',
      en: 'Real respect accepts “no” the first time. If they keep pushing, block them and tell a trusted adult.'
    },
    script: {
      ru: '«Нет, я не отправляю такие фото и не обсуждаю это. Пожалуйста, уважай мои границы.»',
      uk: '«Ні, я не надсилаю такі фото і не обговорюю це. Будь ласка, поважай мої кордони.»',
      pl: '„Nie wysyłam takich zdjęć i nie będę o tym dyskutować. Proszę, szanuj moje granice.”',
      be: '«Не, я не дасылаю такія фота і не абмяркоўваю гэта. Калі ласка, паважай мае межы.»',
      pt: '“Não envio esse tipo de fotos e não vou discutir isto. Por favor, respeita os meus limites.”',
      it: '“No, non mando questo tipo di foto e non ne discuto. Per favore rispetta i miei confini.”',
      en: '“No, I don’t send photos like that and I’m not negotiating it. Please respect my boundaries.”'
    }
  }
];

export const TRAFFIC_LIGHT_ITEMS = [
  // GREEN — Normal variation
  {
    id: 'irregular-first-years',
    level: 'green',
    title: {
      ru: 'Цикл скачет в первые 1–2 года (21–45 дней)',
      uk: 'Цикл стрибає в перші 1–2 роки (21–45 днів)',
      pl: 'Nieregularny cykl w pierwszych 1–2 latach (21–45 dni)',
      be: 'Цыкл скача ў першыя 1–2 гады (21–45 дзён)',
      pt: 'Ciclo irregular nos primeiros 1–2 anos (21–45 dias)',
      it: 'Ciclo irregolare nei primi 1–2 anni (21–45 giorni)',
      en: 'Irregular cycle in the first 1–2 years (21–45 days)'
    },
    detail: {
      ru: 'У подростков гормональная система только настраивается. По данным NIH/NHS, длина цикла от 21 до 45 дней в первые годы — вариант нормы.',
      uk: 'У підлітків гормональна система ще налаштовується. За даними NIH/NHS, цикл 21–45 днів у перші роки — варіант норми.',
      pl: 'U nastolatek układ hormonalny dopiero się reguluje. Według NIH/NHS cykl 21–45 dni w pierwszych latach to norma.',
      be: 'У падлеткаў гарманальная сістэма толькі наладжваецца. Паводле NIH/NHS, цыкл 21–45 дзён у першыя гады — норма.',
      pt: 'Na adolescência as hormonas ainda estão a regular. Segundo o NIH/NHS, ciclos de 21–45 dias são normais no início.',
      it: 'Nell’adolescenza gli ormoni si stanno ancora assestando. Secondo NIH/NHS, 21–45 giorni nei primi anni è normale.',
      en: 'Your hormones are still finding their rhythm. Per NIH/NHS, cycles between 21 and 45 days are normal in the first couple of years.'
    }
  },
  {
    id: 'brown-discharge',
    level: 'green',
    title: {
      ru: 'Коричневатые выделения в начале или конце месячных',
      uk: 'Коричнюваті виділення на початку чи в кінці місячних',
      pl: 'Brązowe plamienie na początku lub pod koniec okresu',
      be: 'Карычняватыя выдзяленні ў пачатку ці ў канцы месячных',
      pt: 'Corrimento acastanhado no início ou fim do período',
      it: 'Perdite marroncine all’inizio o alla fine del ciclo',
      en: 'Brownish blood at the start or end of your period'
    },
    detail: {
      ru: 'Это обычная менструальная кровь, которая выходила чуть медленнее и успела окислиться на воздухе — ничего страшного.',
      uk: 'Це звичайна менструальна кров, яка виходила трохи повільніше та встигла окислитися на повітрі — це нормально.',
      pl: 'To zwykła krew menstruacyjna, która wypływała wolniej i utleniła się w kontakcie z powietrzem — zupełnie normalne.',
      be: 'Гэта звычайная менструальная кроў, якая выходзіла крыху павольней і акіслілася на паветры — гэта норма.',
      pt: 'É apenas sangue menstrual mais lento que oxidou em contacto com o ar — completamente normal.',
      it: 'È semplice sangue mestruale uscito più lentamente che si è ossidato a contatto con l’aria: tutto normale.',
      en: 'That’s just period blood that left your body a bit more slowly and oxidized — totally normal.'
    }
  },
  {
    id: 'mild-cramps',
    level: 'green',
    title: {
      ru: 'Лёгкое потягивание внизу живота в 1–2-й день',
      uk: 'Легке потягування внизу живота в 1–2-й день',
      pl: 'Lekkie skurcze podbrzusza w 1–2 dniu okresu',
      be: 'Лёгкае пацягванне ўнізе жывата ў 1–2-і дзень',
      pt: 'Cólicas ligeiras nos primeiros 1–2 dias',
      it: 'Crampi lievi al basso ventre nei primi 1–2 giorni',
      en: 'Mild cramping on day 1–2 that eases with warmth'
    },
    detail: {
      ru: 'Если тёплая грелка, вода и отдых помогают и ты можешь заниматься обычными делами — это частая и нормальная реакция матки.',
      uk: 'Якщо тепла грілка, вода та відпочинок допомагають і ти можеш жити звичним життям — це нормальна реакція організму.',
      pl: 'Jeśli ciepły termofor, woda i odpoczynek pomagają i możesz normalnie funkcjonować — to zwykła reakcja macicy.',
      be: 'Калі цёплая грэлка, вада і адпачынак дапамагаюць і ты можаш займацца звычайнымі справамі — гэта нармальна.',
      pt: 'Se calor, água e descanso aliviam e consegues fazer o teu dia normal, é uma reação comum do útero.',
      it: 'Se borsa dell’acqua calda, riposo e idratazione aiutano e puoi fare le tue attività, è normale.',
      en: 'If a warm pack, water, and rest help and you can still go about your day, mild cramps are very common.'
    }
  },
  // YELLOW — Keep an eye on it / talk to a trusted adult or doctor soon
  {
    id: 'missed-3-months',
    level: 'yellow',
    title: {
      ru: 'Месячных нет больше 3 месяцев подряд (или не начались к 15–16 годам)',
      uk: 'Місячних немає понад 3 місяці поспіль (або не почалися до 15–16 років)',
      pl: 'Brak okresu przez ponad 3 miesiące (lub brak pierwszej miesiączki po 15–16 r.ż.)',
      be: 'Месячных няма больш за 3 месяцы запар (ці не пачаліся да 15–16 гадоў)',
      pt: 'Sem menstruação há mais de 3 meses (ou sem primeira menstruação aos 15–16 anos)',
      it: 'Ciclo assente per oltre 3 mesi (o non ancora iniziato a 15–16 anni)',
      en: 'No period for 3+ months in a row (or not started by age 15–16)'
    },
    detail: {
      ru: 'Причиной могут быть стресс, недосып, интенсивный спорт, дефицит веса или гормональные особенности. Стоит спокойно провериться у врача.',
      uk: 'Причиною можуть бути стрес, недосип, інтенсивний спорт або гормональні особливості. Варто спокійно перевіритися в лікаря.',
      pl: 'Przyczyną bywa stres, intensywny sport, niedobór wagi lub hormony. Warto spokojnie skonsultować się z lekarzem.',
      be: 'Прычынай могуць быць стрэс, недасып, інтэнсіўны спорт або гармоны. Варта спакойна праверыцца ў лекара.',
      pt: 'Pode ser stress, desporto intenso, peso baixo ou hormonas. Vale a pena marcar uma consulta calma.',
      it: 'Può dipendere da stress, sport intenso o ormoni. Vale la pena parlarne con un medico senza panico.',
      en: 'Stress, intense sports, low weight, or hormones can pause periods. It’s worth a calm check-in with a doctor.'
    }
  },
  {
    id: 'itch-unusual-odor',
    level: 'yellow',
    title: {
      ru: 'Зуд, жжение или резкий неприятный запах выделений',
      uk: 'Свербіж, печіння або різкий неприємний запах виділень',
      pl: 'Swędzenie, pieczenie lub silny, nieprzyjemny zapach wydzieliny',
      be: 'Сверб, пячэнне ці рэзкі непрыемны пах выдзяленняў',
      pt: 'Comichão, ardor ou cheiro forte e incomum',
      it: 'Prurito, bruciore o odore forte e insolito',
      en: 'Itching, burning, or a strong unusual odor'
    },
    detail: {
      ru: 'Часто это раздражение от ароматизированных прокладок/мыла или простая инфекция, которая легко лечится. Не стесняйся сказать взрослому или врачу.',
      uk: 'Часто це подразнення від ароматизованого мила/прокладок або проста інфекція, яка легко лікується. Скажи дорослому або лікарю.',
      pl: 'Często to podrażnienie od zapachowych kosmetyków lub drobna infekcja, którą łatwo wyleczyć. Powiedz dorosłemu lub lekarzowi.',
      be: 'Часта гэта раздражненне ад араматызаванага мыла або простая інфекцыя, якая лёгка лечыцца. Скажы даросламу ці лекару.',
      pt: 'Muitas vezes é irritação por sabonetes perfumados ou uma infeção simples e fácil de tratar. Fala com um médico.',
      it: 'Spesso è irritazione da detergenti profumati o una semplice infezione facile da curare. Parlane con un medico.',
      en: 'Often irritation from scented soap/pads or a common, easily treatable infection. Let a trusted adult or doctor know.'
    }
  },
  // RED — See a doctor promptly
  {
    id: 'soaking-pad-hourly',
    level: 'red',
    title: {
      ru: 'Прокладка/тампон полностью промокает за 1 час несколько часов подряд',
      uk: 'Прокладка/тампон повністю промокає за 1 годину кілька годин поспіль',
      pl: 'Podpaska/tampon przemaka w 1 godzinę przez kilka godzin z rzędu',
      be: 'Пракладка/тампон цалкам прамакае за 1 гадзіну некалькі гадзін запар',
      pt: 'Penso/tampão fica encharcado em 1 hora durante várias horas seguidas',
      it: 'Assorbente/tampone completamente pieno in 1 ora per più ore di fila',
      en: 'Soaking through a pad/tampon every hour for several hours'
    },
    detail: {
      ru: 'Или месячные идут дольше 7–8 дней, есть крупные сгустки (>2,5 см), головокружение или сильная слабость. Это повод обязательно обратиться к врачу (NHS).',
      uk: 'Або місячні тривають понад 7–8 днів, є великі згустки, запаморочення чи сильна слабкість. Це привід звернутися до лікаря (NHS).',
      pl: 'Lub okres trwa ponad 7–8 dni, pojawiają się duże skrzepy, zawroty głowy lub silne osłabienie — koniecznie skonsultuj się z lekarzem (NHS).',
      be: 'Ці месячныя ідуць даўжэй за 7–8 дзён, ёсць буйныя згусткі, галавакружэнне ці моцная слабасць — трэба да лекара (NHS).',
      pt: 'Ou o período dura mais de 7–8 dias, com coágulos grandes ou tonturas — deves consultar um médico (NHS).',
      it: 'Oppure il ciclo dura più di 7–8 giorni, con grossi coaguli o vertigini: parlane subito con un medico (NHS).',
      en: 'Or bleeding lasts longer than 7–8 days, with large clots or dizziness. Always get checked by a doctor (NHS).'
    }
  },
  {
    id: 'severe-pain',
    level: 'red',
    title: {
      ru: 'Боль настолько сильная, что мешает ходить в школу или вызывает рвоту/обморок',
      uk: 'Біль настільки сильний, що заважає ходити до школи або викликає нудоту/непритомність',
      pl: 'Ból tak silny, że uniemożliwia chodzenie do szkoły lub powoduje wymioty/omdlenia',
      be: 'Боль настолькі моцны, што замінае хадзіць у школу або выклікае млоснасць/непрытомнасць',
      pt: 'Dor tão forte que impede de ir à escola ou causa vómitos/desmaio',
      it: 'Dolore così forte da impedire di andare a scuola o causare vomito/svenimenti',
      en: 'Pain so severe you miss school, vomit, or feel faint'
    },
    detail: {
      ru: 'Нестерпимая боль — НЕ «просто потерпи». Врач поможет найти причину (например, спазмы, эндометриоз) и подобрать безопасное облегчение.',
      uk: 'Нестерпний біль — НЕ «просто потерпи». Лікар допоможе знайти причину та підібрати безпечне полегшення.',
      pl: 'Ból nie do wytrzymania to NIE „taka uroda”. Lekarz pomoże znaleźć przyczynę (np. endometriozę) i dobrać bezpieczną pomoc.',
      be: 'Нясцерпны боль — НЕ «проста пацярпі». Лекар дапаможа знайсці прычыну і падабраць бяспечнае палягчэнне.',
      pt: 'Dor insuportável NÃO é normal. Um médico pode investigar a causa (como endometriose) e ajudar-te.',
      it: 'Il dolore insopportabile NON va sopportato in silenzio. Un medico può trovare la causa e darti sollievo sicuro.',
      en: 'Severe, life-disrupting pain is NOT something you just have to endure. A doctor can check causes and help.'
    }
  },
  {
    id: 'tss-fever',
    level: 'red',
    title: {
      ru: 'Внезапная высокая температура, сыпь и слабость при использовании тампона',
      uk: 'Раптова висока температура, висип і слабкість під час використання тампона',
      pl: 'Nagła wysoka gorączka, wysypka i osłabienie podczas używania tamponu',
      be: 'Раптоўная высокая тэмпература, сып і слабасць пры выкарыстанні тампона',
      pt: 'Febre alta súbita, erupção cutânea e fraqueza com tampão',
      it: 'Febbre alta improvvisa, eruzione cutanea e debolezza con un tampone',
      en: 'Sudden high fever, rash, or feeling very unwell with a tampon in'
    },
    detail: {
      ru: 'Срочно вынь тампон и обратись за медицинской помощью — это редкие, но важные признаки синдрома токсического шока (СТШ / TSS).',
      uk: 'Терміново вийми тампон і звернися по медичну допомогу — це рідкісні, але важливі ознаки синдрому токсичного шоку (СТШ).',
      pl: 'Natychmiast wyjmij tampon i poproś o pilną pomoc medyczną — to rzadkie, ale ważne objawy zespołu wstrząsu toksycznego (TSS).',
      be: 'Тэрмінова вымі тампон і звярніся па медыцынскую дапамогу — гэта рэдкія, але важныя прыкметы СТШ (TSS).',
      pt: 'Retira o tampão imediatamente e procura ajuda médica urgente — podem ser sinais raros de Síndrome do Choque Tóxico (SCT).',
      it: 'Rimuovi subito il tampone e cerca assistenza medica urgente: possono essere rari segnali di Sindrome da Shock Tossico (TSS).',
      en: 'Remove the tampon right away and seek urgent medical care — these are rare but serious signs of Toxic Shock Syndrome (TSS).'
    }
  }
];
