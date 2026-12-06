// Localized micro-learning stories, quizzes, myths and icebreakers for RU, PL, UK, EN, BE, PT, IT
import { STORIES_DATA, DAILY_MYTHS_BY_AGE, ICE_BREAKER_PROMPTS_BY_AGE } from './mockData.js';
import { STORIES_DATA_BE, DAILY_MYTHS_BY_AGE_BE, ICE_BREAKER_PROMPTS_BY_AGE_BE } from './storiesBe.js';
import { STORIES_DATA_PT, DAILY_MYTHS_BY_AGE_PT, ICE_BREAKER_PROMPTS_BY_AGE_PT } from './storiesPt.js';
import { STORIES_DATA_IT, DAILY_MYTHS_BY_AGE_IT, ICE_BREAKER_PROMPTS_BY_AGE_IT } from './storiesIt.js';
import { getLocalizedTeenStories } from './teenStoriesData.js';

export const STORIES_DATA_PL = [
  // ---------------- 5-7 YEARS STORIES (PL) ----------------
  {
    id: 'body-boss-5',
    targetAges: ['5-7'],
    categoryId: 'safety',
    categoryTitle: 'Moje ciało — tylko moje',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Zasada bielizny: moje ciało należy do mnie!',
    subtitle: 'Jak chronić granice i odróżniać dobre tajemnice od złych',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Dla 5–7 lat',
    sources: [
      { label: 'Rada Europy — Zasada bielizny (The Underwear Rule)', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Telefon Zaufania dla Dzieci i Młodzieży 116 111', url: 'https://116111.pl/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Twoje ciało należy do Ciebie! 🛡️',
        subtitle: 'Prosta i ważna zasada bezpieczeństwa',
        illustration: 'shield-heart',
        text: 'Od czubka głowy aż po palce u stóp Twoje ciało należy wyłącznie do Ciebie. Nikt nie ma prawa dotykać Cię, gdy tego nie chcesz!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Zasada bielizny',
        text: 'Miejsca zakryte bielizną (klatka piersiowa, srom i pośladki) to Twoje prywatne części ciała. Nie pokazujemy ich obcym. Pomóc przy nich może tylko zaufany dorosły (np. przy kąpieli u młodszych dzieci) lub lekarz w obecności zaufanego dorosłego.',
        highlight: 'Pod bielizną — tylko Twoja strefa',
        illustration: 'swimsuit',
        tip: 'Jeśli ktoś prosi o pokazanie prywatnych miejsc — powiedz głośno „NIE!” i powiedz o tym zaufanemu dorosłemu (nauczycielce, pedagogowi szkolnemu, babci lub innemu dorosłemu, któremu ufasz).'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Dobre i złe tajemnice',
        text: 'Dobra tajemnica to niespodzianka na urodziny, która cieszy i szybko się kończy. Zła tajemnica to taka, która budzi strach, wstyd albo każe nikomu nie mówić. Złych tajemnic NIE wolno ukrywać!',
        highlight: 'Złą tajemnicę powiedz zaufanemu dorosłemu!',
        illustration: 'open-lock',
        tip: 'Możesz też poprosić o pomoc zaufanego dorosłego poza domem (nauczycielkę, pedagoga, babcię) albo zadzwonić pod bezpłatny, anonimowy i całodobowy numer 116 111.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gra',
        question: 'Prawda czy Mit: Jeśli ktoś z rodziny chce Cię przytulić lub połaskotać, a Ty nie masz na to ochoty, wypada się zgodzić z grzeczności?',
        options: [
          { text: 'Prawda — wobec rodziny lepiej nie odmawiać, żeby nikomu nie było przykro', isCorrect: false },
          { text: 'Mit — zawsze możesz odmówić i zamiast tego np. pomachać lub przybić piątkę', isCorrect: true }
        ],
        explanation: 'Mit! Nawet bliskim osobom możesz powiedzieć „Stop!” albo „Nie chcę się teraz przytulać”. Grzeczność nigdy nie wymaga znoszenia niechcianego dotyku.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Świetna robota! 🌟',
        text: 'Znasz już Zasadę bielizny i wiesz, do kogo zwrócić się o pomoc (zaufany dorosły lub bezpłatny, anonimowy numer 116 111).',
        promptContext: 'Opowiedz prosto o dobrych i złych tajemnicach',
        ctaText: 'Zapytaj starszą siostrę'
      }
    ]
  },
  {
    id: 'clean-superhero-5',
    targetAges: ['5-7'],
    categoryId: 'hygiene',
    categoryTitle: 'Czystość i troska',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Sekrety codziennej czystości',
    subtitle: 'Jak myć ręce, podmywać się i dbać o siebie każdego dnia',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Dla 5–7 lat',
    sources: [
      { label: 'WHO — Hand Hygiene Guidelines', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Dbanie o ciało to świetny nawyk! ✨',
        subtitle: 'Proste zasady na każdy dzień',
        illustration: 'shield-heart',
        text: 'Każdego dnia Twoje ciało biega, skacze i odkrywa świat. Zobacz, jak pomagać mu być czystym i zdrowym!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Czyste ręce i świeża bielizna',
        text: 'Po spacerze, toalecie i przed jedzeniem zmywamy niewidoczne bakterie wodą z mydłem. A każdego ranka zakładamy świeżą, bawełnianą bieliznę.',
        highlight: 'Świeża bielizna każdego dnia!',
        illustration: 'swimsuit',
        tip: 'Myj ręce przez około 20 sekund — tyle, ile trwa krótka piosenka.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Złoty kierunek: od przodu do tyłu',
        text: 'Gdy podmywasz srom pod prysznicem lub wycierasz się w toalecie, zawsze rób to od przodu do tyłu (od brzucha w stronę pleców). Tak chronisz układ moczowy przed bakteriami.',
        highlight: 'Zawsze od przodu do tyłu 🌿',
        illustration: 'open-lock',
        tip: 'Do mycia okolic intymnych na zewnątrz wystarczy ciepła, czysta woda — zwykłe mydło zapachowe może podrażniać delikatną skórę.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gra',
        question: 'Co najlepiej wybrać do codziennego podmywania okolic intymnych?',
        options: [
          { text: 'Zwykłe pachnące mydło, bo najmocniej się pieni', isCorrect: false },
          { text: 'Ciepłą, czystą wodę i zawsze kierunek od przodu do tyłu', isCorrect: true }
        ],
        explanation: 'Do codziennego mycia sromu wystarczy ciepła, czysta woda (zwykłe mydło może podrażniać). Kierunek od przodu do tyłu chroni przed infekcjami.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Brawo! 🫧',
        text: 'Znasz już najważniejsze zasady codziennej higieny!',
        promptContext: 'Jak dbać o czystość każdego dnia?',
        ctaText: 'Porozmawiaj z siostrą'
      }
    ]
  },
  {
    id: 'big-feelings-5',
    targetAges: ['5-7'],
    categoryId: 'emotions',
    categoryTitle: 'Moje uczucia',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Wielkie uczucia: złość, strach i odwaga',
    subtitle: 'Dlaczego wszystkie emocje są ważne i jak uspokoić się w 3 oddechy',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Dla 5–7 lat',
    sources: [
      { label: 'UNICEF — Supporting children’s emotional well-being', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Wszystkie Twoje uczucia są OK! 💜',
        subtitle: 'Możesz się cieszyć, smucić, a nawet złościć',
        illustration: 'shield-heart',
        text: 'Czasem w środku świeci słońce, a czasem przychodzi chmurka. Złość, smutek czy strach nie są niczym złym!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Oddech „Kwiatek i świeczka”',
        text: 'Gdy jest Ci smutno lub strasznie, powoli powąchaj wyimaginowany kwiatek nosem, a potem delikatnie zdmuchnij świeczkę ustami. Powtórz 3 razy — oddech pomoże Ci się uspokoić.',
        highlight: 'Wdech — kwiatek, wydech — świeczka 🌸',
        illustration: 'loud-voice',
        tip: 'Możesz też przytulić ulubioną zabawkę albo poprosić zaufanego dorosłego o wsparcie.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Proszenie o pomoc to odwaga',
        text: 'Jeśli ktoś sprawił Ci przykrość w przedszkolu lub szkole, albo przyśnił się zły sen — powiedzenie o tym zaufanemu dorosłemu to prawdziwa odwaga!',
        highlight: 'Nie jesteś sama, zawsze możesz prosić o pomoc',
        illustration: 'open-lock',
        tip: 'Pomyśl o 3 zaufanych dorosłych (np. nauczycielce, pedagogu, babci, rodzicu), którym możesz powiedzieć, gdy coś Cię martwi.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini-gra',
        question: 'Prawda czy Mit: Kiedy czujesz złość, najlepiej ukryć ją przed innymi, żeby nikomu nie przeszkadzać?',
        options: [
          { text: 'Prawda — lepiej udawać, że wszystko jest w porządku', isCorrect: false },
          { text: 'Mit — złość to naturalna emocja i warto o niej mówić słowami', isCorrect: true }
        ],
        explanation: 'Mit! Nawet dorośli czasem płaczą lub się złoszczą. Ważne, by nikogo nie krzywdzić, ale spokojnie nazwać swoje uczucia.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Jesteś bardzo odważna! 🌈',
        text: 'Potrafisz już rozpoznawać swoje emocje i spokojnie oddychać!',
        promptContext: 'Trochę się boję albo jest mi smutno, pomóż mi się uspokoić',
        ctaText: 'Porozmawiaj z siostrą'
      }
    ]
  },

  // ---------------- 8-9 YEARS STORIES (PL) ----------------
  {
    id: 'swimsuit-rule-8',
    targetAges: ['8-9'],
    categoryId: 'safety',
    categoryTitle: 'Moje ciało — moje granice',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Zasada bielizny i granice ciała',
    subtitle: 'Dlaczego strefy intymne należą tylko do Ciebie',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Dla 8–9 lat',
    sources: [
      { label: 'Rada Europy — Zasada bielizny (The Underwear Rule)', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Telefon Zaufania dla Dzieci i Młodzieży 116 111', url: 'https://116111.pl/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Twoje ciało należy wyłącznie do Ciebie',
        subtitle: 'Poznaj najważniejszą zasadę bezpieczeństwa',
        illustration: 'shield-heart',
        text: 'Rośniesz, uczysz się i odkrywasz świat. Zapamiętaj najważniejsze: Twoje ciało należy wyłącznie do Ciebie i nikt nie ma prawa sprawiać, że czujesz się niekomfortowo.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Czym jest „Zasada bielizny”?',
        text: 'Miejsca, które zakrywa bielizna — czyli klatka piersiowa, srom i pośladki — to Twoje strefy intymne. Należą wyłącznie do Ciebie.',
        highlight: 'Miejsca pod bielizną to Twoja prywatna strefa',
        illustration: 'swimsuit',
        tip: 'Nikt nie ma prawa dotykać tych miejsc ani prosić o ich pokazanie. Wyjątkiem jest badanie u lekarza (w obecności zaufanego dorosłego) lub niezbędna pomoc w opiece.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Dobre i złe tajemnice',
        text: 'Dobra tajemnica to niespodzianka na urodziny, która sprawia radość. Jeśli ktoś prosi, aby nikomu nie mówić o nieprzyjemnym dotyku lub czymś, co budzi strach — to jest „zła tajemnica”. O złych tajemnicach ZAWSZE powiedz zaufanemu dorosłemu!',
        highlight: 'Nie zatrzymuj dla siebie złych tajemnic!',
        illustration: 'open-lock',
        tip: 'Zaufany dorosły to np. nauczycielka, pedagog szkolny, psycholog, babcia lub inny dorosły, któremu ufasz. Możesz też zadzwonić pod bezpłatny, anonimowy i całodobowy numer 116 111.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Twoje głośne i odważne „NIE!”',
        text: 'Jeśli ktoś mocno Cię przytula, łaskocze lub dotyka, a Ty tego nie chcesz — masz pełne prawo powiedzieć: „To nieprzyjemne, przestań!”. Nawet jeśli to znajomy dorosły lub ktoś z rodziny.',
        highlight: 'Słowo „NIE” Cię chroni',
        illustration: 'loud-voice',
        tip: 'Nie musisz być uprzejma kosztem własnego komfortu i bezpieczeństwa.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Jeśli ktoś znajomy prosi, żebyś nie mówiła nikomu o jego dotyku, bo „to wasza tajemnica”, co powinnaś zrobić?',
        options: [
          { text: 'Dotrzymać słowa, bo tajemnic znajomych nie wolno zdradzać', isCorrect: false },
          { text: 'Powiedzieć o tym zaufanemu dorosłemu (np. nauczycielce, pedagogowi, babci) lub zadzwonić pod 116 111', isCorrect: true }
        ],
        explanation: 'To jest „zła tajemnica” i nigdy nie trzeba jej dotrzymywać. Powiedzenie zaufanemu dorosłemu lub zadzwonienie pod bezpłatny, anonimowy i całodobowy numer 116 111 to najlepszy sposób, by zadbać o swoje bezpieczeństwo.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Jesteś odważna i świadoma! 🛡️',
        text: 'Znasz już Zasadę bielizny i pamiętasz, że w trudnej sytuacji możesz zwrócić się do zaufanego dorosłego lub pod bezpłatny, anonimowy numer 116 111.',
        promptContext: 'Co to jest zasada bielizny i jak powiedzieć, gdy czuję się nieswojo?',
        ctaText: 'Masz pytania o bezpieczeństwo? Zapytaj siostrę'
      }
    ]
  },
  {
    id: 'growing-teeth-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'Jak rośniemy',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Dlaczego wypadają zęby i rośnie stopa',
    subtitle: 'Dokąd znikają zęby mleczne i co wspiera zdrowy wzrost',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Dla 8–9 lat',
    sources: [
      { label: 'NHS — Children’s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      { label: 'NHS — Calcium and Vitamin D for healthy bones', url: 'https://www.nhs.uk/live-well/bone-health/food-for-strong-bones/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Jak rośnie Twoje ciało',
        subtitle: 'Zęby, stopy, sen i nowe centymetry',
        illustration: 'sprout',
        text: 'Zauważyłaś, że buty dobre wiosną, jesienią już cisną? Twój organizm właśnie teraz buduje nowe centymetry wzrostu!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Dokąd odchodzą zęby mleczne?',
        text: 'Zęby mleczne to tymczasowi pomocnicy. Kiedy szczęka rośnie, pod nimi pojawiają się mocne, stałe zęby. Wypychają mleczaki, by zająć swoje miejsce na całe życie!',
        highlight: 'Zęby stałe będą z Tobą przez całe życie',
        illustration: 'tooth-sparkle',
        tip: 'Szczotkuj zęby rano i wieczorem przez 2 minuty pastą z fluorem.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Dlaczego sen tak wspiera wzrost?',
        text: 'W ciągu dnia biegasz i uczysz się, a podczas głębokiego snu organizm wydziela dużo hormonu wzrostu i regeneruje mięśnie oraz kości.',
        highlight: 'Regularny sen wspiera wzrost i regenerację',
        illustration: 'moon-stars',
        tip: 'W wieku 8–9 lat ciało potrzebuje około 9–11 godzin snu na dobę, żeby dobrze się regenerować.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Dlaczego każdy rośnie w innym tempie?',
        text: 'W jednej klasie ktoś jest już wysoki, a ktoś jeszcze drobny. To genetyka! Każde ciało ma własny rytm i osiągnie swój naturalny wzrost.',
        highlight: 'Każdy ma własne tempo rozwoju',
        illustration: 'ladder-steps',
        tip: 'Dla mocnych kości ważne są wapń (np. jogurt, ser, twaróg, zielone warzywa), witamina D oraz ruch na świeżym powietrzu.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Co najbardziej pomaga budować mocne kości w okresie wzrostu?',
        options: [
          { text: 'Jedzenie wyłącznie owoców, np. samych jabłek', isCorrect: false },
          { text: 'Ruch, odpowiednia ilość snu oraz wapń i witamina D w diecie', isCorrect: true }
        ],
        explanation: 'Owoce są zdrowe, ale do budowy mocnych kości organizm potrzebuje przede wszystkim wapnia (np. z nabiału i zielonych warzyw), witaminy D, ruchu i dobrego snu.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Rośniesz we własnym tempie! 🌱',
        text: 'Twoje ciało codziennie wykonuje ogromną pracę, żeby się rozwijać.',
        promptContext: 'Dlaczego wypadają zęby mleczne i jak wspierać zdrowy wzrost?',
        ctaText: 'Masz pytanie o ciało? Zapytaj starszą siostrę'
      }
    ]
  },
  {
    id: 'emotions-friends-8',
    targetAges: ['8-9'],
    categoryId: 'emotions',
    categoryTitle: 'Moje uczucia',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Łzy, złość i jak przyjaźnić się bez żalu',
    subtitle: 'Co zrobić, gdy ktoś w szkole sprawił przykrość',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Dla 8–9 lat',
    sources: [
      { label: 'UNICEF — Mental health and emotions', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Każdy z nas przeżywa różne emocje',
        subtitle: 'Radość, smutek, złość i strach — po co nam są?',
        illustration: 'rainbow-cloud',
        text: 'Czasami śmiejemy się do łez, a czasami chcemy schować się pod kołdrę. Wszystkie uczucia są normalne — nie ma złych emocji!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Płacz to żaden wstyd!',
        text: 'Płacz to naturalna reakcja organizmu na silne emocje. Pomaga rozładować napięcie i daje sygnał bliskim, że potrzebujesz wsparcia lub chwili spokoju.',
        highlight: 'Płacz pomaga rozładować napięcie',
        illustration: 'tear-smile',
        tip: 'Nie musisz ukrywać łez — rozmowa z zaufanym dorosłym lub przyjaciółką często przynosi ulgę.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Jak ostudzić „smoka złości”?',
        text: 'Gdy wszystko Cię denerwuje, spróbuj ćwiczenia „Ostudź gorące kakao”: powoli wdychaj nosem (licz do 3), a potem powoli wydychaj powietrze ustami (licz do 5). Powtórz 3 razy!',
        highlight: 'Spokojny wdech — dłuższy wydech',
        illustration: 'cocoa-cup',
        tip: 'Złościć się można, ale bić i przezywać — nie wolno.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Jak pogodzić się z przyjaciółką?',
        text: 'Nawet najlepsze przyjaciółki czasami się sprzeczają. Powiedz po prostu: „Zrobiło mi się przykro, ale zależy mi na naszej przyjaźni. Ustalmy zasady, które pasują nam obu?”.',
        highlight: 'Rozmowa zamiast cichych dni',
        illustration: 'hand-hug',
        tip: 'Prawdziwa przyjaźń nie wymaga rezygnowania ze swojego zdania.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Co jest najzdrowszą reakcją, gdy poczujesz silną złość na koleżankę?',
        options: [
          { text: 'Udawać, że nic się nie stało, żeby nie wyjść na niemiłą', isCorrect: false },
          { text: 'Wziąć kilka spokojnych oddechów i powiedzieć: „Jestem zła, potrzebuję chwili”', isCorrect: true }
        ],
        explanation: 'Złość jest naturalna i informuje o naszych granicach. Tłumienie jej nie pomaga — lepiej uspokoić oddech i jasno nazwać swoje uczucia bez ranienia innych.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Twoje uczucia są ważne! 💜',
        text: 'Rozumienie własnych emocji pomaga w szkole, w przyjaźni i w domu.',
        promptContext: 'Co zrobić, gdy ktoś mi dokucza w szkole?',
        ctaText: 'Chcesz porozmawiać? Zapytaj siostrę'
      }
    ]
  },
  {
    id: 'hygiene-superpower-8',
    targetAges: ['8-9'],
    categoryId: 'hygiene',
    categoryTitle: 'Codzienna higiena',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Higiena: sekrety czystych dłoni i świeżości',
    subtitle: 'Jak pokonywać niewidzialne zarazki każdego dnia',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Dla 8–9 lat',
    sources: [
      { label: 'WHO — Hand Hygiene Guidelines', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Świat niewidzialnych zarazków',
        subtitle: 'Twoje codzienne zasady higieny',
        illustration: 'soap-bubble',
        text: 'Na klamkach, kredkach i huśtawkach żyją miliony bakterii. Na szczęście masz niezawodną ochronę: mydło do rąk, ciepłą wodę i czysty ręcznik!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Zasada piosenki przy umywalce',
        text: 'Myj ręce mydłem przez co najmniej 20 sekund. W tym czasie piana zmywa zarazki. Zaśpiewaj w myślach dwa razy „Sto lat” lub refren ulubionej piosenki!',
        highlight: '20 sekund z wodą i mydłem',
        illustration: 'hands-wash',
        tip: 'Pamiętaj o myciu przestrzeni między palcami i pod paznokciami.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Świeża bielizna każdego dnia',
        text: 'Bieliznę należy zmieniać codziennie rano lub wieczorem po kąpieli. Ciało poci się w ciągu dnia, a przewiewna bawełna chroni skórę przed podrażnieniami.',
        highlight: 'Świeża bielizna — każdego dnia',
        illustration: 'clean-clothes',
        tip: 'Wybieraj bawełnianą bieliznę, w której skóra może oddychać.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Wieczorny ciepły prysznic',
        text: 'Ciepły prysznic zmywa pot i kurz całego dnia. Okolice intymne (srom) myjemy na zewnątrz samą ciepłą, czystą wodą, zawsze w kierunku od przodu do tyłu.',
        highlight: 'Od przodu do tyłu — prosta zasada zdrowia',
        illustration: 'shower-duck',
        tip: 'Używaj własnego, czystego ręcznika i unikaj zwykłego mydła zapachowego w okolicach intymnych.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Jeśli ręce nie są pobrudzone ziemią ani farbą, czy trzeba je myć przed obiadem?',
        options: [
          { text: 'Nie, wystarczy opłukać je samą wodą przez kilka sekund', isCorrect: false },
          { text: 'Tak — bakterie są niewidoczne gołym okiem i potrzebują 20 sekund mycia z mydłem', isCorrect: true }
        ],
        explanation: 'Bakterie i wirusy są mikroskopijne, więc ręce mogą wyglądać na czyste nawet wtedy, gdy jest na nich pełno drobnoustrojów. Samo opłukanie wodą ich nie usuwa.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Świetnie znasz zasady higieny! 🧼',
        text: 'Dbanie o swoje ciało to prosty nawyk, który chroni Twoje zdrowie.',
        promptContext: 'Jak prawidłowo dbać o higienę każdego dnia?',
        ctaText: 'Masz pytania o higienę? Zapytaj siostrę'
      }
    ]
  },

  // ---------------- 10-12 & 13-15 & 16+ STORIES (PL) ----------------
  {
    id: 'periods-101',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'periods',
    categoryTitle: 'Dni miesiączki',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    title: 'Pierwsza miesiączka: przewodnik',
    subtitle: 'Czym jest, ile jest krwi i jak się przygotować',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Najważniejsze',
    sources: [
      { label: 'NHS — Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { label: 'NI Direct (NHS) — Periods & blood volume', url: 'https://www.nidirect.gov.uk/conditions/periods' },
      { label: 'NHS Inform — Safe tampon use & TSS', url: 'https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Pierwsza miesiączka: spokojny przewodnik',
        subtitle: 'Bez strachu, wstydu i trudnych terminów',
        illustration: 'calendar-bloom',
        text: 'Pierwsza miesiączka pojawia się średnio około 12. roku życia, ale w normie może zacząć się już w wieku 8 lat (i aż do 15–16 lat). Jeśli zauważyłaś plamkę na bieliźnie — weź głęboki oddech. Twoje ciało po prostu wchodzi w nowy etap.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Ile tak naprawdę jest krwi?',
        text: 'Często wydaje się, że krwi jest bardzo dużo! U większości osób przez całą miesiączkę (3–7 dni) wypływa mniej niż 80 ml płynu — średnio około 6–8 łyżeczek. Ilość jest jednak indywidualna i u każdej dziewczyny może wyglądać inaczej.',
        highlight: 'Zwykle mniej niż 80 ml (średnio 6–8 łyżeczek)',
        illustration: 'spoon-drop',
        tip: 'Jeśli podpaska przecieka co 1–2 godziny albo pojawiają się duże skrzepy, warto powiedzieć o tym zaufanemu dorosłemu i skonsultować się z lekarzem.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Co nosić w plecaku szkolnym?',
        text: 'Przygotuj swój mały „zestaw awaryjny”: kosmetyczkę z 2–3 podpaskami, zapasową bielizną i chusteczkami bezzapachowymi.',
        highlight: 'Mała kosmetyczka = spokój w szkole',
        illustration: 'pouch-kit',
        tip: 'Gdyby okres zaczął się w szkole, śmiało podejdź do pielęgniarki szkolnej, nauczycielki lub koleżanki — to spotyka każdą z nas!'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Higiena podczas okresu',
        text: 'Zmieniaj podpaskę co 3–4 godziny, a przy wyborze tamponów sięgaj po najniższą potrzebną chłonność, zmieniaj je co 4–6 godzin i nigdy nie zostawiaj dłużej niż 8 godzin (zmniejsza to rzadkie ryzyko zespołu wstrząsu toksycznego — TSS).',
        highlight: 'Podpaska co 3–4 godz. • Tampon max 8 godz.',
        illustration: 'water-sparkle',
        tip: 'Do podmywania sromu na zewnątrz wystarczy ciepła, czysta woda (zawsze od przodu do tyłu). Zwykłe mydło zapachowe może podrażniać, a pochwa oczyszcza się sama od środka.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Która zasada dotycząca aktywności fizycznej i higieny podczas miesiączki jest prawdziwa?',
        options: [
          { text: 'Podczas okresu lepiej całkowicie zrezygnować z ruchu i myć się zwykłym mydłem zapachowym', isCorrect: false },
          { text: 'Umiarkowany ruch (spacer, rozciąganie) może łagodzić skurcze, a do mycia sromu wystarczy ciepła woda', isCorrect: true }
        ],
        explanation: 'Lekka aktywność fizyczna (spacer, joga, rozciąganie) poprawia krążenie i często łagodzi skurcze. Jeśli jednak czujesz silny ból lub osłabienie, masz pełne prawo odpocząć.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Świetnie! 🌸',
        text: 'Znasz już najważniejsze, sprawdzone fakty o miesiączce. Wiedza daje spokój i pewność siebie.',
        promptContext: 'Mam pytanie o pierwszą miesiączkę: jak się przygotować i z kim porozmawiać?',
        ctaText: 'Masz pytania o miesiączkę? Zapytaj siostrę'
      }
    ]
  },
  {
    id: 'body-changing',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'Moje ciało się zmienia',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Piersi, wzrost i nowe włoski',
    subtitle: 'Dlaczego ciało rośnie nierównomiernie i to całkowita norma',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Twoje ciało',
    sources: [
      { label: 'NHS — Early or delayed puberty & normal age range (8–14)', url: 'https://www.nhs.uk/conditions/puberty/' },
      { label: 'WHO — Adolescent health and development', url: 'https://www.who.int/health-topics/adolescent-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Moje ciało się zmienia: cześć, dojrzewanie!',
        subtitle: 'Piersi, wzrost, owłosienie i nowe zapachy',
        illustration: 'flower-growth',
        text: 'Dojrzewanie zaczyna się w normie w dowolnym momencie między 8. a 14. rokiem życia. Hormony stopniowo przekształcają ciało w dorosłe — dzieje się to skokowo, więc wiele zmian może zaskakiwać.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Jedna pierś większa od drugiej?',
        text: 'Piersi prawie nigdy nie rosną jednocześnie! Najpierw może pojawić się wrażliwe zgrubienie pod jedną brodawką, a druga dołączy za kilka miesięcy. To całkowicie normalne.',
        highlight: 'Asymetria to norma w naturze',
        illustration: 'mirror-balance',
        tip: 'Nawet u dorosłych kobiet prawa i lewa pierś nieznacznie się różnią.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Owłosienie ciała i zapach potu',
        text: 'Włosy pod pachami i w okolicach intymnych to naturalny element dojrzewania. Gruczoły potowe zaczynają też pracować intensywniej, dlatego codzienny prysznic i łagodny dezodorant pomagają czuć się świeżo.',
        highlight: 'Naturalny etap dojrzewania',
        illustration: 'shower-fresh',
        tip: 'Wybieraj łagodne dezodoranty bez alkoholu i pamiętaj, że depilacja to wyłącznie osobisty wybór, nie obowiązek.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Skoki wzrostu i chwilowa niezgrabność',
        text: 'Czasami ręce i nogi rosną szybciej niż tułów, więc możesz chwilowo potykać się lub zahaczać o meble. Twój mózg szybko przyzwyczai się do nowych proporcji!',
        highlight: 'Mózg uczy się nowych proporcji',
        illustration: 'growing-plant',
        tip: 'Pij wodę, ruszaj się i śpij 8–10 godzin — podczas głębokiego snu organizm regeneruje się i wydziela hormon wzrostu.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Jeśli u jednej dziewczyny dojrzewanie zaczyna się w wieku 9 lat, a u jej koleżanki dopiero w wieku 13 lat — co to oznacza?',
        options: [
          { text: 'U jednej z nich proces zaczął się za wcześnie lub za późno i wymaga leczenia', isCorrect: false },
          { text: 'Oba przypadki mieszczą się w normie (dojrzewanie zaczyna się między 8. a 14. rokiem życia)', isCorrect: true }
        ],
        explanation: 'Według NHS dojrzewanie u dziewcząt w normie zaczyna się w dowolnym wieku między 8. a 14. rokiem życia. Każde ciało ma swój własny zegar genetyczny.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Wiesz o sobie coraz więcej 🌱',
        text: 'Twoje ciało rozwija się w swoim tempie. Nie porównuj się z koleżankami ani zdjęciami w internecie.',
        promptContext: 'Czy to normalne, że jedna pierś rośnie szybciej i jest wrażliwa?',
        ctaText: 'Masz pytanie o ciało? Zapytaj siostrę'
      }
    ]
  },
  {
    id: 'emotions-pms',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'emotions',
    categoryTitle: 'Moje emocje',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'PMS, huśtawki nastroju i granice',
    subtitle: 'Dlaczego przed okresem łatwiej o łzy lub złość i jak dbać o granice',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'Psychologia',
    sources: [
      { label: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/' },
      { label: 'Telefon Zaufania dla Dzieci i Młodzieży 116 111', url: 'https://116111.pl/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Emocjonalny rollercoaster',
        subtitle: 'PMS, złość, łzy i stawianie granic',
        illustration: 'storm-rainbow',
        text: 'Dopiero co się śmiałaś, a nagle masz ochotę płakać z błahego powodu? Wahania estrogenu i progesteronu mogą wyraźnie wpływać na nastrój. To całkowicie normalne!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Czym jest PMS?',
        text: 'Zespół napięcia przedmiesiączkowego (PMS) pojawia się u części dziewczyn na kilka dni przed okresem. Możesz czuć zmęczenie, rozdrażnienie lub większy apetyt. To reakcja na zmiany hormonalne, a nie wada charakteru.',
        highlight: 'PMS zwykle ustępuje na początku okresu',
        illustration: 'tea-relax',
        tip: 'Sen, ruch, ciepła herbata i chwila spokoju często pomagają złagodzić objawy. Jeśli PMS bardzo utrudnia życie, warto porozmawiać z lekarzem.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Mów o swoich potrzebach',
        text: 'Gdy czujesz, że tracisz cierpliwość, powiedz bliskim: „Potrzebuję chwili dla siebie”. Masz prawo do własnej przestrzeni i wyciszenia.',
        highlight: 'Komunikacja pomaga chronić spokój',
        illustration: 'heart-bubble',
        tip: 'Gdy napięcie rośnie, pomaga ruch, muzyka, pisanie w zeszycie albo spokojna rozmowa z zaufaną osobą.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Twoje granice osobiste',
        text: 'Nikt nie ma prawa dotykać Cię wbrew Twojej woli, przekraczać granic w sieci ani zmuszać do rzeczy, które budzą lęk lub dyskomfort. Twoje „NIE” ma pełną moc i musi być szanowane przez każdego.',
        highlight: 'Twoje granice zasługują na szacunek',
        illustration: 'shield-star',
        tip: 'Jeśli ktoś przekracza Twoje granice (także w domu lub szkole), porozmawiaj z zaufanym dorosłym albo zadzwoń pod bezpłatny, anonimowy i całodobowy numer 116 111.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Interaktywny quiz',
        question: 'Jeśli znajomy lub ktoś bliski nalega na coś, na co nie masz ochoty, i mówi „nie przesadzaj”, co jest prawdą?',
        options: [
          { text: 'Lepiej ustąpić, jeśli to bliska osoba, żeby nie popsuć relacji', isCorrect: false },
          { text: 'Masz prawo podtrzymać swoje „nie” — w zdrowej relacji granice są szanowane', isCorrect: true }
        ],
        explanation: 'W zdrowej relacji nikt nie wymusza zgody ani nie zawstydza za odmowę. Jeśli czujesz presję lub strach, porozmawiaj z zaufanym dorosłym lub zadzwoń pod 116 111.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Dbaj o siebie i swoje granice! 💜',
        text: 'Zrozumienie własnych emocji i granic to ważna umiejętność na całe życie. Pamiętaj o numerze wsparcia 116 111, jeśli kiedykolwiek będziesz potrzebować rozmowy.',
        promptContext: 'Jak radzić sobie ze złością i huśtawkami nastroju przed miesiączką?',
        ctaText: 'Chcesz porozmawiać o emocjach? Zapytaj siostrę'
      }
    ]
  }
];

export const DAILY_MYTHS_BY_AGE_PL = {
  '5-7': [
    {
      id: 'myth-hugs-5-pl',
      dateLabel: 'Mit dnia (5–7 lat)',
      question: 'Czy trzeba przytulać każdego dorosłego, nawet jeśli nie masz na to ochoty?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Twoje ciało należy tylko do Ciebie! Możesz grzecznie pomachać ręką lub przybić piątkę, jeśli nie chcesz się przytulać.',
      actionText: 'Poznaj prawdę'
    },
    {
      id: 'myth-crying-5-pl',
      dateLabel: 'Mit dnia (5–7 lat)',
      question: 'Czy odważne dziewczynki nigdy nie boją się ciemności i nie płaczą?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Strach i łzy są całkowicie normalne! Odwaga to także umiejętność poproszenia zaufanego dorosłego o pomoc, gdy czegoś się boisz.',
      actionText: 'Sprawdź siebie'
    },
    {
      id: 'myth-front-back-5-pl',
      dateLabel: 'Fakt dnia (5–7 lat)',
      question: 'Czy mycie rąk mydłem i podmywanie sromu ciepłą wodą od przodu do tyłu chroni przed bakteriami?',
      isFact: true,
      shortAnswer: 'To Prawda!',
      fullExplanation: 'Ciepła woda z mydłem zmywa bakterie z rąk, a podmywanie się ciepłą wodą od przodu do tyłu chroni układ moczowy przed infekcjami.',
      actionText: 'Sprawdź siebie'
    }
  ],
  '8-9': [
    {
      id: 'myth-gum-stomach-8',
      dateLabel: 'Mit dnia (8–9 lat)',
      question: 'Czy to prawda, że jeśli połkniesz gumę do żucia, przyklei się w brzuchu na 7 lat?',
      isFact: false,
      shortAnswer: 'To zabawny Mit!',
      fullExplanation: 'Gumy nie warto połykać, ale w żołądku nie zostaje na lata. Układ pokarmowy przesuwa ją dalej i po 1–2 dniach wychodzi naturalnie!',
      actionText: 'Poznaj prawdę'
    },
    {
      id: 'myth-teeth-fall-8',
      dateLabel: 'Mit dnia (8–9 lat)',
      question: 'Czy to prawda, że stałe zęby mogą wyrosnąć po raz drugi, jeśli ich nie myjemy?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Zęby mleczne wypadają tylko raz, a nowe zęby stałe rosną na całe życie! Trzeciego zestawu natura nam nie daje, dlatego warto myć je dwa razy dziennie.',
      actionText: 'Obal mit'
    },
    {
      id: 'myth-cry-weakness-8',
      dateLabel: 'Mit dnia (8–9 lat)',
      question: 'Czy to prawda, że płacz z żalu lub bólu oznacza słabość?',
      isFact: false,
      shortAnswer: 'To szkodliwy Mit!',
      fullExplanation: 'Płacz to naturalna reakcja emocjonalna, która pomaga rozładować napięcie. Płaczą zarówno dzieci, jak i dorośli — to żaden powód do wstydu.',
      actionText: 'Sprawdź się'
    }
  ],
  default: [
    {
      id: 'myth-sweets-acne',
      dateLabel: 'Mit dnia',
      question: 'Czy to prawda, że od czekolady i słodyczy natychmiast pojawiają się pryszcze?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Główną przyczyną trądziku u nastolatek są zmiany hormonalne w gruczołach łojowych i bakterie, a nie jedna tabliczka czekolady. Zbilansowana dieta wspiera skórę, ale trądzik nie wynika wyłącznie ze słodyczy.',
      actionText: 'Sprawdź się'
    },
    {
      id: 'myth-hair-wash',
      dateLabel: 'Mit dnia',
      question: 'Czy to prawda, że podczas okresu nie wolno myć głowy ani brać prysznica?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Mycie się podczas okresu jest nie tylko dozwolone, ale i ważne dla higieny. Ciepły prysznic rozluźnia mięśnie, często przynosi ulgę w skurczach i daje poczucie świeżości.',
      actionText: 'Poznaj prawdę'
    },
    {
      id: 'myth-tampons-virginity',
      dateLabel: 'Mit dnia',
      question: 'Czy to prawda, że nastolatki nie mogą używać tamponów?',
      isFact: false,
      shortAnswer: 'To Mit!',
      fullExplanation: 'Nastolatki mogą używać tamponów, jeśli jest im z nimi wygodnie. Trzeba jednak pamiętać o zasadach bezpieczeństwa (NHS): wybieraj najniższą potrzebną chłonność, myj ręce, zmieniaj tampon co 4–6 godzin i nigdy nie zostawiaj go dłużej niż 8 godzin, aby zminimalizować rzadkie ryzyko zespołu wstrząsu toksycznego (TSS).',
      actionText: 'Obal mit'
    }
  ]
};

export const ICE_BREAKER_PROMPTS_BY_AGE_PL = {
  '5-7': [
    {
      text: 'Co to jest zasada bielizny?',
      tag: 'Bezpieczeństwo',
      answer: 'Miejsca zakryte bielizną (klatka piersiowa, srom, pośladki) należą tylko do Ciebie! Nikt nie ma prawa ich dotykać ani prosić o pokazanie. Jeśli coś Cię niepokoi — powiedz zaufanemu dorosłemu (nauczycielce, pedagogowi, babci lub rodzicowi) albo zadzwoń pod bezpłatny, anonimowy numer 116 111 🛡️'
    },
    {
      text: 'Boję się ciemności, pomóż!',
      tag: 'Odwaga',
      answer: 'Strach przed ciemnością jest całkiem normalny! Zróbmy razem 3 spokojne oddechy „kwiatek — świeczka”, przytul ulubioną zabawkę i poproś zaufanego dorosłego o włączenie lampki nocnej 🌟'
    },
    {
      text: 'Dlaczego czasem się złoszczę?',
      tag: 'Uczucia',
      answer: 'Złość jest normalna — pokazuje, że coś Ci się nie podobało albo było niesprawiedliwe. Możesz głęboko odetchnąć i powiedzieć słowami: „Jestem teraz zła!” 💜'
    }
  ],
  '8-9': [
    {
      text: 'Co to jest zasada bielizny?',
      tag: 'Bezpieczeństwo',
      answer: 'Zasada bielizny jest prosta: miejsca zakryte bielizną (klatka piersiowa, srom, pośladki) to Twoja strefa prywatna! Nikt nie ma prawa prosić o ich pokazanie ani ich dotykać. Jeśli czujesz się nieswojo — powiedz zaufanemu dorosłemu (nauczycielce, pedagogowi szkolnemu, babci) lub zadzwoń pod bezpłatny, anonimowy i całodobowy numer 116 111 🛡️'
    },
    {
      text: 'Dlaczego ruszają mi się i wypadają zęby?',
      tag: 'Ciało',
      answer: 'To naturalny znak wzrostu! Zęby mleczne ustępują miejsca stałym, mocnym zębom, które zostaną z Tobą na całe życie. Pamiętaj o myciu zębów rano i wieczorem.'
    },
    {
      text: 'Czasami boję się zasypiać w ciemności, co robić?',
      tag: 'Emocje',
      answer: 'Lęk przed ciemnością jest zupełnie normalny! Możesz poprosić o włączenie małej lampki nocnej lub uchylenie drzwi i zająć myśli spokojnym oddechem 🧸'
    },
    {
      text: 'Jak pogodzić się z przyjaciółką po kłótni?',
      tag: 'Przyjaźń',
      answer: 'Kłótnie zdarzają się nawet najlepszym przyjaciółkom! Podejdź i powiedz: „Zrobiło mi się smutno, ale zależy mi na naszej przyjaźni. Porozmawiajmy?”. Szczera rozmowa często pomaga 🫂'
    }
  ],
  '10-12': [
    {
      text: 'Kiedy zaczyna się pierwsza miesiączka?',
      tag: 'Miesiączka',
      answer: 'Dojrzewanie zaczyna się w normie między 8. a 14. rokiem życia. Pierwsza miesiączka pojawia się średnio około 12. roku życia, ale może zacząć się już w wieku 8 lat (albo później, nawet w wieku 15 lat) — wszystko to jest całkowicie normalne!'
    },
    {
      text: 'Dlaczego jedna pierś rośnie szybciej niż druga?',
      tag: 'Ciało',
      answer: 'Piersi niemal nigdy nie rosną jednocześnie! Różnica wielkości i delikatna tkliwość pod brodawką to naturalna cecha dojrzewania. Z czasem różnica zwykle się zmniejsza.'
    },
    {
      text: 'Co zrobić, jeśli okres zacznie się w szkole?',
      tag: 'Wskazówka SOS',
      answer: 'Bez paniki! Warto mieć w plecaku małą kosmetyczkę z 2–3 podpaskami i zapasową bielizną. Jeśli ich nie masz — podejdź do pielęgniarki szkolnej, nauczycielki albo koleżanki. To całkowicie normalna sytuacja!'
    }
  ],
  '13-15': [
    {
      text: 'Jak zmniejszyć ból brzucha w czasie okresu?',
      tag: 'Zdrowie',
      answer: 'Pomaga ciepły termofor na podbrzusze, herbata z melisy lub rumianku, lekki spacer i odpoczynek. Jeśli ból jest bardzo silny lub utrudnia funkcjonowanie, porozmawiaj z zaufanym dorosłym i lekarzem.'
    },
    {
      text: 'Dlaczego przed okresem wszystko mnie denerwuje?',
      tag: 'PMS',
      answer: 'To może być PMS — reakcja na wahania estrogenów i progesteronu. Nie wiń siebie za złość czy łzy. Zadbaj o sen, odpoczynek i chwilę spokoju.'
    },
    {
      text: 'Jak powiedzieć „nie”, gdy znajomi namawiają do czegoś?',
      tag: 'Granice',
      answer: 'Twoje granice to Twoje prawo. Wystarczy powiedzieć spokojnie i pewnie: „Nie mam na to ochoty” lub „To nie dla mnie”. W zdrowej relacji nikt nie zmusza Cię do zmiany zdania.'
    }
  ],
  default: [
    {
      text: 'Jak śledzić swój cykl menstruacyjny?',
      tag: 'Cykl',
      answer: 'Zapisuj pierwszy dzień każdego okresu w kalendarzu. U nastolatek prawidłowy cykl trwa od 21 do 45 dni (norma jest szersza niż u dorosłych), a w pierwszych 1–2 latach nieregularność jest częsta.'
    },
    {
      text: 'Czy nastolatki mogą bezpiecznie używać tamponów?',
      tag: 'Higiena',
      answer: 'Tak, pod warunkiem przestrzegania zasad bezpieczeństwa (NHS): umyj ręce, wybieraj najniższą potrzebną chłonność, zmieniaj tampon co 4–6 godzin i nigdy nie zostawiaj go dłużej niż 8 godzin, aby zminimalizować rzadkie ryzyko zespołu wstrząsu toksycznego (TSS).'
    }
  ]
};

// ========================================================
// UKRAINIAN LOCALIZATION (УКРАЇНСЬКА МОВА)
// ========================================================
export const STORIES_DATA_UK = [
  // ---------------- 5-7 YEARS STORIES (UK) ----------------
  {
    id: 'body-boss-5',
    targetAges: ['5-7'],
    categoryId: 'safety',
    categoryTitle: 'Я — господарка тіла',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Правило білизни: моє тіло — тільки моє!',
    subtitle: 'Як берегти особисті кордони та відрізняти добрі секрети від поганих',
    readTime: '2 хв',
    slidesCount: 5,
    badge: 'Для 5–7 років',
    sources: [
      { label: 'Рада Європи — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Національна дитяча гаряча лінія 116 111', url: 'https://la-strada.org.ua/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Твоє тіло належить тільки тобі! 🛡️',
        subtitle: 'Просте й важливе правило безпеки',
        illustration: 'shield-heart',
        text: 'Від верхівки до п’ят твоє тіло належить тільки тобі. Ніхто не має права торкатися тебе, якщо тобі це неприємно!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Правило білизни',
        text: 'Те, що сховано під білизною (груди, вульва та сідниці), — це твої особисті частини тіла. Їх не показують стороннім. Допомогти з ними може лише довірений дорослий (наприклад, під час купання у малюків) або лікар у присутності довіреного дорослого.',
        highlight: 'Під білизною — тільки твоя зона',
        illustration: 'swimsuit',
        tip: 'Якщо хтось просить показати особисті місця — одразу кажи «Ні!» і розкажи довіреному дорослому (вчительці, шкільному психологу, бабусі чи іншому дорослому, якому довіряєш).'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Добрі та погані секрети',
        text: 'Добрий секрет — це сюрприз на день народження, від якого радісно. А поганий секрет — коли тебе лякають, соромлять або просять нікому не казати. Погані секрети зберігати НЕ МОЖНА!',
        highlight: 'Поганий секрет — розкажи довіреному дорослому!',
        illustration: 'open-lock',
        tip: 'Ти завжди можеш звернутися до довіреного дорослого (вчительки, шкільного психолога, бабусі) або зателефонувати на безкоштовну, анонімну та цілодобову лінію 116 111.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Міні-гра',
        question: 'Правда чи Міф: Якщо хтось із родичів хоче тебе обійняти чи полоскотати, а тобі не хочеться, варто погодитися з ввічливості?',
        options: [
          { text: 'Правда — родичам краще не відмовляти, щоб нікого не образити', isCorrect: false },
          { text: 'Міф — завжди можна відмовитися і натомість помахати або дати «п’ять»', isCorrect: true }
        ],
        explanation: 'Міф! Навіть близьким ти завжди можеш сказати «Стоп!» або «Я зараз не хочу обійматися». Ввічливість ніколи не вимагає терпіти неприємні дотики.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Чудово! 🌟',
        text: 'Тепер ти знаєш Правило білизни та пам’ятаєш, до кого звернутися по допомогу (довірений дорослий або безкоштовна анонімна лінія 116 111).',
        promptContext: 'Розкажи простими словами про добрі та погані секрети',
        ctaText: 'Запитати у сестри'
      }
    ]
  },
  {
    id: 'clean-superhero-5',
    targetAges: ['5-7'],
    categoryId: 'hygiene',
    categoryTitle: 'Чистота і турбота',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Секрети щоденної чистоти',
    subtitle: 'Як правильно митися, чистити зуби та піклуватися про себе',
    readTime: '2 хв',
    slidesCount: 5,
    badge: 'Для 5–7 років',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Турбота про тіло — корисна звичка! ✨',
        subtitle: 'Прості правила на кожен день',
        illustration: 'shield-heart',
        text: 'Щодня твоє тіло бігає, стрибає і грається. Дізнаймося, як допомагати йому залишатися чистим і здоровим!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Чисті руки і свіжа білизна',
        text: 'Після прогулянки, туалету та перед їжею ми змиваємо невидимих мікробів водою з милом. А щоранку вдягаємо чисту бавовняну білизну.',
        highlight: 'Свіжа білизна щодня!',
        illustration: 'swimsuit',
        tip: 'Мий руки близько 20 секунд — поки співається коротка пісенька.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Золотий напрямок: спереду назад',
        text: 'Коли ти підмиваєш вульву в душі або витираєшся в туалеті, завжди рухайся від живота до спини (спереду назад). Так бактерії не потраплять у сечовивідні шляхи.',
        highlight: 'Завжди спереду назад 🌿',
        illustration: 'open-lock',
        tip: 'Для підмивання зовні достатньо теплої чистої води — звичайне ароматне мило може подразнювати ніжну шкіру.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Міні-гра',
        question: 'Що найкраще підходить для щоденного підмивання інтимної зони?',
        options: [
          { text: 'Звичайне ароматне мило, бо воно найкраще піниться', isCorrect: false },
          { text: 'Тепла чиста вода і завжди рух спереду назад', isCorrect: true }
        ],
        explanation: 'Для щоденного підмивання вульви зовні достатньо теплої чистої води (звичайне мило може подразнювати). Напрямок спереду назад захищає від інфекцій.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Чудово! 🫧',
        text: 'Тепер ти знаєш головні правила щоденної гігієни!',
        promptContext: 'Як правильно дбати про чистоту щодня?',
        ctaText: 'Поговорити із сестрою'
      }
    ]
  },
  {
    id: 'big-feelings-5',
    targetAges: ['5-7'],
    categoryId: 'emotions',
    categoryTitle: 'Мої почуття',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Великі почуття: злість, страх і сміливість',
    subtitle: 'Чому всі емоції важливі і як заспокоїтися за 3 вдихи',
    readTime: '2 хв',
    slidesCount: 5,
    badge: 'Для 5–7 років',
    sources: [
      { label: 'UNICEF — Supporting children’s emotional well-being', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Усі твої почуття — нормальні! 💜',
        subtitle: 'Радіти, сумувати й навіть злитися — можна',
        illustration: 'shield-heart',
        text: 'Іноді всередині світить сонце, а іноді приходить хмаринка. Відчувати образу, страх чи злість — зовсім не соромно!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Дихання «Квіточка і свічка»',
        text: 'Коли ти засмутилася чи злякалася, уяви ароматну квітку: повільно вдихни носом, а потім м’яко видихни ротом, ніби задуваєш свічку. Повтори 3 рази — дихання допоможе заспокоїтися.',
        highlight: 'Вдих — квіточка, видих — свічка 🌸',
        illustration: 'loud-voice',
        tip: 'Можна обійняти улюблену іграшку або попросити підтримки у довіреного дорослого.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Просити про допомогу — це сміливість',
        text: 'Якщо тебе хтось образив у садочку чи школі, або наснився страшний сон — розповісти про це довіреному дорослому — справжня сміливість!',
        highlight: 'Ти не сама, завжди можна попросити допомоги',
        illustration: 'open-lock',
        tip: 'Подумай про 3 довірених дорослих (наприклад, учителька, шкільний психолог, бабуся, батьки), яким ти можеш розповісти, якщо щось тривожить.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Міні-гра',
        question: 'Правда чи Міф: Коли злишся, краще приховати злість, щоб нікого не засмучувати?',
        options: [
          { text: 'Правда — краще вдати, що все гаразд', isCorrect: false },
          { text: 'Міф — злість природна, і про неї важливо говорити словами', isCorrect: true }
        ],
        explanation: 'Міф! І діти, і дорослі іноді зляться та плачуть. Головне — не ображати інших, а спокійно назвати свої почуття словами.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Ти дуже смілива! 🌈',
        text: 'Тепер ти знаєш, як помічати свої почуття й заспокоюватися!',
        promptContext: 'Мені трохи сумно або страшно, допоможи заспокоїтися',
        ctaText: 'Поговорити із сестрою'
      }
    ]
  },

  // ---------------- 8-9 YEARS STORIES (UK) ----------------
  {
    id: 'swimsuit-rule-8',
    targetAges: ['8-9'],
    categoryId: 'safety',
    categoryTitle: 'Моє тіло — мої кордони',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'Правило білизни та особисті кордони',
    subtitle: 'Чому інтимні зони належать лише тобі',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Для 8–9 років',
    sources: [
      { label: 'Рада Європи — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Національна дитяча гаряча лінія 116 111', url: 'https://la-strada.org.ua/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Твоє тіло належить тільки тобі',
        subtitle: 'Дізнайся найважливіше правило безпеки',
        illustration: 'shield-heart',
        text: 'Ти ростеш, навчаєшся і пізнаєш світ. Запамʼятай найважливіше: твоє тіло належить тільки тобі, і ніхто не має права змушувати тебе почуватися ніяково.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Що таке «Правило білизни»?',
        text: 'Місця, які закриває нижня білизна — груди, вульва та сідниці — це твої інтимні зони. Вони належать виключно тобі.',
        highlight: 'Місця під білизною — твоя приватна зона',
        illustration: 'swimsuit',
        tip: 'Ніхто не має права торкатися їх або просити показати. Виняток — огляд лікаря (у присутності довіреного дорослого) або необхідна допомога в догляді.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Добрі та погані таємниці',
        text: 'Добрий секрет — це сюрприз на день народження, від якого радісно. А якщо хтось просить нікому не розповідати про неприємні дотики або те, що лякає — це «поганий секрет». Про погані таємниці ЗАВЖДИ розкажи довіреному дорослому!',
        highlight: 'Не зберігай погані секрети наодинці!',
        illustration: 'open-lock',
        tip: 'Довірений дорослий — це вчителька, шкільний психолог, бабуся чи інший близький, якому ти довіряєш. Також працює безкоштовна, анонімна й цілодобова лінія 116 111.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Твоє гучне й сміливе «НІ!»',
        text: 'Якщо тебе хтось міцно обіймає, лоскоче або торкається, а тобі це не подобається — ти маєш повне право сказати: «Мені неприємно, перестань!». Навіть якщо це знайомий дорослий чи родич.',
        highlight: 'Слово «НІ» захищає тебе',
        illustration: 'loud-voice',
        tip: 'Ти не повинна бути зручною і терпіти, коли тобі неприємно або страшно.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Якщо знайома людина просить нікому не розповідати про її дотики, бо «це ваш секрет», що потрібно зробити?',
        options: [
          { text: 'Дотримати слова, бо секрети знайомих не можна видавати', isCorrect: false },
          { text: 'Розповісти довіреному дорослому (вчительці, шкільному психологу, бабусі) або зателефонувати на 116 111', isCorrect: true }
        ],
        explanation: 'Це «поганий секрет», і зберігати його не можна. Розповісти довіреному дорослому або зателефонувати на безкоштовну анонімну цілодобову лінію 116 111 — найправильніший крок.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Ти знаєш свої кордони! 🛡️',
        text: 'Тепер ти знаєш Правило білизни та памʼятаєш, що по допомогу завжди можна звернутися до довіреного дорослого або на номер 116 111.',
        promptContext: 'Що таке правило білизни і як сказати, якщо мені неприємно?',
        ctaText: 'Залишилися питання про безпеку? Запитай сестру'
      }
    ]
  },
  {
    id: 'growing-teeth-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'Як ми ростемо',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Чому випадають зуби та росте стопа',
    subtitle: 'Куди зникають молочні зуби і що підтримує здоровий зріст',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Для 8–9 років',
    sources: [
      { label: 'NHS — Taking care of children’s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      { label: 'NHS — Food for strong bones', url: 'https://www.nhs.uk/live-well/bone-health/food-for-strong-bones/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Як росте твоє тіло',
        subtitle: 'Зуби, стопи, сон і нові сантиметри',
        illustration: 'sprout',
        text: 'Помічала, як взуття, що було впору навесні, восени вже тисне? Твій організм просто зараз будує нові сантиметри зросту!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Куди йдуть молочні зуби?',
        text: 'Молочні зуби — тимчасові помічники. Коли щелепа підростає, під ними зʼявляються міцні постійні зуби. Вони виштовхують молочні, щоб залишитися з тобою на все життя!',
        highlight: 'Постійні зуби будуть із тобою все життя',
        illustration: 'tooth-sparkle',
        tip: 'Чисть зуби вранці та ввечері по 2 хвилини пастою з фтором.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Чому сон важливий для зросту?',
        text: 'Удень ти рухаєшся і вчишся, а під час глибокого сну організм активно виділяє гормон росту та відновлює мʼязи й кістки.',
        highlight: 'Регулярний сон підтримує зріст і відновлення',
        illustration: 'moon-stars',
        tip: 'У 8–9 років організму потрібно близько 9–11 годин сну на добу.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Чому всі ростуть з різною швидкістю?',
        text: 'В одному класі хтось уже високий, а хтось іще невисокий. Це генетика! Кожне тіло має свій власний ритм і досягне свого природного зросту.',
        highlight: 'У кожного свій темп розвитку',
        illustration: 'ladder-steps',
        tip: 'Для міцних кісток важливі кальцій (йогурт, сир, зелені овочі), вітамін D і рух на свіжому повітрі.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Що найбільше допомагає будувати міцні кістки під час зросту?',
        options: [
          { text: 'Лише фрукти — наприклад, яблука щодня', isCorrect: false },
          { text: 'Рух, повноцінний сон, а також кальцій і вітамін D у харчуванні', isCorrect: true }
        ],
        explanation: 'Фрукти корисні, але для міцних кісток організму передусім потрібні кальцій (молочні продукти, зелені овочі), вітамін D, регулярний сон і фізична активність.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Ти ростеш у своєму темпі! 🌱',
        text: 'Твоє тіло щодня виконує величезну роботу, щоб розвиватися.',
        promptContext: 'Чому випадають молочні зуби і як підтримувати здоровий зріст?',
        ctaText: 'Маєш питання про тіло? Запитай сестру'
      }
    ]
  },
  {
    id: 'emotions-friends-8',
    targetAges: ['8-9'],
    categoryId: 'emotions',
    categoryTitle: 'Мої почуття',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Сльози, злість та як дружити без образ',
    subtitle: 'Що робити, якщо образили в школі або трапилася сварка',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Для 8–9 років',
    sources: [
      { label: 'UNICEF — Mental health and emotions', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Кожна людина переживає різні емоції',
        subtitle: 'Радість, сум, злість і страх — навіщо вони потрібні?',
        illustration: 'rainbow-cloud',
        text: 'Іноді ми сміємося до сліз, а іноді хочеться сховатися під ковдру. Усі почуття природні — немає поганих емоцій!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Плакати — це не соромно!',
        text: 'Плач — природна реакція організму на сильні переживання. Він допомагає зняти емоційну напругу і дає близьким сигнал, що тобі потрібна підтримка.',
        highlight: 'Плач допомагає зняти напругу',
        illustration: 'tear-smile',
        tip: 'Не потрібно соромитися сліз — розмова з довіреним дорослим або подругою часто приносить полегшення.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Як остудити «дракона злості»?',
        text: 'Коли все дратує, спробуй вправу «Остуди гаряче какао»: повільно вдихни носом (до 3), а потім плавно видихни ротом (до 5). Повтори 3 рази!',
        highlight: 'Спокійний вдих — довший видих',
        illustration: 'cocoa-cup',
        tip: 'Злитися можна, але битися й обзиватися — ні.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Як помиритися з подругою?',
        text: 'Навіть найкращі подруги іноді сваряться. Скажи просто: «Мені стало прикро, але наша дружба мені важлива. Домовмося про нові правила?».',
        highlight: 'Говорити замість накопичувати образу',
        illustration: 'hand-hug',
        tip: 'Справжня дружба не вимагає відмовлятися від своєї думки.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Яка реакція найздоровіша, коли ти сильно розсердилася на подругу?',
        options: [
          { text: 'Вдати, що все гаразд, щоб не здатися неввічливою', isCorrect: false },
          { text: 'Зробити кілька спокійних вдихів і сказати: «Я злюся, мені потрібна пауза»', isCorrect: true }
        ],
        explanation: 'Злість природна і підказує про наші кордони. Пригнічувати її не корисно — краще заспокоїти дихання і ясно назвати свої почуття, не ображаючи інших.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Твої почуття важливі! 💜',
        text: 'Розуміти власні емоції — важлива навичка для школи, дружби та життя.',
        promptContext: 'Що робити, якщо мене ображають у школі або я сильно серджуся?',
        ctaText: 'Хочеш поговорити про почуття? Запитай сестру'
      }
    ]
  },
  {
    id: 'hygiene-superpower-8',
    targetAges: ['8-9'],
    categoryId: 'hygiene',
    categoryTitle: 'Щоденна гігієна',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Гігієна: секрети чистих рук та свіжості',
    subtitle: 'Як захищатися від невидимих мікробів щодня',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Для 8–9 років',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Світ невидимих мікробів',
        subtitle: 'Прості правила чистоти щодня',
        illustration: 'soap-bubble',
        text: 'На дверних ручках, олівцях і гойдалках живуть мільйони бактерій. Але в тебе є надійний захист: мило для рук, тепла вода і чистий рушник!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Правило пісеньки біля умивальника',
        text: 'Мий руки з милом щонайменше 20 секунд. За цей час піна змиває мікроби. Заспівай подумки приспів улюбленої пісні!',
        highlight: '20 секунд із водою та милом',
        illustration: 'hands-wash',
        tip: 'Не забувай мити між пальцями та під нігтями.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Свіжа білизна щодня',
        text: 'Білизну потрібно міняти щодня вранці або ввечері після душу. Тіло пітніє протягом дня, а дихаюча бавовна захищає шкіру від подразнень.',
        highlight: 'Свіжа білизна — щодня',
        illustration: 'clean-clothes',
        tip: 'Обирай білизну з мʼякої бавовни, у якій шкіра дихає.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Вечірній теплий душ',
        text: 'Теплий душ змиває піт і пил дня. Інтимну зону (вульву) зовні достатньо підмивати просто теплою чистою водою спереду назад.',
        highlight: 'Спереду назад — просте правило здоровʼя',
        illustration: 'shower-duck',
        tip: 'Витирайся власним чистим рушником та уникай звичайного ароматного мила в інтимній зоні.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Якщо руки не забруднені землею чи фарбою, чи потрібно їх мити перед їжею?',
        options: [
          { text: 'Ні, достатньо швидко сполоснути їх просто водою', isCorrect: false },
          { text: 'Так — бактерії не видно оком, і потрібно 20 секунд миття з милом', isCorrect: true }
        ],
        explanation: 'Бактерії та віруси мікроскопічні, тому руки виглядають чистими навіть коли на них багато мікробів. Просте ополіскування водою їх не змиває.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Чудове знання гігієни! 🧼',
        text: 'Піклуватися про своє тіло — проста звичка, яка береже здоровʼя.',
        promptContext: 'Як правильно доглядати за собою щодня?',
        ctaText: 'Маєш питання про гігієну? Запитай сестру'
      }
    ]
  },

  // ---------------- 10-12 & 13-15 & 16+ STORIES (UK) ----------------
  {
    id: 'periods-101',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'periods',
    categoryTitle: 'Дні місячних',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    title: 'Перші місячні: інструкція',
    subtitle: 'Що це таке, скільки крові та як підготуватися',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Найважливіше',
    sources: [
      { label: 'NHS — Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { label: 'NI Direct (NHS) — Periods & blood volume', url: 'https://www.nidirect.gov.uk/conditions/periods' },
      { label: 'NHS Inform — Safe tampon use & TSS', url: 'https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Перші місячні: спокійна інструкція',
        subtitle: 'Без страху, сорому і складних термінів',
        illustration: 'calendar-bloom',
        text: 'Перші місячні приходять у середньому близько 12 років, але в нормі можуть початися вже з 8 років (і до 15–16). Якщо помітила плямку на білизні — зроби глибокий вдих. З тобою все гаразд.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Скільки насправді виділяється крові?',
        text: 'Іноді здається, що крові дуже багато! У більшості за всю менструацію (3–7 днів) виділяється менше 80 мл рідини — у середньому близько 6–8 чайних ложок. Але обʼєм індивідуальний.',
        highlight: 'Зазвичай менше 80 мл (у середньому 6–8 ч. л.)',
        illustration: 'spoon-drop',
        tip: 'Якщо прокладка промокає щогодини-дві або є великі згустки, варто сказати довіреному дорослому і звернутися до лікаря.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Що носити в рюкзаку до школи?',
        text: 'Підготуй невеликий «екстрений набір»: косметичку з 2–3 прокладками, запасною білизною та серветками без ароматизаторів.',
        highlight: 'Маленька косметичка = спокій у школі',
        illustration: 'pouch-kit',
        tip: 'Якщо місячні почалися в школі — сміливо звернися до медсестри, вчительки чи подруги: це буває з кожною!'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Гігієна під час місячних',
        text: 'Змінюй прокладку кожні 3–4 години. Якщо користуєшся тампонами, обирай найнижчу потрібну поглинальність, змінюй кожні 4–6 годин і ніколи не залишай довше 8 годин (це знижує рідкісний ризик синдрому токсичного шоку — СТШ / TSS).',
        highlight: 'Прокладка 3–4 год • Тампон макс. 8 год',
        illustration: 'water-sparkle',
        tip: 'Для підмивання вульви зовні достатньо теплої чистої води (завжди спереду назад). Звичайне ароматне мило може подразнювати, а піхва очищається сама.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Яке правило про рух та гігієну під час місячних правильне?',
        options: [
          { text: 'Під час місячних краще повністю відмовитися від руху і митися звичайним ароматним милом', isCorrect: false },
          { text: 'Помірна активність (прогулянка, розтяжка) часто полегшує спазми, а для підмивання вульви достатньо теплої води', isCorrect: true }
        ],
        explanation: 'Легка активність покращує кровообіг і часто зменшує спазми. Але якщо відчуваєш сильний біль чи слабкість, ти маєш повне право відпочити.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Чудово! 🌸',
        text: 'Тепер ти знаєш перевірені факти про менструацію. Знання додають впевненості.',
        promptContext: 'Маю запитання про перші місячні: як підготуватися і з ким поговорити?',
        ctaText: 'Маєш питання про місячні? Запитай сестру'
      }
    ]
  },
  {
    id: 'body-changing',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'Моє тіло змінюється',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Груди, зріст та нове волосся',
    subtitle: 'Чому тіло росте нерівномірно і це повна норма',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Твоє тіло',
    sources: [
      { label: 'NHS — Puberty (normal start 8–14)', url: 'https://www.nhs.uk/conditions/puberty/' },
      { label: 'WHO — Adolescent health', url: 'https://www.who.int/health-topics/adolescent-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Моє тіло змінюється: привіт, дорослішання!',
        subtitle: 'Груди, зріст, волосся і нові запахи',
        illustration: 'flower-growth',
        text: 'Статеве дозрівання в нормі починається у будь-якому віці від 8 до 14 років. Гормони поступово перебудовують тіло — це відбувається стрибками, і багато змін можуть дивувати.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Одна грудь більша за іншу?',
        text: 'Груди майже ніколи не ростуть одночасно! Спочатку може зʼявитися чутливе ущільнення під одним соском, а друга приєднається за кілька місяців. Це цілком нормально.',
        highlight: 'Асиметрія — норма природи',
        illustration: 'mirror-balance',
        tip: 'Навіть у дорослих жінок права та ліва грудь дещо відрізняються.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Волосся на тілі та запах поту',
        text: 'Волосся під пахвами та в інтимній зоні — природна частина дорослішання. Потові залози теж працюють активніше, тому щоденний душ і мʼякий дезодорант допомагають почуватися свіжо.',
        highlight: 'Природний етап дорослішання',
        illustration: 'shower-fresh',
        tip: 'Обирай дезодоранти без спирту і памʼятай, що видалення волосся — лише особистий вибір.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Стрибки зросту та тимчасова незграбність',
        text: 'Іноді руки й ноги ростуть швидше за тулуб, і можна тимчасово чіплятися за кути меблів. Твій мозок швидко звикне до нових пропорцій!',
        highlight: 'Мозок адаптується до нових пропорцій',
        illustration: 'growing-plant',
        tip: 'Пий воду, рухайся і спи 8–10 годин — під час глибокого сну організм відновлюється та виділяє гормон росту.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Якщо в однієї дівчини дозрівання почалося в 9 років, а в її подруги — в 13 років, що це означає?',
        options: [
          { text: 'В однієї з них процес почався зарано чи запізно і потребує лікування', isCorrect: false },
          { text: 'Обидва варіанти — норма (дозрівання починається у віці від 8 до 14 років)', isCorrect: true }
        ],
        explanation: 'За даними NHS, статеве дозрівання у дівчат у нормі починається у будь-якому віці від 8 до 14 років. Кожне тіло має свій генетичний ритм.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Ти знаєш про себе більше 🌱',
        text: 'Твоє тіло розвивається у своєму темпі. Не порівнюй себе з однокласницями чи фото в інтернеті.',
        promptContext: 'Чи нормально, що одна грудь росте швидше і чутлива?',
        ctaText: 'Маєш питання про тіло? Запитай сестру'
      }
    ]
  },
  {
    id: 'emotions-pms',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'emotions',
    categoryTitle: 'Мої емоції',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'ПМС, перепади настрою та особисті кордони',
    subtitle: 'Чому перед місячними змінюється настрій і як берегти кордони',
    readTime: '2 хв',
    slidesCount: 6,
    badge: 'Психологія',
    sources: [
      { label: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/' },
      { label: 'Національна дитяча гаряча лінія 116 111', url: 'https://la-strada.org.ua/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Емоційні гойдалки',
        subtitle: 'ПМС, злість, сльози та особисті кордони',
        illustration: 'storm-rainbow',
        text: 'Щойно сміялася — а раптом хочеться плакати через дрібницю? Коливання естрогену й прогестерону можуть помітно впливати на настрій. Це абсолютно нормально!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Що таке ПМС?',
        text: 'Передменструальний синдром (ПМС) буває за кілька днів до місячних. Можна відчувати втому, роздратування чи більший апетит. Це фізіологічна реакція на гормони, а не поганий характер.',
        highlight: 'Зазвичай ПМС стихає з початком місячних',
        illustration: 'tea-relax',
        tip: 'Сон, прогулянка, теплий чай і відпочинок часто допомагають. Якщо ПМС дуже заважає життю, варто звернутися до лікаря.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Говори про свої потреби',
        text: 'Коли відчуваєш, що терпіння уривається, скажи близьким: «Мені потрібна хвилина наодинці». Ти маєш право на власний простір і тишу.',
        highlight: 'Спілкування допомагає берегти спокій',
        illustration: 'heart-bubble',
        tip: 'Коли напруга росте, допомагають рух, музика, нотатки або розмова з довіреною людиною.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Твої особисті кордони',
        text: 'Ніхто не має права торкатися тебе всупереч твоєму бажанню чи примушувати до чогось неприємного. Твоє «НІ» має повну силу і має поважатися кожним.',
        highlight: 'Твої кордони заслуговують на повагу',
        illustration: 'shield-star',
        tip: 'Якщо хтось порушує твої кордони (зокрема вдома чи в школі), поговори з довіреним дорослим або зателефонуй на безкоштовну, анонімну й цілодобову лінію 116 111.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Інтерактивний квіз',
        question: 'Якщо знайомий або близька людина наполягає на тому, чого ти не хочеш, і каже «не перебільшуй», що є правдою?',
        options: [
          { text: 'Краще поступитися, якщо це близька людина, щоб не зіпсувати стосунки', isCorrect: false },
          { text: 'Ти маєш право відстоювати своє «ні» — у здорових стосунках кордони поважають', isCorrect: true }
        ],
        explanation: 'У здорових стосунках ніхто не тисне і не соромить за відмову. Якщо відчуваєш тиск або страх, поговори з довіреним дорослим або зателефонуй на 116 111.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Бережи себе та свої кордони! 💜',
        text: 'Розуміння власних емоцій і кордонів — важлива навичка. Памʼятай про номер підтримки 116 111, якщо коли-небудь знадобиться розмова.',
        promptContext: 'Як впоратися зі злістю та перепадами настрою перед місячними?',
        ctaText: 'Хочеш поговорити про емоції? Запитай сестру'
      }
    ]
  }
];

export const DAILY_MYTHS_BY_AGE_UK = {
  '5-7': [
    {
      id: 'myth-hugs-5-uk',
      dateLabel: 'Міф дня (5–7 років)',
      question: 'Чи правда, що треба обов’язково обіймати кожного дорослого, навіть якщо не хочеться?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Твоє тіло належить тільки тобі! Ти можеш чемно помахати рукою або дати «п’ять», якщо зараз не хочеться обійматися.',
      actionText: 'Дізнатися правду'
    },
    {
      id: 'myth-crying-5-uk',
      dateLabel: 'Міф дня (5–7 років)',
      question: 'Чи правда, що сміливі дівчатка ніколи не бояться темряви і не плачуть?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Боятися і плакати — абсолютно нормально! Сміливість — це й уміння попросити допомоги у довіреного дорослого, коли страшно.',
      actionText: 'Перевірити себе'
    },
    {
      id: 'myth-front-back-5-uk',
      dateLabel: 'Факт дня (5–7 років)',
      question: 'Чи правда, що мити руки з милом і підмивати вульву теплою водою спереду назад захищає від мікробів?',
      isFact: true,
      shortAnswer: 'Це Правда!',
      fullExplanation: 'Тепла вода з милом змиває мікробів із рук, а підмивання теплою водою спереду назад береже сечовивідні шляхи від інфекцій.',
      actionText: 'Перевірити себе'
    }
  ],
  '8-9': [
    {
      id: 'myth-gum-stomach-8',
      dateLabel: 'Міф дня (8–9 років)',
      question: 'Чи правда, що якщо проковтнути жуйку, вона прилипне в животі на 7 років?',
      isFact: false,
      shortAnswer: 'Це кумедний Міф!',
      fullExplanation: 'Жуйку не варто ковтати, але в шлунку вона не залишається на роки. Травна система пересуває її далі, і за 1–2 дні вона виходить природно!',
      actionText: 'Дізнатися правду'
    },
    {
      id: 'myth-teeth-fall-8',
      dateLabel: 'Міф дня (8–9 років)',
      question: 'Чи правда, що постійні зуби можуть вирости вдруге, якщо їх не чистити?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Молочні зуби випадають лише один раз, а постійні виростають на все життя! Третього набору природа не дає, тому чистимо їх двічі на день.',
      actionText: 'Спростувати міф'
    },
    {
      id: 'myth-cry-weakness-8',
      dateLabel: 'Міф дня (8–9 років)',
      question: 'Чи правда, що плач від образи або болю означає слабкість?',
      isFact: false,
      shortAnswer: 'Це шкідливий Міф!',
      fullExplanation: 'Плач — природна емоційна реакція, яка допомагає зняти напругу. Плачуть і діти, і дорослі — у цьому немає нічого соромного.',
      actionText: 'Перевір себе'
    }
  ],
  default: [
    {
      id: 'myth-sweets-acne',
      dateLabel: 'Міф дня',
      question: 'Чи правда, що від шоколаду та солодощів одразу зʼявляються прищі?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Головна причина акне у підлітків — гормональні зміни в сальних залозах та бактерії, а не одна плитка шоколаду. Збалансоване харчування корисне, але шоколад сам по собі не причина акне.',
      actionText: 'Перевір себе'
    },
    {
      id: 'myth-hair-wash',
      dateLabel: 'Міф дня',
      question: 'Чи правда, що під час місячних не можна мити голову та приймати душ?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Митися під час місячних не тільки можна, але й важливо для гігієни! Теплий душ розслабляє мʼязи, часто полегшує спазми і дарує свіжість.',
      actionText: 'Дізнатися правду'
    },
    {
      id: 'myth-tampons-virginity',
      dateLabel: 'Міф дня',
      question: 'Чи правда, що підліткам не можна користуватися тампонами?',
      isFact: false,
      shortAnswer: 'Це Міф!',
      fullExplanation: 'Підлітки можуть користуватися тампонами, якщо їм зручно. Важливо дотримуватися правил безпеки (NHS): обирати найнижчу потрібну поглинальність, мити руки, змінювати кожні 4–6 годин і ніколи не залишати довше 8 годин, щоб знизити рідкісний ризик синдрому токсичного шоку (СТШ / TSS).',
      actionText: 'Спростувати міф'
    }
  ]
};

export const ICE_BREAKER_PROMPTS_BY_AGE_UK = {
  '5-7': [
    {
      text: 'Що таке правило білизни?',
      tag: 'Безпека',
      answer: 'Місця під білизною (груди, вульва, сідниці) належать тільки тобі! Ніхто не має права торкатися їх або просити показати. Якщо щось тривожить — розкажи довіреному дорослому (вчительці, психологу, бабусі чи батькам) або зателефонуй на безкоштовну анонімну лінію 116 111 🛡️'
    },
    {
      text: 'Мені страшно в темряві, допоможи!',
      tag: 'Сміливість',
      answer: 'Боятися темряви — зовсім нормально! Зроби 3 повільні вдихи «квіточка — свічка», обійми улюблену іграшку й попроси увімкнути нічник 🌟'
    },
    {
      text: 'Чому я іноді злюся?',
      tag: 'Почуття',
      answer: 'Злитися — нормально, злість підказує, що тобі щось не сподобалося. Можна глибоко подихати і сказати словами: «Я зараз злюся!» 💜'
    }
  ],
  '8-9': [
    {
      text: 'Що таке правило білизни?',
      tag: 'Безпека',
      answer: 'Правило білизни просте: місця під білизною (груди, вульва, сідниці) — твоя приватна зона! Ніхто не має права просити їх показати чи торкатися їх. Якщо відчуваєш дискомфорт — розкажи довіреному дорослому (вчительці, шкільному психологу, бабусі) або зателефонуй на 116 111 🛡️'
    },
    {
      text: 'Чому хитаються та випадають зуби?',
      tag: 'Тіло',
      answer: 'Це природний знак зросту! Молочні зуби звільняють місце міцним постійним зубам, які будуть із тобою все життя. Чисть їх вранці та ввечері.'
    },
    {
      text: 'Іноді боюсь засинати в темряві, що робити?',
      tag: 'Емоції',
      answer: 'Боятися темряви — цілком нормально! Можна увімкнути маленький нічник або залишити двері відчиненими й зробити кілька спокійних вдихів 🧸'
    },
    {
      text: 'Як помиритися з подругою після сварки?',
      tag: 'Дружба',
      answer: 'Сварки трапляються в усіх! Підійди і скажи: «Мені було сумно, але наша дружба мені важлива. Поговорімо?». Щира розмова часто допомагає 🫂'
    }
  ],
  '10-12': [
    {
      text: 'Коли починаються перші місячні?',
      tag: 'Місячні',
      answer: 'Статеве дозрівання починається в нормі від 8 до 14 років. Перші місячні приходять у середньому близько 12 років, але можуть початися вже у 8 років (або пізніше, до 15–16) — усе це норма!'
    },
    {
      text: 'Чому одна грудь росте швидше за іншу?',
      tag: 'Тіло',
      answer: 'Груди майже ніколи не ростуть одночасно! Різниця в розмірі та легка чутливість під соском — природна ознака дорослішання. З часом різниця зазвичай зменшується.'
    },
    {
      text: 'Що робити, якщо місячні почалися в школі?',
      tag: 'Порада SOS',
      answer: 'Без паніки! Зручно тримати в рюкзаку маленьку косметичку з 2–3 прокладками і запасною білизною. Якщо їх немає — звернися до шкільної медсестри, вчительки чи подруги.'
    }
  ],
  '13-15': [
    {
      text: 'Як зменшити біль у животі під час місячних?',
      tag: 'Здоровʼя',
      answer: 'Допомагає тепла грілка на низ живота, чай із ромашки або меліси, легка прогулянка та відпочинок. Якщо біль дуже сильний — поговори з довіреним дорослим і лікарем.'
    },
    {
      text: 'Чому перед місячними все дратує?',
      tag: 'ПМС',
      answer: 'Це може бути ПМС — реакція на коливання естрогену та прогестерону. Не звинувачуй себе за злість чи сльози. Подбай про сон, відпочинок і спокій.'
    },
    {
      text: 'Як сказати «ні», коли друзі підмовляють до чогось?',
      tag: 'Кордони',
      answer: 'Твої кордони — твоє право. Достатньо сказати спокійно і впевнено: «Я не хочу цього робити» або «Мені це не підходить». У здорових стосунках твоє рішення поважають.'
    }
  ],
  default: [
    {
      text: 'Як вести календар циклу?',
      tag: 'Цикл',
      answer: 'Позначай перший день кожних місячних у календарі. У підлітків нормальний цикл триває від 21 до 45 днів (норма ширша, ніж у дорослих), а в перші 1–2 роки нерегулярність — часте явище.'
    },
    {
      text: 'Чи безпечні тампони для підлітків?',
      tag: 'Гігієна',
      answer: 'Так, за умови дотримання правил безпеки (NHS): мий руки, обирай найнижчу потрібну поглинальність, змінюй тампон кожні 4–6 годин і ніколи не залишай довше 8 годин, щоб знизити рідкісний ризик синдрому токсичного шоку (СТШ / TSS).'
    }
  ]
};

export const DAILY_MYTHS_BY_AGE_EN = {
  '5-7': [
    {
      id: 'myth-hugs-5-en',
      dateLabel: 'Fact or Myth (5–7 yrs)',
      question: 'Do you have to hug every grown-up even when you do not feel like it?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Your body belongs only to you! You can politely wave hello or give a high-five whenever you do not want a hug.',
      actionText: 'Learn the truth'
    },
    {
      id: 'myth-crying-5-en',
      dateLabel: 'Fact or Myth (5–7 yrs)',
      question: 'Is it true that brave girls never cry or feel scared of the dark?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Crying and feeling scared are completely normal! Being brave includes asking a trusted adult for help when you feel scared.',
      actionText: 'Check yourself'
    },
    {
      id: 'myth-front-back-5-en',
      dateLabel: 'Fact or Myth (5–7 yrs)',
      question: 'Does washing hands with soap and washing/wiping front-to-back help keep germs away?',
      isFact: true,
      shortAnswer: 'That is True!',
      fullExplanation: 'Warm water and soap wash away invisible germs on your hands, and washing or wiping front-to-back protects your urinary tract from infections.',
      actionText: 'Check yourself'
    }
  ],
  '8-9': [
    {
      id: 'en-myth-8-1',
      dateLabel: 'Fact or Myth (8–9 yrs)',
      question: 'Is it true that baby teeth fall out because you ate too many candies?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Baby teeth fall out because strong permanent teeth are growing underneath and gently pushing them out! Sugary snacks can cause cavities, so brush twice a day, but they are not why baby teeth get loose.',
      actionText: 'Learn the truth'
    },
    {
      id: 'en-myth-8-2',
      dateLabel: 'Fact or Myth (8–9 yrs)',
      question: 'Is it true that crying when you feel hurt or sad means you are weak?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Crying is a normal emotional response that helps release tension. Both kids and adults cry sometimes — there is nothing shameful about it.',
      actionText: 'Learn the truth'
    }
  ],
  '10-12': [
    {
      id: 'en-myth-10-1',
      dateLabel: 'Fact or Myth (10–12 yrs)',
      question: 'Is it true that you should not shower or wash your hair during your period?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Showering during your period is both safe and important for hygiene. Warm water can also help relax muscles and ease cramps.',
      actionText: 'Learn the truth'
    },
    {
      id: 'en-myth-10-2',
      dateLabel: 'Fact or Myth (10–12 yrs)',
      question: 'Is it true that breasts should grow at the exact same speed on both sides?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Most girls experience one breast growing a little faster than the other during puberty. Slight asymmetry is completely normal.',
      actionText: 'Learn the truth'
    }
  ],
  '13-15': [
    {
      id: 'en-myth-13-1',
      dateLabel: 'Fact or Myth (13–15 yrs)',
      question: 'Is it true that chocolate and sweets immediately cause acne?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Acne in puberty is primarily caused by hormonal changes making oil glands more active and bacteria — not a single bar of chocolate.',
      actionText: 'Learn the truth'
    },
    {
      id: 'en-myth-13-2',
      dateLabel: 'Fact or Myth (13–15 yrs)',
      question: 'Is it true that irregular periods during the first 2 years are an illness?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'For teens, normal menstrual cycles range from 21 to 45 days (wider than the adult range), and irregularity during the first 1–2 years is common.',
      actionText: 'Learn the truth'
    }
  ],
  default: [
    {
      id: 'en-myth-def-1',
      dateLabel: 'Fact or Myth',
      question: 'Is it true that teenagers cannot use tampons?',
      isFact: false,
      shortAnswer: 'That is a Myth!',
      fullExplanation: 'Teens can use tampons if they feel comfortable with them. Always follow NHS safety rules: use the lowest absorbency needed, wash your hands, change every 4–6 hours, and never leave one in longer than 8 hours to minimize the rare risk of Toxic Shock Syndrome (TSS).',
      actionText: 'Learn the truth'
    }
  ]
};

export const ICE_BREAKER_PROMPTS_BY_AGE_EN = {
  '5-7': [
    {
      text: 'What is the Underwear Rule?',
      tag: 'Safety',
      answer: 'The parts of your body covered by your underwear (chest, vulva, buttocks) belong only to you! No one is allowed to touch them or ask to see them. If anyone makes you feel uncomfortable, tell a trusted adult (a teacher, school counselor, grandmother, or parent) or call 116 111 (Europe) / 1-800-422-4453 (US) 🛡️'
    },
    {
      text: 'I feel scared in the dark, help!',
      tag: 'Bravery',
      answer: 'Feeling scared in the dark is totally normal! Try 3 slow "smell the flower, blow out the candle" breaths, hug a favorite plushie, and ask for a small nightlight 🌟'
    },
    {
      text: 'Why do I feel angry sometimes?',
      tag: 'Feelings',
      answer: 'Feeling angry is totally okay — it just means something felt unfair or upsetting. Take a deep breath and use your words: "I feel angry right now!" 💜'
    }
  ],
  '8-9': [
    {
      text: 'What is the Underwear Rule?',
      tag: 'Safety',
      answer: 'The Underwear Rule is simple: areas covered by your underwear (chest, vulva, buttocks) belong only to you! No one has the right to touch them or ask to see them. If you feel uncomfortable, tell a trusted adult (teacher, school counselor, grandmother) or call 116 111 / 1-800-422-4453 🛡️'
    },
    {
      text: 'Why do my baby teeth wobble and fall out?',
      tag: 'Body',
      answer: 'You are growing! Baby teeth make room for strong permanent teeth that will stay with you your whole life. Keep brushing them morning and night ✨'
    },
    {
      text: 'I am sometimes scared to sleep in the dark, what should I do?',
      tag: 'Emotions',
      answer: 'Being afraid of the dark is completely normal. A gentle nightlight, an open bedroom door, and slow breathing can help you feel calmer 🧸'
    },
    {
      text: 'How can I make up with a friend after an argument?',
      tag: 'Friendship',
      answer: 'Arguments happen to everyone. You can say: "I felt sad about our argument, and our friendship matters to me. Can we talk?" Honest conversations help 💜'
    }
  ],
  '10-12': [
    {
      text: 'When do periods usually start?',
      tag: 'Period',
      answer: 'Puberty normally begins anywhere between ages 8 and 14. The first period starts around age 12 on average, though starting as early as 8 (or up to 15–16) is normal!'
    },
    {
      text: 'Is it normal that one breast is bigger than the other?',
      tag: 'Body Changes',
      answer: 'Yes! Breasts almost never grow at the exact same speed. One might start growing several months earlier, and differences usually even out over time.'
    },
    {
      text: 'What if my period starts at school?',
      tag: 'SOS Tip',
      answer: 'Do not panic! Keep a small pouch in your backpack with 2–3 pads and spare underwear. If you do not have one, ask the school nurse, a teacher, or a friend.'
    }
  ],
  '13-15': [
    {
      text: 'How to relieve period cramps?',
      tag: 'Health',
      answer: 'Try a warm heating pad on your lower abdomen, herbal tea, gentle stretching, and rest. If cramps are severe or interfere with school, talk to a trusted adult and a doctor 🫂'
    },
    {
      text: 'Why does everything irritate me before my period?',
      tag: 'PMS',
      answer: 'That can be PMS — shifting estrogen and progesterone levels. Do not blame yourself for feeling emotional. Prioritize sleep, rest, and quiet time.'
    },
    {
      text: 'How to say "no" when friends pressure me?',
      tag: 'Boundaries',
      answer: 'Your boundaries matter. You can say calmly and firmly: "I do not feel comfortable doing this." In healthy friendships, your choice is respected without pressure.'
    }
  ],
  default: [
    {
      text: 'How to track my cycle?',
      tag: 'Cycle',
      answer: 'Mark the first day of each period on a calendar. For teenagers, normal cycles range from 21 to 45 days (wider than in adults), and irregularity in the first 1–2 years is common.'
    },
    {
      text: 'Are tampons safe for teenagers?',
      tag: 'Hygiene',
      answer: 'Yes, when following NHS safety rules: wash your hands, use the lowest absorbency needed, change every 4–6 hours, and never leave a tampon in for more than 8 hours to reduce the rare risk of Toxic Shock Syndrome (TSS).'
    }
  ]
};

// ========================================================
// ENGLISH LOCALIZATION (ENGLISH)
// ========================================================
export const STORIES_DATA_EN = [
  // ---------------- 5-7 YEARS STORIES (EN) ----------------
  {
    id: 'body-boss-5',
    targetAges: ['5-7'],
    categoryId: 'safety',
    categoryTitle: 'My Body Is Mine',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'The Underwear Rule: My Body Belongs to Me!',
    subtitle: 'How to protect your personal space and spot tricky secrets',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Ages 5–7',
    sources: [
      { label: 'Council of Europe — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Child Helpline 116 111 / Find A Helpline', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Your Body Belongs Only to You! 🛡️',
        subtitle: 'A simple, important safety rule',
        illustration: 'shield-heart',
        text: 'From the top of your head to the tips of your toes, your body belongs only to you. Nobody is allowed to touch you in a way that feels uncomfortable!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'The Underwear Rule',
        text: 'The parts of your body covered by your underwear (chest, vulva, and buttocks) are private. Only a trusted adult (when helping young children bathe) or a doctor with a trusted adult present may check them.',
        highlight: 'Under your underwear is your private zone',
        illustration: 'swimsuit',
        tip: 'If anyone asks to see or touch your private parts, say a loud "NO!" and tell a trusted adult (a teacher, school counselor, grandmother, or another adult you trust).'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Happy Surprises vs. Tricky Secrets',
        text: 'A happy surprise is a birthday gift that makes people smile. A tricky secret makes you feel scared or asks you to hide something from everyone. NEVER keep tricky secrets!',
        highlight: 'Always tell a trusted adult about tricky secrets!',
        illustration: 'open-lock',
        tip: 'You can always talk to a trusted adult (like a teacher, school counselor, or grandmother) or call a free, anonymous, 24/7 helpline: 116 111 (Europe) or 1-800-422-4453 (US).'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini Quiz',
        question: 'Fact or Myth: If a relative wants to hug or tickle you and you do not feel like it, should you agree just to be polite?',
        options: [
          { text: 'Fact — it is better not to refuse family so nobody feels hurt', isCorrect: false },
          { text: 'Myth — you can always say no and offer a wave or high-five instead', isCorrect: true }
        ],
        explanation: 'Myth! Even with family members, you always have the right to say "Stop!" or "I do not want a hug right now." Politeness never requires tolerating unwanted touch.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Great Job! 🌟',
        text: 'Now you know the Underwear Rule and who can help (a trusted adult or free, anonymous 24/7 helpline 116 111 / 1-800-422-4453).',
        promptContext: 'Tell me simply about happy surprises vs tricky secrets',
        ctaText: 'Ask Big Sister'
      }
    ]
  },
  {
    id: 'clean-superhero-5',
    targetAges: ['5-7'],
    categoryId: 'hygiene',
    categoryTitle: 'Clean & Healthy',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Daily Cleanliness Habits',
    subtitle: 'How to wash hands, stay fresh, and care for your body',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Ages 5–7',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Caring for Your Body Is a Great Habit! ✨',
        subtitle: 'Easy habits for every single day',
        illustration: 'shield-heart',
        text: 'Every day your body runs, jumps, and plays. Let us learn simple ways to keep it clean, comfy, and healthy!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Soapy Hands & Fresh Underwear',
        text: 'After playing outside, using the bathroom, and before eating, soap and water wash away invisible germs. And every morning we put on fresh cotton underwear.',
        highlight: 'Fresh cotton underwear every day!',
        illustration: 'swimsuit',
        tip: 'Wash your hands for 20 seconds — about the time it takes to sing Happy Birthday twice.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'The Golden Direction: Front to Back',
        text: 'When you wash your vulva in the bath or wipe in the bathroom, always go from front to back (tummy toward back). That keeps bacteria away from the urinary tract.',
        highlight: 'Always wipe and wash front to back 🌿',
        illustration: 'open-lock',
        tip: 'Plain warm water is enough for washing the outside intimate area — scented soaps can irritate delicate skin.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini Quiz',
        question: 'What is best for daily washing of the intimate area?',
        options: [
          { text: 'Regular scented soap because it makes the most bubbles', isCorrect: false },
          { text: 'Plain warm water, always washing from front to back', isCorrect: true }
        ],
        explanation: 'Plain warm water is all you need for washing the vulva externally — scented soap can cause irritation. Going front to back helps prevent infections.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'Well Done! 🫧',
        text: 'Now you know the key habits for staying clean and healthy!',
        promptContext: 'How can I take good care of my body every day?',
        ctaText: 'Chat with Big Sister'
      }
    ]
  },
  {
    id: 'big-feelings-5',
    targetAges: ['5-7'],
    categoryId: 'emotions',
    categoryTitle: 'Big Feelings',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Big Feelings: Anger, Fear & Bravery',
    subtitle: 'Why every feeling is okay and how to calm down in 3 breaths',
    readTime: '2 min',
    slidesCount: 5,
    badge: 'Ages 5–7',
    sources: [
      { label: 'UNICEF — Supporting children’s emotional well-being', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'All of Your Feelings Are Okay! 💜',
        subtitle: 'Happy, sad, scared, or mad — every feeling belongs',
        illustration: 'shield-heart',
        text: 'Sometimes it feels sunny inside, and sometimes a storm cloud rolls in. Feeling upset, scared, or angry is never something to be ashamed of!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Flower & Candle Breathing',
        text: 'When you feel upset or scared, pretend you are holding a flower: breathe in slowly through your nose, then gently blow out a birthday candle through your mouth. Do it 3 times!',
        highlight: 'Smell the flower, blow out the candle 🌸',
        illustration: 'loud-voice',
        tip: 'Hugging a favorite stuffed animal or asking a trusted adult for support helps too.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Asking for Help Is Brave',
        text: 'If someone was mean at kindergarten or school, or you had a bad dream, telling a trusted adult is not tattling — it is brave!',
        highlight: 'You are never alone',
        illustration: 'open-lock',
        tip: 'Pick 3 trusted adults (such as a teacher, school counselor, grandmother, or parent) you can talk to when something worries you.'
      },
      {
        id: 4,
        type: 'quiz',
        title: 'Mini Quiz',
        question: 'Fact or Myth: When you feel angry, is it better to hide it so you do not bother anyone?',
        options: [
          { text: 'Fact — it is better to pretend everything is fine', isCorrect: false },
          { text: 'Myth — anger is natural, and it helps to talk about it calmly', isCorrect: true }
        ],
        explanation: 'Myth! Everyone cries and feels angry sometimes. What matters is not hurting others and using words to express your feelings.'
      },
      {
        id: 5,
        type: 'completion',
        title: 'You Are So Brave! 🌈',
        text: 'Now you know how to notice your feelings and calm down!',
        promptContext: 'I feel a little sad or scared, help me calm down',
        ctaText: 'Chat with Big Sister'
      }
    ]
  },

  // ---------------- 8-9 YEARS STORIES (EN) ----------------
  {
    id: 'swimsuit-rule-8',
    targetAges: ['8-9'],
    categoryId: 'safety',
    categoryTitle: 'My Body — My Boundaries',
    categoryIcon: 'Shield',
    categoryColor: 'mint',
    title: 'The Underwear Rule & Personal Boundaries',
    subtitle: 'Why private areas belong only to you',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'For ages 8–9',
    sources: [
      { label: 'Council of Europe — The Underwear Rule', url: 'https://www.coe.int/en/web/children/the-underwear-rule' },
      { label: 'Child Helpline 116 111 / Find A Helpline', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Your Body Belongs Only to You',
        subtitle: 'Learn the most important safety rule',
        illustration: 'shield-heart',
        text: 'You are growing, learning, and exploring the world. Remember the most important thing: your body belongs only to you, and nobody has the right to make you feel uncomfortable.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'What is the Underwear Rule?',
        text: 'The parts of your body covered by underwear — chest, vulva, and buttocks — are your private areas. They belong exclusively to you.',
        highlight: 'Private areas belong only to you',
        illustration: 'swimsuit',
        tip: 'No one has the right to touch them or ask to see them. The only exceptions are medical exams with a trusted adult present or necessary care.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Good and Bad Secrets',
        text: 'A good secret is a birthday surprise that makes people happy. If someone asks you to hide an uncomfortable touch or something scary, that is a "bad secret." ALWAYS tell a trusted adult!',
        highlight: 'Never keep bad secrets alone!',
        illustration: 'open-lock',
        tip: 'A trusted adult can be a teacher, school counselor, grandmother, or another adult you trust. You can also call a free, anonymous, 24/7 helpline: 116 111 (Europe) or 1-800-422-4453 (US).'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Your Clear and Brave "NO!"',
        text: 'If someone hugs, tickles, or touches you when you do not want it, you have every right to say: "I do not like this, please stop!" Even if it is a familiar adult or relative.',
        highlight: 'The word "NO" protects you',
        illustration: 'loud-voice',
        tip: 'You never have to stay quiet at the expense of your comfort or safety.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'If someone you know asks you not to tell anyone about their touch because "it is our secret," what should you do?',
        options: [
          { text: 'Keep your promise, because secrets with people you know should not be shared', isCorrect: false },
          { text: 'Tell a trusted adult (like a teacher, school counselor, or grandmother) or call 116 111 / 1-800-422-4453', isCorrect: true }
        ],
        explanation: 'That is a "bad secret" and should never be kept. Telling a trusted adult or calling a free, anonymous 24/7 helpline is the safest step.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'You Know Your Boundaries! 🛡️',
        text: 'Now you know the Underwear Rule and remember you can always reach out to a trusted adult or call 116 111 / 1-800-422-4453.',
        promptContext: 'What is the Underwear Rule and how can I say no if I feel uncomfortable?',
        ctaText: 'Have questions about safety? Ask sister'
      }
    ]
  },
  {
    id: 'growing-teeth-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'How We Grow',
    categoryIcon: 'Sparkles',
    categoryColor: 'peach',
    title: 'Why Baby Teeth Fall Out and Feet Grow',
    subtitle: 'Where baby teeth go and what supports healthy growth',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'For ages 8–9',
    sources: [
      { label: 'NHS — Taking care of children’s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      { label: 'NHS — Food for strong bones', url: 'https://www.nhs.uk/live-well/bone-health/food-for-strong-bones/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'How Your Body Grows',
        subtitle: 'Teeth, feet, sleep, and new milestones',
        illustration: 'sprout',
        text: 'Notice how shoes that fit in spring feel tight in autumn? Your body is busy building new centimeters right now!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Where Do Baby Teeth Go?',
        text: 'Baby teeth are temporary helpers. As your jaw grows, strong permanent teeth grow underneath and gently push baby teeth out to stay with you for life!',
        highlight: 'Loose teeth mean strong permanent ones are coming',
        illustration: 'tooth',
        tip: 'Brush twice a day for 2 minutes with fluoride toothpaste.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'How Sleep Supports Growth',
        text: 'During deep sleep, your body releases growth hormone and repairs muscles and bones. Getting 9–11 hours of sleep each night supports healthy growth and energy.',
        highlight: 'Regular sleep supports growth and recovery',
        illustration: 'moon-stars',
        tip: 'A calm bedtime routine helps you get deeper, better rest.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Everyone Grows at Their Own Pace',
        text: 'In any classroom, some kids are taller and others are shorter — that is genetics! Every body reaches its own natural height in its own time.',
        highlight: 'Every body has its own natural pace',
        illustration: 'warm-heart',
        tip: 'Strong bones need calcium (yogurt, cheese, leafy greens), vitamin D, and active play outdoors.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'What helps build strong bones the most while you are growing?',
        options: [
          { text: 'Eating only fruit, such as apples every day', isCorrect: false },
          { text: 'Active movement, good sleep, plus calcium and vitamin D in your diet', isCorrect: true }
        ],
        explanation: 'Fruit is healthy, but strong bones specifically need calcium (like dairy and leafy greens), vitamin D, regular movement, and good sleep.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'You Are Growing at Your Own Pace! 🌟',
        text: 'Every tooth and every centimeter is part of your unique journey.',
        promptContext: 'Why do baby teeth fall out and how can I support healthy growth?',
        ctaText: 'Want to ask more about growing? Ask sister'
      }
    ]
  },
  {
    id: 'emotions-friends-8',
    targetAges: ['8-9'],
    categoryId: 'emotions',
    categoryTitle: 'Friendship & Feelings',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'School, Friends, and Hurt Feelings',
    subtitle: 'How to make up after quarrels and express feelings',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'For ages 8–9',
    sources: [
      { label: 'UNICEF — Mental health and emotions', url: 'https://www.unicef.org/parenting/mental-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Every Person Feels Many Emotions',
        subtitle: 'Joy, sadness, anger, and friendship',
        illustration: 'sun-cloud',
        text: 'Sometimes we laugh until our stomachs hurt, and sometimes we want to hide under a blanket and cry. All feelings are natural and important!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'All Feelings Are Allowed',
        text: 'It is okay to feel angry, sad, or upset. Crying helps release emotional tension and lets people know you need support. What matters is expressing feelings without hurting anyone.',
        highlight: 'Feelings are always valid',
        illustration: 'heart-spark',
        tip: 'When angry, take three slow breaths or talk to a trusted adult.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Why Friends Argue',
        text: 'Even best friends have different ideas sometimes. Disagreements happen not because a friendship is over, but because you both want different things right now.',
        highlight: 'Disagreements can be worked through',
        illustration: 'puzzle-hands',
        tip: 'Wait until anger cools down, then talk calmly.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Helpful Words for Making Peace',
        text: 'Instead of "You ruined everything!", try "I felt sad when that happened, and I value our friendship. Can we talk?" Sharing your feelings solves conflicts better than blaming.',
        highlight: 'Talk about your feelings, not blame',
        illustration: 'handshake',
        tip: 'True friendship never requires giving up your own voice.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'What is the healthiest response when you feel very angry at a friend?',
        options: [
          { text: 'Pretend nothing happened so you do not seem impolite', isCorrect: false },
          { text: 'Take slow breaths and say: "I feel angry and need a few minutes"', isCorrect: true }
        ],
        explanation: 'Anger is natural and signals your boundaries. Taking a breath and naming your feelings calmly helps resolve conflicts without hurting anyone.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Your Feelings Matter! 🌸',
        text: 'Understanding your emotions helps you at school, with friends, and at home.',
        promptContext: 'How to make peace with a friend and manage anger?',
        ctaText: 'Have a question about friends? Ask sister'
      }
    ]
  },
  {
    id: 'hygiene-superpower-8',
    targetAges: ['8-9'],
    categoryId: 'body',
    categoryTitle: 'Daily Habits',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Daily Hygiene: Clean Hands & Freshness',
    subtitle: 'Why we wash hands, brush teeth, and shower daily',
    readTime: '2 min',
    slidesCount: 6,
    badge: 'For ages 8–9',
    sources: [
      { label: 'WHO — Hand Hygiene', url: 'https://www.who.int/campaigns/world-hand-hygiene-day' },
      { label: 'NHS — Keeping your vagina and vulva clean and healthy', url: 'https://www.nhs.uk/live-well/sexual-health/keeping-your-vagina-clean-and-healthy/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Your Daily Hygiene Habits',
        subtitle: 'Soap, warm water, and staying healthy',
        illustration: 'soap-bubble',
        text: 'Taking care of your body each day protects you from germs and helps you feel fresh and comfortable!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'The 20-Second Handwash',
        text: 'Wash hands with soap before meals, after playing outside, and after using the restroom. Sing "Happy Birthday" twice while lathering between fingers and under nails!',
        highlight: 'Wash hands for 20 seconds with soap',
        illustration: 'clean-hands',
        tip: 'Dry your hands with a clean personal towel.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Brushing Teeth Twice a Day',
        text: 'Brushing morning and night for 2 minutes with fluoride toothpaste protects permanent teeth from cavities.',
        highlight: 'Two minutes morning and night',
        illustration: 'happy-tooth',
        tip: 'Replace your toothbrush every 3 months.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Gentle Intimate Hygiene',
        text: 'Your vulva only needs plain warm water on the outside, always washing from front to back. Wear fresh breathable cotton underwear every day.',
        highlight: 'Wash front to back with plain warm water',
        illustration: 'gentle-drop',
        tip: 'Avoid scented soaps or bubble baths on the intimate area.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'If your hands do not have visible dirt on them, do you still need to wash them before eating?',
        options: [
          { text: 'No, a quick rinse with plain water is enough', isCorrect: false },
          { text: 'Yes — germs are microscopic and need 20 seconds of washing with soap', isCorrect: true }
        ],
        explanation: 'Germs are invisible to the naked eye, so hands can look clean while carrying bacteria. Rinsing with water alone does not remove them.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Great Hygiene Knowledge! 🧼',
        text: 'Simple daily care habits protect your health every day.',
        promptContext: 'How to wash properly and keep teeth healthy?',
        ctaText: 'Curious about body care? Ask sister'
      }
    ]
  },
  // ---------------- 10-15+ YEARS STORIES (EN) ----------------
  {
    id: 'periods-101',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'Body & Health',
    categoryIcon: 'Droplet',
    categoryColor: 'peach',
    title: 'First Menstruation (Period)',
    subtitle: 'What happens, how much blood, and how to prepare',
    readTime: '3 min',
    slidesCount: 6,
    badge: 'Essential',
    sources: [
      { label: 'NHS — Starting your periods', url: 'https://www.nhs.uk/conditions/periods/starting-periods/' },
      { label: 'NI Direct (NHS) — Periods & blood volume', url: 'https://www.nidirect.gov.uk/conditions/periods' },
      { label: 'NHS Inform — Safe tampon use & TSS', url: 'https://www.nhsinform.scot/healthy-living/womens-health/girls-and-young-women-puberty-to-around-25/periods-and-menstrual-health/stuck-or-lost-tampon/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Your First Period: Calm Guide',
        subtitle: 'Everything about periods without awkwardness',
        illustration: 'lotus',
        text: 'Periods start around age 12 on average, though starting anywhere from age 8 onward (up to 15–16) is normal. If you noticed blood on your underwear, take a deep breath — your body is healthy.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'How Much Blood Is Normal?',
        text: 'It often looks like a lot! Most people lose less than 80 ml over an entire period (3–7 days) — around 6–8 teaspoons on average — though flow varies from person to person.',
        highlight: 'Usually less than 80 ml (avg. 6–8 teaspoons)',
        illustration: 'uterus-flower',
        tip: 'If you soak through a pad every 1–2 hours or pass large clots, tell a trusted adult and see a doctor.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Pads, Tampons & Safe Hygiene',
        text: 'Change pads every 3–4 hours. If you use tampons, choose the lowest absorbency needed, wash your hands, change every 4–6 hours, and never leave one in longer than 8 hours (to minimize the rare risk of Toxic Shock Syndrome — TSS).',
        highlight: 'Pad every 3–4 hrs • Tampon max 8 hrs',
        illustration: 'pad-box',
        tip: 'Wash the vulva externally with plain warm water (front to back). Scented soap can irritate, and the vagina cleans itself naturally.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Preparing a School Kit',
        text: 'Keep a small pouch in your backpack with 2–3 pads, spare underwear, and unscented wipes. If your period starts unexpectedly, ask the school nurse, a teacher, or a friend.',
        highlight: 'Small pouch = peace of mind at school',
        illustration: 'two-hearts',
        tip: 'You can also talk to any trusted adult — a parent, older sister, aunt, or school nurse.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'Which statement about tampon safety and period hygiene is true?',
        options: [
          { text: 'High-absorbency tampons are best because you can leave them in for 12 hours', isCorrect: false },
          { text: 'Use the lowest absorbency needed, change every 4–6 hours, and never exceed 8 hours', isCorrect: true }
        ],
        explanation: 'Following NHS guidelines — lowest absorbency needed and never leaving a tampon in longer than 8 hours — minimizes the rare but serious risk of Toxic Shock Syndrome (TSS).'
      },
      {
        id: 6,
        type: 'completion',
        title: 'You Are Prepared and Informed! 🌸',
        text: 'Knowing the real facts about periods replaces worry with confidence.',
        promptContext: 'How to prepare for my first period and what supplies to have?',
        ctaText: 'Have more questions? Ask sister'
      }
    ]
  },
  {
    id: 'body-changing',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'body',
    categoryTitle: 'Body Changes',
    categoryIcon: 'Sparkles',
    categoryColor: 'mint',
    title: 'Breasts, Growth, and Body Changes',
    subtitle: 'When puberty starts and why asymmetry is normal',
    readTime: '3 min',
    slidesCount: 6,
    badge: 'Guide',
    sources: [
      { label: 'NHS — Puberty (normal start 8–14)', url: 'https://www.nhs.uk/conditions/puberty/' },
      { label: 'WHO — Adolescent health', url: 'https://www.who.int/health-topics/adolescent-health' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Your Unique Transformation',
        subtitle: 'How hormones shape your growing body',
        illustration: 'butterfly',
        text: 'Puberty normally begins anywhere between ages 8 and 14. Hips widen, breasts develop, and body hair appears — every girl develops at her own pace.'
      },
      {
        id: 2,
        type: 'fact',
        title: 'Breast Buds and Tenderness',
        text: 'Breasts usually start with small firm buds under the nipples that may feel tender. One side almost always starts growing earlier than the other — this is completely normal!',
        highlight: 'Asymmetry is 100% normal and common',
        illustration: 'bra-soft',
        tip: 'Choose a soft wireless cotton crop top for daily comfort.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Clear or White Discharge',
        text: 'Months before your first period, you may notice clear or whitish discharge on your underwear without strong odor or itching. This is natural self-cleaning and a sign of health.',
        highlight: 'Clear/white discharge is normal self-cleaning',
        illustration: 'drop-pure',
        tip: 'Fresh cotton underwear and external warm water washes are all you need.'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Sweat and Body Hair',
        text: 'Sweat glands become more active during puberty, and body hair grows underarms and on the pubic area. A daily shower and mild deodorant keep you fresh — hair removal is always a personal choice.',
        highlight: 'Daily shower and mild deodorant',
        illustration: 'flower-fresh',
        tip: 'Apply deodorant on clean, dry underarms.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'If one girl starts puberty at age 9 and her friend starts at age 13, what does that mean?',
        options: [
          { text: 'One of them started too early or too late and needs treatment', isCorrect: false },
          { text: 'Both are within the normal range (puberty starts between ages 8 and 14)', isCorrect: true }
        ],
        explanation: 'According to the NHS, puberty in girls normally starts anywhere between ages 8 and 14. Every body follows its own genetic clock.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'You Know Your Body Better! ✨',
        text: 'Your body develops at its own pace. Avoid comparing yourself to peers or edited photos online.',
        promptContext: 'Why does one breast grow faster and when do hips widen?',
        ctaText: 'Ask sister any body question'
      }
    ]
  },
  {
    id: 'emotions-pms',
    targetAges: ['10-12', '13-15', '16+'],
    categoryId: 'emotions',
    categoryTitle: 'Emotions & PMS',
    categoryIcon: 'Heart',
    categoryColor: 'lavender',
    title: 'Mood Swings, PMS, and Boundaries',
    subtitle: 'Understanding premenstrual changes and respecting your limits',
    readTime: '3 min',
    slidesCount: 6,
    badge: 'Support',
    sources: [
      { label: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/' },
      { label: 'Child Helpline 116 111 / Find A Helpline', url: 'https://findahelpline.com/' }
    ],
    slides: [
      {
        id: 1,
        type: 'intro',
        title: 'Riding the Emotional Waves',
        subtitle: 'Understanding mood changes before your period',
        illustration: 'storm-rainbow',
        text: 'One moment you are fine, and ten minutes later you want to cry over something small. Shifting estrogen and progesterone levels can noticeably affect mood — it is normal!'
      },
      {
        id: 2,
        type: 'fact',
        title: 'What is PMS?',
        text: 'Premenstrual syndrome (PMS) happens a few days before bleeding. You may feel tired, irritable, or more sensitive. It is a real biological response, not a personality flaw.',
        highlight: 'PMS usually eases once your period starts',
        illustration: 'brain-heart',
        tip: 'Sleep, light movement, and rest often help. If PMS severely disrupts daily life, talk to a doctor.'
      },
      {
        id: 3,
        type: 'fact',
        title: 'Your Personal Boundaries',
        text: 'No one has the right to touch you without your consent, cross your boundaries online, or pressure you into anything uncomfortable. Your "NO" deserves full respect.',
        highlight: 'Your boundaries deserve respect',
        illustration: 'cozy-mug',
        tip: 'If anyone crosses your boundaries (at home, school, or online), talk to a trusted adult or call a free, anonymous 24/7 helpline: 116 111 (Europe) or 1-800-422-4453 (US).'
      },
      {
        id: 4,
        type: 'fact',
        title: 'Communicating Your Needs',
        text: 'Tell people around you calmly: "I am feeling overwhelmed today and need some quiet time." You have the right to rest and personal space.',
        highlight: 'Communicate your need for quiet space',
        illustration: 'gentle-bubble',
        tip: 'Journaling, music, or talking with someone you trust can help relieve tension.'
      },
      {
        id: 5,
        type: 'quiz',
        title: 'Quick Quiz',
        question: 'If a friend or someone close pushes you to do something you do not want and says "you are overreacting," what is true?',
        options: [
          { text: 'It is better to give in so you do not ruin the relationship', isCorrect: false },
          { text: 'You have every right to stick to your "no" — healthy relationships respect boundaries', isCorrect: true }
        ],
        explanation: 'In healthy relationships, no one pressures or shames you for saying no. If you feel pressured or unsafe, reach out to a trusted adult or call 116 111 / 1-800-422-4453.'
      },
      {
        id: 6,
        type: 'completion',
        title: 'Protect Your Well-Being & Boundaries! 💜',
        text: 'Honoring your emotions and boundaries is a lifelong skill. Remember support is always available at 116 111 / 1-800-422-4453.',
        promptContext: 'How to manage PMS mood swings and calm cramps?',
        ctaText: 'Need emotional support? Ask sister'
      }
    ]
  }
];


// Accessor functions that return data based on active language
export const getLocalizedStories = (lang = 'ru') => {
  const teenExtra = getLocalizedTeenStories(lang);
  let base = STORIES_DATA;
  if (lang === 'uk') base = STORIES_DATA_UK;
  else if (lang === 'pl') base = STORIES_DATA_PL;
  else if (lang === 'en') base = STORIES_DATA_EN;
  else if (lang === 'be') base = STORIES_DATA_BE;
  else if (lang === 'pt') base = STORIES_DATA_PT;
  else if (lang === 'it') base = STORIES_DATA_IT;
  return [...base, ...teenExtra];
};

export const getLocalizedMyths = (ageGroup, lang = 'ru') => {
  const map = {
    uk: DAILY_MYTHS_BY_AGE_UK,
    pl: DAILY_MYTHS_BY_AGE_PL,
    en: DAILY_MYTHS_BY_AGE_EN,
    be: DAILY_MYTHS_BY_AGE_BE,
    pt: DAILY_MYTHS_BY_AGE_PT,
    it: DAILY_MYTHS_BY_AGE_IT,
    ru: DAILY_MYTHS_BY_AGE
  };
  const dataset = map[lang] || DAILY_MYTHS_BY_AGE;
  return dataset[ageGroup] || dataset.default;
};

export const getLocalizedIceBreakers = (ageGroup, lang = 'ru') => {
  const map = {
    uk: ICE_BREAKER_PROMPTS_BY_AGE_UK,
    pl: ICE_BREAKER_PROMPTS_BY_AGE_PL,
    en: ICE_BREAKER_PROMPTS_BY_AGE_EN,
    be: ICE_BREAKER_PROMPTS_BY_AGE_BE,
    pt: ICE_BREAKER_PROMPTS_BY_AGE_PT,
    it: ICE_BREAKER_PROMPTS_BY_AGE_IT,
    ru: ICE_BREAKER_PROMPTS_BY_AGE
  };
  const dataset = map[lang] || ICE_BREAKER_PROMPTS_BY_AGE;
  return dataset[ageGroup] || dataset.default;
};
