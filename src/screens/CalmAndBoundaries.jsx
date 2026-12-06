import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { CALM_EMOTIONS, BOUNDARY_SCENARIOS } from '../data/kidsInteractiveData';
import {
  ArrowLeft,
  Volume2,
  Play,
  Pause,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  ChevronRight,
  MessageCircle,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_BOUNDARIES_KEY = 'heysis_boundaries_done_v1';

const PHASES = [
  { id: 'inhale', durationMs: 4000, scaleClass: 'scale-110 opacity-100' },
  { id: 'hold', durationMs: 2000, scaleClass: 'scale-110 opacity-95' },
  { id: 'exhale', durationMs: 4000, scaleClass: 'scale-75 opacity-85' }
];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const CalmAndBoundaries = ({ initialTab = 'calm' }) => {
  const { appLanguage, setScreen, goToChatWithPrompt } = useApp();
  const { speak, stopSpeaking, isSpeaking, speakingId, voiceEnabled } = useVoice();

  const L = (map) => map[appLanguage] || map.en;

  const [activeTab, setActiveTab] = useState(initialTab); // 'calm' | 'boundaries'

  // --- Calm Bubble State ---
  const [selectedEmotionId, setSelectedEmotionId] = useState(null);
  const [isBreathing, setIsBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [completedCycles, setCompletedCycles] = useState(0);
  const timerRef = useRef(null);

  const selectedEmotion = CALM_EMOTIONS.find((e) => e.id === selectedEmotionId) || null;
  const currentPhase = PHASES[phaseIndex];

  const phaseLabels = {
    inhale: L({
      ru: 'Медленный вдох…',
      uk: 'Повільний вдих…',
      pl: 'Powolny wdech…',
      be: 'Павольны ўдых…',
      pt: 'Inspira devagar…',
      it: 'Inspira piano…',
      en: 'Slow breath in…'
    }),
    hold: L({
      ru: 'Задержи на секунду…',
      uk: 'Затримай на секунду…',
      pl: 'Zatrzymaj na chwilkę…',
      be: 'Затрымай на секунду…',
      pt: 'Segura um segundo…',
      it: 'Trattieni un attimo…',
      en: 'Hold gently…'
    }),
    exhale: L({
      ru: 'Мягкий выдох…',
      uk: 'М’який видих…',
      pl: 'Spokojny wydech…',
      be: 'Мяккі выдых…',
      pt: 'Expira suavemente…',
      it: 'Espira dolcemente…',
      en: 'Soft breath out…'
    })
  };

  useEffect(() => {
    if (!isBreathing) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      setPhaseIndex((prev) => {
        const next = (prev + 1) % PHASES.length;
        if (next === 0) {
          setCompletedCycles((c) => c + 1);
        }
        return next;
      });
    }, PHASES[phaseIndex].durationMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isBreathing, phaseIndex]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [stopSpeaking]);

  const handleToggleBreathing = () => {
    if (isBreathing) {
      setIsBreathing(false);
    } else {
      setPhaseIndex(0);
      setIsBreathing(true);
    }
  };

  const handleResetBreathing = () => {
    setIsBreathing(false);
    setPhaseIndex(0);
    setCompletedCycles(0);
  };

  const handleSelectEmotion = (emotion) => {
    setSelectedEmotionId(emotion.id);
    if (voiceEnabled) {
      speak(L(emotion.comfort), `emotion-${emotion.id}`);
    }
  };

  // --- Say-No & Secrets Mini-Game State ---
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [solvedIds, setSolvedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOUNDARIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const currentScenario = BOUNDARY_SCENARIOS[scenarioIdx % BOUNDARY_SCENARIOS.length];
  const chosenOption =
    selectedOptionIdx !== null ? currentScenario.options[selectedOptionIdx] : null;

  const handleAnswerScenario = (idx) => {
    setSelectedOptionIdx(idx);
    const opt = currentScenario.options[idx];
    if (voiceEnabled) {
      speak(L(currentScenario.feedback), `scenario-fb-${currentScenario.id}`);
    }
    if (opt.isCorrect) {
      if (!solvedIds.includes(currentScenario.id)) {
        const updated = [...solvedIds, currentScenario.id];
        setSolvedIds(updated);
        try {
          localStorage.setItem(STORAGE_BOUNDARIES_KEY, JSON.stringify(updated));
        } catch {}
      }
      if (!prefersReducedMotion()) {
        try {
          confetti({ particleCount: 40, spread: 50, origin: { y: 0.75 } });
        } catch {}
      }
    }
  };

  const handleNextScenario = () => {
    stopSpeaking();
    setSelectedOptionIdx(null);
    setScenarioIdx((prev) => (prev + 1) % BOUNDARY_SCENARIOS.length);
  };

  const switchTab = (tab) => {
    stopSpeaking();
    setIsBreathing(false);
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
            {solvedIds.length}/{BOUNDARY_SCENARIOS.length}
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

      {/* Main Content */}
      <main className="flex flex-col gap-3.5 flex-1">
        {activeTab === 'calm' ? (
          <>
            {/* Emotion Check-in */}
            <section className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-extrabold text-stone-800">
                  {L({
                    ru: '1. Как ты себя сейчас чувствуешь?',
                    uk: '1. Як ти себе зараз почуваєш?',
                    pl: '1. Jak się teraz czujesz?',
                    be: '1. Як ты сябе зараз адчуваеш?',
                    pt: '1. Como te sentes agora?',
                    it: '1. Come ti senti adesso?',
                    en: '1. How are you feeling right now?'
                  })}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {CALM_EMOTIONS.map((emo) => {
                  const active = selectedEmotionId === emo.id;
                  return (
                    <button
                      key={emo.id}
                      type="button"
                      onClick={() => handleSelectEmotion(emo)}
                      aria-pressed={active}
                      className={`flex items-center gap-2.5 p-3 rounded-2xl border bg-gradient-to-br text-left transition active:scale-95 min-h-[52px] ${
                        emo.color
                      } ${active ? emo.activeRing : 'hover:shadow-2xs'}`}
                    >
                      <span aria-hidden="true" className="text-2xl leading-none shrink-0">
                        {emo.emoji}
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold leading-tight">
                        {L(emo.label)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedEmotion && (
                <div
                  aria-live="polite"
                  className="bg-lavender-50/80 border border-lavender-200 rounded-2xl p-3 flex items-start justify-between gap-2.5"
                >
                  <p className="text-xs sm:text-sm text-stone-700 font-medium leading-relaxed">
                    {L(selectedEmotion.comfort)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const id = `emotion-${selectedEmotion.id}`;
                      if (isSpeaking && speakingId === id) {
                        stopSpeaking();
                      } else {
                        speak(L(selectedEmotion.comfort), id);
                      }
                    }}
                    aria-label={L({
                      ru: 'Послушать фразу поддержки',
                      uk: 'Послухати фразу підтримки',
                      pl: 'Posłuchaj wsparcia',
                      be: 'Паслухаць фразу падтрымкі',
                      pt: 'Ouvir mensagem de apoio',
                      it: 'Ascolta frase di supporto',
                      en: 'Listen to calming message'
                    })}
                    className={`p-2 rounded-full shrink-0 transition min-w-[36px] min-h-[36px] flex items-center justify-center ${
                      isSpeaking && speakingId === `emotion-${selectedEmotion.id}`
                        ? 'bg-lavender-500 text-white'
                        : 'bg-white text-lavender-700 border border-lavender-200 hover:bg-lavender-100'
                    }`}
                  >
                    <Volume2 aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              )}
            </section>

            {/* Guided Breathing Bubble */}
            <section className="bg-white rounded-3xl p-5 border border-stone-200/80 shadow-xs flex flex-col items-center text-center gap-4">
              <div className="space-y-1">
                <h2 className="text-sm sm:text-base font-extrabold text-stone-800">
                  {L({
                    ru: '2. Подыши вместе с пузырём 🫧',
                    uk: '2. Подихай разом із бульбашкою 🫧',
                    pl: '2. Pooddychaj razem z bańką 🫧',
                    be: '2. Падыхай разам з бурбалкай 🫧',
                    pt: '2. Respira com a bolha 🫧',
                    it: '2. Respira con la bolla 🫧',
                    en: '2. Breathe with the bubble 🫧'
                  })}
                </h2>
                <p className="text-xs text-stone-500">
                  {L({
                    ru: 'Вдох 4 сек • Пауза 2 сек • Выдох 4 сек',
                    uk: 'Вдих 4 сек • Пауза 2 сек • Видих 4 сек',
                    pl: 'Wdech 4 s • Pauza 2 s • Wydech 4 s',
                    be: 'Удых 4 сек • Паўза 2 сек • Выдых 4 сек',
                    pt: 'Inspira 4s • Pausa 2s • Expira 4s',
                    it: 'Inspira 4s • Pausa 2s • Espira 4s',
                    en: 'Inhale 4s • Hold 2s • Exhale 4s'
                  })}
                </p>
              </div>

              {/* Compositor-only animated bubble (respects prefers-reduced-motion in CSS) */}
              <div className="relative w-44 h-44 flex items-center justify-center my-1">
                <div
                  aria-hidden="true"
                  className={`calm-bubble-ring absolute inset-2 rounded-full bg-gradient-to-br from-mint-200/60 via-lavender-200/60 to-peach-200/60 ${
                    isBreathing ? currentPhase.scaleClass : 'scale-90 opacity-70'
                  }`}
                />
                <div
                  className={`calm-bubble-core relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-lavender-400 via-mint-400 to-sky-400 text-white shadow-lg flex flex-col items-center justify-center p-3 ${
                    isBreathing ? currentPhase.scaleClass : 'scale-95 opacity-95'
                  }`}
                >
                  <span aria-hidden="true" className="text-2xl mb-1">
                    {isBreathing ? (currentPhase.id === 'exhale' ? '🌬️' : '🫧') : '🌸'}
                  </span>
                  <span
                    aria-live="polite"
                    className="text-xs font-extrabold leading-tight drop-shadow-xs"
                  >
                    {isBreathing
                      ? phaseLabels[currentPhase.id]
                      : L({
                          ru: 'Нажми «Старт»',
                          uk: 'Натисни «Старт»',
                          pl: 'Kliknij „Start”',
                          be: 'Націсні «Старт»',
                          pt: 'Toca em “Iniciar”',
                          it: 'Tocca “Inizia”',
                          en: 'Tap Start'
                        })}
                  </span>
                </div>
              </div>

              {completedCycles > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-mint-100 text-mint-800 text-xs font-bold">
                  <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>
                    {L({
                      ru: `Спокойных циклов: ${completedCycles}`,
                      uk: `Спокійних циклів: ${completedCycles}`,
                      pl: `Spokojne oddechy: ${completedCycles}`,
                      be: `Спакойных цыклаў: ${completedCycles}`,
                      pt: `Ciclos calmos: ${completedCycles}`,
                      it: `Cicli calmi: ${completedCycles}`,
                      en: `Calm breaths: ${completedCycles}`
                    })}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2.5 w-full max-w-xs">
                <button
                  type="button"
                  onClick={handleToggleBreathing}
                  className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-extrabold text-sm shadow-sm transition active:scale-95 min-h-[48px] ${
                    isBreathing
                      ? 'bg-stone-800 text-white hover:bg-stone-900'
                      : 'bg-gradient-to-r from-lavender-500 to-mint-500 text-white hover:opacity-95'
                  }`}
                >
                  {isBreathing ? (
                    <>
                      <Pause aria-hidden="true" className="w-4 h-4" />
                      <span>
                        {L({
                          ru: 'Пауза',
                          uk: 'Пауза',
                          pl: 'Pauza',
                          be: 'Паўза',
                          pt: 'Pausar',
                          it: 'Pausa',
                          en: 'Pause'
                        })}
                      </span>
                    </>
                  ) : (
                    <>
                      <Play aria-hidden="true" className="w-4 h-4" />
                      <span>
                        {L({
                          ru: 'Старт',
                          uk: 'Старт',
                          pl: 'Start',
                          be: 'Старт',
                          pt: 'Iniciar',
                          it: 'Inizia',
                          en: 'Start'
                        })}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetBreathing}
                  aria-label={L({
                    ru: 'Сбросить счётчик дыхания',
                    uk: 'Скинути лічильник дихання',
                    pl: 'Resetuj oddech',
                    be: 'Скінуць лічыльнік дыхання',
                    pt: 'Reiniciar respiração',
                    it: 'Riavvia respirazione',
                    en: 'Reset breathing counter'
                  })}
                  className="p-3 rounded-2xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition active:scale-95 min-w-[48px] min-h-[48px] flex items-center justify-center"
                >
                  <RotateCcw aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>
            </section>
          </>
        ) : (
          /* Say-No & Good/Bad Secret Mini-Game */
          <section className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mint-100 text-mint-800 border border-mint-200 text-[11px] font-extrabold">
                <span aria-hidden="true">{currentScenario.emoji}</span>
                <span>{L(currentScenario.badge)}</span>
              </span>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-stone-500">
                  {(scenarioIdx % BOUNDARY_SCENARIOS.length) + 1}/{BOUNDARY_SCENARIOS.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const id = `scenario-q-${currentScenario.id}`;
                    if (isSpeaking && speakingId === id) {
                      stopSpeaking();
                    } else {
                      speak(L(currentScenario.situation), id);
                    }
                  }}
                  aria-label={L({
                    ru: 'Послушать ситуацию',
                    uk: 'Послухати ситуацію',
                    pl: 'Posłuchaj sytuacji',
                    be: 'Паслухаць сітуацыю',
                    pt: 'Ouvir situação',
                    it: 'Ascolta situazione',
                    en: 'Listen to situation'
                  })}
                  className={`p-2 rounded-full transition min-w-[36px] min-h-[36px] flex items-center justify-center ${
                    isSpeaking && speakingId === `scenario-q-${currentScenario.id}`
                      ? 'bg-lavender-500 text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-lavender-100'
                  }`}
                >
                  <Volume2 aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="text-base sm:text-lg font-extrabold text-stone-800 leading-snug">
              {L(currentScenario.situation)}
            </h2>

            {/* Choices */}
            <div className="space-y-2.5">
              {currentScenario.options.map((opt, idx) => {
                const isPicked = selectedOptionIdx === idx;
                let style =
                  'border-stone-200 bg-stone-50/70 hover:border-mint-400 hover:bg-mint-50/60 text-stone-800';
                if (chosenOption) {
                  if (opt.isCorrect) {
                    style = 'border-emerald-400 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-300';
                  } else if (isPicked && !opt.isCorrect) {
                    style = 'border-rose-300 bg-rose-50 text-rose-900';
                  } else {
                    style = 'border-stone-200 bg-stone-50/40 text-stone-400';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswerScenario(idx)}
                    className={`w-full text-left p-3.5 rounded-2xl border font-bold text-sm leading-snug transition active:scale-99 min-h-[52px] ${style}`}
                  >
                    {L(opt.text)}
                  </button>
                );
              })}
            </div>

            {/* Feedback & Brave Phrase */}
            {chosenOption && (
              <div
                aria-live="polite"
                className="space-y-3 pt-1"
              >
                <div
                  className={`p-3.5 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
                    chosenOption.isCorrect
                      ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/90 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="font-extrabold mb-1">
                    {chosenOption.isCorrect
                      ? L({
                          ru: '🌟 Отличный выбор!',
                          uk: '🌟 Чудовий вибір!',
                          pl: '🌟 Świetny wybór!',
                          be: '🌟 Выдатны выбар!',
                          pt: '🌟 Excelente escolha!',
                          it: '🌟 Ottima scelta!',
                          en: '🌟 Great choice!'
                        })
                      : L({
                          ru: '💡 Давай подумаем вместе:',
                          uk: '💡 Давай подумаємо разом:',
                          pl: '💡 Pomyślmy razem:',
                          be: '💡 Давай падумаем разам:',
                          pt: '💡 Vamos pensar juntas:',
                          it: '💡 Pensiamoci insieme:',
                          en: '💡 Let’s think together:'
                        })}
                  </div>
                  <p>{L(currentScenario.feedback)}</p>
                </div>

                {/* Practice Brave Phrase */}
                <div className="p-3.5 rounded-2xl bg-lavender-50 border border-lavender-200 flex items-center justify-between gap-2.5">
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-[11px] font-extrabold uppercase tracking-wide text-lavender-700">
                      {L({
                        ru: 'Смелая фраза (попробуй сказать вслух):',
                        uk: 'Смілива фраза (спробуй сказати вголос):',
                        pl: 'Odważne zdanie (spróbuj powiedzieć na głos):',
                        be: 'Смелая фраза (паспрабуй сказаць уголас):',
                        pt: 'Frase corajosa (experimenta dizer em voz alta):',
                        it: 'Frase coraggiosa (prova a dirla ad alta voce):',
                        en: 'Brave phrase (try saying it out loud):'
                      })}
                    </div>
                    <p className="text-sm font-extrabold text-stone-900 leading-snug">
                      {L(currentScenario.bravePhrase)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => speak(L(currentScenario.bravePhrase), `phrase-${currentScenario.id}`)}
                    aria-label={L({
                      ru: 'Послушать смелую фразу',
                      uk: 'Послухати сміливу фразу',
                      pl: 'Posłuchaj odważnego zdania',
                      be: 'Паслухаць смелую фразу',
                      pt: 'Ouvir frase corajosa',
                      it: 'Ascolta frase coraggiosa',
                      en: 'Listen to brave phrase'
                    })}
                    className="p-2.5 rounded-full bg-white text-lavender-700 border border-lavender-200 hover:bg-lavender-100 shrink-0 min-w-[40px] min-h-[40px] flex items-center justify-center"
                  >
                    <Volume2 aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleNextScenario}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-2xl bg-gradient-to-r from-mint-500 to-emerald-500 text-white font-extrabold text-sm shadow-sm hover:opacity-95 transition active:scale-95 min-h-[48px]"
                  >
                    <span>
                      {L({
                        ru: 'Следующая ситуация',
                        uk: 'Наступна ситуація',
                        pl: 'Następna sytuacja',
                        be: 'Наступная сітуацыя',
                        pt: 'Próxima situação',
                        it: 'Prossima situazione',
                        en: 'Next situation'
                      })}
                    </span>
                    <ChevronRight aria-hidden="true" className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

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
