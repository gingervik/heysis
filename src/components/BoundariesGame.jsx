import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import Volume2 from 'lucide-react/icons/volume-2';
import ChevronRight from 'lucide-react/icons/chevron-right';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const BoundariesGame = ({ scenarios = [], solvedIds = [], onSolve }) => {
  const { appLanguage } = useApp();
  const { speak, stopSpeaking, isSpeaking, speakingId, voiceEnabled } = useVoice();

  const L = (map) => (typeof map === 'string' ? map : map?.[appLanguage] || map?.en || '');

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);

  useEffect(() => {
    return () => stopSpeaking();
  }, [stopSpeaking]);

  if (!scenarios || scenarios.length === 0) {
    return null;
  }

  const currentScenario = scenarios[scenarioIdx % scenarios.length];
  const chosenOption =
    selectedOptionIdx !== null ? currentScenario.options[selectedOptionIdx] : null;

  const handleAnswerScenario = (idx) => {
    setSelectedOptionIdx(idx);
    const opt = currentScenario.options[idx];
    if (voiceEnabled) {
      speak(L(currentScenario.feedback), `scenario-fb-${currentScenario.id}`);
    }
    if (opt.isCorrect) {
      if (onSolve && !solvedIds.includes(currentScenario.id)) {
        onSolve(currentScenario.id);
      }
      if (!prefersReducedMotion()) {
        import('canvas-confetti')
          .then(({ default: confetti }) => {
            confetti({ particleCount: 40, spread: 50, origin: { y: 0.75 } });
          })
          .catch(() => {});
      }
    }
  };

  const handleNextScenario = () => {
    stopSpeaking();
    setSelectedOptionIdx(null);
    setScenarioIdx((prev) => (prev + 1) % scenarios.length);
  };

  return (
    <section className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/80 shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mint-100 text-mint-800 border border-mint-200 text-[11px] font-extrabold">
          <span aria-hidden="true">{currentScenario.emoji}</span>
          <span>{L(currentScenario.badge)}</span>
        </span>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-stone-500">
            {(scenarioIdx % scenarios.length) + 1}/{scenarios.length}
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
        <div aria-live="polite" className="space-y-3 pt-1">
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
  );
};

export default BoundariesGame;
