import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { loadParentLocale, getParentLocaleSync } from '../i18n/localeLoader';
import { CrisisHelplineCard, VerifiedSourcesBadge, PinkBoxActionCard } from '../components/CrisisHelplineCard';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import ShieldCheck from 'lucide-react/icons/shield-check';
import BookOpen from 'lucide-react/icons/book-open';
import Calendar from 'lucide-react/icons/calendar';
import CheckSquare from 'lucide-react/icons/square-check-big';
import Sparkles from 'lucide-react/icons/sparkles';
import MessageSquare from 'lucide-react/icons/message-square';
import Send from 'lucide-react/icons/send';
import Trash2 from 'lucide-react/icons/trash';
import ChevronDown from 'lucide-react/icons/chevron-down';
import ChevronUp from 'lucide-react/icons/chevron-up';
import UserCheck from 'lucide-react/icons/user-check';
import Heart from 'lucide-react/icons/heart';
import Globe from 'lucide-react/icons/globe';
import HelpCircle from 'lucide-react/icons/circle-question-mark';
import AlertCircle from 'lucide-react/icons/circle-alert';

const CHECKLIST_STORAGE_KEY = 'sisterhood_parent_checklist_v1';
const PARENT_CHAT_STORAGE_KEY = 'sisterhood_parent_chat_history_v1';

const UI_LABELS = {
  ru: {
    scriptsCount: 'шпаргалки',
    whatToSay: 'Готовая формулировка (Что сказать):',
    phrasesToAvoid: 'Каких фраз избегать (блокируют доверие):',
    betterAlternatives: 'Поддерживающие альтернативы:',
    ageCategory: 'Возрастная категория:',
    physiology: 'Физиология и изменения тела',
    emotional: 'Эмоции, настроение и психология',
    goals: 'Главные задачи родителя',
    dadsAdvice: 'Совет для пап и соло-отцов',
    familyReadiness: 'Готовность семьи:',
    of: 'из',
    aiConsultantBadge: 'Советник по детской психологии',
    childAgePrompt: 'Возраст ребенка для консультанта:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 лет • Правило трусиков, анатомические названия, границы, «откуда берутся дети»',
      '8-9': '👶 8–9 лет • Границы тела, правило купальника, гигиена, доверие без стыда',
      '10-12': '👧 10–12 лет • Подготовка к первой менструации, сумочка в школу, деликатность',
      '13-15': '👱‍♀️ 13–15 лет • Нерегулярный цикл, спазмы, эмоции, личное пространство',
      '16+': '👩 16+ лет • Взросление, зрелый цикл, доверие, культура согласия, врач'
    },
    clearChat: 'Очистить диалог',
    chatEmptyTitle: 'Задайте любой вопрос о взрослении вашей дочери',
    chatEmptyDesc: 'Консультант обучен доказательной педиатрии и детской психологии. Поможет подобрать нужные слова для диалога.',
    chatPlaceholder: 'Спросите о разговоре, физиологии или эмоциях...',
    aiTyping: 'Консультант формулирует бережный ответ...'
  },
  uk: {
    scriptsCount: 'шпаргалки',
    whatToSay: 'Готове формулювання (Що сказати):',
    phrasesToAvoid: 'Яких фраз уникати (блокують довіру):',
    betterAlternatives: 'Підтримувальні альтернативи:',
    ageCategory: 'Вікова категорія:',
    physiology: 'Фізіологія та зміни тіла',
    emotional: 'Емоції, настрій та психологія',
    goals: 'Головні завдання батьків',
    dadsAdvice: 'Порада для татів та соло-батьків',
    familyReadiness: 'Готовність родини:',
    of: 'із',
    aiConsultantBadge: 'Порадник з дитячої психології',
    childAgePrompt: 'Вік дитини для консультанта:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 років • Правило трусиків, анатомічні назви, кордони, «звідки беруться діти»',
      '8-9': '👶 8–9 років • Кордони тіла, правило купальника, гігієна, довіра без сорому',
      '10-12': '👧 10–12 років • Підготовка до перших місячних, сумочка до школи, делікатність',
      '13-15': '👱‍♀️ 13–15 років • Нерегулярний цикл, спазми, емоції, приватний простір',
      '16+': '👩 16+ років • Дорослішання, зрілий цикл, довіра, культура згоди, лікар'
    },
    clearChat: 'Очистити розмову',
    chatEmptyTitle: 'Поставте будь-яке запитання про дорослішання доньки',
    chatEmptyDesc: 'Консультант навчений доказовій педіатрії та дитячій психології. Допоможе підібрати потрібні слова для діалогу.',
    chatPlaceholder: 'Запитайте про розмову, фізіологію або емоції...',
    aiTyping: 'Консультант формулює дбайливу відповідь...'
  },
  pl: {
    scriptsCount: 'wskazówki',
    whatToSay: 'Gotowe sformułowanie (Co powiedzieć):',
    phrasesToAvoid: 'Jakich zwrotów unikać (blokują zaufanie):',
    betterAlternatives: 'Wspierające alternatywy:',
    ageCategory: 'Kategoria wiekowa:',
    physiology: 'Fizjologia i zmiany ciała',
    emotional: 'Emocje, nastrój i psychologia',
    goals: 'Główne zadania rodzica',
    dadsAdvice: 'Wskazówka dla ojców',
    familyReadiness: 'Gotowość rodziny:',
    of: 'z',
    aiConsultantBadge: 'Konsultant psychologii dziecięcej',
    childAgePrompt: 'Wiek dziecka dla konsultanta:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 lat • Zasada bielizny, nazwy anatomiczne, granice, „skąd się biorą dzieci”',
      '8-9': '👶 8–9 lat • Granice ciała, zasada bielizny, higiena, zaufanie bez wstydu',
      '10-12': '👧 10–12 lat • Przygotowanie do pierwszej miesiączki, saszetka do szkoły',
      '13-15': '👱‍♀️ 13–15 lat • Nieregularny cykl, skurcze, emocje, prywatność',
      '16+': '👩 16+ lat • Młoda dorosłość, dojrzały cykl, ginekolog, zaufanie, partnerstwo'
    },
    clearChat: 'Wyczyść historię',
    chatEmptyTitle: 'Zadaj dowolne pytanie o dorastaniu córki',
    chatEmptyDesc: 'Konsultant opiera się na wiedzy pediatrycznej i psychologicznej. Pomoże dobrać właściwe słowa do rozmowy.',
    chatPlaceholder: 'Zapytaj o rozmowę, fizjologię lub emocje...',
    aiTyping: 'Konsultant formułuje odpowiedź...'
  },
  en: {
    scriptsCount: 'guides',
    whatToSay: 'Ready phrase (What to say):',
    phrasesToAvoid: 'Phrases to avoid (break trust):',
    betterAlternatives: 'Supportive alternatives:',
    ageCategory: 'Age category:',
    physiology: 'Physiology & Body Changes',
    emotional: 'Emotions, Mood & Psychology',
    goals: 'Key Parent Goals',
    dadsAdvice: 'Advice for Dads & Solo Fathers',
    familyReadiness: 'Family Readiness:',
    of: 'of',
    aiConsultantBadge: 'Child Psychology Advisor',
    childAgePrompt: "Child's age for advisor:",
    ageFocusSummaries: {
      '5-7': '🧸 5–7 yrs • Underwear Rule, anatomical names, body boundaries',
      '8-9': '👶 8–9 yrs • Body boundaries, Underwear Rule, hygiene, trust',
      '10-12': '👧 10–12 yrs • Prep for first period, school emergency kit, privacy',
      '13-15': '👱‍♀️ 13–15 yrs • Cycle 21–45 days, cramps, mood shifts, personal space',
      '16+': '👩 16+ yrs • Emerging adulthood, mature cycle, consent, doctor visits'
    },
    clearChat: 'Clear conversation',
    chatEmptyTitle: 'Ask any question about your daughter growing up',
    chatEmptyDesc: 'Advisor trained in evidence-based pediatrics and child psychology. Helps you find the right words.',
    chatPlaceholder: 'Ask about conversations, biology or feelings...',
    aiTyping: 'Advisor is crafting a caring response...'
  },
  be: {
    scriptsCount: 'падказкі',
    whatToSay: 'Гатовая фармулёўка (Што сказаць):',
    phrasesToAvoid: 'Якіх фраз пазбягаць:',
    betterAlternatives: 'Падтрымліваючыя альтэрнатывы:',
    ageCategory: 'Узроставая катэгорыя:',
    physiology: 'Фізіялогія і змены цела',
    emotional: 'Эмоцыі, настрой і псіхалогія',
    goals: 'Галоўныя задачы бацькоў',
    dadsAdvice: 'Парада для татаў',
    familyReadiness: 'Гатоўнасць сямʼі:',
    of: 'з',
    aiConsultantBadge: 'Дарадца па дзіцячай псіхалогіі',
    childAgePrompt: 'Узрост дзіцяці для кансультанта:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 гадоў • Правіла бялізны, анатамічныя назвы, межы',
      '8-9': '👶 8–9 гадоў • Межы цела, Правіла бялізны, гігіена',
      '10-12': '👧 10–12 гадоў • Падрыхтоўка да першых месячных, набор у школу',
      '13-15': '👱‍♀️ 13–15 гадоў • Цыкл 21–45 дзён, спазмы, эмоцыі, прыватнасць',
      '16+': '👩 16+ гадоў • Сталенне, згода, давер, лекар'
    },
    clearChat: 'Ачысціць дыялог',
    chatEmptyTitle: 'Задайце любое пытанне пра сталенне дачкі',
    chatEmptyDesc: 'Дарадца дапаможа падабраць спакойныя і дакладныя словы для размовы.',
    chatPlaceholder: 'Спытайце пра размову, фізіялогію ці эмоцыі...',
    aiTyping: 'Дарадца фармулюе адказ...'
  },
  pt: {
    scriptsCount: 'guiões',
    whatToSay: 'Frase pronta (O que dizer):',
    phrasesToAvoid: 'Frases a evitar:',
    betterAlternatives: 'Alternativas de apoio:',
    ageCategory: 'Faixa etária:',
    physiology: 'Fisiologia e mudanças do corpo',
    emotional: 'Emoções, humor e psicologia',
    goals: 'Principais objetivos dos pais',
    dadsAdvice: 'Conselho para pais',
    familyReadiness: 'Preparação da família:',
    of: 'de',
    aiConsultantBadge: 'Consultor de Psicologia Infantil',
    childAgePrompt: 'Idade da criança para o consultor:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 anos • Regra da Roupa Íntima, nomes anatómicos, limites',
      '8-9': '👶 8–9 anos • Limites corporais, Regra da Roupa Íntima, higiene',
      '10-12': '👧 10–12 anos • Preparação para a primeira menstruação, kit escolar',
      '13-15': '👱‍♀️ 13–15 anos • Ciclo 21–45 dias, cólicas, emoções, privacidade',
      '16+': '👩 16+ anos • Autonomia, consentimento, consulta médica'
    },
    clearChat: 'Limpar conversa',
    chatEmptyTitle: 'Faça qualquer pergunta sobre o crescimento da sua filha',
    chatEmptyDesc: 'Ajuda a encontrar palavras calmas e baseadas em evidência para o diálogo.',
    chatPlaceholder: 'Pergunte sobre conversas, biologia ou emoções...',
    aiTyping: 'O consultor está a preparar a resposta...'
  },
  it: {
    scriptsCount: 'guide',
    whatToSay: 'Frase pronta (Cosa dire):',
    phrasesToAvoid: 'Frasi da evitare:',
    betterAlternatives: 'Alternative di sostegno:',
    ageCategory: 'Fascia d’età:',
    physiology: 'Fisiologia e cambiamenti del corpo',
    emotional: 'Emozioni, umore e psicologia',
    goals: 'Obiettivi principali per i genitori',
    dadsAdvice: 'Consiglio per i papà',
    familyReadiness: 'Preparazione della famiglia:',
    of: 'di',
    aiConsultantBadge: 'Consulente di Psicologia Infantile',
    childAgePrompt: 'Età della figlia per il consulente:',
    ageFocusSummaries: {
      '5-7': '🧸 5–7 anni • Regola della Biancheria Intima, nomi anatomici, confini',
      '8-9': '👶 8–9 anni • Confini del corpo, Regola della Biancheria Intima, igiene',
      '10-12': '👧 10–12 anni • Preparazione al primo ciclo, kit scolastico',
      '13-15': '👱‍♀️ 13–15 anni • Ciclo 21–45 giorni, crampi, emozioni, privacy',
      '16+': '👩 16+ anni • Autonomia, consenso, visita ginecologica'
    },
    clearChat: 'Cancella conversazione',
    chatEmptyTitle: 'Fai qualsiasi domanda sulla crescita di tua figlia',
    chatEmptyDesc: 'Ti aiuta a trovare parole serene e basate su evidenze scientifiche.',
    chatPlaceholder: 'Chiedi di dialoghi, biologia o emozioni...',
    aiTyping: 'Il consulente sta scrivendo...'
  }
};

export const ParentMode = () => {
  const {
    setScreen,
    openPinkBoxFinder,
    ageGroup,
    setAgeGroup,
    appLanguage,
    setAppLanguage
  } = useApp();

  const [data, setData] = useState(() => getParentLocaleSync(appLanguage));
  const labels = UI_LABELS[appLanguage] || UI_LABELS.ru;

  useEffect(() => {
    let cancelled = false;
    loadParentLocale(appLanguage)
      .then((loaded) => {
        if (!cancelled) {
          setData(loaded);
          setExpandedScriptId((prev) => prev || loaded?.scripts?.[0]?.id || null);
        }
      })
      .catch((err) => console.warn('Failed to load parent guide locale:', err));
    return () => {
      cancelled = true;
    };
  }, [appLanguage]);

  // Active Tab
  const [activeTab, setActiveTab] = useState('scripts'); // 'scripts' | 'byAge' | 'checklist' | 'aiConsultant'

  // Scripts accordion state
  const [expandedScriptId, setExpandedScriptId] = useState(() => data?.scripts?.[0]?.id || null);

  // Checklist state
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const toggleChecklistItem = (id) => {
    setCheckedItems((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  // AI Parent Chat state
  const [chatMessages, setChatMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(PARENT_CHAT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(PARENT_CHAT_STORAGE_KEY, JSON.stringify(chatMessages));
    } catch (e) {}
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isTyping) return;

    const userMsg = {
      id: 'pmsg-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const langVoiceMap = {
        ru: 'ru-RU',
        uk: 'uk-UA',
        pl: 'pl-PL',
        be: 'be-BY',
        pt: 'pt-PT',
        it: 'it-IT',
        en: 'en-US'
      };
      const { callAIChat } = await import('../services/aiChatService');
      const response = await callAIChat({
        userMessage: query,
        chatMessages: [...chatMessages, userMsg],
        ageGroup,
        selectedLang: langVoiceMap[appLanguage] || 'ru-RU',
        isParentMode: true
      });

      const aiMsg = {
        id: 'pmsg-ai-' + Date.now(),
        sender: 'ai',
        text: response.text,
        crisisCard: response.crisisCard || null,
        actionCard: response.actionCard || null,
        sources: response.sources || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      const fallbackMsg = {
        id: 'pmsg-err-' + Date.now(),
        sender: 'ai',
        text: ({
          pl: 'Przepraszam, wystąpił problem z połączeniem. Zadaj pytanie ponownie 🌸',
          uk: 'Вибачте, виникла затримка звʼязку. Будь ласка, повторіть запитання 🌸',
          be: 'Выбачайце, узнікла затрымка сувязі. Калі ласка, паўтарыце пытанне 🌸',
          pt: 'Desculpe, houve um problema de ligação. Por favor, repita a pergunta 🌸',
          it: 'Mi dispiace, c’è stato un problema di connessione. Ripeti la domanda 🌸',
          en: 'Sorry, there was a connection issue. Please ask your question again 🌸',
          ru: 'Извините, произошла заминка связи. Пожалуйста, повторите вопрос 🌸'
        })[appLanguage] || 'Sorry, there was a connection issue. Please ask your question again 🌸',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearParentChat = () => {
    setChatMessages([]);
    localStorage.removeItem(PARENT_CHAT_STORAGE_KEY);
  };

  // Age Roadmap for current selected age
  if (!data) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="w-8 h-8 rounded-full border-2 border-lavender-300 border-t-lavender-600 animate-spin" />
      </div>
    );
  }

  const currentAgeInfo = data.ageRoadmap?.[ageGroup] || data.ageRoadmap?.['10-12'];

  // Checklist completed count
  const totalChecklist = data.checklistItems?.length || 0;
  const completedChecklist = data.checklistItems?.filter((item) => checkedItems[item.id]).length || 0;
  const checklistPercent = totalChecklist > 0 ? Math.round((completedChecklist / totalChecklist) * 100) : 0;

  return (
    <div className="min-h-[100dvh] bg-stone-50 pb-20 pt-safe px-3.5 sm:px-6 max-w-2xl mx-auto space-y-4">
      {/* 1. Clean 2-Row Mobile-First Header (zero overflow on any screen) */}
      <header className="space-y-2 pt-1">
        {/* Row 1: Back to Child Mode + Age Selector */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => setScreen('dashboard')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-stone-200 text-stone-800 hover:bg-stone-100 font-bold text-xs shadow-2xs transition active:scale-95 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-stone-600" />
            <span>
              {({
                pl: 'Tryb dziecka',
                uk: 'Дитячий режим',
                be: 'Дзіцячы рэжым',
                pt: 'Modo criança',
                it: 'Modalità ragazza',
                en: 'Child mode',
                ru: 'Детский режим'
              })[appLanguage] || 'Child mode'}
            </span>
          </button>

          {/* Age Group Selector */}
          <div className="flex items-center gap-1 bg-white border border-stone-200 rounded-full px-2.5 py-1.5 text-xs text-stone-700 shadow-2xs shrink-0">
            <span className="text-xs">👧</span>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer text-xs"
            >
              {(() => {
                const yr = ({ pl: 'lat', uk: 'р.', be: 'г.', pt: 'anos', it: 'anni', en: 'yrs', ru: 'лет' })[appLanguage] || 'yrs';
                return (
                  <>
                    <option value="5-7">5–7 {yr}</option>
                    <option value="8-9">8–9 {yr}</option>
                    <option value="10-12">10–12 {yr}</option>
                    <option value="13-15">13–15 {yr}</option>
                    <option value="16+">16+ {yr}</option>
                  </>
                );
              })()}
            </select>
          </div>
        </div>

        {/* Row 2: Compact 7-Language Selector */}
        <div className="flex items-center justify-between bg-white border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-bold shadow-2xs">
          <div className="flex items-center gap-1.5 text-stone-500">
            <Globe className="w-3.5 h-3.5" />
            <span>
              {({ pl: 'Język:', uk: 'Мова:', be: 'Мова:', pt: 'Idioma:', it: 'Lingua:', en: 'Language:', ru: 'Язык:' })[appLanguage] || 'Language:'}
            </span>
          </div>
          <select
            value={appLanguage}
            onChange={(e) => setAppLanguage(e.target.value)}
            className="bg-transparent font-bold text-stone-800 focus:outline-none cursor-pointer text-xs"
          >
            <option value="ru">🌸 Русский</option>
            <option value="uk">🌻 Українська</option>
            <option value="pl">🇵🇱 Polski</option>
            <option value="be">🌾 Беларуская</option>
            <option value="pt">🇵🇹 Português</option>
            <option value="it">🇮🇹 Italiano</option>
            <option value="en">✨ English</option>
          </select>
        </div>
      </header>

      {/* 2. Title & Privacy Notice Banner */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[11px] font-bold text-white shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>{data.privacyBadge}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
            {data.title}
          </h1>
          <p className="text-xs sm:text-sm text-amber-50 leading-relaxed max-w-xl">
            {data.subtitle}
          </p>
        </div>
      </div>

      {/* Privacy Pledge Banner */}
      <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-amber-900 text-xs leading-relaxed">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <p>{data.privacyNotice}</p>
      </div>

      {/* 3. Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-white rounded-2xl border border-stone-200 shadow-xs">
        <button
          onClick={() => setActiveTab('scripts')}
          className={`py-2.5 px-2 text-center rounded-xl font-bold text-xs transition flex flex-col items-center justify-center gap-1.5 min-h-[52px] ${
            activeTab === 'scripts'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span className="text-[11px] leading-tight text-center">{data.tabs.scripts}</span>
        </button>

        <button
          onClick={() => setActiveTab('byAge')}
          className={`py-2.5 px-2 text-center rounded-xl font-bold text-xs transition flex flex-col items-center justify-center gap-1.5 min-h-[52px] ${
            activeTab === 'byAge'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
          }`}
        >
          <Calendar className="w-4 h-4 shrink-0" />
          <span className="text-[11px] leading-tight text-center">{data.tabs.byAge}</span>
        </button>

        <button
          onClick={() => setActiveTab('checklist')}
          className={`py-2.5 px-2 text-center rounded-xl font-bold text-xs transition flex flex-col items-center justify-center gap-1.5 min-h-[52px] ${
            activeTab === 'checklist'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
          }`}
        >
          <CheckSquare className="w-4 h-4 shrink-0" />
          <span className="text-[11px] leading-tight text-center">{data.tabs.checklist}</span>
        </button>

        <button
          onClick={() => setActiveTab('aiConsultant')}
          className={`py-2.5 px-2 text-center rounded-xl font-bold text-xs transition flex flex-col items-center justify-center gap-1.5 min-h-[52px] ${
            activeTab === 'aiConsultant'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span className="text-[11px] leading-tight text-center">{data.tabs.aiConsultant}</span>
        </button>
      </div>

      {/* 4. Tab 1: Dialogue Scripts (Age-Targeted) */}
      {activeTab === 'scripts' && (() => {
        const filteredScripts = data.scripts.filter(
          (s) => !s.targetAges || s.targetAges.includes(ageGroup)
        );
        const visibleScripts = filteredScripts.length > 0 ? filteredScripts : data.scripts;

        return (
        <div className="space-y-3 animate-fade-in">
          {/* Age Filter Pills inside Scripts tab */}
          <div className="grid grid-cols-5 gap-1.5">
            {[
              { id: '5-7', label: '5–7', icon: '🧸' },
              { id: '8-9', label: '8–9', icon: '👶' },
              { id: '10-12', label: '10–12', icon: '🌸' },
              { id: '13-15', label: '13–15', icon: '⚡' },
              { id: '16+', label: '16+', icon: '🎓' }
            ].map((age) => (
              <button
                key={age.id}
                onClick={() => {
                  setAgeGroup(age.id);
                  setExpandedScriptId(null);
                }}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-bold transition flex items-center justify-center gap-1 border ${
                  ageGroup === age.id
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                    : 'bg-white text-stone-600 border-stone-200 hover:bg-amber-50'
                }`}
              >
                <span>{age.icon}</span>
                <span>{age.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-extrabold text-stone-800">
              {data.tabs.scripts} ({ageGroup})
            </h2>
            <span className="text-[11px] text-stone-500">
              {visibleScripts.length} {labels.scriptsCount}
            </span>
          </div>

          <div className="space-y-3">
            {visibleScripts.map((item) => {
              const isExpanded = expandedScriptId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs overflow-hidden transition"
                >
                  <button
                    onClick={() => setExpandedScriptId(isExpanded ? null : item.id)}
                    className="w-full text-left p-4 flex items-center justify-between gap-3 hover:bg-stone-50/60 transition"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                        {item.situation}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900">
                        {item.topic}
                      </h3>
                    </div>
                    <div className="p-1 rounded-full bg-stone-100 text-stone-500 shrink-0">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 space-y-3.5 border-t border-stone-100 text-xs">
                      {/* What to Say */}
                      <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/70 space-y-1">
                        <div className="font-bold text-amber-900 flex items-center gap-1.5">
                          <span>💬</span>
                          <span>{labels.whatToSay}</span>
                        </div>
                        <p className="text-stone-700 italic leading-relaxed text-[13px]">
                          {item.whatToSay}
                        </p>
                      </div>

                      {/* Phrases to Avoid */}
                      {item.phrasesToAvoid && item.phrasesToAvoid.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="font-bold text-rose-700 flex items-center gap-1.5">
                            <span>❌</span>
                            <span>{labels.phrasesToAvoid}</span>
                          </div>
                          <ul className="space-y-1 text-stone-600 pl-1">
                            {item.phrasesToAvoid.map((phrase, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-rose-400 font-bold">•</span>
                                <span className="line-through decoration-rose-400">{phrase}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Better Alternatives */}
                      {item.betterAlternatives && item.betterAlternatives.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                            <span>✅</span>
                            <span>{labels.betterAlternatives}</span>
                          </div>
                          <ul className="space-y-1 text-stone-700 pl-1">
                            {item.betterAlternatives.map((alt, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-emerald-500 font-bold">✓</span>
                                <span>{alt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        );
      })()}

      {/* 5. Tab 2: Age Roadmap */}
      {activeTab === 'byAge' && currentAgeInfo && (
        <div className="space-y-3.5 animate-fade-in">
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                {labels.ageCategory} {data.ageGroups[ageGroup] || ageGroup}
              </span>
            </div>
            <h2 className="text-base font-extrabold text-stone-900 leading-snug">
              {currentAgeInfo.title}
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              {currentAgeInfo.summary}
            </p>
          </div>

          {/* Physical Changes */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
              <span>🧬</span>
              <span>{labels.physiology}</span>
            </h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              {currentAgeInfo.physical}
            </p>
          </div>

          {/* Emotional Dynamics */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
              <span>🧠</span>
              <span>{labels.emotional}</span>
            </h3>
            <p className="text-xs text-stone-700 leading-relaxed">
              {currentAgeInfo.emotional}
            </p>
          </div>

          {/* Key Goals */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
              <span>🎯</span>
              <span>{labels.goals}</span>
            </h3>
            <ul className="space-y-2 text-xs text-stone-700">
              {currentAgeInfo.goals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <span className="leading-snug">{goal}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Special Advice for Dads */}
          {currentAgeInfo.adviceForDads && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50/60 rounded-2xl p-4 border border-blue-200 shadow-2xs space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                <span>👨‍👧</span>
                <span>{labels.dadsAdvice}</span>
              </h3>
              <p className="text-xs text-blue-950 leading-relaxed">
                {currentAgeInfo.adviceForDads}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 6. Tab 3: Interactive Checklist */}
      {activeTab === 'checklist' && (
        <div className="space-y-3.5 animate-fade-in">
          {/* Progress Card */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold text-stone-800">{labels.familyReadiness}</span>
              <span className="font-bold text-amber-700">
                {completedChecklist} {labels.of} {totalChecklist} ({checklistPercent}%)
              </span>
            </div>
            <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${checklistPercent}%` }}
              ></div>
            </div>
          </div>

          {/* Checklist Items */}
          <div className="space-y-2.5">
            {data.checklistItems.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleChecklistItem(item.id)}
                  className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-start gap-3 select-none ${
                    isChecked
                      ? 'bg-amber-50/60 border-amber-300/80 shadow-2xs'
                      : 'bg-white border-stone-200/90 hover:border-stone-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 transition ${
                      isChecked
                        ? 'bg-amber-500 text-white'
                        : 'border-2 border-stone-300 bg-white'
                    }`}
                  >
                    {isChecked && '✓'}
                  </div>
                  <div className="space-y-1">
                    <h3
                      className={`text-xs font-bold leading-snug ${
                        isChecked ? 'text-amber-900 line-through' : 'text-stone-900'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-stone-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 7. Tab 4: Dedicated Parent AI Consultant */}
      {activeTab === 'aiConsultant' && (
        <div className="space-y-3 animate-fade-in">
          {/* Header & Clear */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>{labels.aiConsultantBadge}</span>
            </div>
            {chatMessages.length > 0 && (
              <button
                onClick={handleClearParentChat}
                className="text-[11px] text-stone-400 hover:text-rose-500 flex items-center gap-1 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{labels.clearChat}</span>
              </button>
            )}
          </div>

          {/* Child Age Selector for Advisor */}
          <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-2xl space-y-2 shadow-2xs">
            <div className="flex items-center justify-between text-[11px] font-bold text-amber-900">
              <span className="flex items-center gap-1.5">
                <span>🎯</span>
                <span>{labels.childAgePrompt}</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase tracking-wide bg-amber-200/70 text-amber-950 px-2.5 py-0.5 rounded-full shadow-2xs">
                {ageGroup} {appLanguage === 'en' ? 'yrs' : appLanguage === 'pl' ? 'lat' : appLanguage === 'uk' ? 'років' : 'лет'}
              </span>
            </div>

            {/* 4 Age Pills */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: '5-7', label: '5–7', icon: '🧸' },
                { id: '8-9', label: '8–9', icon: '👶' },
                { id: '10-12', label: '10–12', icon: '👧' },
                { id: '13-15', label: '13–15', icon: '👱‍♀️' },
                { id: '16+', label: '16+', icon: '👩' }
              ].map((item) => {
                const isSelected = ageGroup === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAgeGroup(item.id)}
                    className={`py-1.5 px-1 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 active:scale-95 ${
                      isSelected
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-white border border-stone-200 text-stone-700 hover:bg-amber-100/50 hover:border-amber-300'
                    }`}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Age Focus Description */}
            <p className="text-[11px] text-amber-900/90 font-medium leading-snug pt-0.5">
              {labels.ageFocusSummaries?.[ageGroup] || ''}
            </p>
          </div>

          {/* Quick Suggestion Chips dynamically tailored to selected age */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {(data.aiPromptChipsByAge?.[ageGroup] || data.aiPromptChips || []).map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="shrink-0 text-[11px] font-medium bg-white border border-stone-200 hover:border-amber-400 hover:bg-amber-50/60 rounded-full px-3 py-1.5 text-stone-700 transition active:scale-95 shadow-2xs"
              >
                💡 {chip}
              </button>
            ))}
          </div>

          {/* Chat Container */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs p-3.5 min-h-[320px] max-h-[460px] overflow-y-auto space-y-3">
            {chatMessages.length === 0 ? (
              <div className="py-10 text-center space-y-2 text-stone-400">
                <HelpCircle className="w-8 h-8 mx-auto text-amber-400" />
                <p className="text-xs font-bold text-stone-600">
                  {labels.chatEmptyTitle}
                </p>
                <p className="text-[11px] text-stone-400 max-w-sm mx-auto">
                  {labels.chatEmptyDesc}
                </p>
              </div>
            ) : (
              chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-amber-500 text-white rounded-br-xs'
                        : 'bg-stone-100 text-stone-800 rounded-bl-xs border border-stone-200/60'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    {msg.sender === 'ai' && msg.crisisCard && (
                      <CrisisHelplineCard card={msg.crisisCard} />
                    )}
                    {msg.sender === 'ai' && !msg.crisisCard && msg.actionCard === 'pinkbox-pl' && (
                      <PinkBoxActionCard onOpen={() => openPinkBoxFinder('parent')} lang={appLanguage} />
                    )}
                    {msg.sender === 'ai' && !msg.crisisCard && msg.sources?.length > 0 && (
                      <VerifiedSourcesBadge sources={msg.sources} lang={appLanguage} />
                    )}
                    <span
                      className={`block text-[9px] mt-1 text-right ${
                        msg.sender === 'user' ? 'text-amber-100' : 'text-stone-400'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))
            )}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-stone-100 text-stone-500 rounded-2xl p-3 text-xs rounded-bl-xs animate-pulse">
                  {labels.aiTyping}
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 bg-white rounded-2xl border border-stone-200 p-1.5 shadow-2xs"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={labels.chatPlaceholder}
              className="flex-1 min-w-0 bg-transparent px-3 text-xs text-stone-800 focus:outline-none placeholder:text-stone-400"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isTyping}
              className="p-2.5 shrink-0 rounded-xl bg-amber-500 text-white disabled:opacity-40 hover:bg-amber-600 transition shadow-2xs"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Open Source, License & Evidence Sources Footer */}
      <footer className="mt-8 pt-4 border-t border-stone-200/70 text-center text-[11px] text-stone-500 space-y-1.5">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <a
            href="https://github.com/gingervik/heysis"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-700 hover:underline"
          >
            GitHub: gingervik/heysis
          </a>
          <span aria-hidden="true">•</span>
          <a
            href="https://github.com/gingervik/heysis/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            MIT (Code) &amp; CC-BY 4.0 (Content)
          </a>
        </div>
        <p className="text-[10px] text-stone-400 max-w-md mx-auto leading-relaxed">
          {({
            pl: 'Oparte na otwartych materiałach ',
            uk: 'Засновано на відкритих матеріалах ',
            be: 'Заснавана на адкрытых матэрыялах ',
            pt: 'Baseado em guias públicos de ',
            it: 'Basato su linee guida pubbliche di ',
            en: 'Informed by public guidelines from ',
            ru: 'Основано на открытых материалах '
          })[appLanguage] || 'Informed by public guidelines from '}
          <a href="https://www.nhs.uk/conditions/puberty/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">NHS</a>
          {', '}
          <a href="https://www.who.int/health-topics/adolescent-health" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">WHO</a>
          {', '}
          <a href="https://www.unicef.org/documents/guidance-menstrual-health-and-hygiene" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">UNICEF (MHH)</a>
          {' & '}
          <a href="https://www.unicef.org/innocenti/reports/policy-guidance-ai-children" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-600">UNICEF AI for Children</a>
          {({
            pl: '. Niezależny projekt open-source — brak oficjalnej afiliacji.',
            uk: '. Незалежний open-source проєкт — без офіційної афіліації.',
            be: '. Незалежны open-source праект — без афіцыйнай афіліяцыі.',
            pt: '. Projeto open-source independente — sem afiliação oficial.',
            it: '. Progetto open-source indipendente — nessuna affiliazione ufficiale.',
            en: '. Independent open-source project — not affiliated with or endorsed by these organizations.',
            ru: '. Независимый open-source проект — не аффилирован с этими организациями.'
          })[appLanguage] || '. Independent open-source project.'}
        </p>
      </footer>
    </div>
  );
};
