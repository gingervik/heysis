import React from 'react';
import { useApp } from '../context/AppContext';
import Calculator from 'lucide-react/icons/calculator';

export const FloatingPanicButton = () => {
  const { triggerPanic, isPanicOpen, screen, appLanguage, t } = useApp();

  // Don't render when panic is open, in screens with their own header/inline stealth button (dashboard/onboarding/chat/stories), or in parent mode
  if (
    isPanicOpen ||
    screen === 'dashboard' ||
    screen === 'onboarding' ||
    screen === 'chat' ||
    screen === 'stories' ||
    screen === 'parent'
  ) {
    return null;
  }

  const shortLabels = {
    pl: 'Kalkulator',
    uk: 'SOS Сховати',
    be: 'SOS Схаваць',
    pt: 'Calculadora',
    it: 'Calcolatrice',
    en: 'Calculator',
    ru: 'SOS Скрыть'
  };

  return (
    <div className="fixed bottom-[max(2.25rem,calc(env(safe-area-inset-bottom)+1.5rem))] right-5 sm:top-3.5 sm:right-4 sm:bottom-auto z-30 flex items-center gap-1.5">
      <button
        onClick={() => triggerPanic('calculator')}
        className="group flex items-center gap-2 min-h-[44px] bg-white/95 backdrop-blur-md hover:bg-white text-stone-700 hover:text-stone-900 border border-stone-200/90 shadow-lg hover:shadow-xl px-4 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 active:scale-95"
        title={t('quickStealth')}
        aria-label={t('quickStealth')}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <Calculator className="w-4 h-4 text-stone-600 group-hover:text-blue-600 transition-colors" />
        <span className="text-xs font-bold text-stone-700">
          {shortLabels[appLanguage] || shortLabels.ru}
        </span>
      </button>
    </div>
  );
};