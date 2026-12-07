import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { loadKidsLocale, getKidsLocaleSync } from '../i18n/localeLoader';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import Shield from 'lucide-react/icons/shield';
import Sparkles from 'lucide-react/icons/sparkles';
import Star from 'lucide-react/icons/star';
import ChevronRight from 'lucide-react/icons/chevron-right';
import MessageCircle from 'lucide-react/icons/message-circle';

const CalmBubble = lazy(() => import('../components/CalmBubble'));
const BoundariesGame = lazy(() => import('../components/BoundariesGame'));

const STORAGE_BOUNDARIES_KEY = 'heysis_boundaries_done_v1';

const TabLoader = () => (
  <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-xs flex items-center justify-center">
    <div className="w-7 h-7 rounded-full border-2 border-lavender-300 border-t-lavender-600 animate-spin" />
  </div>
);

export const CalmAndBoundaries = ({ initialTab = 'calm' }) => {
  const { appLanguage, setScreen, goToChatWithPrompt } = useApp();
  const { stopSpeaking } = useVoice();

  const L = (map) => map[appLanguage] || map.en;

  const [activeTab, setActiveTab] = useState(initialTab); // 'calm' | 'boundaries'
  const [kidsData, setKidsData] = useState(() => getKidsLocaleSync(appLanguage));

  const [solvedIds, setSolvedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOUNDARIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let cancelled = false;
    loadKidsLocale(appLanguage)
      .then((loaded) => {
        if (!cancelled) setKidsData(loaded);
      })
      .catch((err) => console.warn('Failed to load kids locale:', err));
    return () => {
      cancelled = true;
    };
  }, [appLanguage]);

  useEffect(() => {
    return () => stopSpeaking();
  }, [stopSpeaking]);

  const calmEmotions = kidsData?.calmEmotions || [];
  const boundaryScenarios = kidsData?.boundaryScenarios || [];

  const handleSolveScenario = (scenarioId) => {
    setSolvedIds((prev) => {
      if (prev.includes(scenarioId)) return prev;
      const updated = [...prev, scenarioId];
      try {
        localStorage.setItem(STORAGE_BOUNDARIES_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  };

  const switchTab = (tab) => {
    stopSpeaking();
    setActiveTab(tab);
  };

  return (
    <div className="h-[100dvh] overflow-y-auto no-scrollbar bg-gradient-to-b from-mint-50/70 via-stone-50 to-lavender-50/70 pb-24 pt-safe px-3.5 sm:px-5 max-w-xl mx-auto flex flex-col gap-3.5">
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
            ru: 'Игры и спокойствие ✨',
            uk: 'Ігри та спокій ✨',
            pl: 'Spokój i granice ✨',
            be: 'Гульні і спакой ✨',
            pt: 'Calma e limites ✨',
            it: 'Calma e confini ✨',
            en: 'Calm & Brave ✨'
          })}
        </h1>

        <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 font-extrabold text-xs shrink-0">
          <Star aria-hidden="true" className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span>
            {solvedIds.length}/{boundaryScenarios.length || 6}
          </span>
        </div>
      </header>

      {/* 2-Tab Switcher */}
      <nav
        aria-label={L({
          ru: 'Выбор упражнения',
          uk: 'Вибір вправи',
          pl: 'Wybór ćwiczenia',
          be: 'Выбар практыкавання',
          pt: 'Escolher atividade',
          it: 'Scegli attività',
          en: 'Choose activity'
        })}
        className="grid grid-cols-2 gap-1.5 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-2xs shrink-0"
      >
        <button
          type="button"
          onClick={() => switchTab('calm')}
          aria-current={activeTab === 'calm' ? 'page' : undefined}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold transition min-h-[44px] ${
            activeTab === 'calm'
              ? 'bg-gradient-to-r from-lavender-500 to-indigo-500 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Sparkles aria-hidden="true" className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {L({
              ru: 'Пузырь спокойствия',
              uk: 'Бульбашка спокою',
              pl: 'Bańka spokoju',
              be: 'Бурбалка спакою',
              pt: 'Bolha da calma',
              it: 'Bolla della calma',
              en: 'Calm Bubble'
            })}
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchTab('boundaries')}
          aria-current={activeTab === 'boundaries' ? 'page' : undefined}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold transition min-h-[44px] ${
            activeTab === 'boundaries'
              ? 'bg-gradient-to-r from-mint-500 to-emerald-500 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Shield aria-hidden="true" className="w-4 h-4 shrink-0" />
          <span className="truncate">
            {L({
              ru: 'Скажи «Нет!»',
              uk: 'Скажи «Ні!»',
              pl: 'Powiedz „Nie!”',
              be: 'Скажы «Не!»',
              pt: 'Diz “Não!”',
              it: 'Di’ “No!”',
              en: 'Say “No!” Game'
            })}
          </span>
        </button>
      </nav>

      {/* Main Content — each activity is lazy-loaded on demand */}
      <main className="flex flex-col gap-3.5 flex-1">
        <Suspense fallback={<TabLoader />}>
          {activeTab === 'calm' ? (
            <CalmBubble emotions={calmEmotions} />
          ) : (
            <BoundariesGame
              scenarios={boundaryScenarios}
              solvedIds={solvedIds}
              onSolve={handleSolveScenario}
            />
          )}
        </Suspense>

        {/* Helpful Big Sister Chat CTA */}
        <button
          type="button"
          onClick={() =>
            goToChatWithPrompt(
              activeTab === 'calm'
                ? L({
                    ru: 'Мне сейчас немного тревожно, помоги успокоиться',
                    uk: 'Мені зараз трохи тривожно, допоможи заспокоїтися',
                    pl: 'Czuję trochę niepokoju, pomóż mi się uspokoić',
                    be: 'Мне зараз крыху трывожна, дапамажы супакоіцца',
                    pt: 'Estou um pouco ansiosa agora, ajuda-me a acalmar',
                    it: 'Sono un po’ agitata adesso, aiutami a calmarmi',
                    en: 'I feel a bit anxious right now, help me calm down'
                  })
                : L({
                    ru: 'Как вежливо и уверенно сказать «нет», если мне некомфортно?',
                    uk: 'Як ввічливо і впевнено сказати «ні», якщо мені некомфортно?',
                    pl: 'Jak grzecznie i pewnie powiedzieć „nie”, gdy czuję dyskomfort?',
                    be: 'Як ветліва і ўпэўнена сказаць «не», калі мне некамфортна?',
                    pt: 'Como dizer “não” com calma e firmeza quando não me sinto bem?',
                    it: 'Come dire “no” con calma e sicurezza quando sono a disagio?',
                    en: 'How can I say “no” calmly and firmly when I feel uncomfortable?'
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
                  ru: 'Хочешь обсудить со Старшей Сестрой?',
                  uk: 'Хочеш обговорити зі Старшою Сестрою?',
                  pl: 'Chcesz porozmawiać ze Starszą Siostrą?',
                  be: 'Хочаш абмеркаваць са Старэйшай Сястрой?',
                  pt: 'Queres conversar com a Irmã Mais Velha?',
                  it: 'Vuoi parlarne con la Sorella Maggiore?',
                  en: 'Want to talk with Big Sister?'
                })}
              </div>
              <div className="text-[11px] text-stone-500 truncate">
                {L({
                  ru: 'Анонимно, голосом или текстом',
                  uk: 'Анонімно, голосом або текстом',
                  pl: 'Anonimowo, głosem lub tekstem',
                  be: 'Ананімна, голасам ці тэкстам',
                  pt: 'Anónimo, por voz ou texto',
                  it: 'Anonimo, a voce o per testo',
                  en: 'Private, by voice or text'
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

export default CalmAndBoundaries;
