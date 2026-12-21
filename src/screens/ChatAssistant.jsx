import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useVoice } from '../context/VoiceContext';
import { HeySisLogo } from '../components/HeySisLogo';
import { CrisisHelplineCard, VerifiedSourcesBadge, PinkBoxActionCard } from '../components/CrisisHelplineCard';
import { LANG_META } from '../services/languageDetector';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import Send from 'lucide-react/icons/send';
import Trash2 from 'lucide-react/icons/trash';
import AlertTriangle from 'lucide-react/icons/triangle-alert';
import Heart from 'lucide-react/icons/heart';
import Mic from 'lucide-react/icons/mic';
import Volume2 from 'lucide-react/icons/volume-2';
import VolumeX from 'lucide-react/icons/volume-x';
import Radio from 'lucide-react/icons/radio';
import Square from 'lucide-react/icons/square';
import Calculator from 'lucide-react/icons/calculator';
import ShieldCheck from 'lucide-react/icons/shield-check';
import ChevronDown from 'lucide-react/icons/chevron-down';
import X from 'lucide-react/icons/x';

export const ChatAssistant = () => {
  const {
    setScreen,
    chatMessages,
    sendChatMessage,
    clearChatHistory,
    restoreChatHistory,
    initialChatPrompt,
    setInitialChatPrompt,
    ageGroup,
    isAiTyping,
    appLanguage,
    setAppLanguage,
    openPinkBoxFinder,
    isPanicOpen,
    triggerPanic,
    getIceBreakersForAge,
    t
  } = useApp();

  const {
    speak,
    stopSpeaking,
    isSpeaking,
    speakingId,
    voiceEnabled,
    setSelectedLang,
    isListening,
    interimTranscript,
    micError,
    startListening,
    stopListening,
    unlockAudio
  } = useVoice();

  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showSafetyBanner, setShowSafetyBanner] = useState(() => {
    try {
      const seen = localStorage.getItem('heysis_chat_safety_seen_v1') === '1';
      return !seen;
    } catch {
      return true;
    }
  });
  const [toastMessage, setToastMessage] = useState('');
  const [undoSnapshot, setUndoSnapshot] = useState(null);
  const undoTimerRef = useRef(null);

  const dismissSafetyBanner = () => {
    setShowSafetyBanner(false);
    try {
      localStorage.setItem('heysis_chat_safety_seen_v1', '1');
    } catch {}
  };
  const messagesContainerRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Auto-read voice toggle (off by default for acoustic privacy in shared spaces)
  const [autoReadChat, setAutoReadChat] = useState(() => {
    try {
      const stored = localStorage.getItem('sisterhood_auto_read_chat_v1');
      return stored !== null ? stored === 'true' : false;
    } catch {
      return false;
    }
  });

  // Immediately clear undo snapshot & toast when stealth camouflage activates
  useEffect(() => {
    if (isPanicOpen) {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      setUndoSnapshot(null);
      setToastMessage('');
    }
  }, [isPanicOpen]);

  const toggleAutoRead = () => {
    const nextVal = !autoReadChat;
    setAutoReadChat(nextVal);
    try {
      localStorage.setItem('sisterhood_auto_read_chat_v1', String(nextVal));
    } catch (e) {}
    if (nextVal) {
      unlockAudio();
    } else {
      stopSpeaking();
    }
  };

  const lastSpokenMessageIdRef = useRef(
    chatMessages.length > 0 ? chatMessages[chatMessages.length - 1]?.id : null
  );
  const isInitialMountRef = useRef(true);

  // Cleanup on leaving chat
  useEffect(() => {
    isInitialMountRef.current = false;
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  const allIceBreakers = getIceBreakersForAge(ageGroup);
  const askedQuestionsSet = new Set(
    chatMessages
      .filter((m) => m.sender === 'user' && m.text)
      .map((m) => m.text.trim().toLowerCase())
  );
  const iceBreakers = allIceBreakers.filter(
    (prompt) => !askedQuestionsSet.has((prompt.text || '').trim().toLowerCase())
  );

  // Auto-fill prompt if navigated from story card
  useEffect(() => {
    if (initialChatPrompt) {
      setInputText(initialChatPrompt);
      setInitialChatPrompt('');
    }
  }, [initialChatPrompt, setInitialChatPrompt]);

  // Auto scroll ONLY inside the messages container (never scroll the window/header) and only when needed
  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    if (chatMessages.length <= 1 && !isSending && !isListening) return;
    if (container.scrollHeight > container.clientHeight + 2) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [chatMessages, isSending, isListening, interimTranscript]);

  // Auto-speak ONLY when a NEW AI response arrives during active chat session AND autoReadChat is enabled
  useEffect(() => {
    if (isInitialMountRef.current) return;
    if (!voiceEnabled || !autoReadChat) return;

    const lastMsg = chatMessages[chatMessages.length - 1];
    if (lastMsg && lastMsg.sender === 'ai' && lastMsg.id !== lastSpokenMessageIdRef.current) {
      lastSpokenMessageIdRef.current = lastMsg.id;
      speak(lastMsg.text, lastMsg.id);
    }
  }, [chatMessages, voiceEnabled, autoReadChat, speak]);

  const L = (map) => map[appLanguage] || map.en;

  const confirmClearChat = () => {
    stopSpeaking();
    stopListening();
    const snapshot = chatMessages.length > 1 ? [...chatMessages] : null;
    setUndoSnapshot(snapshot);
    clearChatHistory();
    lastSpokenMessageIdRef.current = 'welcome-msg';
    setShowClearConfirm(false);
    setToastMessage(
      L({
        pl: 'Czat został wyczyszczony',
        uk: 'Чат очищено',
        be: 'Чат ачышчаны',
        pt: 'Chat limpo',
        it: 'Chat cancellata',
        en: 'Chat cleared',
        ru: 'Чат очищен'
      })
    );
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    undoTimerRef.current = setTimeout(() => {
      setToastMessage('');
      setUndoSnapshot(null);
    }, 7000);
  };

  const handleUndoClear = () => {
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    if (undoSnapshot && undoSnapshot.length > 0) {
      restoreChatHistory(undoSnapshot);
    }
    setUndoSnapshot(null);
    setToastMessage('');
  };

  const handleSend = async (textToSend) => {
    const text = (textToSend !== undefined ? textToSend : inputText).trim();
    if (!text || isSending) return;

    // Natural command intercept to clear chat
    const lower = text.toLowerCase().trim();
    if (
      lower === '/clear' ||
      lower === 'очистить' ||
      lower === 'очистить чат' ||
      lower === 'очисти' ||
      lower === 'очисти чат' ||
      lower === 'очистити' ||
      lower === 'очистити чат' ||
      lower === 'зітри' ||
      lower === 'зітри чат' ||
      lower === 'видали' ||
      lower === 'видали чат' ||
      lower === 'wyczyść' ||
      lower === 'wyczysc' ||
      lower === 'wyczyść czat' ||
      lower === 'wyczysc czat' ||
      lower === 'clear' ||
      lower === 'clear chat'
    ) {
      setInputText('');
      setShowClearConfirm(true);
      return;
    }

    unlockAudio();
    dismissSafetyBanner();
    setInputText('');
    setIsSending(true);
    try {
      const res = await sendChatMessage(text);
      if (res?.switchedLanguage && LANG_META[res.switchedLanguage]) {
        setToastMessage(LANG_META[res.switchedLanguage].switchNotice);
        setTimeout(() => setToastMessage(''), 3500);
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleVoiceInputClick = () => {
    if (isListening) {
      stopListening();
    } else {
      if (isSpeaking) {
        stopSpeaking();
      }
      startListening(
        (finalTranscript) => {
          if (finalTranscript && finalTranscript.trim()) {
            const transcript = finalTranscript.trim();
            setInputText(transcript);
            handleSend(transcript);
          }
        },
        (err) => {
          console.warn('Voice recognition note:', err);
        }
      );
    }
  };

  const toggleMessageVoice = (msg) => {
    if (isSpeaking && speakingId === msg.id) {
      stopSpeaking();
    } else {
      speak(msg.text, msg.id);
    }
  };

  const primaryHelpline = L({
    pl: { label: '116 111', tel: '116111' },
    uk: { label: '116 111', tel: '116111' },
    be: { label: '8-801-100-1611', tel: '88011001611' },
    pt: { label: '116 111', tel: '116111' },
    it: { label: '19696', tel: '19696' },
    en: { label: '116 111', tel: '116111' },
    ru: { label: '116 111', tel: '116111' }
  });

  return (
    <div className="flex flex-col h-[100dvh] max-w-xl mx-auto bg-stone-50 select-none overflow-x-hidden">
      {/* 1. Friendly Mobile Header (Spacious, Uncluttered, 360px-safe) */}
      <header className="bg-white px-2.5 sm:px-4 pt-safe pb-2 border-b border-stone-200/70 flex items-center justify-between gap-1.5 shadow-2xs shrink-0 z-10">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
          <button
            onClick={() => {
              stopSpeaking();
              stopListening();
              setScreen('dashboard');
            }}
            className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full hover:bg-stone-100 flex items-center justify-center text-stone-700 transition active:scale-95"
            title={t('prevSlide')}
            aria-label={t('prevSlide')}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* HeySis Avatar & Title */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="relative shrink-0">
              <HeySisLogo className="w-8 h-8 sm:w-10 sm:h-10" rounded="rounded-xl" />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>

            <div className="min-w-0">
              <h2 className="font-extrabold text-stone-800 text-sm sm:text-base leading-tight tracking-tight">
                HeySis
              </h2>
              <p className="text-[11px] text-emerald-600 font-medium leading-tight whitespace-nowrap">
                {L({
                  pl: 'Chmurowe AI • bez konta',
                  uk: 'Хмарний AI • без акаунта',
                  be: 'Воблачны AI • без акаўнта',
                  pt: 'IA na nuvem • sem conta',
                  it: 'AI cloud • senza account',
                  en: 'Cloud AI • no account',
                  ru: 'Облачный ИИ • без аккаунта'
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Compact Header Controls: Sound Toggle, Quick Camouflage & Clear */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Sound Toggle */}
          <button
            onClick={toggleAutoRead}
            className={`w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full flex items-center justify-center transition active:scale-95 ${
              autoReadChat
                ? 'bg-lavender-100 text-lavender-800 border border-lavender-200'
                : 'bg-stone-100 text-stone-400 hover:text-stone-600'
            }`}
            title={autoReadChat ? t('autoReadOn') : t('autoReadOff')}
            aria-label={autoReadChat ? t('autoReadOn') : t('autoReadOff')}
          >
            {autoReadChat ? (
              <Volume2 className="w-4 h-4 text-lavender-700" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-400" />
            )}
          </button>

          {/* Quick SOS / Camouflage Button */}
          <button
            onClick={() => triggerPanic('calculator')}
            className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition active:scale-95"
            title={t('quickStealth')}
            aria-label={t('quickStealth')}
          >
            <Calculator className="w-4 h-4 text-stone-600" />
          </button>

          {/* Clear Chat Button (neutral style + confirmation modal + undo toast to prevent accidental loss) */}
          <button
            onClick={() => setShowClearConfirm(true)}
            className="w-8 h-8 sm:w-auto sm:h-9 sm:px-3 shrink-0 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center gap-1 text-xs font-semibold transition active:scale-95"
            title={t('clearChat')}
            aria-label={t('clearChat')}
          >
            <Trash2 className="w-3.5 h-3.5 text-stone-500 shrink-0" />
            <span className="hidden sm:inline text-xs font-bold whitespace-nowrap">
              {L({ pl: 'Wyczyść', uk: 'Очистити', be: 'Ачысціць', pt: 'Limpar', it: 'Cancella', en: 'Clear', ru: 'Очистить' })}
            </span>
          </button>
        </div>
      </header>

      {/* Compact Sub-header Bar: Always-visible Helpline 📞 116 111 + Safety Info Toggle */}
      <div className="bg-stone-100/90 border-b border-stone-200/70 px-2.5 sm:px-3 py-1 flex items-center justify-between gap-2 text-xs shrink-0">
        <a
          href={`tel:${primaryHelpline.tel}`}
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 hover:bg-amber-200 border border-amber-300/80 text-amber-950 font-extrabold text-[11px] whitespace-nowrap shadow-2xs transition"
        >
          <span>📞</span>
          <span>{primaryHelpline.label}</span>
        </a>
        <button
          type="button"
          onClick={() => {
            if (showSafetyBanner) {
              dismissSafetyBanner();
            } else {
              setShowSafetyBanner(true);
            }
          }}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white hover:bg-amber-50 border border-stone-200/80 text-stone-600 text-[11px] font-semibold whitespace-nowrap transition"
          aria-expanded={showSafetyBanner}
          title={L({ pl: 'Informacje o bezpieczeństwie', uk: 'Інформація про безпеку', be: 'Інфармацыя пра бяспеку', pt: 'Informações de segurança', it: 'Info sicurezza', en: 'Safety info', ru: 'О безопасности' })}
        >
          <span>🛡️</span>
          <span>{showSafetyBanner ? '▲' : L({ pl: 'Pomoc', uk: 'Допомога', be: 'Дапамога', pt: 'Ajuda', it: 'Aiuto', en: 'Help', ru: 'Помощь' })}</span>
        </button>
      </div>

      {/* 2. Collapsible First-Time Safety & Helpline Banner (shown once, then collapsed) */}
      {showSafetyBanner && (
        <div className="bg-amber-50/95 border-b border-amber-200/70 px-3 py-2 text-amber-950 shrink-0">
          <div className="flex items-start justify-between gap-2 text-xs leading-relaxed">
            <p className="text-amber-900">
              {L({
                pl: 'Jestem asystentem AI, a nie lekarzem ani człowiekiem. W razie silnego bólu, przemocy lub zagrożenia porozmawiaj z zaufanym dorosłym (nauczycielką, pedagogiem szkolnym, psychologiem, babcią) lub zadzwoń pod bezpłatny, anonimowy i całodobowy Telefon Zaufania: 116 111 lub 800 12 12 12 (alarmowy: 112).',
                uk: 'Я AI-помічник, а не лікар і не людина. У разі сильного болю чи насильства поговори з довіреним дорослим (вчителькою, шкільним психологом, бабусею) або зателефонуй на безкоштовну анонімну цілодобову лінію 116 111 (моб.) / 0 800 500 225 (стац. і моб.) або 1547 (екстрена: 112 / 103).',
                be: 'Я AI-памочнік, а не лекар і не чалавек. У выпадку моцнага болю ці гвалту пагавары з давераным дарослым (настаўніцай, школьным псіхолагам, бабуляй) або патэлефануй на бясплатную ананімную лінію ў Беларусі 8-801-100-1611 (чат kids.pomogut.by; у Польшчы/ЕС: 116 111), экстранны: 112 / 103.',
                pt: 'Sou um assistente AI, não um médico nem uma pessoa real. Em caso de dor forte, violência ou perigo, fala com um adulto de confiança (professora, psicóloga escolar, avó) ou liga gratuitamente 24h para 116 111 (Portugal/UE) / Disque 100 (Brasil), emergência: 112.',
                it: 'Sono un assistente AI, non un medico né una persona reale. In caso di forte dolore, violenza o pericolo, parla con un adulto di fiducia (insegnante, psicologa scolastica, nonna) o chiama gratuitamente 24/7 il Telefono Azzurro 19696, 114 o il 116 111 (emergenze: 112).',
                en: 'I am an AI assistant, not a doctor or a real person. If you experience severe pain, harm, or feel unsafe, please talk to a trusted adult (teacher, school counselor, grandmother) or call a free, anonymous 24/7 helpline: 116 111 (Europe/UA/PL), 1-800-422-4453 (US), or findahelpline.com (emergency: 112 / 911).',
                ru: 'Я ИИ-помощник, а не врач и не реальный человек. При сильной боли, насилии или угрозе обратись к доверенному взрослому или позвони на бесплатную круглосуточную линию: Беларусь 8-801-100-1611 (чат kids.pomogut.by), Украина 116 111 / 0 800 500 225 / 1547, Польша/ЕС 116 111, РФ 8-800-2000-122 / 124, Казахстан 111 (экстренный: 112).'
              })}
            </p>
            <button
              type="button"
              onClick={dismissSafetyBanner}
              className="p-1 rounded-full text-amber-700 hover:bg-amber-200/70 shrink-0 transition"
              aria-label={L({ pl: 'Zamknij', uk: 'Закрити', be: 'Закрыць', pt: 'Fechar', it: 'Chiudi', en: 'Dismiss', ru: 'Свернуть' })}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 3. Chat Messages Stream (Large Readable Bubbles) */}
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-2.5 space-y-3">
        {/* Quick Clear Pill when there are messages */}
        {chatMessages.length > 1 && (
          <div className="flex justify-center pt-0.5 pb-2">
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100/90 hover:bg-rose-50 text-stone-500 hover:text-rose-600 border border-stone-200/60 hover:border-rose-200 text-[11px] font-medium transition active:scale-95"
            >
              <Trash2 className="w-3 h-3 text-stone-400" />
              <span>{t('clearChat')}</span>
            </button>
          </div>
        )}
        {chatMessages.map((msg) => {
          const isAI = msg.sender === 'ai';
          const isThisSpeaking = isSpeaking && speakingId === msg.id;

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isAI ? 'justify-start' : 'justify-end'}`}
            >
              {isAI && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-lavender-200 to-rose-200 border border-lavender-200 flex items-center justify-center text-stone-700 shrink-0 mb-1 shadow-2xs">
                  <span className="text-sm">🌸</span>
                </div>
              )}

              <div
                className={`max-w-[86%] sm:max-w-[80%] rounded-3xl px-4 py-3 shadow-2xs ${
                  isAI
                    ? 'bg-white border border-stone-200/80 rounded-bl-sm text-stone-800'
                    : 'bg-gradient-to-r from-lavender-600 to-indigo-600 text-white rounded-br-sm'
                }`}
              >
                <p className="text-[15px] sm:text-base leading-relaxed whitespace-pre-line font-normal">
                  {msg.text}
                </p>

                {isAI && msg.crisisCard && (
                  <CrisisHelplineCard card={msg.crisisCard} />
                )}

                {isAI && !msg.crisisCard && msg.actionCard === 'pinkbox-pl' && (
                  <PinkBoxActionCard onOpen={() => openPinkBoxFinder('chat')} lang={appLanguage} />
                )}

                {isAI && !msg.crisisCard && msg.sources?.length > 0 && (
                  <VerifiedSourcesBadge sources={msg.sources} lang={appLanguage} />
                )}

                {/* Bubble Footer: Simple Listen Button & Time */}
                <div className="flex items-center justify-between gap-3 mt-2.5 pt-1.5 border-t border-stone-100/70">
                  {isAI ? (
                    <button
                      onClick={() => toggleMessageVoice(msg)}
                      className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full transition active:scale-95 ${
                        isThisSpeaking
                          ? 'bg-lavender-500 text-white shadow-xs animate-pulse'
                          : 'bg-lavender-50 text-lavender-700 hover:bg-lavender-100'
                      }`}
                    >
                      {isThisSpeaking ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-white" />
                          <span>{L({ pl: 'Zatrzymaj', uk: 'Зупинити', be: 'Спыніць', pt: 'Parar', it: 'Ferma', en: 'Stop', ru: 'Стоп' })}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-lavender-600" />
                          <span>{L({ pl: 'Posłuchaj', uk: 'Послухати', be: 'Паслухаць', pt: 'Ouvir', it: 'Ascolta', en: 'Listen', ru: 'Послушать' })}</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <div></div>
                  )}

                  <span
                    className={`text-[10px] ${
                      isAI ? 'text-stone-400' : 'text-lavender-200'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* AI Typing Indicator */}
        {(isSending || isAiTyping) && (
          <div className="flex items-center gap-2 justify-start animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-lavender-100 border border-lavender-200 flex items-center justify-center shrink-0">
              <span className="text-sm">🌸</span>
            </div>
            <div className="bg-white border border-stone-200/80 rounded-3xl rounded-bl-sm px-4 py-2.5 shadow-2xs flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-lavender-400 animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-lavender-500 animate-bounce [animation-delay:0.15s]"></span>
                <span className="w-2 h-2 rounded-full bg-lavender-600 animate-bounce [animation-delay:0.3s]"></span>
              </div>
              <span className="text-xs text-stone-500 font-medium">
                {t('typing')}
              </span>
            </div>
          </div>
        )}

        {/* Live Speech Recognition Floating Banner */}
        {isListening && (
          <div className="bg-gradient-to-r from-rose-50 via-lavender-50 to-mint-50 border-2 border-lavender-300 rounded-3xl p-3 shadow-md animate-pulse flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center shrink-0 animate-bounce shadow-xs">
              <Mic className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-extrabold text-stone-800 text-xs sm:text-sm flex items-center gap-1.5">
                <span>{t('listening')} 🌸</span>
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              </div>
              <p className="text-xs text-stone-600 italic mt-0.5 leading-snug">
                {interimTranscript || L({
                  pl: 'Powiedz swoje pytanie na głos...',
                  uk: 'Скажи своє запитання вголос...',
                  be: 'Скажы сваё пытанне ўголас...',
                  pt: 'Faz a tua pergunta em voz alta...',
                  it: 'Fai la tua domanda ad alta voce...',
                  en: 'Say your question out loud...',
                  ru: 'Скажи свой вопрос вслух...'
                })}
              </p>
            </div>
            <button
              onClick={stopListening}
              className="px-3 py-1.5 bg-white hover:bg-stone-100 border border-stone-200 rounded-full text-xs font-bold text-stone-700 shadow-2xs active:scale-95"
            >
              {L({ pl: 'Gotowe', uk: 'Готово', be: 'Гатова', pt: 'Pronto', it: 'Fatto', en: 'Done', ru: 'Готово' })}
            </button>
          </div>
        )}

        {/* Mic Error Notice */}
        {micError && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs p-2.5 rounded-2xl flex items-center justify-between">
            <span>{micError}</span>
            <button
              onClick={() => stopListening()}
              className="font-bold underline text-[11px] px-2 py-0.5"
            >
              OK
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 4. Quick Question Chips (Hide already-asked prompts) */}
      {iceBreakers.length > 0 && (
        <div className="bg-white/95 px-3 py-1.5 border-t border-stone-200/60 shrink-0">
          <div className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar scroll-smooth">
            {iceBreakers.map((prompt) => (
              <button
                key={prompt.text}
                type="button"
                onClick={() => handleSend(prompt.text)}
                className="shrink-0 flex items-center gap-1.5 bg-lavender-50 hover:bg-lavender-100 active:bg-lavender-200 border border-lavender-200/80 rounded-full px-3.5 py-1.5 transition text-left active:scale-95 shadow-2xs"
              >
                <span className="text-stone-800 text-xs font-semibold whitespace-nowrap">
                  {prompt.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5. Mobile-Optimized Input Bar (Thumb-Friendly, 16px Font) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="bg-white px-3 py-2 border-t border-stone-200/70 flex items-center gap-2 shrink-0 pb-safe"
      >
        {/* Big Tactile Microphone Button */}
        <button
          type="button"
          onClick={handleVoiceInputClick}
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xs transition-all active:scale-90 shrink-0 ${
            isListening
              ? 'bg-red-500 hover:bg-red-600 text-white ring-4 ring-red-200 animate-pulse'
              : 'bg-gradient-to-tr from-lavender-100 to-rose-100 hover:from-lavender-200 hover:to-rose-200 text-lavender-800 border border-lavender-200'
          }`}
          title={isListening ? t('stopListening') : t('tapToSpeak')}
          aria-label={isListening ? t('stopListening') : t('tapToSpeak')}
        >
          {isListening ? (
            <Radio className="w-5 h-5 animate-spin" />
          ) : (
            <Mic className="w-5 h-5 text-lavender-700" />
          )}
        </button>

        {/* Text Input (16px font avoids iOS Safari viewport zoom) */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={
            ageGroup === '5-7' || ageGroup === '8-9'
              ? t('chatInputPlaceholderKid')
              : t('chatInputPlaceholder')
          }
          className="flex-1 min-w-0 bg-stone-100 border border-stone-200 rounded-full px-3.5 sm:px-4 py-2.5 sm:py-3 text-[16px] text-stone-800 focus:outline-none focus:ring-2 focus:ring-lavender-400 focus:bg-white transition placeholder:text-stone-400"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inputText.trim() || isSending}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-lavender-600 to-indigo-600 hover:from-lavender-700 hover:to-indigo-700 disabled:opacity-35 text-white flex items-center justify-center shadow-xs transition active:scale-95 shrink-0"
          title={L({ pl: 'Wyślij', uk: 'Надіслати', be: 'Адправіць', pt: 'Enviar', it: 'Invia', en: 'Send', ru: 'Отправить' })}
          aria-label={L({ pl: 'Wyślij', uk: 'Надіслати', be: 'Адправіць', pt: 'Enviar', it: 'Invia', en: 'Send', ru: 'Отправить' })}
        >
          <Send className="w-5 h-5 ml-0.5" />
        </button>
      </form>

      {/* Clear Chat Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 animate-scale-up">
            <h3 className="font-extrabold text-lg text-stone-800">
              {t('clearConfirmTitle')}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {t('clearConfirmText')}
            </p>
            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2.5 rounded-full text-stone-600 hover:bg-stone-100 text-sm font-semibold transition active:scale-95"
              >
                {t('cancel')}
              </button>
              <button
                onClick={confirmClearChat}
                className="px-5 py-2.5 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition shadow-xs active:scale-95"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification with Undo Support */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-stone-900/95 backdrop-blur-xs text-white px-4 py-2 rounded-full text-xs font-semibold shadow-xl flex items-center gap-2.5 animate-fade-in">
          <span>🌸</span>
          <span>{toastMessage}</span>
          {undoSnapshot && (
            <button
              type="button"
              onClick={handleUndoClear}
              className="px-2.5 py-0.5 rounded-full bg-lavender-500 hover:bg-lavender-400 text-white font-extrabold text-[11px] transition active:scale-95"
            >
              {L({ pl: 'Cofnij', uk: 'Скасувати', be: 'Адмяніць', pt: 'Desfazer', it: 'Annulla', en: 'Undo', ru: 'Отменить' })}
            </button>
          )}
        </div>
      )}
    </div>
  );
};