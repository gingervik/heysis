import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { HeySisLogo } from '../components/HeySisLogo';
import ShieldCheck from 'lucide-react/icons/shield-check';
import Heart from 'lucide-react/icons/heart';
import Sparkles from 'lucide-react/icons/sparkles';
import Calculator from 'lucide-react/icons/calculator';
import Check from 'lucide-react/icons/check';
import ArrowRight from 'lucide-react/icons/arrow-right';
import EyeOff from 'lucide-react/icons/eye-off';
import Volume2 from 'lucide-react/icons/volume-2';
import VolumeX from 'lucide-react/icons/volume-x';
import Mic from 'lucide-react/icons/mic';
import Globe from 'lucide-react/icons/globe';

export const Onboarding = () => {
  const { completeOnboarding, ageGroup, triggerPanic, appLanguage, setAppLanguage, t } = useApp();
  const { speak, stopSpeaking, isSpeaking, speakingId, voiceEnabled, setVoiceEnabled } = useVoice();
  const [selectedAge, setSelectedAge] = useState(ageGroup || '8-9');
  const [hasTriedPanic, setHasTriedPanic] = useState(false);

  const isPolish = appLanguage === 'pl';
  const isUkrainian = appLanguage === 'uk';
  const isEnglish = appLanguage === 'en';
  const isBelarusian = appLanguage === 'be';
  const isPortuguese = appLanguage === 'pt';
  const isItalian = appLanguage === 'it';

  const isYoungKid = selectedAge === '5-7' || selectedAge === '8-9';

  const welcomeSpokenText = isPolish
    ? (isYoungKid
        ? 'Cześć! To Twoja bezpieczna przestrzeń. Tutaj możesz dowiedzieć się o swoim ciele, granicach, przyjaźni i co zrobić, gdy czujesz niepokój. Możesz zadawać pytania głosem przez mikrofon, a siostra odpowie Ci na głos! Historia czatu zapisuje się tylko na Twoim urządzeniu, bez konta.'
        : 'Cześć! To Twoja bezpieczna przestrzeń. Tutaj możesz spokojnie dowiedzieć się wszystkiego o swoim ciele, miesiączce i emocjach bez wstydu. Żadnych kont, haseł i śledzenia.')
    : isUkrainian
    ? (isYoungKid
        ? 'Привіт! Це твій безпечний простір. Тут ти можеш дізнатися про тіло, кордони, дружбу і що робити, якщо тобі тривожно. Ти можеш ставити запитання голосом через мікрофон, а сестра відповість тобі вголос! Історія чату зберігається лише на твоєму пристрої, без акаунта.'
        : 'Привіт! Це твій безпечний простір. Тут ти можеш спокійно дізнатися все про своє тіло, місячні та емоції без сорому. Жодних акаунтів, паролів чи трекерів. Доступні голосове введення та озвучення відповідей.')
    : isBelarusian
    ? (isYoungKid
        ? 'Прывітанне! Гэта твая бяспечная прастора. Тут ты можаш даведацца пра цела, межы, сяброўства і эмоцыі. Гісторыя чата захоўваецца толькі на тваёй прыладзе, без акаўнта.'
        : 'Прывітанне! Гэта твая бяспечная прастора. Тут можна спакойна даведацца пра цела, месячныя і эмоцыі без сарамлівасці, без акаўнтаў і трэкераў.')
    : isPortuguese
    ? (isYoungKid
        ? 'Olá! Este é o teu espaço seguro. Aqui podes aprender sobre o teu corpo, limites pessoais, amizades e emoções. O histórico do chat fica apenas no teu dispositivo, sem conta.'
        : 'Olá! Este é o teu espaço seguro. Aqui podes aprender sobre o teu corpo, menstruação e emoções sem vergonha, sem contas nem rastreamento.')
    : isItalian
    ? (isYoungKid
        ? 'Ciao! Questo è il tuo spazio sicuro. Qui puoi imparare sul tuo corpo, i confini, le amicizie e le emozioni. La cronologia della chat resta solo sul tuo dispositivo, senza account.'
        : 'Ciao! Questo è il tuo spazio sicuro. Qui puoi imparare sul tuo corpo, il ciclo e le emozioni senza imbarazzo, senza account né tracciamento.')
    : isEnglish
    ? (isYoungKid
        ? 'Hi! This is your safe space. Here you can learn about your body, personal boundaries, feelings, and bravery. You can speak into the mic, and big sister will read back to you! Your chat history stays only on your device, with no account needed.'
        : 'Hi! This is your safe space. Here you can comfortably learn about your body, periods, and emotions without embarrassment. No accounts, passwords, or tracking. Voice input and audio responses are ready for you.')
    : (isYoungKid
        ? 'Привет! Это твоё безопасное пространство. Здесь ты можешь узнать о теле, границах, дружбе и что делать, если тебе тревожно. Ты можешь задавать вопросы голосом через микрофон, а сестра ответит тебе вслух! История чата хранится только на твоём устройстве, без аккаунта.'
        : 'Привет! Это твоё безопасное пространство. Здесь ты можешь спокойно узнать всё о своём теле, месячных и эмоциях без стеснения. Никаких аккаунтов, паролей или трекеров. Доступны голосовой ввод и озвучка ответов.');

  const isWelcomeSpeaking = isSpeaking && speakingId === 'onboarding-welcome';

  const toggleWelcomeVoice = () => {
    if (isWelcomeSpeaking) {
      stopSpeaking();
    } else {
      speak(welcomeSpokenText, 'onboarding-welcome');
    }
  };

  const L = (map) => map[appLanguage] || map.en;

  const ageOptions = [
    { value: '5-7' },
    { value: '8-9' },
    { value: '10-12' },
    { value: '13-15' },
    { value: '16+' },
  ];

  return (
    <div className="h-[100dvh] overflow-y-auto no-scrollbar bg-gradient-to-b from-mint-50/60 via-lavender-50/50 to-peach-50/60 flex flex-col justify-between px-4 pt-safe pb-safe sm:py-5 max-w-lg mx-auto gap-2">
      {/* Header safety badge & Language Selector */}
      <div className="flex items-center justify-between shrink-0">
        <div className="inline-flex items-center gap-1.5 bg-white/90 border border-mint-200/80 rounded-full px-3 py-1 shadow-xs text-[11px] font-semibold text-mint-700">
          <ShieldCheck className="w-3.5 h-3.5 text-mint-600" />
          <span>
            {L({
              pl: 'Bez konta • Bez śledzenia',
              uk: 'Без акаунта • Без трекерів',
              be: 'Без акаўнта • Без трэкераў',
              pt: 'Sem conta • Sem rastreio',
              it: 'Senza account • No tracking',
              en: 'No account • No tracking',
              ru: 'Без аккаунта • Без трекеров'
            })}
          </span>
        </div>

        {/* Language switch */}
        <div className="flex items-center bg-white/90 border border-stone-200 rounded-full px-2.5 py-1 text-xs text-stone-700 shadow-xs">
          <Globe className="w-3.5 h-3.5 text-stone-500 mr-1" />
          <select
            value={appLanguage}
            onChange={(e) => setAppLanguage(e.target.value)}
            className="bg-transparent font-bold text-stone-700 focus:outline-none cursor-pointer text-xs"
          >
            <option value="ru">🌸 RU</option>
            <option value="uk">🌻 UA</option>
            <option value="pl">🇵🇱 PL</option>
            <option value="be">🌾 BE</option>
            <option value="pt">🇵🇹 PT</option>
            <option value="it">🇮🇹 IT</option>
            <option value="en">✨ EN</option>
          </select>
        </div>
      </div>

      {/* Main Hero & Welcome */}
      <div className="my-auto space-y-2.5">
        {/* HeySis Brand Logo */}
        <div className="flex flex-col items-center gap-1">
          <HeySisLogo className="w-12 h-12 sm:w-14 sm:h-14 shadow-md shadow-lavender-200/50" rounded="rounded-2xl" />
          <span className="text-sm font-black tracking-tight bg-gradient-to-r from-lavender-600 via-rose-500 to-mint-600 bg-clip-text text-transparent">
            HeySis
          </span>
        </div>

        <div className="text-center space-y-1.5">
          <h1 className="text-xl sm:text-2xl font-extrabold text-stone-800 tracking-tight leading-tight">
            {t('onboardingBadge')}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 leading-snug max-w-sm mx-auto">
            {t('onboardingDesc')}
          </p>

          {/* Compact Voice listen button */}
          <div className="pt-0.5 flex justify-center">
            <button
              type="button"
              onClick={toggleWelcomeVoice}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold transition shadow-xs ${
                isWelcomeSpeaking
                  ? 'bg-lavender-500 text-white animate-pulse'
                  : 'bg-white hover:bg-lavender-50 text-lavender-800 border border-lavender-200'
              }`}
            >
              <Volume2 className={`w-3.5 h-3.5 ${isWelcomeSpeaking ? 'animate-bounce' : 'text-lavender-600'}`} />
              <span>
                {isWelcomeSpeaking
                  ? L({ pl: 'Zatrzymaj', uk: 'Зупинити', be: 'Спыніць', pt: 'Parar', it: 'Ferma', en: 'Tap to stop', ru: 'Остановить' })
                  : L({ pl: 'Posłuchaj powitania 🔊', uk: 'Послухати голосом 🔊', be: 'Паслухаць голасам 🔊', pt: 'Ouvir boas-vindas 🔊', it: 'Ascolta il benvenuto 🔊', en: 'Listen to welcome 🔊', ru: 'Послушать голосом 🔊' })}
              </span>
            </button>
          </div>
        </div>

        {/* Compact Age selection pills (single clean row) */}
        <div className="space-y-2 bg-white/85 backdrop-blur-sm p-3 rounded-2xl border border-stone-200/70 shadow-sm">
          <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider flex justify-between items-center">
            <span>{t('selectAge')}</span>
            <span className="text-[10px] font-normal text-stone-400">
              {L({
                pl: 'dopasuje historie',
                uk: 'адаптує історії',
                be: 'адаптуе гісторыі',
                pt: 'adapta as histórias',
                it: 'adatta le storie',
                en: 'adapts stories',
                ru: 'адаптирует истории'
              })}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {ageOptions.map((opt) => {
              const isSelected = selectedAge === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedAge(opt.value)}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-mint-500 bg-mint-50/90 text-mint-800 font-extrabold shadow-xs ring-1 ring-mint-400'
                      : 'border-stone-200 hover:border-stone-300 bg-white text-stone-600 font-semibold'
                  }`}
                >
                  <span className="text-xs leading-tight">{opt.value}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Safety Rule & Panic Button strip */}
        <div className="bg-gradient-to-r from-lavender-100/70 to-peach-100/60 p-3 rounded-2xl border border-lavender-200/70 shadow-xs flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 bg-white rounded-xl shadow-2xs text-lavender-700 shrink-0">
              <Calculator className="w-4 h-4" />
            </div>
            <div className="text-[11px] text-stone-700 leading-snug min-w-0">
              <div className="font-bold text-stone-800 text-xs flex items-center gap-1">
                <span>
                  {L({
                    pl: 'Przycisk SOS',
                    uk: 'Кнопка SOS',
                    be: 'Кнопка SOS',
                    pt: 'Botão SOS',
                    it: 'Pulsante SOS',
                    en: 'SOS Stealth',
                    ru: 'Кнопка SOS'
                  })}
                </span>
                <span className="px-1.5 bg-amber-100 text-amber-800 rounded text-[9px]">Esc</span>
              </div>
              <p className="truncate text-stone-600">
                {L({
                  pl: 'Natychmiast zamienia ekran w kalkulator',
                  uk: 'Миттєво вмикає робочий калькулятор',
                  be: 'Імгненна ўключае працоўны калькулятар',
                  pt: 'Transforma logo o ecrã numa calculadora',
                  it: 'Trasforma subito lo schermo in calcolatrice',
                  en: 'Instantly switches to a working calculator',
                  ru: 'Мгновенно включает рабочий калькулятор'
                })}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeaking();
              setHasTriedPanic(true);
              triggerPanic('calculator');
            }}
            className="text-[11px] bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 font-bold px-2.5 py-1.5 rounded-lg shadow-2xs transition shrink-0"
          >
            {hasTriedPanic ? '✨ OK' : L({ pl: 'Test', uk: 'Тест', be: 'Тэст', pt: 'Testar', it: 'Prova', en: 'Test', ru: 'Тест' })}
          </button>
        </div>
      </div>

      {/* Start Button */}
      <div className="pt-1 pb-1 shrink-0">
        <button
          onClick={() => {
            stopSpeaking();
            completeOnboarding(selectedAge);
          }}
          className="w-full bg-gradient-to-r from-mint-600 to-mint-500 hover:from-mint-700 hover:to-mint-600 text-white font-bold py-3 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all transform active:scale-98 flex items-center justify-center gap-2 text-sm sm:text-base"
        >
          <span>
            {t('startBtn')}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-center text-[10px] text-stone-400 mt-1.5">
          {t('footerDisclaimer')}
        </p>
      </div>
    </div>
  );
};
