import React, { useState, lazy, Suspense } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { HeySisLogo } from '../components/HeySisLogo';
import { InstallAppButton } from '../components/InstallAppButton';
import { getOrderedLanguages } from '../i18n/localeLoader';

const ParentGateModal = lazy(() =>
  import('../components/ParentGateModal').then((m) => ({ default: m.ParentGateModal }))
);
import Sparkles from 'lucide-react/icons/sparkles';
import Droplet from 'lucide-react/icons/droplet';
import Heart from 'lucide-react/icons/heart';
import MessageCircle from 'lucide-react/icons/message-circle';
import CheckCircle2 from 'lucide-react/icons/circle-check';
import Clock from 'lucide-react/icons/clock';
import ChevronRight from 'lucide-react/icons/chevron-right';
import ShieldCheck from 'lucide-react/icons/shield-check';
import Shield from 'lucide-react/icons/shield';
import RefreshCw from 'lucide-react/icons/refresh-cw';
import Flame from 'lucide-react/icons/flame';
import Volume2 from 'lucide-react/icons/volume-2';
import VolumeX from 'lucide-react/icons/volume-x';
import Mic from 'lucide-react/icons/mic';
import Globe from 'lucide-react/icons/globe';
import MapPin from 'lucide-react/icons/map-pin';
import Calculator from 'lucide-react/icons/calculator';

export const Dashboard = () => {
  const {
    openStory,
    setScreen,
    openPinkBoxFinder,
    openCalmScreen,
    openToolkitScreen,
    completedStories,
    ageGroup,
    setAgeGroup,
    appLanguage,
    setAppLanguage,
    stories,
    getMythsForAge,
    triggerPanic,
    wipeAllLocalData,
    t
  } = useApp();

  const {
    speak,
    stopSpeaking,
    isSpeaking,
    speakingId,
    voiceEnabled,
    setVoiceEnabled
  } = useVoice();

  // Filter stories by current age group and active language
  const visibleStories = stories.filter((story) =>
    story.targetAges ? story.targetAges.includes(ageGroup) : true
  );

  const completedInAge = visibleStories.filter((s) => completedStories.includes(s.id)).length;

  // Parental Gate & Erase Local Data Modal State
  const [showParentGate, setShowParentGate] = useState(false);
  const [showWipeConfirm, setShowWipeConfirm] = useState(false);

  // Daily Myth State by Age and Language
  const [currentMythIndex, setCurrentMythIndex] = useState(0);
  const [mythAnswerState, setMythAnswerState] = useState(null);

  const mythsList = getMythsForAge(ageGroup);
  const currentMyth = mythsList.length > 0 ? mythsList[currentMythIndex % mythsList.length] : null;

  const handleMythAnswer = (userChoice) => {
    if (!currentMyth) return;
    setMythAnswerState(userChoice);
    if (voiceEnabled) {
      speak(`${currentMyth.shortAnswer}. ${currentMyth.fullExplanation}`, `myth-${currentMythIndex}`);
    }
    if (userChoice === currentMyth.isFact) {
      import('canvas-confetti')
        .then(({ default: confetti }) => {
          confetti({
            particleCount: 35,
            spread: 40,
            origin: { y: 0.8 }
          });
        })
        .catch(() => {});
    }
  };

  const nextMyth = () => {
    stopSpeaking();
    setMythAnswerState(null);
    setCurrentMythIndex((prev) => (prev + 1) % mythsList.length);
  };

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Droplet': return <Droplet className="w-5 h-5 text-peach-600 fill-peach-200" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-mint-600 fill-mint-200" />;
      case 'Heart': return <Heart className="w-5 h-5 text-lavender-600 fill-lavender-200" />;
      case 'Shield': return <Shield className="w-5 h-5 text-mint-600 fill-mint-200" />;
      default: return <Sparkles className="w-5 h-5 text-mint-600" />;
    }
  };

  const getCategoryTheme = (color) => {
    switch (color) {
      case 'peach':
        return {
          badge: 'bg-peach-100 text-peach-800 border-peach-200',
          gradient: 'from-peach-50 to-peach-100/60 hover:to-peach-200/50',
          border: 'border-peach-200/80'
        };
      case 'mint':
        return {
          badge: 'bg-mint-100 text-mint-800 border-mint-200',
          gradient: 'from-mint-50 to-mint-100/60 hover:to-mint-200/50',
          border: 'border-mint-200/80'
        };
      case 'lavender':
        return {
          badge: 'bg-lavender-100 text-lavender-800 border-lavender-200',
          gradient: 'from-lavender-50 to-lavender-100/60 hover:to-lavender-200/50',
          border: 'border-lavender-200/80'
        };
      default:
        return {
          badge: 'bg-stone-100 text-stone-800 border-stone-200',
          gradient: 'from-stone-50 to-stone-100',
          border: 'border-stone-200'
        };
    }
  };

  const L = (map) => map[appLanguage] || map.en;
  const isKidAge = ageGroup === '5-7' || ageGroup === '8-9';

  return (
    <div className="h-[100dvh] overflow-y-auto no-scrollbar bg-stone-50/70 pb-6 pt-safe px-3.5 sm:px-5 max-w-xl mx-auto flex flex-col gap-3.5">
      {/* 1. Mobile-First Clean Top Header */}
      <header className="space-y-2 shrink-0">
        {/* Row 1: Brand & Highly Visible Parent Mode Button */}
        <div className="flex items-center justify-between gap-2">
          {/* Brand / Title */}
          <div className="flex items-center gap-2 select-none">
            <HeySisLogo className="w-9 h-9" rounded="rounded-xl" />
            <div className="flex flex-col justify-center">
              <span className="text-[15px] sm:text-base font-extrabold text-stone-800 leading-tight tracking-tight antialiased">
                HeySis
              </span>
              <div className="text-[10px] text-emerald-600 font-bold flex items-center gap-1 antialiased">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 inline-block"></span>
                <span className="leading-tight">
                  {L({
                    pl: 'Bez konta',
                    uk: 'Без акаунта',
                    be: 'Без акаўнта',
                    pt: 'Sem conta',
                    it: 'Senza account',
                    en: 'No account',
                    ru: 'Без аккаунта'
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Right Header Controls: Stealth Calculator Icon + Parent Mode Button */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => triggerPanic('calculator')}
              className="relative w-9 h-9 rounded-full bg-white hover:bg-stone-100 border border-stone-200/90 text-stone-700 flex items-center justify-center shadow-2xs transition active:scale-95 shrink-0"
              title={t('quickStealth')}
              aria-label={t('quickStealth')}
            >
              <Calculator className="w-4 h-4 text-stone-600" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </button>

            <button
              onClick={() => setShowParentGate(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 hover:from-amber-200 hover:to-orange-200 border border-amber-300 text-amber-950 font-bold text-xs shadow-xs transition active:scale-95 shrink-0"
              title={t('parentModeBtn')}
              aria-label={t('parentModeBtn')}
            >
              <span className="text-sm">👨‍👩‍👧</span>
              <span className="text-xs">{t('parentModeBtn')}</span>
            </button>
          </div>
        </div>

        {/* Row 2: Compact 7-Language Selector + Age & Sound */}
        <div className="flex items-center justify-between gap-1.5 bg-white p-1.5 rounded-2xl border border-stone-200 shadow-2xs">
          {/* 7-Language Dropdown (RU / UA / PL / BE / PT / IT / EN) */}
          <div className="flex items-center min-w-0 bg-stone-100 rounded-xl px-2.5 py-1 text-xs font-bold text-stone-800">
            <Globe className="w-3.5 h-3.5 text-stone-500 mr-1.5 shrink-0" />
            <select
              value={appLanguage}
              onChange={(e) => setAppLanguage(e.target.value)}
              className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer text-xs"
              aria-label={t('switchLang')}
            >
              {getOrderedLanguages().map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.label}
                </option>
              ))}
            </select>
          </div>

          {/* Right Controls: Age Group & Sound Toggle */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Age Group Selector */}
            <div className="flex items-center bg-stone-100 rounded-xl px-2 py-1 text-xs text-stone-700">
              <span className="text-xs mr-0.5">👧</span>
              <select
                value={ageGroup}
                onChange={(e) => {
                  setAgeGroup(e.target.value);
                  setMythAnswerState(null);
                  setCurrentMythIndex(0);
                  stopSpeaking();
                }}
                className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer text-xs"
                aria-label={t('ageSelect')}
              >
                <option value="5-7">5–7 {t('yearsShort')}</option>
                <option value="8-9">8–9 {t('yearsShort')}</option>
                <option value="10-12">10–12 {t('yearsShort')}</option>
                <option value="13-15">13–15 {t('yearsShort')}</option>
                <option value="16+">16+ {t('yearsShort')}</option>
              </select>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                if (!next) stopSpeaking();
              }}
              className={`w-7 h-7 rounded-xl flex items-center justify-center transition active:scale-95 ${
                voiceEnabled
                  ? 'bg-lavender-100 text-lavender-800 border border-lavender-200'
                  : 'bg-stone-100 text-stone-400'
              }`}
              title={voiceEnabled ? t('voiceEnabled') : t('voiceDisabled')}
              aria-label={voiceEnabled ? t('voiceEnabled') : t('voiceDisabled')}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-lavender-700" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-stone-400" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. HERO CARD (Balanced Plush Single-Screen Fit): Sister Chat with Voice */}
      <div
        onClick={() => setScreen('chat')}
        className="relative overflow-hidden bg-gradient-to-br from-lavender-500 via-rose-400 to-indigo-600 rounded-3xl p-4 text-white shadow-md hover:shadow-lg transition-all cursor-pointer group active:scale-99 shrink-0"
      >
        <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold text-white">
              <Sparkles className="w-3 h-3 text-yellow-200" />
              <span>
                {isKidAge
                  ? L({
                      pl: 'Starsza Siostra 🌸',
                      uk: 'Старша Сестра 🌸',
                      be: 'Старэйшая Сястра 🌸',
                      pt: 'Irmã Mais Velha 🌸',
                      it: 'Sorella Maggiore 🌸',
                      en: 'Big Sister 🌸',
                      ru: 'Старшая Сестра 🌸'
                    })
                  : L({
                      pl: 'Czat z Siostrą • Bez konta',
                      uk: 'Чат із Сестрою • Без акаунта',
                      be: 'Чат з Сястрой • Без акаўнта',
                      pt: 'Chat com a Irmã • Sem conta',
                      it: 'Chat con la Sorella • Senza account',
                      en: 'Chat with Sister • No account',
                      ru: 'Чат с Сестрой • Без аккаунта'
                    })}
              </span>
            </div>

            <h2 className="text-xl font-black leading-tight text-white">
              {isKidAge
                ? L({
                    pl: 'Porozmawiajmy! ✨',
                    uk: 'Поговори зі мною! ✨',
                    be: 'Пагаворым! ✨',
                    pt: 'Vamos conversar! ✨',
                    it: 'Parliamo! ✨',
                    en: "Let's talk! ✨",
                    ru: 'Поговори со мной! ✨'
                  })
                : L({
                    pl: 'Zapytaj o cokolwiek',
                    uk: 'Запитай про що завгодно',
                    be: 'Спытай пра што заўгодна',
                    pt: 'Pergunta o que quiseres',
                    it: 'Chiedi ciò che vuoi',
                    en: 'Ask about anything',
                    ru: 'Спроси о чём угодно'
                  })}
            </h2>

            <p className="text-xs text-white/95 leading-snug">
              {t('chatCardDesc')}
            </p>
          </div>

          <span className="flex items-center gap-1 bg-white text-stone-900 px-3.5 py-2 rounded-full text-xs font-extrabold shadow-sm group-hover:bg-rose-50 transition shrink-0">
            <Mic className="w-3.5 h-3.5 text-lavender-600" />
            <span>
              {L({ pl: 'Czat', uk: 'Чат', be: 'Чат', pt: 'Chat', it: 'Chat', en: 'Chat', ru: 'Чат' })}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* 3. STORIES SECTION (Balanced Horizontal Carousel) */}
      <div className="space-y-2 shrink-0">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-base font-black text-stone-800 flex items-center gap-2">
            <span>{t('storiesTitle')} 📖</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-mint-100 text-mint-800 font-bold">
              {completedInAge}/{visibleStories.length}
            </span>
          </h2>
        </div>

        {/* Horizontal Carousel */}
        <div className="flex gap-3 overflow-x-auto pb-1 pt-0.5 no-scrollbar scroll-smooth snap-x snap-mandatory">
          {visibleStories.map((story) => {
            const isCompleted = completedStories.includes(story.id);
            const theme = getCategoryTheme(story.categoryColor);

            return (
              <div
                key={story.id}
                onClick={() => openStory(story.id)}
                className={`snap-center shrink-0 w-[240px] sm:w-[255px] p-4 rounded-3xl border bg-gradient-to-b ${theme.gradient} ${theme.border} shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-2.5 relative group active:scale-98`}
              >
                {/* Completed badge */}
                {isCompleted && (
                  <div className="absolute top-3 right-3 bg-white text-mint-700 p-0.5 rounded-full shadow-2xs flex items-center gap-0.5 text-[10px] font-bold px-1.5">
                    <CheckCircle2 className="w-3 h-3 text-mint-600" />
                    <span>{L({ pl: 'OK', uk: 'OK', be: 'OK', pt: 'OK', it: 'OK', en: 'Done', ru: 'OK' })}</span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-white rounded-2xl shadow-2xs">
                      {getCategoryIcon(story.categoryIcon)}
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border truncate ${theme.badge}`}>
                      {story.categoryTitle}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-stone-800 text-[15px] leading-snug line-clamp-2">
                      {story.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-1 leading-snug line-clamp-2">
                      {story.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-200/50 text-xs text-stone-500 font-medium">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    <span>{story.readTime}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const cardId = `card-${story.id}`;
                        if (isSpeaking && speakingId === cardId) {
                          stopSpeaking();
                        } else {
                          speak(`${story.title}. ${story.subtitle}`, cardId);
                        }
                      }}
                      className={`p-1.5 rounded-full transition shadow-2xs ${
                        isSpeaking && speakingId === `card-${story.id}`
                          ? 'bg-lavender-500 text-white animate-pulse'
                          : 'bg-white/90 hover:bg-white text-stone-600 hover:text-lavender-700'
                      }`}
                      title={L({ pl: 'Posłuchaj', uk: 'Послухати', be: 'Паслухаць', pt: 'Ouvir', it: 'Ascolta', en: 'Listen', ru: 'Послушать' })}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="font-bold text-stone-700 flex items-center gap-0.5 text-xs">
                      <span>{L({ pl: 'Otwórz', uk: 'Відкрити', be: 'Адкрыць', pt: 'Abrir', it: 'Apri', en: 'Open', ru: 'Открыть' })}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3b. AGE-ADAPTED INTERACTIVE PRACTICE HUB */}
      {isKidAge ? (
        <div className="grid grid-cols-2 gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => openCalmScreen('calm')}
            className="text-left p-3.5 rounded-3xl bg-gradient-to-br from-lavender-50 via-sky-50 to-white border border-lavender-200/90 hover:shadow-sm transition active:scale-98 flex flex-col justify-between gap-2 min-h-[104px]"
          >
            <div className="flex items-center justify-between">
              <span aria-hidden="true" className="text-2xl leading-none">🫧</span>
              <ChevronRight aria-hidden="true" className="w-4 h-4 text-lavender-500" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-stone-800 leading-tight">
                {L({
                  ru: 'Пузырь спокойствия',
                  uk: 'Бульбашка спокою',
                  pl: 'Bańka spokoju',
                  be: 'Бурбалка спакою',
                  pt: 'Bolha da calma',
                  it: 'Bolla della calma',
                  en: 'Calm Bubble'
                })}
              </div>
              <div className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                {L({
                  ru: 'Дыхание и эмоции',
                  uk: 'Дихання та емоції',
                  pl: 'Oddech i emocje',
                  be: 'Дыханне і эмоцыі',
                  pt: 'Respiração e emoções',
                  it: 'Respiro ed emozioni',
                  en: 'Breathing & feelings'
                })}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openCalmScreen('boundaries')}
            className="text-left p-3.5 rounded-3xl bg-gradient-to-br from-mint-50 via-emerald-50 to-white border border-mint-200/90 hover:shadow-sm transition active:scale-98 flex flex-col justify-between gap-2 min-h-[104px]"
          >
            <div className="flex items-center justify-between">
              <span aria-hidden="true" className="text-2xl leading-none">🛡️</span>
              <ChevronRight aria-hidden="true" className="w-4 h-4 text-mint-600" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold text-stone-800 leading-tight">
                {L({
                  ru: 'Игра «Скажи Нет!»',
                  uk: 'Гра «Скажи Ні!»',
                  pl: 'Gra „Powiedz Nie!”',
                  be: 'Гульня «Скажы Не!»',
                  pt: 'Jogo “Diz Não!”',
                  it: 'Gioco “Di’ No!”',
                  en: '“Say No!” Game'
                })}
              </div>
              <div className="text-[11px] text-stone-500 mt-0.5 leading-snug">
                {L({
                  ru: 'Секреты и границы',
                  uk: 'Секрети та кордони',
                  pl: 'Tajemnice i granice',
                  be: 'Сакрэты і межы',
                  pt: 'Segredos e limites',
                  it: 'Segreti e confini',
                  en: 'Secrets & boundaries'
                })}
              </div>
            </div>
          </button>
        </div>
      ) : (
        <div className="space-y-2 shrink-0">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-sm font-extrabold text-stone-800">
              {L({
                ru: 'Практикум и полезное ✨',
                uk: 'Практикум і корисне ✨',
                pl: 'Niezbędnik i praktyka ✨',
                be: 'Практыкум і карыснае ✨',
                pt: 'Kit prático ✨',
                it: 'Kit pratico ✨',
                en: 'Toolkit & Practice ✨'
              })}
            </h2>
            <button
              type="button"
              onClick={() => openCalmScreen('calm')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-lavender-100/80 hover:bg-lavender-200/80 text-lavender-900 text-[11px] font-bold transition active:scale-95"
            >
              <span aria-hidden="true">🫧</span>
              <span>
                {L({
                  ru: 'Подышать',
                  uk: 'Подихати',
                  pl: 'Oddech',
                  be: 'Падыхаць',
                  pt: 'Respirar',
                  it: 'Respira',
                  en: 'Breathe'
                })}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => openToolkitScreen('pouch')}
              className="text-left p-3 rounded-2xl bg-gradient-to-b from-peach-50 to-white border border-peach-200/90 hover:shadow-xs transition active:scale-98 flex flex-col gap-1.5 min-h-[84px]"
            >
              <span aria-hidden="true" className="text-xl leading-none">🎒</span>
              <span className="text-xs font-extrabold text-stone-800 leading-tight">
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
              <span className="text-[10px] text-stone-500 leading-tight">
                {L({
                  ru: 'В рюкзак',
                  uk: 'У рюкзак',
                  pl: 'Do szkoły',
                  be: 'У заплечнік',
                  pt: 'Na mochila',
                  it: 'Nello zaino',
                  en: 'For school'
                })}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openToolkitScreen('scripts')}
              className="text-left p-3 rounded-2xl bg-gradient-to-b from-lavender-50 to-white border border-lavender-200/90 hover:shadow-xs transition active:scale-98 flex flex-col gap-1.5 min-h-[84px]"
            >
              <span aria-hidden="true" className="text-xl leading-none">💬</span>
              <span className="text-xs font-extrabold text-stone-800 leading-tight">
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
              <span className="text-[10px] text-stone-500 leading-tight">
                {L({
                  ru: 'Что сказать',
                  uk: 'Що сказати',
                  pl: 'Jak zagadać',
                  be: 'Што сказаць',
                  pt: 'O que dizer',
                  it: 'Cosa dire',
                  en: 'What to say'
                })}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openToolkitScreen('traffic')}
              className="text-left p-3 rounded-2xl bg-gradient-to-b from-mint-50 to-white border border-mint-200/90 hover:shadow-xs transition active:scale-98 flex flex-col gap-1.5 min-h-[84px]"
            >
              <span aria-hidden="true" className="text-xl leading-none">🩺</span>
              <span className="text-xs font-extrabold text-stone-800 leading-tight">
                {L({
                  ru: 'Светофор',
                  uk: 'Світлофор',
                  pl: 'Norma?',
                  be: 'Святлафор',
                  pt: 'Semáforo',
                  it: 'Semaforo',
                  en: 'Check-In'
                })}
              </span>
              <span className="text-[10px] text-stone-500 leading-tight">
                {L({
                  ru: 'Норма/врач',
                  uk: 'Норма/лікар',
                  pl: 'Kiedy lekarz',
                  be: 'Норма/лекар',
                  pt: 'Normal/médico',
                  it: 'Normale/medico',
                  en: 'Normal/doctor'
                })}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* 4. MYTH OF THE DAY (Compact Interactive Game) */}
      <div className="space-y-1.5 shrink-0">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-peach-600" />
            <h2 className="text-sm font-extrabold text-stone-800">
              {t('mythsTitle')}
            </h2>
          </div>

          <button
            onClick={nextMyth}
            className="text-[11px] text-stone-600 hover:text-stone-900 flex items-center gap-1 font-semibold px-2 py-0.5 rounded-full hover:bg-stone-100 transition active:scale-95"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{t('nextMyth')}</span>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-stone-200/80 shadow-xs space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-stone-800 leading-snug">
              {currentMyth.question}
            </h3>
            <button
              type="button"
              onClick={() => {
                const mythId = `myth-${currentMythIndex}`;
                if (isSpeaking && speakingId === mythId) {
                  stopSpeaking();
                } else {
                  if (!mythAnswerState) {
                    const q = currentMyth.question;
                    speak(
                      L({
                        pl: `Mit czy prawda. ${q}. Czy to prawda czy mit?`,
                        uk: `Міф чи правда. ${q}. Це правда чи міф?`,
                        be: `Міф ці праўда. ${q}. Гэта праўда ці міф?`,
                        pt: `Mito ou verdade. ${q}. É verdade ou mito?`,
                        it: `Mito o realtà. ${q}. È vero o è un mito?`,
                        en: `Fact or myth. ${q}. Is this a fact or a myth?`,
                        ru: `Миф дня. ${q}. Это правда или миф?`
                      }),
                      mythId
                    );
                  } else {
                    speak(`${currentMyth.shortAnswer}. ${currentMyth.fullExplanation}`, mythId);
                  }
                }
              }}
              className={`p-1.5 rounded-full transition shrink-0 ${
                isSpeaking && speakingId === `myth-${currentMythIndex}`
                  ? 'bg-lavender-500 text-white animate-pulse'
                  : 'bg-stone-100 hover:bg-lavender-100 text-stone-600'
              }`}
              title={L({ pl: 'Posłuchaj', uk: 'Послухати', be: 'Паслухаць', pt: 'Ouvir', it: 'Ascolta', en: 'Listen', ru: 'Прослушать' })}
            >
              <Volume2 className="w-3.5 h-3.5 text-lavender-600" />
            </button>
          </div>

          {/* Interactive Choices */}
          {!mythAnswerState ? (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleMythAnswer(true)}
                className="py-2.5 px-3 rounded-2xl border border-stone-200 hover:border-mint-400 hover:bg-mint-50/70 text-stone-800 font-extrabold text-sm transition shadow-2xs active:scale-95"
              >
                👍 {t('truthBtn')}
              </button>
              <button
                onClick={() => handleMythAnswer(false)}
                className="py-2.5 px-3 rounded-2xl border border-stone-200 hover:border-peach-400 hover:bg-peach-50/70 text-stone-800 font-extrabold text-sm transition shadow-2xs active:scale-95"
              >
                🙅‍♀️ {t('mythBtn')}
              </button>
            </div>
          ) : (
            <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 space-y-1 animate-slide-up">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 font-bold text-xs text-stone-800">
                  <span>{mythAnswerState === currentMyth.isFact ? '🎯' : '💡'}</span>
                  <span>{currentMyth.shortAnswer}</span>
                </div>
                <button
                  onClick={nextMyth}
                  className="text-[11px] text-mint-700 hover:text-mint-800 font-bold shrink-0"
                >
                  {t('nextSlide')} ➔
                </button>
              </div>
              <p className="text-[11px] text-stone-600 leading-snug line-clamp-3">
                {currentMyth.fullExplanation}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 4b. POLAND FREE PADS FINDER CARD (Różowa Skrzyneczka • 8,500+ Locations) */}
      {!isKidAge && (
        <button
          type="button"
          onClick={() => openPinkBoxFinder('dashboard')}
          className="w-full text-left bg-gradient-to-r from-rose-50 via-pink-50 to-white hover:from-rose-100/80 hover:to-pink-50 border border-rose-200/90 rounded-3xl p-3.5 shadow-2xs flex items-center justify-between gap-3 transition active:scale-99 shrink-0"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
              <MapPin aria-hidden="true" className="w-5 h-5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded-full bg-rose-200/80 text-rose-950">
                  🇵🇱 Różowa Skrzyneczka
                </span>
              </div>
              <h2 className="text-xs sm:text-sm font-extrabold text-stone-900 leading-snug truncate">
                {L({
                  pl: 'Darmowe podpaski i tampony obok Ciebie',
                  uk: 'Безкоштовні прокладки поруч у Польщі',
                  be: 'Бясплатныя пракладкі побач у Польшчы',
                  pt: 'Pensos gratuitos perto de ti (Polónia)',
                  it: 'Assorbenti gratuiti vicino a te (Polonia)',
                  en: 'Free pads & tampons nearby in Poland',
                  ru: 'Бесплатные прокладки рядом в Польше'
                })}
              </h2>
              <p className="text-[11px] text-stone-600 leading-snug truncate">
                {L({
                  pl: '8 500+ szkół, bibliotek i miejsc • wyszukiwarka offline + mapa',
                  uk: '8 500+ шкіл та бібліотек • приватний офлайн-пошук + мапа',
                  be: '8 500+ школ і бібліятэк • прыватны пошук + мапа',
                  pt: '8 500+ locais • pesquisa offline privada + mapa',
                  it: '8 500+ punti • ricerca offline privata + mappa',
                  en: '8,500+ schools & libraries • private offline search + map',
                  ru: '8 500+ школ и библиотек • офлайн-поиск без трекеров + карта'
                })}
              </p>
            </div>
          </div>
          <ChevronRight aria-hidden="true" className="w-4 h-4 text-rose-600 shrink-0" />
        </button>
      )}

      {/* Parental Gate Modal (lazy-loaded on demand) */}
      {showParentGate && (
        <Suspense fallback={null}>
          <ParentGateModal
            isOpen={showParentGate}
            onClose={() => setShowParentGate(false)}
            onSuccess={() => {
              setShowParentGate(false);
              setScreen('parent');
            }}
            language={appLanguage}
          />
        </Suspense>
      )}

      {/* 5. Prominent Dismissible Install PWA Banner (Android 1-tap / iOS Safari & Chrome) */}
      <InstallAppButton variant="banner" />

      {/* 6. Compact Footer: Open Source, Sources & Erase Local Data */}
      <footer className="mt-auto pt-2 text-center text-[10px] text-stone-400 space-y-1.5 border-t border-stone-200/60 shrink-0">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-stone-500">
          <a
            href="https://github.com/gingervik/heysis"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-lavender-700 hover:underline"
          >
            GitHub
          </a>
          <span aria-hidden="true">•</span>
          <a
            href="https://github.com/gingervik/heysis/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            MIT &amp; CC-BY 4.0
          </a>
          <span aria-hidden="true">•</span>
          <span>
            <a href="https://www.nhs.uk/conditions/puberty/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">NHS</a>
            {', '}
            <a href="https://www.who.int/health-topics/adolescent-health" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">WHO</a>
            {', '}
            <a href="https://www.unicef.org/documents/guidance-menstrual-health-and-hygiene" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">UNICEF</a>
            {' & '}
            <a href="https://www.coe.int/en/web/children/the-underwear-rule" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-700">CoE</a>
          </span>
          <span aria-hidden="true">•</span>
          <button
            type="button"
            onClick={() => setShowWipeConfirm(true)}
            className="underline text-stone-500 hover:text-rose-600 transition"
          >
            {L({
              pl: 'Wyczyść dane z urządzenia',
              uk: 'Стерти всі дані з пристрою',
              be: 'Сцерці ўсе даныя з прылады',
              pt: 'Apagar dados do dispositivo',
              it: 'Cancella dati dal dispositivo',
              en: 'Erase device data',
              ru: 'Стереть данные с устройства'
            })}
          </button>
        </div>
        <p className="text-[10px] text-stone-400 leading-snug px-2">
          {t('footerDisclaimer')}
        </p>
      </footer>

      {showWipeConfirm && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3.5">
            <h3 className="font-extrabold text-base text-stone-800">
              {L({
                pl: 'Wyczyścić wszystkie dane z urządzenia?',
                uk: 'Стерти всі дані з пристрою?',
                be: 'Сцерці ўсе даныя з прылады?',
                pt: 'Apagar todos os dados do dispositivo?',
                it: 'Cancellare tutti i dati dal dispositivo?',
                en: 'Erase all local data?',
                ru: 'Стереть все данные с устройства?'
              })}
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              {L({
                pl: 'Usunie to historię czatu, postępy, ustawienia i klucze API z tej przeglądarki oraz włączy kalkulator.',
                uk: 'Це видалить історію чату, прогрес, налаштування та API-ключі з браузера й увімкне калькулятор.',
                be: 'Гэта выдаліць гісторыю чата, прагрэс, налады і API-ключы з браўзера і ўключыць калькулятар.',
                pt: 'Isto apagará o histórico de chat, progresso, definições e chaves API deste navegador e abrirá a calculadora.',
                it: 'Questo eliminerà chat, progressi, impostazioni e chiavi API dal browser e aprirà la calcolatrice.',
                en: 'This removes chat history, progress, preferences, and API keys from this browser and opens the calculator.',
                ru: 'Будут удалены история чата, прогресс, настройки и API-ключи из браузера, после чего откроется калькулятор.'
              })}
            </p>
            <div className="flex gap-2 justify-end pt-1">
              <button
                type="button"
                onClick={() => setShowWipeConfirm(false)}
                className="px-4 py-2 rounded-full text-stone-600 hover:bg-stone-100 text-xs font-bold transition"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowWipeConfirm(false);
                  wipeAllLocalData();
                }}
                className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};