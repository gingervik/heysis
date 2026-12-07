import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import Volume2 from 'lucide-react/icons/volume-2';
import Play from 'lucide-react/icons/play';
import Pause from 'lucide-react/icons/pause';
import RotateCcw from 'lucide-react/icons/rotate-ccw';
import CheckCircle2 from 'lucide-react/icons/circle-check';

const PHASES = [
  { id: 'inhale', durationMs: 4000, scaleClass: 'scale-110 opacity-100' },
  { id: 'hold', durationMs: 2000, scaleClass: 'scale-110 opacity-95' },
  { id: 'exhale', durationMs: 4000, scaleClass: 'scale-75 opacity-85' }
];

export const CalmBubble = ({ emotions = [] }) => {
  const { appLanguage } = useApp();
  const { speak, stopSpeaking, isSpeaking, speakingId, voiceEnabled } = useVoice();

  const L = (map) => (typeof map === 'string' ? map : map?.[appLanguage] || map?.en || '');

  const [selectedEmotionId, setSelectedEmotionId] = useState(null);
  const [isBreathing, setIsBreathing] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [completedCycles, setCompletedCycles] = useState(0);
  const timerRef = useRef(null);

  const selectedEmotion = emotions.find((e) => e.id === selectedEmotionId) || null;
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

  return (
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
          {emotions.map((emo) => {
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
  );
};

export default CalmBubble;
