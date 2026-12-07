import React, { useState, useEffect, useId } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { loadToolkitLocale, getToolkitLocaleSync } from '../i18n/localeLoader';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import Backpack from 'lucide-react/icons/backpack';
import MessageSquareText from 'lucide-react/icons/message-square-text';
import Stethoscope from 'lucide-react/icons/stethoscope';
import Copy from 'lucide-react/icons/copy';
import Check from 'lucide-react/icons/check';
import Volume2 from 'lucide-react/icons/volume-2';
import RotateCcw from 'lucide-react/icons/rotate-ccw';
import CheckCircle2 from 'lucide-react/icons/circle-check';
import MessageCircle from 'lucide-react/icons/message-circle';
import ChevronRight from 'lucide-react/icons/chevron-right';
import AlertCircle from 'lucide-react/icons/circle-alert';

const STORAGE_POUCH_KEY = 'heysis_sos_pouch_v1';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const TeenToolkit = ({ initialTab = 'pouch' }) => {
  const { appLanguage, setScreen, goToChatWithPrompt } = useApp();
  const { speak, stopSpeaking, isSpeaking, speakingId } = useVoice();
  const idPrefix = useId();

  const L = (map) => (typeof map === 'string' ? map : map?.[appLanguage] || map?.en || '');

  const [toolkitData, setToolkitData] = useState(() => getToolkitLocaleSync(appLanguage));

  useEffect(() => {
    let cancelled = false;
    loadToolkitLocale(appLanguage)
      .then((loaded) => {
        if (!cancelled) setToolkitData(loaded);
      })
      .catch((err) => console.warn('Failed to load toolkit locale:', err));
    return () => {
      cancelled = true;
    };
  }, [appLanguage]);

  const SOS_POUCH_ITEMS = toolkitData?.sosPouchItems || [];
  const CONVERSATION_SCRIPTS = toolkitData?.conversationScripts || [];
  const TRAFFIC_LIGHT_ITEMS = toolkitData?.trafficLightItems || [];

  const [activeTab, setActiveTab] = useState(initialTab); // 'pouch' | 'scripts' | 'traffic'
  const [packedIds, setPackedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_POUCH_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState(null);
  const [trafficFilter, setTrafficFilter] = useState('all'); // 'all' | 'green' | 'yellow' | 'red'

  useEffect(() => {
    return () => stopSpeaking();
  }, [stopSpeaking]);

  const essentialIds = SOS_POUCH_ITEMS.filter((i) => i.essential).map((i) => i.id);
  const packedEssentialsCount = essentialIds.filter((id) => packedIds.includes(id)).length;
  const isEssentialsReady = essentialIds.length > 0 && packedEssentialsCount === essentialIds.length;
  const progressPct = SOS_POUCH_ITEMS.length > 0 ? Math.round((packedIds.length / SOS_POUCH_ITEMS.length) * 100) : 0;

  const toggleItem = (itemId) => {
    const exists = packedIds.includes(itemId);
    const next = exists ? packedIds.filter((id) => id !== itemId) : [...packedIds, itemId];
    const wasReady = essentialIds.every((id) => packedIds.includes(id));
    const nowReady = essentialIds.every((id) => next.includes(id));

    setPackedIds(next);
    try {
      localStorage.setItem(STORAGE_POUCH_KEY, JSON.stringify(next));
    } catch {}

    if (!wasReady && nowReady && !prefersReducedMotion()) {
      import('canvas-confetti')
        .then(({ default: confetti }) => {
          confetti({ particleCount: 45, spread: 55, origin: { y: 0.75 } });
        })
        .catch(() => {});
    }
  };

  const resetPouch = () => {
    setPackedIds([]);
    try {
      localStorage.removeItem(STORAGE_POUCH_KEY);
    } catch {}
  };

  const copyScript = async (item) => {
    const text = L(item.script).replace(/^[«„“]|[»”"]$/g, '');
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2200);
    } catch {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 2200);
    }
  };

  const filteredTraffic =
    trafficFilter === 'all'
      ? TRAFFIC_LIGHT_ITEMS
      : TRAFFIC_LIGHT_ITEMS.filter((i) => i.level === trafficFilter);

  const levelMeta = {
    green: {
      dot: '🟢',
      badge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      border: 'border-emerald-200/90',
      label: L({
        ru: 'Вариант нормы',
        uk: 'Варіант норми',
        pl: 'Norma',
        be: 'Варыянт нормы',
        pt: 'Normal',
        it: 'Normale',
        en: 'Normal'
      })
    },
    yellow: {
      dot: '🟡',
      badge: 'bg-amber-100 text-amber-950 border-amber-200',
      border: 'border-amber-200/90',
      label: L({
        ru: 'Понаблюдать',
        uk: 'Поспостерігати',
        pl: 'Obserwuj',
        be: 'Паназіраць',
        pt: 'Observar',
        it: 'Da osservare',
        en: 'Keep an eye on'
      })
    },
    red: {
      dot: '🔴',
      badge: 'bg-rose-100 text-rose-950 border-rose-200',
      border: 'border-rose-200/90',
      label: L({
        ru: 'Пора к врачу',
        uk: 'Варто до лікаря',
        pl: 'Do lekarza',
        be: 'Пара да лекара',
        pt: 'Ver médico',
        it: 'Dal medico',
        en: 'See a doctor'
      })
    }
  };

  return (
    <div className="h-[100dvh] overflow-y-auto no-scrollbar bg-stone-50/80 pb-24 pt-safe px-3.5 sm:px-5 max-w-xl mx-auto flex flex-col gap-3.5">
      {/* Header */}
      <header className="flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            setScreen('dashboard');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 font-bold text-xs shadow-2xs transition active:scale-95 min-h-[40px]"
        >
          <ArrowLeft aria-hidden="true" className="w-4 h-4" />
          <span>
            {L({
              ru: 'Назад',
              uk: 'Назад',
              pl: 'Wróć',
              be: 'Назад',
              pt: 'Voltar',
              it: 'Indietro',
              en: 'Back'
            })}
          </span>
        </button>

        <h1 className="text-sm sm:text-base font-black text-stone-800 truncate">
          {L({
            ru: 'Практикум HeySis ✨',
            uk: 'Практикум HeySis ✨',
            pl: 'Niezbędnik HeySis ✨',
            be: 'Практыкум HeySis ✨',
            pt: 'Kit Prático HeySis ✨',
            it: 'Kit Pratico HeySis ✨',
            en: 'HeySis Toolkit ✨'
          })}
        </h1>

        <span className="w-16 shrink-0" aria-hidden="true" />
      </header>

      {/* 3-Tab Switcher */}
      <nav
        aria-label={L({
          ru: 'Разделы практикума',
          uk: 'Розділи практикуму',
          pl: 'Sekcje niezbędnika',
          be: 'Раздзелы практыкуму',
          pt: 'Secções do kit',
          it: 'Sezioni del kit',
          en: 'Toolkit sections'
        })}
        className="grid grid-cols-3 gap-1.5 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-2xs shrink-0"
      >
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            setActiveTab('pouch');
          }}
          aria-current={activeTab === 'pouch' ? 'page' : undefined}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition min-h-[44px] ${
            activeTab === 'pouch'
              ? 'bg-gradient-to-r from-peach-500 to-rose-500 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Backpack aria-hidden="true" className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {L({
              ru: 'SOS-набор',
              uk: 'SOS-набір',
              pl: 'Kosmetyczka',
              be: 'SOS-набор',
              pt: 'Kit SOS',
              it: 'Kit SOS',
              en: 'SOS Pouch'
            })}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            setActiveTab('scripts');
          }}
          aria-current={activeTab === 'scripts' ? 'page' : undefined}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition min-h-[44px] ${
            activeTab === 'scripts'
              ? 'bg-gradient-to-r from-lavender-500 to-indigo-500 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <MessageSquareText aria-hidden="true" className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {L({
              ru: 'Скрипты',
              uk: 'Скрипти',
              pl: 'Gotowe słowa',
              be: 'Скрыпты',
              pt: 'Frases',
              it: 'Frasi utili',
              en: 'Scripts'
            })}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            setActiveTab('traffic');
          }}
          aria-current={activeTab === 'traffic' ? 'page' : undefined}
          className={`flex flex-col sm:flex-row items-center justify-center gap-1 py-2 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition min-h-[44px] ${
            activeTab === 'traffic'
              ? 'bg-gradient-to-r from-mint-500 to-emerald-600 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Stethoscope aria-hidden="true" className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {L({
              ru: 'Светофор',
              uk: 'Світлофор',
              pl: 'Norma / Lekarz',
              be: 'Святлафор',
              pt: 'Semáforo',
              it: 'Semaforo',
              en: 'Check-In'
            })}
          </span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col gap-3 flex-1">
        {/* TAB 1: SOS POUCH BUILDER */}
        {activeTab === 'pouch' && (
          <section className="space-y-3">
            <div className="bg-gradient-to-br from-peach-50 via-rose-50 to-white rounded-3xl p-4 border border-peach-200/80 shadow-xs space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-black text-stone-800 leading-snug">
                    {L({
                      ru: 'Собери SOS-косметичку в рюкзак 🎒',
                      uk: 'Збери SOS-косметичку в рюкзак 🎒',
                      pl: 'Spakuj kosmetyczkę SOS do plecaka 🎒',
                      be: 'Збяры SOS-касметычку ў заплечнік 🎒',
                      pt: 'Prepara a tua bolsa SOS para a escola 🎒',
                      it: 'Prepara il tuo kit SOS per lo zaino 🎒',
                      en: 'Pack your school SOS pouch 🎒'
                    })}
                  </h2>
                  <p className="text-xs text-stone-600 mt-0.5 leading-snug">
                    {L({
                      ru: 'Отмечай, что уже лежит в рюкзаке — список сохраняется только на твоём телефоне.',
                      uk: 'Позначай, що вже є в рюкзаку — список зберігається лише на твоєму пристрої.',
                      pl: 'Zaznaczaj spakowane rzeczy — lista zapisuje się tylko na Twoim urządzeniu.',
                      be: 'Адзначай, што ўжо ляжыць у заплечніку — спіс захоўваецца толькі на тваёй прыладзе.',
                      pt: 'Marca o que já tens na mochila — fica guardado apenas no teu dispositivo.',
                      it: 'Spunta ciò che hai già messo nello zaino: resta salvato solo sul tuo dispositivo.',
                      en: 'Check off what you’ve packed — saved privately on your device only.'
                    })}
                  </p>
                </div>

                {packedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetPouch}
                    aria-label={L({
                      ru: 'Сбросить чек-лист',
                      uk: 'Скинути чек-лист',
                      pl: 'Wyczyść listę',
                      be: 'Скінуць спіс',
                      pt: 'Limpar lista',
                      it: 'Azzera lista',
                      en: 'Reset checklist'
                    })}
                    className="p-2 rounded-xl bg-white border border-stone-200 text-stone-500 hover:text-stone-800 shrink-0 min-w-[36px] min-h-[36px] flex items-center justify-center"
                  >
                    <RotateCcw aria-hidden="true" className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-stone-700">
                    {isEssentialsReady
                      ? L({
                          ru: '🎉 Базовый набор готов! Ты во всеоружии.',
                          uk: '🎉 Базовий набір готовий! Ти спокійна і готова.',
                          pl: '🎉 Podstawa spakowana! Jesteś świetnie przygotowana.',
                          be: '🎉 Базавы набор гатовы! Ты цалкам гатовая.',
                          pt: '🎉 Essenciais prontos! Estás super preparada.',
                          it: '🎉 Essenziali pronti! Sei super preparata.',
                          en: '🎉 Essentials packed! You’re ready for anything.'
                        })
                      : L({
                          ru: `База собрана: ${packedEssentialsCount}/${essentialIds.length}`,
                          uk: `База зібрана: ${packedEssentialsCount}/${essentialIds.length}`,
                          pl: `Podstawa: ${packedEssentialsCount}/${essentialIds.length}`,
                          be: `База сабрана: ${packedEssentialsCount}/${essentialIds.length}`,
                          pt: `Essenciais: ${packedEssentialsCount}/${essentialIds.length}`,
                          it: `Essenziali: ${packedEssentialsCount}/${essentialIds.length}`,
                          en: `Essentials packed: ${packedEssentialsCount}/${essentialIds.length}`
                        })}
                  </span>
                  <span className="text-rose-700">{progressPct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/90 border border-peach-200/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-peach-500 to-rose-500 transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Native checkboxes (not inside <ul>, per accessibility guidance) */}
            <div className="space-y-2">
              {SOS_POUCH_ITEMS.map((item) => {
                const checked = packedIds.includes(item.id);
                const inputId = `${idPrefix}-pouch-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border transition ${
                      checked
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-white border-stone-200/80 hover:border-peach-300'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                      className="mt-0.5 w-5 h-5 rounded-md accent-emerald-600 cursor-pointer shrink-0"
                    />
                    <label htmlFor={inputId} className="flex-1 cursor-pointer min-w-0 space-y-0.5">
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span aria-hidden="true">{item.emoji}</span>
                        <span
                          className={`text-sm font-extrabold leading-snug ${
                            checked ? 'line-through text-stone-500' : 'text-stone-800'
                          }`}
                        >
                          {L(item.title)}
                        </span>
                        {item.essential && (
                          <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                            {L({
                              ru: 'База',
                              uk: 'База',
                              pl: 'Baza',
                              be: 'База',
                              pt: 'Base',
                              it: 'Base',
                              en: 'Must-have'
                            })}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-600 leading-snug">{L(item.hint)}</p>
                    </label>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 2: CONVERSATION SCRIPTS (Native <details>/<summary> accordions) */}
        {activeTab === 'scripts' && (
          <section className="space-y-2.5">
            <div className="bg-lavender-50/80 border border-lavender-200 rounded-3xl p-4 space-y-1">
              <h2 className="text-base font-black text-stone-800">
                {L({
                  ru: 'Скрипты для неловких разговоров 💬',
                  uk: 'Скрипти для ніякових розмов 💬',
                  pl: 'Gotowe zdania na trudne rozmowy 💬',
                  be: 'Скрыпты для няёмкіх размоў 💬',
                  pt: 'Frases prontas para conversas difíceis 💬',
                  it: 'Frasi pronte per conversazioni imbarazzanti 💬',
                  en: 'Scripts for awkward conversations 💬'
                })}
              </h2>
              <p className="text-xs text-stone-600 leading-snug">
                {L({
                  ru: 'Открой нужную ситуацию — фразу можно прослушать или скопировать в один тап, чтобы отправить сообщением.',
                  uk: 'Відкрий потрібну ситуацію — фразу можна прослухати або скопіювати в один тап, щоб надіслати повідомленням.',
                  pl: 'Otwórz wybraną sytuację — zdanie możesz odsłuchać lub skopiować jednym kliknięciem i wysłać SMS-em.',
                  be: 'Адкрый патрэбную сітуацыю — фразу можна праслухаць або скапіяваць у адзін тап і адправіць паведамленнем.',
                  pt: 'Abre uma situação — podes ouvir a frase ou copiá-la num toque para enviar por mensagem.',
                  it: 'Apri una situazione: puoi ascoltare la frase o copiarla con un tocco per inviarla in chat.',
                  en: 'Open any situation — listen to it or tap Copy to send it as a text message.'
                })}
              </p>
            </div>

            <div aria-live="polite" className="sr-only">
              {copiedId
                ? L({
                    ru: 'Фраза скопирована',
                    uk: 'Фразу скопійовано',
                    pl: 'Skopiowano zdanie',
                    be: 'Фраза скапіявана',
                    pt: 'Frase copiada',
                    it: 'Frase copiata',
                    en: 'Script copied'
                  })
                : ''}
            </div>

            <div className="space-y-2">
              {CONVERSATION_SCRIPTS.map((item, idx) => {
                const isCopied = copiedId === item.id;
                const voiceKey = `script-${item.id}`;
                return (
                  <details
                    key={item.id}
                    open={idx === 0}
                    className="heysis-accordion bg-white rounded-2xl border border-stone-200/80 shadow-2xs overflow-hidden"
                  >
                    <summary className="heysis-summary p-3.5 font-extrabold text-sm text-stone-800 cursor-pointer select-none hover:bg-stone-50/80 transition">
                      <span aria-hidden="true" className="text-base shrink-0">
                        {item.emoji}
                      </span>
                      <span className="leading-snug">{L(item.title)}</span>
                    </summary>

                    <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-stone-100">
                      <blockquote className="bg-lavender-50/70 border-l-4 border-lavender-400 rounded-r-xl p-3 text-sm font-bold text-stone-900 leading-relaxed">
                        {L(item.script)}
                      </blockquote>

                      <p className="text-xs text-stone-600 leading-snug">💡 {L(item.tip)}</p>

                      <div className="flex items-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => copyScript(item)}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs transition active:scale-95 min-h-[40px] ${
                            isCopied
                              ? 'bg-emerald-600 text-white'
                              : 'bg-stone-900 hover:bg-stone-800 text-white'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check aria-hidden="true" className="w-3.5 h-3.5" />
                              <span>
                                {L({
                                  ru: 'Скопировано!',
                                  uk: 'Скопійовано!',
                                  pl: 'Skopiowano!',
                                  be: 'Скапіявана!',
                                  pt: 'Copiado!',
                                  it: 'Copiato!',
                                  en: 'Copied!'
                                })}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy aria-hidden="true" className="w-3.5 h-3.5" />
                              <span>
                                {L({
                                  ru: 'Скопировать текст',
                                  uk: 'Скопіювати текст',
                                  pl: 'Kopiuj tekst',
                                  be: 'Скапіяваць тэкст',
                                  pt: 'Copiar texto',
                                  it: 'Copia testo',
                                  en: 'Copy script'
                                })}
                              </span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (isSpeaking && speakingId === voiceKey) {
                              stopSpeaking();
                            } else {
                              speak(L(item.script), voiceKey);
                            }
                          }}
                          aria-label={L({
                            ru: 'Послушать фразу',
                            uk: 'Послухати фразу',
                            pl: 'Posłuchaj zdania',
                            be: 'Паслухаць фразу',
                            pt: 'Ouvir frase',
                            it: 'Ascolta frase',
                            en: 'Listen to script'
                          })}
                          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs border transition min-h-[40px] ${
                            isSpeaking && speakingId === voiceKey
                              ? 'bg-lavender-500 text-white border-lavender-500'
                              : 'bg-white text-lavender-700 border-lavender-200 hover:bg-lavender-50'
                          }`}
                        >
                          <Volume2 aria-hidden="true" className="w-4 h-4" />
                          <span>
                            {L({
                              ru: 'Голос',
                              uk: 'Голос',
                              pl: 'Głos',
                              be: 'Голас',
                              pt: 'Voz',
                              it: 'Voce',
                              en: 'Listen'
                            })}
                          </span>
                        </button>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 3: SYMPTOM TRAFFIC LIGHT (Normal / Watch / See a Doctor) */}
        {activeTab === 'traffic' && (
          <section className="space-y-3">
            <div className="bg-gradient-to-br from-mint-50 via-white to-rose-50/40 border border-stone-200/80 rounded-3xl p-4 space-y-2">
              <h2 className="text-base font-black text-stone-800">
                {L({
                  ru: 'Светофор: это норма или пора к врачу? 🩺',
                  uk: 'Світлофор: це норма чи варто до лікаря? 🩺',
                  pl: 'Światła: norma czy warto iść do lekarza? 🩺',
                  be: 'Святлафор: гэта норма ці пара да лекара? 🩺',
                  pt: 'Semáforo: é normal ou devo ver um médico? 🩺',
                  it: 'Semaforo: è normale o meglio vedere un medico? 🩺',
                  en: 'Check-In: Normal or time to see a doctor? 🩺'
                })}
              </h2>
              <p className="text-xs text-stone-600 leading-snug">
                {L({
                  ru: 'Ориентир по рекомендациям NHS, WHO и NIH. Это не постановка диагноза — при любых сомнениях всегда лучше спросить врача.',
                  uk: 'Орієнтир за рекомендаціями NHS, WHO та NIH. Це не діагноз — при сумнівах завжди краще запитати лікаря.',
                  pl: 'Wskazówki wg NHS, WHO i NIH. To nie diagnoza — w razie wątpliwości zawsze warto porozmawiać z lekarzem.',
                  be: 'Арыенцір па рэкамендацыях NHS, WHO і NIH. Гэта не дыягназ — пры сумневах заўсёды лепш спытаць у лекара.',
                  pt: 'Guia baseado em NHS, OMS e NIH. Não é um diagnóstico — na dúvida, consulta sempre um médico.',
                  it: 'Linee guida basate su NHS, OMS e NIH. Non è una diagnosi: nel dubbio, chiedi sempre a un medico.',
                  en: 'Guided by NHS, WHO & NIH recommendations. Not a medical diagnosis — when in doubt, always check with a doctor.'
                })}
              </p>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  {
                    id: 'all',
                    label: L({
                      ru: 'Все',
                      uk: 'Усі',
                      pl: 'Wszystkie',
                      be: 'Усе',
                      pt: 'Todos',
                      it: 'Tutti',
                      en: 'All'
                    })
                  },
                  { id: 'green', label: `🟢 ${levelMeta.green.label}` },
                  { id: 'yellow', label: `🟡 ${levelMeta.yellow.label}` },
                  { id: 'red', label: `🔴 ${levelMeta.red.label}` }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setTrafficFilter(f.id)}
                    aria-pressed={trafficFilter === f.id}
                    className={`px-3 py-1.5 rounded-full text-xs font-extrabold border transition min-h-[36px] ${
                      trafficFilter === f.id
                        ? 'bg-stone-900 text-white border-stone-900'
                        : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {filteredTraffic.map((item) => {
                const meta = levelMeta[item.level];
                return (
                  <details
                    key={item.id}
                    className={`heysis-accordion bg-white rounded-2xl border shadow-2xs overflow-hidden ${meta.border}`}
                  >
                    <summary className="heysis-summary p-3.5 cursor-pointer select-none hover:bg-stone-50/70 transition">
                      <span aria-hidden="true" className="text-base shrink-0">
                        {meta.dot}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-extrabold text-stone-800 leading-snug">
                          {L(item.title)}
                        </span>
                        <span
                          className={`inline-block mt-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${meta.badge}`}
                        >
                          {meta.label}
                        </span>
                      </span>
                    </summary>
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-stone-100 text-xs sm:text-sm text-stone-700 leading-relaxed">
                      {L(item.detail)}
                    </div>
                  </details>
                );
              })}
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950">
              <AlertCircle aria-hidden="true" className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-snug">
                {L({
                  ru: 'Если у тебя есть «красный» признак — ты имеешь право на помощь и обезболивание. Расскажи доверенному взрослому или запишись к врачу.',
                  uk: 'Якщо в тебе є «червона» ознака — ти маєш право на допомогу. Розкажи довіреному дорослому або звернися до лікаря.',
                  pl: 'Jeśli zauważasz „czerwony” objaw — masz prawo do pomocy i ulgi w bólu. Powiedz zaufanemu dorosłemu lub idź do lekarza.',
                  be: 'Калі ёсць «чырвоная» прыкмета — ты маеш права на дапамогу. Раскажы даверанаму даросламу або звярніся да лекара.',
                  pt: 'Se tiveres algum sinal vermelho, mereces ajuda e alívio. Fala com um adulto de confiança ou com um médico.',
                  it: 'Se hai un segnale rosso, hai diritto a essere ascoltata e aiutata. Parlane con un adulto di fiducia o un medico.',
                  en: 'If you notice any red sign, you deserve real care and relief. Tell a trusted adult or book a doctor visit.'
                })}
              </p>
            </div>
          </section>
        )}

        {/* Ask Big Sister CTA */}
        <button
          type="button"
          onClick={() =>
            goToChatWithPrompt(
              activeTab === 'pouch'
                ? L({
                    ru: 'Что делать, если месячные начались прямо в школе?',
                    uk: 'Що робити, якщо місячні почалися прямо в школі?',
                    pl: 'Co zrobić, jeśli okres zaczął się w szkole?',
                    be: 'Што рабіць, калі месячныя пачаліся проста ў школе?',
                    pt: 'O que fazer se a menstruação começar na escola?',
                    it: 'Cosa fare se il ciclo inizia a scuola?',
                    en: 'What should I do if my period starts at school?'
                  })
                : activeTab === 'scripts'
                ? L({
                    ru: 'Помоги подобрать слова для сложного разговора с родителями',
                    uk: 'Допоможи підібрати слова для непростої розмови з батьками',
                    pl: 'Pomóż mi dobrać słowa do trudnej rozmowy z rodzicami',
                    be: 'Дапамажы падабраць словы для няпростай размовы з бацькамі',
                    pt: 'Ajuda-me a encontrar palavras para falar com os meus pais',
                    it: 'Aiutami a trovare le parole per parlare con i miei genitori',
                    en: 'Help me find words for an awkward conversation with my parents'
                  })
                : L({
                    ru: 'Какие симптомы при месячных — норма, а когда лучше сходить к врачу?',
                    uk: 'Які симптоми при місячних — норма, а коли краще звернутися до лікаря?',
                    pl: 'Jakie objawy podczas okresu są normą, a kiedy iść do lekarza?',
                    be: 'Якія сімптомы пры месячных — норма, а калі лепш пайсці да лекара?',
                    pt: 'Que sintomas menstruais são normais e quando devo ver um médico?',
                    it: 'Quali sintomi del ciclo sono normali e quando serve un medico?',
                    en: 'Which period symptoms are normal and when should I see a doctor?'
                  })
            )
          }
          className="w-full flex items-center justify-between gap-3 p-3.5 rounded-3xl bg-white border border-lavender-200/80 hover:bg-lavender-50/60 text-left shadow-2xs transition active:scale-99"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-lavender-100 text-lavender-700 flex items-center justify-center shrink-0">
              <MessageCircle aria-hidden="true" className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-stone-800 truncate">
                {L({
                  ru: 'Остался вопрос? Спроси у Старшей Сестры',
                  uk: 'Залишилося питання? Запитай у Старшої Сестри',
                  pl: 'Masz jeszcze pytanie? Zapytaj Starszą Siostrę',
                  be: 'Засталося пытанне? Спытай у Старэйшай Сястры',
                  pt: 'Tens alguma dúvida? Pergunta à Irmã Mais Velha',
                  it: 'Hai ancora dubbi? Chiedi alla Sorella Maggiore',
                  en: 'Still have a question? Ask Big Sister'
                })}
              </div>
              <div className="text-[11px] text-stone-500 truncate">
                {L({
                  ru: 'Без аккаунта, без осуждения, 24/7',
                  uk: 'Без акаунта, без засудження, 24/7',
                  pl: 'Bez konta, bez oceniania, 24/7',
                  be: 'Без акаўнта, без асуджэння, 24/7',
                  pt: 'Sem conta, sem julgamentos, 24/7',
                  it: 'Senza account, senza giudizi, 24/7',
                  en: 'No account, no judgment, 24/7'
                })}
              </div>
            </div>
          </div>
          <ChevronRight aria-hidden="true" className="w-4 h-4 text-lavender-600 shrink-0" />
        </button>
      </main>
    </div>
  );
};
