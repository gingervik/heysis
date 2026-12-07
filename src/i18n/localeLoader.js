// On-demand per-language JSON loader for HeySis PWA.
// Loads ONLY the active language's JSON from /data/{i18n,parent,kids,toolkit}/<lang>.json
// Cached in memory and by the Service Worker (stale-while-revalidate for /data/*.json).

export const AVAILABLE_LANGUAGES = [
  { code: 'ru', voiceLangCode: 'ru-RU', label: 'Русский', flag: '🌸' },
  { code: 'uk', voiceLangCode: 'uk-UA', label: 'Українська', flag: '🇺🇦' },
  { code: 'pl', voiceLangCode: 'pl-PL', label: 'Polski', flag: '🇵🇱' },
  { code: 'be', voiceLangCode: 'be-BY', label: 'Беларуская', flag: '🌾' },
  { code: 'pt', voiceLangCode: 'pt-PT', label: 'Português', flag: '🇵🇹' },
  { code: 'it', voiceLangCode: 'it-IT', label: 'Italiano', flag: '🇮🇹' },
  { code: 'en', voiceLangCode: 'en-US', label: 'English', flag: '✨' }
];

const SUPPORTED_LANGS = new Set(AVAILABLE_LANGUAGES.map((l) => l.code));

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
