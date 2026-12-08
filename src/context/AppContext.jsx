import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loadCoreLocale, getCoreLocaleSync, normalizeLocaleLang, formatTimeForLocale } from '../i18n/localeLoader';

const AppContext = createContext();

const STORAGE_KEYS = {
  ONBOARDED: 'sisterhood_onboarded_v1',
  AGE_GROUP: 'sisterhood_age_group_v1',
  COMPLETED_STORIES: 'sisterhood_completed_stories_v1',
  CHAT_MESSAGES: 'sisterhood_chat_messages_v1',
  APP_LANG: 'sisterhood_app_lang_v1',
};

const VOICE_LANG_MAP = {
  ru: 'ru-RU',
  uk: 'uk-UA',
  pl: 'pl-PL',
  be: 'be-BY',
  pt: 'pt-PT',
  it: 'it-IT',
  en: 'en-US'
};

const detectDefaultLanguage = () => {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.APP_LANG);
    if (saved) return normalizeLocaleLang(saved);
  } catch {}
  const navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || 'en').toLowerCase();
  if (navLang.startsWith('uk')) return 'uk';
  if (navLang.startsWith('pl')) return 'pl';
  if (navLang.startsWith('be')) return 'be';
  if (navLang.startsWith('pt')) return 'pt';
  if (navLang.startsWith('it')) return 'it';
  if (navLang.startsWith('ru')) return 'ru';
  return 'en';
};

// Start fetching the active language JSON immediately at module evaluation time
const INITIAL_LANG = detectDefaultLanguage();
if (typeof window !== 'undefined') {
  loadCoreLocale(INITIAL_LANG).catch(() => {});
}

const buildWelcomeMessage = (age, translations, lang = INITIAL_LANG) => {
  const isKid = age === '5-7' || age === '8-9';
  const fallback =
    'Hi! I am your virtual big sister 🌸 Ask me anything about your body, mood, or growing up.';
  const text = translations
    ? (isKid ? translations.welcomeKid : translations.welcomeGeneral) || fallback
    : fallback;
  return {
    id: 'welcome-msg',
    sender: 'ai',
    text,
    timestamp: formatTimeForLocale(lang)
  };
};

export const AppProvider = ({ children }) => {
  // App Language ('en' | 'ru' | 'uk' | 'pl' | 'be' | 'pt' | 'it')
  const [appLanguage, setAppLanguageState] = useState(INITIAL_LANG);
  const [localeData, setLocaleData] = useState(() => getCoreLocaleSync(INITIAL_LANG));
  const [isLocaleReady, setIsLocaleReady] = useState(() => Boolean(getCoreLocaleSync(INITIAL_LANG)));

  // Age group state ('5-7' | '8-9' | '10-12' | '13-15' | '16+')
  const [ageGroup, setAgeGroupState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.AGE_GROUP) || '13-15';
    } catch {
      return '13-15';
    }
  });

  // Navigation & Screen State
  const [hasOnboarded, setHasOnboarded] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ONBOARDED) === 'true';
    } catch {
      return false;
    }
  });

  const [screen, setScreen] = useState(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'parent') return 'parent';
      return localStorage.getItem(STORAGE_KEYS.ONBOARDED) === 'true' ? 'dashboard' : 'onboarding';
    } catch {
      return 'onboarding';
    }
  });

  const [activeStoryId, setActiveStoryId] = useState('periods-101');
  const [initialChatPrompt, setInitialChatPrompt] = useState('');
  const [pinkBoxReturnScreen, setPinkBoxReturnScreen] = useState('dashboard');
  const [calmTab, setCalmTab] = useState('calm');
  const [toolkitTab, setToolkitTab] = useState('pouch');

  // Completed stories progress
  const [completedStories, setCompletedStories] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.COMPLETED_STORIES);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Chat message history (sessionStorage only — auto-clears when tab/PWA closes)
  const [chatMessages, setChatMessages] = useState(() => {
    try {
      // Purge any legacy plaintext chat history from localStorage
      localStorage.removeItem(STORAGE_KEYS.CHAT_MESSAGES);
      const stored = sessionStorage.getItem(STORAGE_KEYS.CHAT_MESSAGES);
      const currentAge = localStorage.getItem(STORAGE_KEYS.AGE_GROUP) || '13-15';
      const cached = getCoreLocaleSync(INITIAL_LANG);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (cached?.translations) {
            const freshWelcome = buildWelcomeMessage(currentAge, cached.translations, INITIAL_LANG);
            return parsed.map((msg) =>
              msg.id === 'welcome-msg' ? { ...msg, text: freshWelcome.text } : msg
            );
          }
          return parsed;
        }
      }
      return [buildWelcomeMessage(currentAge, cached?.translations, INITIAL_LANG)];
    } catch {
      return [buildWelcomeMessage('13-15', null, INITIAL_LANG)];
    }
  });

  // Load ONLY the selected language's JSON whenever appLanguage changes
  useEffect(() => {
    let cancelled = false;
    loadCoreLocale(appLanguage)
      .then((data) => {
        if (cancelled) return;
        setLocaleData(data);
        setIsLocaleReady(true);
        // Keep welcome-msg localized in active language
        setChatMessages((prev) => {
          const freshWelcome = buildWelcomeMessage(ageGroup, data.translations, appLanguage);
          if (!prev || prev.length === 0) return [freshWelcome];
          if (prev.some((m) => m.id === 'welcome-msg')) {
            return prev.map((msg) =>
              msg.id === 'welcome-msg' ? { ...msg, text: freshWelcome.text, timestamp: freshWelcome.timestamp } : msg
            );
          }
          return prev;
        });
      })
      .catch((err) => {
        console.error('Failed to load locale JSON:', err);
        if (!cancelled) setIsLocaleReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [appLanguage]);

  const setAppLanguage = useCallback((newLang) => {
    const normalized = normalizeLocaleLang(newLang);
    setAppLanguageState(normalized);
    try {
      localStorage.setItem(STORAGE_KEYS.APP_LANG, normalized);
    } catch (e) {}

    // Also sync voice language if matching
    if (VOICE_LANG_MAP[normalized]) {
      try {
        const storedVoice = localStorage.getItem('sisterhood_voice_settings_v1');
        const parsed = storedVoice ? JSON.parse(storedVoice) : {};
        parsed.lang = VOICE_LANG_MAP[normalized];
        localStorage.setItem('sisterhood_voice_settings_v1', JSON.stringify(parsed));
      } catch (e) {}
    }
  }, []);

  const t = useCallback(
    (key) => {
      return localeData?.translations?.[key] || key;
    },
    [localeData]
  );

  const stories = localeData?.stories || [];

  const getMythsForAge = useCallback(
    (targetAge) => {
      const mythsMap = localeData?.myths;
      if (!mythsMap) return [];
      return mythsMap[targetAge] || mythsMap.default || [];
    },
    [localeData]
  );

  const getIceBreakersForAge = useCallback(
    (targetAge) => {
      const map = localeData?.iceBreakers;
      if (!map) return [];
      return map[targetAge] || map.default || [];
    },
    [localeData]
  );

  // Panic Button / Stealth Overlay State (persisted in sessionStorage so reload stays camouflaged)
  const [isPanicOpen, setIsPanicOpenState] = useState(() => {
    try {
      return sessionStorage.getItem('notes_view_locked_v1') === '1';
    } catch {
      return false;
    }
  });
  const setIsPanicOpen = useCallback((valOrUpdater) => {
    setIsPanicOpenState((prev) => {
      const next = typeof valOrUpdater === 'function' ? valOrUpdater(prev) : Boolean(valOrUpdater);
      try {
        if (next) {
          sessionStorage.setItem('notes_view_locked_v1', '1');
        } else {
          sessionStorage.removeItem('notes_view_locked_v1');
        }
      } catch {}
      return next;
    });
  }, []);
  const [panicType, setPanicType] = useState('calculator'); // 'calculator' or 'notes'

  // AI Chat generation state
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [aiStatus, setAiStatus] = useState({ isOnline: true, mode: 'ready' });

  const setAgeGroup = (newAge) => {
    setAgeGroupState(newAge);
    try {
      localStorage.setItem(STORAGE_KEYS.AGE_GROUP, newAge);
    } catch (e) {}

    // If active story belongs to another age, adjust it
    const available = stories.filter((s) => s.targetAges?.includes(newAge));
    if (available.length > 0 && !available.some((s) => s.id === activeStoryId)) {
      setActiveStoryId(available[0].id);
    }
  };

  // Persist completed stories (remove key when empty so wipe leaves zero traces)
  useEffect(() => {
    try {
      if (completedStories.length > 0) {
        localStorage.setItem(STORAGE_KEYS.COMPLETED_STORIES, JSON.stringify(completedStories));
      } else {
        localStorage.removeItem(STORAGE_KEYS.COMPLETED_STORIES);
      }
    } catch (e) {
      console.warn('Storage failed', e);
    }
  }, [completedStories]);

  // Persist chat messages in sessionStorage only when conversation has real turns
  useEffect(() => {
    try {
      if (chatMessages.length > 1) {
        sessionStorage.setItem(STORAGE_KEYS.CHAT_MESSAGES, JSON.stringify(chatMessages));
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.CHAT_MESSAGES);
      }
    } catch (e) {
      console.warn('Storage failed', e);
    }
  }, [chatMessages]);

  // Auto-camouflage when switching apps / locking screen from sensitive child screens
  useEffect(() => {
    const SENSITIVE_SCREENS = new Set(['chat', 'stories', 'toolkit', 'pinkbox']);
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && SENSITIVE_SCREENS.has(screen)) {
        if (typeof window !== 'undefined' && window.__emergencySilenceVoice) {
          window.__emergencySilenceVoice();
        }
        setIsPanicOpen(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [screen, setIsPanicOpen]);

  // Keyboard shortcut for Panic Button: Press Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (typeof window !== 'undefined' && window.__emergencySilenceVoice) {
          window.__emergencySilenceVoice();
        }
        setIsPanicOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const completeOnboarding = (chosenAge) => {
    if (chosenAge) {
      setAgeGroup(chosenAge);
    }
    setHasOnboarded(true);
    localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
    setScreen('dashboard');
  };

  const openStory = (storyId) => {
    setActiveStoryId(storyId);
    setScreen('stories');
  };

  const markStoryComplete = (storyId) => {
    setCompletedStories((prev) => {
      if (!prev.includes(storyId)) {
        return [...prev, storyId];
      }
      return prev;
    });
  };

  const triggerPanic = (type = 'calculator') => {
    if (typeof window !== 'undefined' && window.__emergencySilenceVoice) {
      window.__emergencySilenceVoice();
    }
    setPanicType(type);
    setIsPanicOpen(true);
  };

  const closePanic = () => {
    setIsPanicOpen(false);
  };

  const clearChatHistory = () => {
    setChatMessages([buildWelcomeMessage(ageGroup, localeData?.translations, appLanguage)]);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.CHAT_MESSAGES);
      localStorage.removeItem(STORAGE_KEYS.CHAT_MESSAGES);
    } catch {}
  };

  const wipeAllLocalData = () => {
    if (typeof window !== 'undefined' && window.__emergencySilenceVoice) {
      window.__emergencySilenceVoice();
    }
    try {
      for (const store of [localStorage, sessionStorage]) {
        const keysToRemove = [];
        for (let i = 0; i < store.length; i++) {
          const k = store.key(i);
          if (k && (k.startsWith('sisterhood_') || k.startsWith('heysis_') || k === 'notes_view_locked_v1')) {
            keysToRemove.push(k);
          }
        }
        keysToRemove.forEach((k) => store.removeItem(k));
      }
    } catch {}
    setCompletedStories([]);
    setChatMessages([buildWelcomeMessage('13-15', localeData?.translations, appLanguage)]);
    setHasOnboarded(false);
    setScreen('onboarding');
    setIsPanicOpen(true);
  };

  const restoreChatHistory = (messages) => {
    if (Array.isArray(messages) && messages.length > 0) {
      setChatMessages(messages);
    }
  };

  const goToChatWithPrompt = (promptText = '') => {
    setInitialChatPrompt(promptText);
    setScreen('chat');
  };

  const openPinkBoxFinder = (fromScreen) => {
    setPinkBoxReturnScreen(fromScreen || screen || 'dashboard');
    setScreen('pinkbox');
  };

  const closePinkBoxFinder = () => {
    setScreen(pinkBoxReturnScreen || 'dashboard');
  };

  const openCalmScreen = (tab = 'calm') => {
    setCalmTab(tab);
    setScreen('calm');
  };

  const openToolkitScreen = (tab = 'pouch') => {
    setToolkitTab(tab);
    setScreen('toolkit');
  };

  // Safe client-side assistant logic adapted by age group:
  // Dynamically imports AI chat & language detection services only when a message is sent!
  const sendChatMessage = async (userText) => {
    if (!userText.trim()) return;

    const trimmedText = userText.trim();
    const userMsg = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: trimmedText,
      timestamp: formatTimeForLocale(appLanguage)
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    let switchedLanguage = null;
    try {
      const [{ callAIChat }, { detectLanguage, LANG_VOICE_MAP }] = await Promise.all([
        import('../services/aiChatService'),
        import('../services/languageDetector')
      ]);

      // Auto-detect if child communicates in a different language
      const detectedLang = detectLanguage(trimmedText);
      if (detectedLang && ['uk', 'pl', 'en', 'ru'].includes(detectedLang) && detectedLang !== appLanguage) {
        setAppLanguage(detectedLang);
        switchedLanguage = detectedLang;
      }

      // Determine active voice/language code
      const effectiveLangCode = switchedLanguage || appLanguage;
      let selectedLang = LANG_VOICE_MAP[effectiveLangCode] || VOICE_LANG_MAP[effectiveLangCode] || 'en-US';
      try {
        const storedVoice = localStorage.getItem('sisterhood_voice_settings_v1');
        if (storedVoice) {
          const parsed = JSON.parse(storedVoice);
          if (parsed.lang && !switchedLanguage) selectedLang = parsed.lang;
        }
      } catch (e) {}

      const aiResult = await callAIChat({
        userMessage: trimmedText,
        chatMessages,
        ageGroup,
        selectedLang,
        onStatusChange: (status) => setAiStatus(status)
      });

      // If AI service itself refined the detected language
      if (!switchedLanguage && aiResult.detectedLang && ['uk', 'pl', 'en', 'ru'].includes(aiResult.detectedLang) && aiResult.detectedLang !== appLanguage) {
        setAppLanguage(aiResult.detectedLang);
        switchedLanguage = aiResult.detectedLang;
      }

      const aiMsg = {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: aiResult.text,
        crisisCard: aiResult.crisisCard || null,
        actionCard: aiResult.actionCard || null,
        sources: aiResult.sources || [],
        guardrailTriggered: aiResult.guardrailTriggered || null,
        isAIGenerated: aiResult.isAIGenerated,
        modelUsed: aiResult.modelUsed,
        switchedLanguage,
        timestamp: formatTimeForLocale(switchedLanguage || appLanguage)
      };

      setChatMessages((prev) => [...prev, aiMsg]);
      return aiMsg;
    } catch (err) {
      console.warn('AI chat error handled with gentle fallback:', err);
      const activeDict = getCoreLocaleSync(switchedLanguage || appLanguage)?.translations || localeData?.translations;
      const fallbackText =
        (ageGroup === '5-7' || ageGroup === '8-9' ? activeDict?.welcomeKid : activeDict?.welcomeGeneral) ||
        'Thank you for your question! Feel free to ask me anything on your mind 💜';

      const fallbackMsg = {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: fallbackText,
        switchedLanguage,
        timestamp: formatTimeForLocale(switchedLanguage || appLanguage)
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
      return fallbackMsg;
    } finally {
      setIsAiTyping(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        appLanguage,
        setAppLanguage,
        t,
        isLocaleReady,
        stories,
        getMythsForAge,
        getIceBreakersForAge,
        screen,
        setScreen,
        activeStoryId,
        setActiveStoryId,
        openStory,
        ageGroup,
        setAgeGroup,
        hasOnboarded,
        completeOnboarding,
        completedStories,
        markStoryComplete,
        isPanicOpen,
        panicType,
        triggerPanic,
        closePanic,
        chatMessages,
        sendChatMessage,
        clearChatHistory,
        restoreChatHistory,
        wipeAllLocalData,
        initialChatPrompt,
        setInitialChatPrompt,
        goToChatWithPrompt,
        openPinkBoxFinder,
        closePinkBoxFinder,
        calmTab,
        openCalmScreen,
        toolkitTab,
        openToolkitScreen,
        isAiTyping,
        aiStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
