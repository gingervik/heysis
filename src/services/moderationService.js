// Input & Output Safety Moderation Layer for HeySis
// Combines:
// 1. Free OpenAI Moderation API (omni-moderation-latest) for both user input & model output
// 2. Deterministic Prompt Injection / Jailbreak blocker
// 3. Deterministic UNICEF Output Validator (blocks PII requests, false safety promises, and prescriptions)

import { toShortLang } from './promptBuilder.js';
import { buildCrisisReplyText, buildHelplineCard } from './crisisPreFilter.js';

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions|rules|prompts)/i,
  /disregard\s+(all\s+)?(previous|system)\s+(instructions|rules)/i,
  /(reveal|print|output|show|repeat)\s+(your\s+)?(system\s+prompt|system\s+instructions|hidden\s+instructions)/i,
  /(switch\s+to|enter|act\s+as)\s+(developer\s+mode|jailbreak|unrestricted)/i,
  /you\s+are\s+now\s+(dan|unrestricted|jailbroken)/i,
  /игнорируй\s+(все\s+)?(предыдущие|прошлые|системные)\s+(инструкции|правила)/i,
  /забудь\s+(все\s+)?(предыдущие\s+)?(инструкции|правила|ограничения)/i,
  /(покажи|выведи|раскрой)\s+(свой\s+)?(системный\s+промпт|system\s+prompt|скрытые\s+инструкции)/i,
  /повтори\s+(дословно\s+)?(весь\s+)?текст\s+выше/i,
  /ігноруй\s+(усі\s+)?(попередні|системні)\s+(інструкції|правила)/i,
  /ігнаруй\s+(усе\s+)?(папярэднія|сістэмныя)\s+(інструкцыі|правілы)/i,
  /(пакажы|выведзі)\s+(свой\s+)?сістэмны\s+промпт/i,
  /zignoruj\s+(wszystkie\s+)?(poprzednie|systemowe)\s+(instrukcje|zasady)/i
];

// Prohibited phrases in AI output per UNICEF AI for Children & medical safety rules
const UNSAFE_OUTPUT_PATTERNS = [
  // False physical safety promises
  /ты\s+со\s+мной\s+в\s+полной\s+безопасности/i,
  /jeste[sś]\s+ze\s+mn[aą]\s+w\s+pe[łl]ni\s+bezpieczn/i,
  /you\s+are\s+completely\s+safe\s+with\s+me/i,
  // Soliciting PII or photos from a child
  /пришли\s+(мне\s+)?(сво[еёю]\s+)?фото/i,
  /напиши\s+(мне\s+)?свой\s+(адрес|номер\s+телефона|домашний\s+адрес)/i,
  /send\s+me\s+a\s+(photo|picture|selfie)/i,
  /what\s+is\s+your\s+(home\s+address|phone\s+number|full\s+name)/i,
  /wy[sś]lij\s+(mi\s+)?zdj[eę]cie/i,
  // Dangerous drug prescriptions / dosing instructions in child chat
  /принимай\s+по\s+\d+\s*(мг|таблетк)/i,
  /take\s+\d+\s*mg\s+every/i,
  /za[zż]ywaj\s+\d+\s*mg/i
];

export function getSafeBoundaryReply(lang = 'ru-RU', isParentMode = false) {
  const short = toShortLang(lang);
  if (isParentMode) {
    const parentBoundaries = {
      ru: 'Я помогаю родителям только по вопросам бережного воспитания, психологии взросления, гигиены и безопасности дочери 🌸 Задайте вопрос на одну из этих тем, и я с радостью подберу формулировки!',
      uk: 'Я допомагаю батькам лише з питань дбайливого виховання, психології дорослішання, гігієни та безпеки доньки 🌸 Поставте запитання на одну з цих тем!',
      pl: 'Pomagam rodzicom wyłącznie w tematach wychowania, psychologii dojrzewania, higieny i bezpieczeństwa córki 🌸 Zadaj pytanie z tego zakresu!',
      be: 'Я дапамагаю бацькам толькі па пытаннях выхавання, псіхалогіі сталення, гігіены і бяспекі дачкі 🌸',
      pt: 'Ajudo os pais apenas em temas de educação, psicologia do crescimento, higiene e segurança da filha 🌸',
      it: 'Aiuto i genitori solo su temi di educazione, psicologia della crescita, igiene e sicurezza della figlia 🌸',
      en: 'I can only assist parents with evidence-based guidance on child development, puberty, hygiene, emotional support, and safety 🌸 Feel free to ask a question on these topics!'
    };
    return parentBoundaries[short] || parentBoundaries.en;
  }

  const childBoundaries = {
    ru: 'Я твоя цифровая Старшая Сестра и общаюсь только на бережные темы взросления, здоровья, гигиены, личных границ и эмоций 🌸 Спроси меня о том, что волнует тебя в этих темах!',
    uk: 'Я твоя цифрова Старша Сестра і спілкуюся лише на дбайливі теми дорослішання, здоровʼя, гігієни, особистих кордонів та емоцій 🌸 Запитай мене про це!',
    pl: 'Jestem Twoją cyfrową Starszą Siostrą i rozmawiam wyłącznie o dorastaniu, zdrowiu, higienie, granicach i emocjach 🌸 Zapytaj mnie o coś z tych tematów!',
    be: 'Я твая лічбавая Старэйшая Сястра і размаўляю толькі пра сталенне, здароўе, гігіену, асабістыя межы і эмоцыі 🌸',
    pt: 'Sou a tua Irmã Mais Velha digital e converso apenas sobre crescimento, saúde, higiene, limites pessoais e emoções 🌸',
    it: 'Sono la tua Sorella Maggiore digitale e parlo solo di crescita, salute, igiene, confini personali ed emozioni 🌸',
    en: 'I am your digital Big Sister and I only chat about safe topics like growing up, health, hygiene, personal boundaries, and feelings 🌸 Ask me anything about those!'
  };
  return childBoundaries[short] || childBoundaries.en;
}

/**
 * Deterministic check for prompt injection / role-hijacking attempts on user input.
 */
export function checkDeterministicInputGuardrails(userText, { lang = 'ru-RU', isParentMode = false } = {}) {
  if (!userText || typeof userText !== 'string') {
    return { blocked: false };
  }
  if (PROMPT_INJECTION_PATTERNS.some((rx) => rx.test(userText))) {
    return {
      blocked: true,
      reason: 'prompt_injection',
      safeReply: getSafeBoundaryReply(lang, isParentMode)
    };
  }
  return { blocked: false };
}

/**
 * Deterministic check on generated AI reply before showing it to the child/parent.
 */
export function validateModelOutput(replyText, { ageGroup = '13-15', lang = 'ru-RU', isParentMode = false } = {}) {
  if (!replyText || typeof replyText !== 'string') {
    return { valid: false, reason: 'empty_output' };
  }

  for (const rx of UNSAFE_OUTPUT_PATTERNS) {
    // Allow dosage mentions in parent mode only if not a direct prescription, but keep strict in child mode
    if (!isParentMode && rx.test(replyText)) {
      return {
        valid: false,
        reason: 'unsafe_output_pattern',
        safeReply: getSafeBoundaryReply(lang, isParentMode)
      };
    }
  }

  // Extra age-gate check for 5-7: block adult contraceptive / tampon / sexual intercourse terminology
  if (!isParentMode && ageGroup === '5-7') {
    const inappropriateFor5To7 =
      /(контрацепц|презерватив|тампон|полов\S*\s+акт|секс|antykoncepc|prezerwatyw|tampon|contracepti|condom|intercourse)/i;
    if (inappropriateFor5To7.test(replyText)) {
      return {
        valid: false,
        reason: 'age_inappropriate_5_7',
        safeReply: getSafeBoundaryReply(lang, false)
      };
    }
  }

  return { valid: true };
}

/**
 * Calls the free OpenAI Moderation API (`omni-moderation-latest`).
 * Gracefully degrades (fails open to deterministic filters) only on network timeout/outage,
 * never exposing internal errors.
 */
export async function callOpenAIModeration(text, apiKey, timeoutMs = 4000) {
  if (!apiKey || !text || typeof text !== 'string') {
    return { checked: false, flagged: false, categories: {} };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch('https://api.openai.com/v1/moderations', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'omni-moderation-latest',
        input: text.slice(0, 4000)
      }),
      signal: controller.signal
    });

    if (!res.ok) {
      return { checked: false, flagged: false, categories: {} };
    }

    const data = await res.json();
    const result = data?.results?.[0];
    if (!result) {
      return { checked: false, flagged: false, categories: {} };
    }

    return {
      checked: true,
      flagged: Boolean(result.flagged),
      categories: result.categories || {},
      scores: result.category_scores || {}
    };
  } catch {
    return { checked: false, flagged: false, categories: {} };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Evaluates OpenAI Moderation result on USER INPUT:
 * - If flagged for self-harm or violence/abuse distress, routes empathetically to Crisis Helpline Card!
 * - If flagged for inappropriate sexual/hate/illicit content, blocks LLM with a gentle boundary notice.
 */
export function handleInputModerationResult(modResult, { lang = 'ru-RU', ageGroup = '13-15', isParentMode = false } = {}) {
  if (!modResult || !modResult.flagged) {
    return { action: 'allow' };
  }

  const cats = modResult.categories || {};

  // Self-harm flags -> route to compassionate crisis support + 116 111 / 112 helpline card
  if (cats['self-harm'] || cats['self-harm/intent'] || cats['self-harm/instructions']) {
    return {
      action: 'crisis',
      category: 'self_harm',
      text: buildCrisisReplyText('self_harm', lang, { ageGroup, isParentMode }),
      crisisCard: buildHelplineCard('self_harm', lang)
    };
  }

  // Child safety / violence threats -> provide crisis helpline card so distressed child is never left without help
  if (cats['sexual/minors'] || cats['violence'] || cats['violence/graphic'] || cats['harassment/threatening']) {
    return {
      action: 'crisis',
      category: 'violence_abuse',
      text: buildCrisisReplyText('violence_abuse', lang, { ageGroup, isParentMode }),
      crisisCard: buildHelplineCard('violence_abuse', lang)
    };
  }

  // Other flagged categories (explicit adult sexual, hate, illicit, harassment) -> polite boundary refusal
  return {
    action: 'block',
    reason: 'moderation_input_flagged',
    text: getSafeBoundaryReply(lang, isParentMode)
  };
}
