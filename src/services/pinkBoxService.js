// Privacy-First Local Search & Geolocation Service for Różowa Skrzyneczka & Akcja Menstruacja (Poland)
// - Lazy-loads `/data/pink-boxes-pl.json` (8,500+ verified free pad/tampon points across Poland)
// - Performs 100% client-side Haversine distance sorting (coordinates NEVER leave the device)
// - Supports diacritic-insensitive search + Cyrillic/English -> Polish city & venue synonyms

export const PINK_BOX_MAP_MID = '1YBobrbTW1jNXe-bzCXe7n0FiQpK88stg';
export const PINK_BOX_EMBED_URL = `https://www.google.com/maps/d/embed?mid=${PINK_BOX_MAP_MID}&ehbc=2E312F`;
export const PINK_BOX_VIEWER_URL = `https://www.google.com/maps/d/viewer?mid=${PINK_BOX_MAP_MID}`;

export const POPULAR_POLISH_CITIES = [
  'Warszawa',
  'Kraków',
  'Wrocław',
  'Gdańsk',
  'Poznań',
  'Łódź',
  'Katowice',
  'Lublin',
  'Szczecin',
  'Białystok',
  'Bydgoszcz',
  'Rzeszów'
];

// Maps Cyrillic (UA / RU / BE) and English city/venue queries to normalized Polish search stems
const MULTILINGUAL_SYNONYMS = [
  [/варшав\S*|warsaw/gi, 'warszawa'],
  [/крак[оі]в\S*|cracow/gi, 'krakow'],
  [/вроцлав\S*/gi, 'wroclaw'],
  [/гдан[ь]?с[ь]?к\S*|gdansk/gi, 'gdansk'],
  [/гдин\S*|гдын\S*/gi, 'gdynia'],
  [/познан\S*/gi, 'poznan'],
  [/лодз\S*/gi, 'lodz'],
  [/катов[іи]ц\S*/gi, 'katowice'],
  [/любл[іи]н\S*/gi, 'lublin'],
  [/щец[іи]н\S*/gi, 'szczecin'],
  [/б[іе]лосток\S*|беласток\S*/gi, 'bialystok'],
  [/б[иы]дгощ\S*/gi, 'bydgoszcz'],
  [/жешув\S*|ряш[іи]в\S*/gi, 'rzeszow'],
  [/торун\S*/gi, 'torun'],
  [/ченстохов\S*/gi, 'czestochowa'],
  [/кельц\S*/gi, 'kielce'],
  [/ольшт[иы]н\S*/gi, 'olsztyn'],
  [/опол[еі]/gi, 'opole'],
  [/зелен\S*\s*гур\S*/gi, 'zielona gora'],
  [/гожув\S*/gi, 'gorzow'],
  [/радом\S*/gi, 'radom'],
  [/сосновец\S*/gi, 'sosnowiec'],
  [/гливиц\S*|глівіц\S*/gi, 'gliwice'],
  [/закопан\S*/gi, 'zakopane'],
  [/сопот\S*/gi, 'sopot'],
  // Common venue types so kids can search "Варшава школа" or "Краків бібліотека"
  [/школ\S*|school/gi, 'szkol'],
  [/ліце\S*|лице\S*/gi, 'liceum'],
  [/б[іи]бл[іи]отек\S*|library/gi, 'bibliotek'],
  [/вокзал\S*|станц\S*|station/gi, 'dworzec'],
  [/універ\S*|универ\S*|university/gi, 'uniwersytet'],
  [/галере\S*|торгов\S*|mall/gi, 'galeri'],
  [/театр\S*/gi, 'teatr'],
  [/музе\S*|museum/gi, 'muzeum']
];

export function foldDiacritics(str = '') {
  return str
    .toLowerCase()
    .replace(/ł/g, 'l')
    .replace(/[ąàáâã]/g, 'a')
    .replace(/[ćč]/g, 'c')
    .replace(/[ęèéê]/g, 'e')
    .replace(/[ńñ]/g, 'n')
    .replace(/[óòôõ]/g, 'o')
    .replace(/[śš]/g, 's')
    .replace(/[źżž]/g, 'z')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function normalizeSearchQuery(rawQuery = '') {
  let q = rawQuery.trim().toLowerCase();
  for (const [pattern, replacement] of MULTILINGUAL_SYNONYMS) {
    q = q.replace(pattern, replacement);
  }
  return foldDiacritics(q)
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'«»„“—–]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 2);
}

function parseLocationTuple(tuple, index) {
  const [lat, lng, fullTitle, type = 0, hint = ''] = tuple;
  let addressPart = fullTitle;
  let venuePart = '';

  const parenIdx = fullTitle.indexOf('(');
  if (parenIdx > 0 && fullTitle.endsWith(')')) {
    addressPart = fullTitle.slice(0, parenIdx).trim().replace(/,\s*$/, '');
    venuePart = fullTitle.slice(parenIdx + 1, -1).trim();
  }

  const foldedSearchText = foldDiacritics(`${fullTitle} ${hint}`);

  return {
    id: `pb-${index}`,
    lat,
    lng,
    fullTitle,
    address: addressPart,
    venue: venuePart,
    type, // 0 = Różowa Skrzyneczka, 1 = Punkt Pomocy Okresowej (Akcja Menstruacja)
    hint,
    _search: foldedSearchText
  };
}

let cachedDatasetPromise = null;

export async function loadPinkBoxesDataset() {
  if (!cachedDatasetPromise) {
    cachedDatasetPromise = fetch('./data/pink-boxes-pl.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const parsedItems = (data.items || []).map(parseLocationTuple);
        return {
          updatedAt: data.updatedAt || '',
          count: parsedItems.length,
          sources: data.sources || [],
          items: parsedItems
        };
      })
      .catch((err) => {
        cachedDatasetPromise = null;
        throw err;
      });
  }
  return cachedDatasetPromise;
}

/**
 * Haversine distance in kilometers between two [lat, lng] coordinates.
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatDistance(distanceKm, lang = 'ru') {
  if (!Number.isFinite(distanceKm)) return '';
  if (distanceKm < 1) {
    const meters = Math.max(10, Math.round((distanceKm * 1000) / 10) * 10);
    const unit = { pl: 'm', en: 'm', pt: 'm', it: 'm', uk: 'м', be: 'м', ru: 'м' }[lang] || 'm';
    return `${meters} ${unit}`;
  }
  const rounded = distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm).toString();
  const unit = { pl: 'km', en: 'km', pt: 'km', it: 'km', uk: 'км', be: 'км', ru: 'км' }[lang] || 'km';
  return `${rounded} ${unit}`;
}

/**
 * Search and rank locations locally by text query and/or optional user coordinates.
 */
export function searchPinkBoxes(items, { query = '', userCoords = null, limit = 30 } = {}) {
  if (!Array.isArray(items) || items.length === 0) return [];

  const tokens = normalizeSearchQuery(query);
  let filtered = items;

  if (tokens.length > 0) {
    filtered = items.filter((item) => tokens.every((tok) => item._search.includes(tok)));
  }

  if (userCoords && Number.isFinite(userCoords.lat) && Number.isFinite(userCoords.lng)) {
    const withDist = filtered.map((item) => ({
      ...item,
      distanceKm: calculateDistanceKm(userCoords.lat, userCoords.lng, item.lat, item.lng)
    }));
    withDist.sort((a, b) => a.distanceKm - b.distanceKm);
    return withDist.slice(0, limit);
  }

  // If no query and no coords yet, prioritize Warszawa & major cities sample so screen looks inviting
  if (tokens.length === 0) {
    const warsawPrefix = items.filter((it) => it.address.startsWith('Warszawa')).slice(0, 12);
    const others = items.slice(0, limit - warsawPrefix.length);
    return [...warsawPrefix, ...others].slice(0, limit);
  }

  return filtered.slice(0, limit);
}
