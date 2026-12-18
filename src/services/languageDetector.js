// Intelligent Multilingual Language Detector for SisterHood ("Big Sister")
// Detects child's language dynamically from text or speech transcript:
// Ukrainian (uk), Polish (pl), English (en), Russian (ru), Belarusian (be),
// Portuguese (pt), Italian (it), Kazakh (kk)

export const SUPPORTED_LANG_CODES = ['uk', 'pl', 'en', 'ru', 'be', 'pt', 'it'];

export const LANG_VOICE_MAP = {
  uk: 'uk-UA',
  pl: 'pl-PL',
  en: 'en-US',
  ru: 'ru-RU',
  be: 'be-BY',
  pt: 'pt-PT',
  it: 'it-IT',
  kk: 'kk-KZ'
};

export const LANG_META = {
  uk: { label: 'Українська', flag: '🇺🇦', voice: 'uk-UA', switchNotice: '🌸 Переключено на українську мову' },
  pl: { label: 'Polski', flag: '🇵🇱', voice: 'pl-PL', switchNotice: '🌸 Przełączono na język polski' },
  en: { label: 'English', flag: '✨', voice: 'en-US', switchNotice: '🌸 Switched to English' },
  ru: { label: 'Русский', flag: '🌸', voice: 'ru-RU', switchNotice: '🌸 Переключено на русский язык' },
  be: { label: 'Беларуская', flag: '🌾', voice: 'be-BY', switchNotice: '🌸 Пераключана на беларускую мову' },
  pt: { label: 'Português', flag: '🇵🇹', voice: 'pt-PT', switchNotice: '🌸 Mudado para português' },
  it: { label: 'Italiano', flag: '🇮🇹', voice: 'it-IT', switchNotice: '🌸 Lingua impostata su italiano' },
  kk: { label: 'Қазақша', flag: '☀️', voice: 'kk-KZ', switchNotice: '🌸 Қазақ тіліне ауыстырылды' }
};

// Word dictionaries for high-precision recognition (avoiding ambiguous cross-language traps)
const UKRAINIAN_WORDS = new Set([
  'привіт', 'вітаю', 'дякую', 'будь', 'ласка', 'чому', 'мені', 'болить',
  'живіт', 'місячні', 'місячних', 'місячними', 'менструація', 'тіло', 'дівчатка', 'дівчинка', 'груди',
  'що', 'як', 'це', 'ти', 'можна', 'підкажи', 'робити', 'буде', 'немає',
  'добре', 'дуже', 'допоможи', 'страшно', 'тато', 'хлопець',
  'треба', 'коли', 'перші', 'настрій', 'біль', 'звідки', 'також', 'хто',
  'хочу', 'знати', 'була', 'був', 'такий', 'така', 'соромно', 'підкажіть',
  'сестричка', 'допомога', 'видалити', 'очистити', 'зітри', 'виділення',
  'зрозуміти', 'вдома', 'білизни', 'темряві', 'хитаються', 'випадають',
  'швидше', 'зменшити', 'дратує', 'вести', 'календар', 'безпечні', 'підлітків'
]);

const POLISH_WORDS = new Set([
  'cześć', 'czesc', 'hej', 'witaj', 'dzień', 'dobry', 'dziękuję', 'dziekuje',
  'proszę', 'prosze', 'dlaczego', 'mnie', 'boli', 'brzuch', 'brzucha', 'okres', 'okresu', 'okresem',
  'miesiączka', 'miesiaczka', 'ciało', 'cialo', 'dziewczyna', 'dziewczynka',
  'piersi', 'pierś', 'co', 'jak', 'czy', 'można', 'mozna', 'pomóż', 'pomoz',
  'zrobić', 'zrobic', 'będzie', 'bedzie', 'bardzo', 'strach', 'pomoc', 'pomocy',
  'tata', 'chłopak', 'chlopak', 'przyjaciółka', 'przyjaciolka',
  'kiedy', 'pierwszy', 'pierwsza', 'nastrój', 'nastroj', 'wstyd', 'boję', 'boje',
  'powiedzieć', 'powiedziec', 'siostra', 'siostro', 'wyczyść', 'wyczysc',
  'strój', 'stroj', 'ząb', 'zab', 'zęby', 'zeby', 'szkoła', 'szkola',
  'jest', 'zasada', 'bielizny', 'ciemności', 'ruszają', 'wypadają',
  'zaczyna', 'rośnie', 'szybciej', 'zmniejszyć', 'czasie', 'przed', 'wszystko',
  'denerwuje', 'śledzić', 'swój', 'cykl', 'nastolatki', 'mogą', 'bezpiecznie', 'używać', 'tamponów'
]);

const ENGLISH_WORDS = new Set([
  'hello', 'hi', 'hey', 'please', 'thanks', 'thank', 'you', 'your', 'why', 'what',
  'how', 'when', 'where', 'who', 'the', 'and', 'for', 'with', 'about', 'this', 'that',
  'are', 'is', 'am', 'was', 'were', 'can', 'could', 'should', 'would', 'will', 'do', 'does', 'did',
  'have', 'has', 'my', 'me', 'our', 'they', 'them', 'from', 'not', 'but', 'if', 'or',
  'period', 'periods', 'menstruation', 'stomach', 'belly', 'hurts', 'hurt', 'pain', 'cramps',
  'body', 'girl', 'girls', 'breast', 'breasts', 'help', 'scared', 'afraid', 'fear',
  'friend', 'friends', 'mom', 'mum', 'dad', 'growing', 'puberty', 'feel', 'mood',
  'normal', 'sister', 'tell', 'know', 'secret', 'blood', 'bra', 'changes', 'shy',
  'embarrassed', 'clear', 'delete', 'advice', 'teeth', 'tooth', 'quarrel',
  'underwear', 'rule', 'dark', 'baby', 'wobble', 'wobbly', 'fall', 'out', 'usually',
  'start', 'bigger', 'than', 'other', 'relieve', 'everything', 'irritate', 'before',
  'track', 'cycle', 'tampons', 'safe', 'teenagers', 'teen', 'school'
]);

const RUSSIAN_WORDS = new Set([
  'привет', 'здравствуй', 'здравствуйте', 'спасибо', 'пожалуйста', 'почему',
  'мне', 'живот', 'животе', 'месячные', 'месячных', 'месячными', 'менструация',
  'тело', 'девочка', 'девочки', 'грудь', 'что', 'как', 'это', 'ты', 'можно',
  'подскажи', 'делать', 'будет', 'нет', 'хорошо', 'очень', 'помоги', 'страшно',
  'папа', 'настроение', 'боли', 'стыдно', 'первые', 'когда', 'сестренка', 'сестрёнка',
  'очистить', 'помощь', 'удалить', 'правило', 'белья', 'темноте', 'шатаются',
  'выпадают', 'зубы', 'если', 'одна', 'больше', 'другой', 'отследить', 'свой',
  'безопасно', 'подросткам', 'пользоваться', 'тампонами', 'ли', 'у', 'меня'
]);

const BELARUSIAN_WORDS = new Set([
  'прывітанне', 'вітаю', 'дзякуй', 'калі', 'ласка', 'чаму', 'баліць', 'жывот', 'жываце',
  'месячныя', 'месячных', 'месячнымі', 'менструацыя', 'цела', 'дзяўчынка', 'дзяўчаткі',
  'грудзі', 'грудзь', 'што', 'гэта', 'дапамажы', 'страшна', 'сяброўка', 'настрой',
  'нармальна', 'сястра', 'бялізна', 'бялізны', 'правіла', 'цемры', 'хістаюцца',
  'выпадаюць', 'зубы', 'пачынаюцца', 'першыя', 'адна', 'расце', 'хутчэй', 'другую',
  'паменшыць', 'боль', 'падчас', 'перад', 'усё', 'раздражняе', 'адсочваць', 'свой',
  'цыкл', 'ці', 'бяспечныя', 'тампоны', 'падлеткаў', 'як', 'за', 'мне', 'для'
]);

const PORTUGUESE_WORDS = new Set([
  'olá', 'ola', 'oi', 'obrigada', 'obrigado', 'por', 'favor', 'porque', 'dói', 'doi',
  'barriga', 'menstruação', 'menstruacao', 'menstruais', 'período', 'periodo', 'corpo',
  'menina', 'peito', 'ajuda', 'medo', 'amiga', 'humor', 'irmã', 'irma', 'cólicas', 'colicas',
  'que', 'como', 'quando', 'regra', 'roupa', 'íntima', 'intima', 'tenho', 'escuro',
  'abanam', 'caem', 'dentes', 'leite', 'começa', 'comeca', 'primeira', 'cresce', 'mais',
  'depressa', 'outro', 'aliviar', 'tudo', 'irrita', 'antes', 'acompanhar', 'meu', 'minha',
  'menstrual', 'tampões', 'tampoes', 'são', 'sao', 'seguros', 'para', 'adolescentes',
  'não', 'nao', 'uma', 'com', 'posso', 'escola'
]);

const ITALIAN_WORDS = new Set([
  'ciao', 'salve', 'grazie', 'per', 'favore', 'perché', 'perche', 'male', 'pancia',
  'mestruazioni', 'mestruali', 'mestruale', 'corpo', 'ragazza', 'seno', 'aiuto', 'aiutami',
  'paura', 'amica', 'umore', 'sorella', 'crampi', 'normale', 'cosa', 'come', 'quando',
  'regola', 'della', 'biancheria', 'intima', 'buio', 'dondolano', 'cadono', 'denti',
  'latte', 'inizia', 'primo', 'cresce', 'più', 'velocemente', 'altro', 'alleviare',
  'prima', 'del', 'irrita', 'tutto', 'monitorare', 'tamponi', 'sono', 'sicuri',
  'adolescenti', 'scuola', 'non', 'che', 'posso', 'mio', 'mia', 'con', 'una', 'cos'
]);

function normalizeShortLang(lang) {
  if (!lang || typeof lang !== 'string') return null;
  const short = lang.trim().toLowerCase().split('-')[0];
  return LANG_VOICE_MAP[short] ? short : null;
}

/**
 * Detect language of user text.
 * Optionally accepts `preferredLang` (e.g. 'en', 'ru', 'be', 'pt', 'it', 'uk', 'pl' or BCP-47)
 * to break ties conservatively instead of switching languages on ambiguous words.
 * Returns 'uk' | 'pl' | 'en' | 'ru' | 'be' | 'pt' | 'it' | 'kk' or null if unsure.
 */
export const detectLanguage = (text, preferredLang = null) => {
  if (!text || typeof text !== 'string') return null;
  const trimmed = text.trim();
  if (trimmed.length < 2) return null;

  const lower = trimmed.toLowerCase();
  const preferred = normalizeShortLang(preferredLang);

  // 1. Strict, Unambiguous Alphabet/Diacritic Markers
  const hasKazakhChars = /[әғқңөұүһ]/i.test(lower);
  if (hasKazakhChars) return 'kk';

  // Cyrillic Venn diagram for ru / uk / be:
  // - Unique to be: ў
  // - Unique to uk: ї, є, ґ
  // - Unique to ru: ъ
  // - Shared uk & be (NOT ru): і
  // - Shared ru & be (NOT uk): ы, э, ё
  // - Shared ru & uk (NOT be): и, щ
  const hasBeUnique = /ў/i.test(lower);
  const hasUkUnique = /[їєґ]/i.test(lower);
  const hasRuUnique = /ъ/i.test(lower);
  const hasI = /і/i.test(lower);
  const hasRuBeChars = /[ыэё]/i.test(lower);
  const hasRuUkChars = /[ищ]/i.test(lower);

  if (hasBeUnique) return 'be';
  if (hasUkUnique && !hasRuBeChars) return 'uk';
  if (hasRuUnique && !hasI) return 'ru';

  // Pairwise Cyrillic disambiguation (unique intersections)
  if (hasI && hasRuBeChars && !hasRuUkChars) return 'be';
  if (hasRuUkChars && hasRuBeChars && !hasI) return 'ru';
  if (hasI && hasRuUkChars && !hasRuBeChars) return 'uk';

  // Latin unique diacritic markers (among en, pl, pt, it):
  // - Unique to pl: ą, ć, ę, ł, ń, ś, ź, ż  (NOTE: ó is shared with pt!)
  // - Unique to pt: ã, õ, ç, â, ê, ô
  // - Unique to it: è, ì, ò, ù  (pt uses grave only on à, never è/ì/ò/ù)
  const hasPlUnique = /[ąćęłńśźż]/i.test(lower);
  const hasPtUnique = /[ãõçâêô]/i.test(lower);
  const hasItUnique = /[èìòù]/i.test(lower);

  if (hasPlUnique && !hasPtUnique && !hasItUnique) return 'pl';
  if (hasPtUnique && !hasPlUnique && !hasItUnique) return 'pt';
  if (hasItUnique && !hasPlUnique && !hasPtUnique) return 'it';

  // 2. Tokenized Word Matching
  const cleanTokens = lower
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'’ʼ«»„“—–]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let ukScore = 0;
  let plScore = 0;
  let enScore = 0;
  let ruScore = 0;
  let beScore = 0;
  let ptScore = 0;
  let itScore = 0;

  // Soft diacritic signals (shared across 2 Latin languages)
  if (/ó/i.test(lower)) {
    plScore += 1;
    ptScore += 1;
  }
  if (/[áíú]/i.test(lower)) {
    ptScore += 2;
  }
  if (/à/i.test(lower)) {
    itScore += 1;
    ptScore += 1;
  }
  if (/é/i.test(lower)) {
    ptScore += 1;
    itScore += 1;
  }

  for (const token of cleanTokens) {
    if (UKRAINIAN_WORDS.has(token)) ukScore += 3;
    if (POLISH_WORDS.has(token)) plScore += 3;
    if (ENGLISH_WORDS.has(token)) enScore += 3;
    if (RUSSIAN_WORDS.has(token)) ruScore += 3;
    if (BELARUSIAN_WORDS.has(token)) beScore += 3;
    if (PORTUGUESE_WORDS.has(token)) ptScore += 3;
    if (ITALIAN_WORDS.has(token)) itScore += 3;

    // Substring stem heuristics (unambiguous per language)
    if (token.startsWith('місяч') || token.startsWith('привіт') || token.startsWith('дівчат') || token.startsWith('підлітк')) ukScore += 2;
    if (token.startsWith('прывіт') || token.startsWith('дзяўч') || token.startsWith('баліц') || token.startsWith('падлетк') || token.startsWith('бялізн')) beScore += 2;
    if (token.startsWith('miesią') || token.startsWith('miesiac') || token.startsWith('czesc') || token.startsWith('cześć') || token.startsWith('dziewczyn') || token.startsWith('bielizn')) plScore += 2;
    if (token.startsWith('menstrua') || token.startsWith('cólic') || token.startsWith('obrigad')) ptScore += 2;
    if (token.startsWith('mestrua') || token.startsWith('panci') || token.startsWith('biancher')) itScore += 2;
    if (token.startsWith('period') || token.startsWith('stomach') || token.startsWith('cramp') || token.startsWith('grow') || token.startsWith('underwear')) enScore += 2;
    if (token.startsWith('месяч') || token.startsWith('привет') || token.startsWith('девочк') || token.startsWith('подростк')) ruScore += 2;
  }

  // Polish-specific digraph boost (NEVER bare 'ch' — it's common in English, Italian, Portuguese!)
  if (/(sz|cz|rz)/i.test(lower)) {
    plScore += 2;
  }

  // 3. Script analysis with alphabet compatibility & conservative tie-breaking
  const isCyrillic = /[\u0400-\u04FF]/.test(lower);
  const isLatin = /[a-zA-Z]/.test(lower);

  const pickBest = (candidates) => {
    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0];
    if (!best || best.score <= 0) return null;
    const tied = candidates.filter((c) => c.score === best.score);
    if (tied.length === 1) return best.code;
    // Tie: preserve preferredLang if it's among the tied winners, otherwise unsure (null)
    if (preferred && tied.some((c) => c.code === preferred)) {
      return preferred;
    }
    return null;
  };

  if (isLatin && !isCyrillic) {
    const latinCandidates = [
      { code: 'pl', score: plScore },
      { code: 'pt', score: ptScore },
      { code: 'it', score: itScore },
      { code: 'en', score: enScore }
    ];
    return pickBest(latinCandidates);
  }

  if (isCyrillic) {
    // Filter out languages impossible given the Cyrillic letters present
    const cyrCandidates = [];
    if (!hasRuUkChars && !hasUkUnique && !hasRuUnique) {
      cyrCandidates.push({ code: 'be', score: beScore });
    }
    if (!hasRuBeChars && !hasBeUnique && !hasRuUnique) {
      cyrCandidates.push({ code: 'uk', score: ukScore });
    }
    if (!hasI && !hasUkUnique && !hasBeUnique) {
      cyrCandidates.push({ code: 'ru', score: ruScore });
    }

    const picked = pickBest(cyrCandidates);
    if (picked) return picked;

    // If only one Cyrillic language is alphabet-compatible, return it
    if (cyrCandidates.length === 1) {
      return cyrCandidates[0].code;
    }

    // If preferredLang is among compatible Cyrillic languages, keep it
    if (preferred && cyrCandidates.some((c) => c.code === preferred)) {
      return preferred;
    }
  }

  return null;
};

/**
 * Detect language code formatted for Voice Synthesis (e.g. 'uk-UA', 'pl-PL', 'en-US', 'ru-RU')
 */
export const detectVoiceLangCode = (text, fallback = 'ru-RU') => {
  const detected = detectLanguage(text, fallback);
  if (detected && LANG_VOICE_MAP[detected]) {
    return LANG_VOICE_MAP[detected];
  }
  return fallback;
};
