import React, { useState, useEffect, useRef } from 'react';
import ShieldCheck from 'lucide-react/icons/shield-check';
import X from 'lucide-react/icons/x';
import RefreshCw from 'lucide-react/icons/refresh-cw';
import Lock from 'lucide-react/icons/lock';

const GATE_TRANSLATIONS = {
  ru: {
    title: 'Зона для родителей',
    subtitle: 'Для входа решите задачу и введите число (защита от случайного входа ребенком):',
    placeholder: 'Введите число...',
    error: 'Неверный ответ. Попробуйте еще раз 🌸',
    cancel: 'Отмена',
    refresh: 'Другой пример',
    securityTip: 'Раздел содержит педагогические шпаргалки и чек-листы для мам и пап.',
    enterBtn: 'Войти в зону для родителей'
  },
  uk: {
    title: 'Зона для батьків',
    subtitle: 'Для входу розвʼяжіть задачу та введіть число (захист від випадкового входу дитиною):',
    placeholder: 'Введіть число...',
    error: 'Невірна відповідь. Спробуйте ще раз 🌸',
    cancel: 'Скасувати',
    refresh: 'Інший приклад',
    securityTip: 'Розділ містить педагогічні підказки та чек-листи для мам і татів.',
    enterBtn: 'Увійти до зони батьків'
  },
  pl: {
    title: 'Strefa dla rodziców',
    subtitle: 'Aby wejść, rozwiąż zadanie i wpisz wynik (zabezpieczenie przed dziećmi):',
    placeholder: 'Wpisz wynik...',
    error: 'Niepoprawny wynik. Spróbuj ponownie 🌸',
    cancel: 'Anuluj',
    refresh: 'Inne zadanie',
    securityTip: 'Sekcja zawiera wskazówki psychologiczne i listy kontrolne dla rodziców.',
    enterBtn: 'Wejdź do strefy rodzica'
  },
  en: {
    title: 'Parent Zone',
    subtitle: 'Solve this calculation and type the number to enter (child safety gate):',
    placeholder: 'Type number...',
    error: 'Incorrect answer. Please try again 🌸',
    cancel: 'Cancel',
    refresh: 'New challenge',
    securityTip: 'This section contains conversation scripts and checklists for parents.',
    enterBtn: 'Enter Parent Zone'
  },
  be: {
    title: 'Зона для бацькоў',
    subtitle: 'Для ўваходу рашыце задачу і ўвядзіце лік (абарона ад выпадковага ўваходу дзіцем):',
    placeholder: 'Увядзіце лік...',
    error: 'Няправільны адказ. Паспрабуйце яшчэ раз 🌸',
    cancel: 'Адмена',
    refresh: 'Іншы прыклад',
    securityTip: 'Раздзел змяшчае падказкі для размоў і чэк-лісты для бацькоў.',
    enterBtn: 'Увайсці ў зону бацькоў'
  },
  pt: {
    title: 'Zona para Pais',
    subtitle: 'Resolva o cálculo e escreva o número para entrar (proteção infantil):',
    placeholder: 'Escreva o número...',
    error: 'Resposta incorreta. Tente novamente 🌸',
    cancel: 'Cancelar',
    refresh: 'Outro cálculo',
    securityTip: 'Esta secção contém guiões de conversa e listas de preparação para pais.',
    enterBtn: 'Entrar na Zona para Pais'
  },
  it: {
    title: 'Area Genitori',
    subtitle: 'Risolvi il calcolo e inserisci il numero per entrare (protezione bambini):',
    placeholder: 'Inserisci numero...',
    error: 'Risposta errata. Riprova 🌸',
    cancel: 'Annulla',
    refresh: 'Altro calcolo',
    securityTip: 'Questa sezione contiene spunti di dialogo e checklist per genitori.',
    enterBtn: 'Entra nell’Area Genitori'
  }
};

export const ParentGateModal = ({ isOpen, onClose, onSuccess, language = 'pl' }) => {
  const [problem, setProblem] = useState({ expr: '14 × 6 − 17', answer: 67 });
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  const t = GATE_TRANSLATIONS[language] || GATE_TRANSLATIONS.en;

  const generateProblem = () => {
    // Two-step arithmetic requiring typed numeric answer (e.g. 14 × 6 − 17)
    const a = Math.floor(Math.random() * 12) + 12; // 12..23
    const b = Math.floor(Math.random() * 5) + 4;   // 4..8
    const c = Math.floor(Math.random() * 19) + 11; // 11..29
    const useMinus = Math.random() > 0.4;
    const answer = useMinus ? a * b - c : a * b + c;
    const expr = `${a} × ${b} ${useMinus ? '−' : '+'} ${c}`;
    setProblem({ expr, answer });
    setInputValue('');
    setError(false);
  };

  useEffect(() => {
    if (isOpen) {
      generateProblem();
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = parseInt(inputValue.trim(), 10);
    if (!Number.isNaN(parsed) && parsed === problem.answer) {
      onSuccess();
    } else {
      setError(true);
      setInputValue('');
      inputRef.current?.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-stone-200 space-y-4">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition"
          aria-label={t.cancel}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shadow-xs">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-stone-900 leading-tight">
              {t.title}
            </h3>
            <span className="text-[11px] font-semibold text-amber-700">
              Parental Gate 🛡️
            </span>
          </div>
        </div>

        <p className="text-xs text-stone-600 leading-relaxed">
          {t.subtitle}
        </p>

        {/* Numeric Input Math Challenge */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-center space-y-3">
            <div className="text-2xl font-black tracking-wide text-stone-800">
              {problem.expr} = ?
            </div>

            <input
              ref={inputRef}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value.replace(/[^\d-]/g, ''));
                if (error) setError(false);
              }}
              placeholder={t.placeholder}
              className={`w-full text-center text-lg font-extrabold py-2.5 px-4 rounded-xl bg-white border focus:outline-none focus:ring-2 transition ${
                error
                  ? 'border-rose-400 focus:ring-rose-300 text-rose-700'
                  : 'border-stone-300 focus:ring-amber-400 text-stone-900'
              }`}
              autoComplete="off"
            />

            {error && (
              <p className="text-xs font-semibold text-rose-500">
                {t.error}
              </p>
            )}

            <button
              onClick={generateProblem}
              type="button"
              className="inline-flex items-center gap-1 text-[11px] text-stone-400 hover:text-stone-600 pt-0.5"
            >
              <RefreshCw className="w-3 h-3" />
              <span>{t.refresh}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-stone-500 bg-amber-50/60 p-2.5 rounded-xl border border-amber-200/60">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="leading-tight">{t.securityTip}</p>
          </div>

          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-45 text-white font-extrabold text-xs shadow-md active:scale-98 transition flex items-center justify-center gap-2"
          >
            <span className="text-base">👨‍👩‍👧</span>
            <span>{t.enterBtn}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
