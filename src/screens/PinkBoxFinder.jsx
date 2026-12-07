import React, { useState, useEffect, useId, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  loadPinkBoxesDataset,
  searchPinkBoxes,
  formatDistance,
  POPULAR_POLISH_CITIES,
  PINK_BOX_EMBED_URL,
  PINK_BOX_VIEWER_URL
} from '../services/pinkBoxService';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import Calculator from 'lucide-react/icons/calculator';
import Compass from 'lucide-react/icons/compass';
import ExternalLink from 'lucide-react/icons/external-link';
import Globe from 'lucide-react/icons/globe';
import MapPin from 'lucide-react/icons/map-pin';
import Navigation from 'lucide-react/icons/navigation';
import Search from 'lucide-react/icons/search';
import ShieldCheck from 'lucide-react/icons/shield-check';
import X from 'lucide-react/icons/x';

export const PinkBoxFinder = () => {
  const { appLanguage, setAppLanguage, closePinkBoxFinder, triggerPanic, t } = useApp();
  const searchInputId = useId();
  const geoPrivacyHintId = useId();

  const [activeMode, setActiveMode] = useState('list'); // 'list' | 'map'
  const [mapUnlocked, setMapUnlocked] = useState(false);

  const [dataset, setDataset] = useState({ items: [], count: 8506, updatedAt: '' });
  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [query, setQuery] = useState('');
  const [userCoords, setUserCoords] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  const L = (map) => map[appLanguage] || map.en;

  useEffect(() => {
    let mounted = true;
    setLoadingData(true);
    loadPinkBoxesDataset()
      .then((res) => {
        if (!mounted) return;
        setDataset(res);
        setLoadError('');
      })
      .catch(() => {
        if (!mounted) return;
        setLoadError('offline');
      })
      .finally(() => {
        if (mounted) setLoadingData(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const results = useMemo(() => {
    return searchPinkBoxes(dataset.items, {
      query,
      userCoords,
      limit: 35
    });
  }, [dataset.items, query, userCoords]);

  const handleFindNearby = () => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setGeoError(
        L({
          pl: 'Twoja przeglądarka nie obsługuje geolokalizacji — wpisz nazwę miasta powyżej.',
          uk: 'Браузер не підтримує геолокацію — введи назву міста вище.',
          be: 'Браўзер не падтрымлівае геалакацыю — увядзі назву горада вышэй.',
          pt: 'O navegador não suporta geolocalização — escreve o nome da cidade acima.',
          it: 'Il browser non supporta la geolocalizzazione — scrivi il nome della città sopra.',
          en: 'Geolocation is not supported in this browser — type a city name above.',
          ru: 'Браузер не поддерживает геолокацию — введи название города в поиске выше.'
        })
      );
      return;
    }

    setGeoLoading(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setGeoLoading(false);
      },
      () => {
        setGeoLoading(false);
        setGeoError(
          L({
            pl: 'Brak dostępu do lokalizacji — wybierz miasto z listy lub wpisz ulicę.',
            uk: 'Доступ до геолокації вимкнено — обери місто зі списку або введи вулицю.',
            be: 'Доступ да геалакацыі адключаны — выберы горад са спісу або ўвядзі вуліцу.',
            pt: 'Acesso à localização recusado — escolhe uma cidade ou escreve a rua.',
            it: 'Accesso alla posizione negato — scegli una città o inserisci la via.',
            en: 'Location permission declined — tap a city below or type a street name.',
            ru: 'Доступ к геолокации закрыт — выбери город кнопкой ниже или введи улицу.'
          })
        );
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 120000 }
    );
  };

  return (
    <div className="flex flex-col h-[100dvh] max-w-xl mx-auto bg-stone-50 overflow-x-hidden">
      {/* 1. Compact Header with Back + Camouflage Calculator */}
      <header className="bg-white px-3 sm:px-4 py-2.5 border-b border-stone-200/80 flex items-center justify-between gap-2 shrink-0 shadow-2xs z-10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={closePinkBoxFinder}
            className="min-h-[40px] min-w-[40px] rounded-full hover:bg-stone-100 flex items-center justify-center text-stone-700 transition active:scale-95 shrink-0"
            aria-label={t('prevSlide')}
          >
            <ArrowLeft aria-hidden="true" className="w-5 h-5" />
          </button>

          <div className="min-w-0">
            <h1 className="font-extrabold text-stone-900 text-sm sm:text-base leading-tight truncate [text-wrap:balance]">
              {L({
                pl: 'Różowa Skrzyneczka • Polska',
                uk: 'Różowa Skrzyneczka • Польща',
                be: 'Różowa Skrzyneczka • Польшча',
                pt: 'Różowa Skrzyneczka • Polónia',
                it: 'Różowa Skrzyneczka • Polonia',
                en: 'Pink Box Finder • Poland',
                ru: 'Różowa Skrzyneczka • Польша'
              })}
            </h1>
            <p className="text-[11px] text-rose-700 font-semibold truncate">
              {L({
                pl: `${dataset.count}+ punktów z darmowymi podpaskami`,
                uk: `${dataset.count}+ точок із безкоштовними прокладками`,
                be: `${dataset.count}+ кропак з бясплатнымі пракладкамі`,
                pt: `${dataset.count}+ pontos com pensos gratuitos`,
                it: `${dataset.count}+ punti con assorbenti gratuiti`,
                en: `${dataset.count}+ free pad & tampon locations`,
                ru: `${dataset.count}+ точек с бесплатными прокладками`
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center bg-stone-100 rounded-full px-2 py-1 text-[11px] font-bold text-stone-700">
            <Globe aria-hidden="true" className="w-3 h-3 mr-1 text-stone-500 shrink-0" />
            <select
              value={appLanguage}
              onChange={(e) => setAppLanguage(e.target.value)}
              className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer text-[11px]"
              aria-label={t('switchLang')}
            >
              <option value="pl">PL</option>
              <option value="uk">UA</option>
              <option value="ru">RU</option>
              <option value="be">BE</option>
              <option value="en">EN</option>
              <option value="pt">PT</option>
              <option value="it">IT</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => triggerPanic('calculator')}
            className="min-h-[40px] min-w-[40px] rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center transition active:scale-95 shrink-0"
            aria-label={t('quickStealth')}
          >
            <Calculator aria-hidden="true" className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. Hybrid Mode Switcher: Private Offline Search vs Click-to-Load Live Map */}
      <div className="bg-white px-3.5 py-2 border-b border-stone-200/70 shrink-0">
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-stone-100 rounded-2xl">
          <button
            type="button"
            aria-pressed={activeMode === 'list'}
            onClick={() => setActiveMode('list')}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              activeMode === 'list'
                ? 'bg-white text-rose-700 shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Search aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>
              {L({
                pl: 'Wyszukiwarka (0 cookies)',
                uk: 'Пошук (приватно)',
                be: 'Пошук (прыватна)',
                pt: 'Pesquisa privada',
                it: 'Ricerca privata',
                en: 'Private Search',
                ru: 'Поиск (без трекеров)'
              })}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={activeMode === 'map'}
            onClick={() => setActiveMode('map')}
            className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              activeMode === 'map'
                ? 'bg-white text-rose-700 shadow-2xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            <Compass aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
            <span>
              {L({
                pl: 'Mapa interaktywna',
                uk: 'Інтерактивна мапа',
                be: 'Інтэрактыўная мапа',
                pt: 'Mapa interativo',
                it: 'Mappa interattiva',
                en: 'Interactive Map',
                ru: 'Живая карта'
              })}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3">
        {activeMode === 'list' ? (
          <>
            {/* Search Box + Local Geolocation Control */}
            <div className="bg-white rounded-3xl p-3.5 border border-stone-200/90 shadow-2xs space-y-2.5">
              <label htmlFor={searchInputId} className="block text-xs font-bold text-stone-800">
                {L({
                  pl: 'Szukaj miasta, ulicy, szkoły lub biblioteki:',
                  uk: 'Введи місто, вулицю, школу або бібліотеку (можна українською чи польською):',
                  be: 'Увядзі горад, вуліцу, школу або бібліятэку:',
                  pt: 'Pesquisa cidade, rua, escola ou biblioteca:',
                  it: 'Cerca città, via, scuola o biblioteca:',
                  en: 'Search city, street, school, or library:',
                  ru: 'Введи город, улицу, школу или библиотеку (можно по-русски или по-польски):'
                })}
              </label>

              <div className="relative flex items-center">
                <Search aria-hidden="true" className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                <input
                  id={searchInputId}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={L({
                    pl: 'np. Warszawa szkoła, Kraków Długa...',
                    uk: 'напр. Варшава школа, Краків, Wrocław...',
                    be: 'напр. Варшава школа, Беласток...',
                    pt: 'ex. Warszawa, Kraków...',
                    it: 'es. Warszawa, Kraków...',
                    en: 'e.g. Warsaw school, Kraków, Gdańsk...',
                    ru: 'напр. Варшава школа, Краков, Gdańsk...'
                  })}
                  className="w-full min-h-[44px] pl-9 pr-9 py-2 rounded-2xl bg-stone-100 border border-stone-200 text-[16px] text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder:text-stone-400"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 min-h-[32px] min-w-[32px] rounded-full hover:bg-stone-200/70 flex items-center justify-center text-stone-500"
                    aria-label={L({ pl: 'Wyczyść', uk: 'Очистити', be: 'Ачысціць', pt: 'Limpar', it: 'Cancella', en: 'Clear', ru: 'Очистить' })}
                  >
                    <X aria-hidden="true" className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Geolocation Button with Explicit Pre-Permission Transparency */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFindNearby}
                    disabled={geoLoading}
                    aria-describedby={geoPrivacyHintId}
                    className={`min-h-[44px] flex-1 px-3.5 py-2 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-2 transition active:scale-98 shadow-2xs ${
                      userCoords
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white'
                    }`}
                  >
                    <Navigation aria-hidden="true" className={`w-4 h-4 shrink-0 ${geoLoading ? 'animate-spin' : ''}`} />
                    <span>
                      {geoLoading
                        ? L({
                            pl: 'Szukam najbliższych skrzyneczek...',
                            uk: 'Шукаю найближчі скриньки...',
                            be: 'Шукаю бліжэйшыя скрыначкі...',
                            pt: 'A procurar pontos próximos...',
                            it: 'Ricerca punti vicini...',
                            en: 'Finding closest boxes...',
                            ru: 'Ищу ближайшие ящички...'
                          })
                        : userCoords
                          ? L({
                              pl: 'Posortowano od najbliższych ✓ (Odśwież)',
                              uk: 'Відсортовано від найближчих ✓ (Оновити)',
                              be: 'Адсартавана ад бліжэйшых ✓',
                              pt: 'Ordenado pelos mais próximos ✓',
                              it: 'Ordinati per vicinanza ✓',
                              en: 'Sorted by closest to you ✓ (Refresh)',
                              ru: 'Показаны ближайшие к тебе ✓ (Обновить)'
                            })
                          : L({
                              pl: 'Pokaż najbliższe skrzyneczki obok mnie',
                              uk: 'Знайти найближчі скриньки поруч зі мною',
                              be: 'Знайсці бліжэйшыя скрыначкі побач',
                              pt: 'Encontrar pontos mais próximos de mim',
                              it: 'Trova i punti più vicini a me',
                              en: 'Find closest Pink Boxes near me',
                              ru: 'Найти ближайшие ко мне ящички'
                            })}
                    </span>
                  </button>

                  {userCoords && (
                    <button
                      type="button"
                      onClick={() => setUserCoords(null)}
                      className="min-h-[44px] px-3 py-2 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition"
                    >
                      {L({ pl: 'Resetuj', uk: 'Скинути', be: 'Скінуць', pt: 'Limpar', it: 'Reset', en: 'Reset', ru: 'Сбросить' })}
                    </button>
                  )}
                </div>

                <p id={geoPrivacyHintId} className="text-[11px] text-stone-500 flex items-start gap-1.5 leading-snug [text-wrap:pretty]">
                  <ShieldCheck aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {L({
                      pl: '100% prywatnie: odległość obliczana jest wyłącznie w telefonie — Twoja lokalizacja nigdzie nie jest wysyłana.',
                      uk: '100% приватно: відстань рахується прямо в телефоні — твої координати нікуди не відправляються.',
                      be: '100% прыватна: адлегласць лічыцца толькі ў тэлефоне — каардынаты нікуды не адпраўляюцца.',
                      pt: '100% privado: a distância é calculada localmente no telemóvel e nunca é enviada para servidores.',
                      it: '100% privato: la distanza viene calcolata solo sul telefono e non viene mai inviata a nessun server.',
                      en: '100% private: distance is computed strictly on your device — your coordinates are never sent to any server.',
                      ru: '100% приватно: расстояние считается прямо в телефоне — твои координаты никуда не отправляются.'
                    })}
                  </span>
                </p>

                {geoError && (
                  <p role="status" className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                    {geoError}
                  </p>
                )}
              </div>

              {/* Quick City Filter Chips */}
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                {POPULAR_POLISH_CITIES.map((city) => {
                  const isActive = query.toLowerCase() === city.toLowerCase();
                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setQuery(isActive ? '' : city)}
                      className={`min-h-[32px] shrink-0 px-3 py-1 rounded-full text-xs font-bold border transition ${
                        isActive
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-rose-50/70 hover:bg-rose-100 text-rose-900 border-rose-200/80'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Results List */}
            {loadingData ? (
              <div className="bg-white rounded-3xl p-6 border border-stone-200 text-center text-xs text-stone-500 animate-pulse">
                {L({
                  pl: 'Ładowanie bazy 8 500+ skrzyneczek (działa też offline)...',
                  uk: 'Завантаження бази 8 500+ точок (працює також офлайн)...',
                  be: 'Загрузка базы 8 500+ кропак...',
                  pt: 'A carregar base de 8 500+ pontos...',
                  it: 'Caricamento di 8 500+ punti...',
                  en: 'Loading 8,500+ locations (cached for offline use)...',
                  ru: 'Загружаю базу 8 500+ точек (сохраняется и для офлайна)...'
                })}
              </div>
            ) : loadError ? (
              <div className="bg-amber-50 rounded-3xl p-4 border border-amber-200 text-xs text-amber-900 space-y-2">
                <p className="font-bold">
                  {L({
                    pl: 'Nie udało się pobrać listy offline. Możesz otworzyć mapę online w drugiej zakładce.',
                    uk: 'Не вдалося завантажити офлайн-базу. Спробуй відкрити онлайн-мапу у сусідній вкладці.',
                    be: 'Не ўдалося загрузіць базу. Адкрый інтэрактыўную мапу.',
                    pt: 'Não foi possível carregar a lista offline. Usa o separador Mapa interativo.',
                    it: 'Impossibile caricare la lista offline. Usa la scheda Mappa interattiva.',
                    en: 'Could not load the offline list yet. Switch to the Interactive Map tab.',
                    ru: 'Не удалось загрузить офлайн-список. Переключись на вкладку «Живая карта».'
                  })}
                </p>
              </div>
            ) : results.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 border border-stone-200 text-center space-y-1.5">
                <p className="text-sm font-bold text-stone-700">
                  {L({
                    pl: 'Nie znaleziono punktów dla tego zapytania',
                    uk: 'За цим запитом точок не знайдено',
                    be: 'Па гэтым запыце кропак не знойдзена',
                    pt: 'Nenhum ponto encontrado para esta pesquisa',
                    it: 'Nessun punto trovato per questa ricerca',
                    en: 'No locations matched this search',
                    ru: 'По этому запросу точек не найдено'
                  })}
                </p>
                <p className="text-xs text-stone-500">
                  {L({
                    pl: 'Spróbuj wpisać tylko nazwę miasta (np. Gdańsk, Lublin, Katowice).',
                    uk: 'Спробуй ввести лише назву міста (наприклад: Варшава, Краків, Гданськ).',
                    be: 'Паспрабуй увесці толькі назву горада (напрыклад: Варшава, Беласток).',
                    pt: 'Tenta escrever apenas o nome da cidade.',
                    it: 'Prova a inserire solo il nome della città.',
                    en: 'Try typing just the city name (e.g. Warszawa, Kraków, Wrocław).',
                    ru: 'Попробуй ввести только название города (например: Варшава, Краков, Вроцлав).'
                  })}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1 text-[11px] font-semibold text-stone-500">
                  <span>
                    {userCoords
                      ? L({
                          pl: 'Najbliższe punkty wokół Ciebie:',
                          uk: 'Найближчі точки поруч із тобою:',
                          be: 'Бліжэйшыя кропкі побач:',
                          pt: 'Pontos mais próximos de ti:',
                          it: 'Punti più vicini a te:',
                          en: 'Closest locations near you:',
                          ru: 'Ближайшие к тебе точки:'
                        })
                      : query
                        ? L({
                            pl: `Pokazano pierwsze ${results.length} wyników:`,
                            uk: `Показано перші ${results.length} результатів:`,
                            be: `Паказана першыя ${results.length} вынікаў:`,
                            pt: `A mostrar os primeiros ${results.length} resultados:`,
                            it: `Primi ${results.length} risultati:`,
                            en: `Showing top ${results.length} matches:`,
                            ru: `Показаны первые ${results.length} совпадений:`
                          })
                        : L({
                            pl: 'Przykładowe punkty (wpisz miasto lub kliknij „Najbliższe”):',
                            uk: 'Приклади точок (введи місто або натисни «Знайти найближчі»):',
                            be: 'Прыклады кропак (увядзі горад або націсні «Знайсці бліжэйшыя»):',
                            pt: 'Exemplos de pontos (pesquisa uma cidade):',
                            it: 'Punti di esempio (cerca una città):',
                            en: 'Sample locations (type a city or tap "Find closest"):',
                            ru: 'Примеры точек (введи город или нажми «Найти ближайшие»):'
                          })}
                  </span>
                </div>

                {results.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl p-3.5 border border-stone-200/90 shadow-2xs space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          item.type === 1
                            ? 'bg-purple-100 text-purple-900 border border-purple-200'
                            : 'bg-rose-100 text-rose-900 border border-rose-200'
                        }`}
                      >
                        <span aria-hidden="true">🎀</span>
                        <span>
                          {item.type === 1 ? 'Punkt Pomocy Okresowej' : 'Różowa Skrzyneczka'}
                        </span>
                      </span>

                      {Number.isFinite(item.distanceKm) && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold shrink-0">
                          <MapPin aria-hidden="true" className="w-3 h-3 text-emerald-700" />
                          <span>{formatDistance(item.distanceKm, appLanguage)}</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-0.5">
                      <h2 className="text-sm font-extrabold text-stone-900 leading-snug">
                        {item.address}
                      </h2>
                      {item.venue && (
                        <p className="text-xs font-medium text-stone-700 leading-snug">
                          {item.venue}
                        </p>
                      )}
                      {item.hint && (
                        <p className="text-[11px] text-stone-500 leading-snug pt-0.5 [text-wrap:pretty]">
                          💡 {item.hint}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex items-center justify-end">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${item.lat},${item.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-rose-50 text-stone-700 hover:text-rose-800 border border-stone-200/80 text-xs font-bold transition"
                      >
                        <MapPin aria-hidden="true" className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <span>
                          {L({
                            pl: 'Trasa w Google Maps',
                            uk: 'Маршрут у Google Maps',
                            be: 'Маршрут у Google Maps',
                            pt: 'Abrir no Google Maps',
                            it: 'Apri su Google Maps',
                            en: 'Directions in Google Maps',
                            ru: 'Маршрут в Google Maps'
                          })}
                        </span>
                        <ExternalLink aria-hidden="true" className="w-3 h-3 shrink-0 opacity-70" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Mode 2: Façade / Click-to-Load Interactive Google My Maps */
          <div className="space-y-3">
            {!mapUnlocked ? (
              <div className="bg-white rounded-3xl p-5 border border-rose-200 shadow-xs space-y-3.5 text-center">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto text-2xl">
                  <span aria-hidden="true">🗺️</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-base font-extrabold text-stone-900 [text-wrap:balance]">
                    {L({
                      pl: 'Ochrona prywatności przed załadowaniem mapy Google',
                      uk: 'Захист приватності перед завантаженням мапи Google',
                      be: 'Абарона прыватнасці перад загрузкай мапы Google',
                      pt: 'Proteção de privacidade antes de carregar o Google Maps',
                      it: 'Protezione della privacy prima di caricare Google Maps',
                      en: 'Privacy Shield before loading Google Maps',
                      ru: 'Защита приватности перед загрузкой карты Google'
                    })}
                  </h2>
                  <p className="text-xs text-stone-600 leading-relaxed max-w-md mx-auto [text-wrap:pretty]">
                    {L({
                      pl: 'Dopóki nie klikniesz przycisku poniżej, HeySis nie wysyła żadnych zapytań do serwerów Google ani nie zapisuje plików cookie. Jeśli wolisz 100% prywatności offline, użyj zakładki „Wyszukiwarka”.',
                      uk: 'Поки ти не натиснеш кнопку нижче, HeySis не надсилає жодних запитів до Google і не зберігає сторонні cookies. Для 100% приватного пошуку користуйся вкладкою «Пошук».',
                      be: 'Пакуль ты не націснеш кнопку ніжэй, HeySis не адпраўляе запытаў у Google і не ставіць cookies.',
                      pt: 'Até tocares no botão abaixo, nenhum pedido é enviado à Google nem são guardados cookies.',
                      it: 'Finché non premi il pulsante qui sotto, nessuna richiesta viene inviata a Google.',
                      en: 'Until you tap the button below, zero requests are sent to Google servers and no third-party cookies are set. For 100% offline zero-cookie lookup, use the Private Search tab.',
                      ru: 'Пока ты не нажмёшь кнопку ниже, приложение не отправляет ни одного запроса к серверам Google и не ставит сторонние cookies. Для полностью офлайнового поиска без трекеров используй вкладку «Поиск».'
                    })}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => setMapUnlocked(true)}
                    className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-extrabold text-xs shadow-xs transition active:scale-98"
                  >
                    {L({
                      pl: 'Załaduj interaktywną mapę tutaj',
                      uk: 'Показати інтерактивну мапу тут',
                      be: 'Паказаць інтэрактыўную мапу тут',
                      pt: 'Carregar mapa interativo aqui',
                      it: 'Carica mappa interattiva qui',
                      en: 'Load interactive map here',
                      ru: 'Показать интерактивную карту здесь'
                    })}
                  </button>

                  <a
                    href={PINK_BOX_VIEWER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <span>
                      {L({
                        pl: 'Otwórz w aplikacji Mapy',
                        uk: 'Відкрити в Google Maps',
                        be: 'Адкрыць у Google Maps',
                        pt: 'Abrir no Google Maps',
                        it: 'Apri in Google Maps',
                        en: 'Open in Google Maps',
                        ru: 'Открыть в Google Maps'
                      })}
                    </span>
                    <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setMapUnlocked(false)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-stone-200/80 hover:bg-stone-300/70 text-stone-800 text-xs font-bold transition"
                  >
                    {L({
                      pl: 'Ukryj mapę Google',
                      uk: 'Сховати мапу Google',
                      be: 'Схаваць мапу Google',
                      pt: 'Ocultar mapa',
                      it: 'Nascondi mappa',
                      en: 'Unload Google Map',
                      ru: 'Скрыть карту Google'
                    })}
                  </button>

                  <a
                    href={PINK_BOX_VIEWER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold"
                  >
                    <span>Google Maps</span>
                    <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                <iframe
                  title={L({
                    pl: 'Mapa Różowych Skrzyneczek i Punktów Pomocy Okresowej w Polsce',
                    uk: 'Мапа Różowa Skrzyneczka та пунктів безкоштовних засобів гігієни в Польщі',
                    be: 'Мапа Różowa Skrzyneczka у Польшчы',
                    pt: 'Mapa Różowa Skrzyneczka na Polónia',
                    it: 'Mappa Różowa Skrzyneczka in Polonia',
                    en: 'Map of Różowa Skrzyneczka free menstrual product boxes in Poland',
                    ru: 'Карта Różowa Skrzyneczka — бесплатных средств гигиены в Польше'
                  })}
                  src={PINK_BOX_EMBED_URL}
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="fullscreen"
                  loading="lazy"
                  className="w-full h-[64dvh] min-h-[380px] rounded-2xl border border-stone-200 bg-white shadow-xs"
                />
              </div>
            )}
          </div>
        )}

        {/* Attribution Footer to Fundacja Różowa Skrzyneczka & Akcja Menstruacja */}
        <footer className="pt-2 pb-4 text-center text-[11px] text-stone-500 space-y-1 leading-relaxed">
          <p>
            {L({
              pl: 'Dane punktów utrzymują niezależnie: ',
              uk: 'Базу точок підтримують фонди: ',
              be: 'Базу кропак падтрымліваюць фонды: ',
              pt: 'Dados mantidos pelas fundações: ',
              it: 'Dati curati dalle fondazioni: ',
              en: 'Map data independently maintained by ',
              ru: 'Базу точек ведут польские фонды: '
            })}
            <a
              href="https://rozowaskrzyneczka.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-rose-700 underline"
            >
              Fundacja Różowa Skrzyneczka
            </a>
            {' & '}
            <a
              href="https://akcjamenstruacja.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-purple-700 underline"
            >
              Akcja Menstruacja
            </a>
            {dataset.updatedAt ? ` (${dataset.updatedAt})` : ''}.
          </p>
        </footer>
      </main>
    </div>
  );
};
