// On-demand per-language JSON loader for HeySis PWA.
// Loads ONLY the active language's JSON from /data/{i18n,parent,kids,toolkit}/<lang>.json
// Cached in memory and by the Service Worker (stale-while-revalidate for /data/*.json).

export const AVAILABLE_LANGUAGES = [
  { code: 'pl', voiceLangCode: 'pl-PL', label: 'Polski', flag: '🇵🇱' },
  { code: 'uk', voiceLangCode: 'uk-UA', label: 'Українська', flag: '🌻' },
  { code: 'ru', voiceLangCode: 'ru-RU', label: 'Русский', flag: '🌸' },
  { code: 'be', voiceLangCode: 'be-BY', label: 'Беларуская', flag: '🌾' },
  { code: 'pt', voiceLangCode: 'pt-PT', label: 'Português', flag: '🇵🇹' },
  { code: 'it', voiceLangCode: 'it-IT', label: 'Italiano', flag: '🇮🇹' },
  { code: 'en', voiceLangCode: 'en-US', label: 'English', flag: '✨' }
];

const SUPPORTED_LANGS = new Set(AVAILABLE_LANGUAGES.map((l) => l.code));

const INTL_LOCALE_MAP = {
  pl: 'pl-PL',
  uk: 'uk-UA',
  ru: 'ru-RU',
  be: 'be-BY',
  pt: 'pt-PT',
  it: 'it-IT',
  en: 'en-US'
};

export const formatTimeForLocale = (lang = 'pl', date = new Date()) => {
  const locale = INTL_LOCALE_MAP[lang] || lang || 'pl-PL';
  try {
    return new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  } catch {
    return new Intl.DateTimeFormat('pl-PL', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }
};

export const getOrderedLanguages = () => {
  let preferred = 'pl';
  if (typeof navigator !== 'undefined') {
    const raw = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    const short = raw.split('-')[0];
    if (SUPPORTED_LANGS.has(short)) {
      preferred = short;
    }
  }
  const first = AVAILABLE_LANGUAGES.find((l) => l.code === preferred);
  if (!first) return AVAILABLE_LANGUAGES;
  return [first, ...AVAILABLE_LANGUAGES.filter((l) => l.code !== preferred)];
};

export const normalizeLocaleLang = (lang) => {
  if (!lang || typeof lang !== 'string') return 'en';
  const short = lang.toLowerCase().split('-')[0];
  return SUPPORTED_LANGS.has(short) ? short : 'en';
};

const baseUrl = (import.meta.env?.BASE_URL || '/').replace(/\/?$/, '/');

const caches = {
  i18n: new Map(),
  parent: new Map(),
  kids: new Map(),
  toolkit: new Map()
};

const inflight = new Map();

const loadSection = (section, rawLang) => {
  const lang = normalizeLocaleLang(rawLang);
  const sectionCache = caches[section];
  if (sectionCache.has(lang)) {
    return Promise.resolve(sectionCache.get(lang));
  }

  const key = `${section}:${lang}`;
  if (inflight.has(key)) {
    return inflight.get(key);
  }

  const url = `${baseUrl}data/${section}/${lang}.json`;
  const promise = fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${url}`);
      return res.json();
    })
    .then((data) => {
      sectionCache.set(lang, data);
      inflight.delete(key);
      return data;
    })
    .catch((err) => {
      inflight.delete(key);
      // Graceful fallback to English if a specific language JSON fails to load
      if (lang !== 'en') {
        console.warn(`[localeLoader] Fallback to en for ${section}/${lang}:`, err);
        return loadSection(section, 'en');
      }
      throw err;
    });

  inflight.set(key, promise);
  return promise;
};

export const loadCoreLocale = (lang) => loadSection('i18n', lang);
export const getCoreLocaleSync = (lang) => caches.i18n.get(normalizeLocaleLang(lang)) || null;

export const loadParentLocale = (lang) => loadSection('parent', lang);
export const getParentLocaleSync = (lang) => caches.parent.get(normalizeLocaleLang(lang)) || null;

export const loadKidsLocale = (lang) => loadSection('kids', lang);
export const getKidsLocaleSync = (lang) => caches.kids.get(normalizeLocaleLang(lang)) || null;

export const loadToolkitLocale = (lang) => loadSection('toolkit', lang);
export const getToolkitLocaleSync = (lang) => caches.toolkit.get(normalizeLocaleLang(lang)) || null;
