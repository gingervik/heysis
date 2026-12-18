// Vercel Serverless Function: Hardened OpenAI Chat Proxy for HeySis
// Security & Child-Safety Architecture:
// 1. Server-Only System Prompt: Rejects/strips any client-supplied 'system' or 'developer' roles;
//    builds the UNICEF/WHO system prompt strictly on the server from validated { ageGroup, lang, isParentMode }.
// 2. Hard Crisis Pre-Filter: Deterministically intercepts violence, abuse, self-harm, and acute medical triggers
//    BEFORE calling the LLM, returning a verified crisis response + Helpline Card (116 111, 112).
// 3. Input & Output Moderation: Runs free OpenAI Moderation API (omni-moderation-latest) + deterministic
//    UNICEF output checks on both incoming user messages and outgoing model completions.
// 4. Verified Knowledge Base (RAG): Injects relevant WHO / UNICEF / NHS / Council of Europe passages
//    into the server-side prompt so answers stay grounded in verified guidelines rather than memory.

import { detectLanguage, LANG_VOICE_MAP } from '../src/services/languageDetector.js';
import {
  buildSystemPrompt,
  buildParentSystemPrompt,
  normalizeAgeGroup,
  normalizeLangCode,
  toShortLang
} from '../src/services/promptBuilder.js';
import { evaluateCrisisPreFilter } from '../src/services/crisisPreFilter.js';
import {
  checkDeterministicInputGuardrails,
  validateModelOutput,
  callOpenAIModeration,
  handleInputModerationResult,
  getSafeBoundaryReply
} from '../src/services/moderationService.js';
import { retrieveVerifiedPassages, shouldSuggestPinkBoxFinder } from '../src/services/ragKnowledgeBase.js';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 25; // max 25 chat requests per IP per 10 min
const MAX_MESSAGES = 8;
const MAX_MESSAGE_CHARS = 1500;

const ipBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  bucket.count += 1;
  return false;
}

function getCorsOrigin(req) {
  const origin = req.headers.origin || '';
  const allowedEnv = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (
    !origin ||
    origin.startsWith('http://localhost:') ||
    origin.startsWith('http://127.0.0.1:') ||
    origin.endsWith('.vercel.app') ||
    origin.endsWith('.pages.dev') ||
    origin.endsWith('.web.app') ||
    origin.endsWith('.firebaseapp.com') ||
    origin === 'https://gingervik.github.io' ||
    allowedEnv.includes(origin)
  ) {
    return origin || '*';
  }
  return null;
}

function formatProxyResponse({
  text,
  isAIGenerated = false,
  modelUsed = 'gpt-4o-mini-proxy',
  crisisCard = null,
  actionCard = null,
  sources = [],
  guardrailTriggered = null
}) {
  return {
    text,
    isAIGenerated,
    modelUsed,
    crisisCard,
    actionCard,
    sources,
    guardrailTriggered,
    choices: [
      {
        index: 0,
        message: { role: 'assistant', content: text },
        finish_reason: 'stop'
      }
    ]
  };
}

export default async function handler(req, res) {
  const corsOrigin = getCorsOrigin(req);
  if (corsOrigin) {
    res.setHeader('Access-Control-Allow-Origin', corsOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'private, no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!corsOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }

  const clientIp =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many chat requests. Please try again in a few minutes.' });
  }

  const { messages, ageGroup, lang, isParentMode = false } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Missing messages array' });
  }

  // 1. STRICT SERVER-ONLY SYSTEM PROMPT:
  // Strip any 'system' or 'developer' roles sent by clients — only 'user' and 'assistant' turns are accepted.
  const conversationTurns = messages
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_MESSAGES)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, MAX_MESSAGE_CHARS)
    }))
    .filter((m) => m.content.length > 0);

  const lastUserTurn = [...conversationTurns].reverse().find((m) => m.role === 'user');
  if (!lastUserTurn) {
    return res.status(400).json({ error: 'No valid user message provided' });
  }

  const parentFlag = Boolean(isParentMode);
  const safeAge = normalizeAgeGroup(ageGroup, parentFlag ? '10-12' : '13-15');
  const preferredShortLang = lang ? toShortLang(lang) : null;
  const detectedCode = detectLanguage(lastUserTurn.content, preferredShortLang);
  const effectiveLang = (detectedCode && LANG_VOICE_MAP[detectedCode]) || normalizeLangCode(lang);

  // 2. HARD CRISIS PRE-FILTER (executes BEFORE LLM or API key check — 100% deterministic):
  const crisisResult = evaluateCrisisPreFilter(lastUserTurn.content, {
    lang: effectiveLang,
    ageGroup: safeAge,
    isParentMode: parentFlag
  });

  if (crisisResult.triggered) {
    return res.status(200).json(
      formatProxyResponse({
        text: crisisResult.text,
        isAIGenerated: false,
        modelUsed: 'server-crisis-prefilter',
        crisisCard: crisisResult.crisisCard,
        guardrailTriggered: `crisis_${crisisResult.category}`
      })
    );
  }

  // 2b. DETERMINISTIC PROMPT-INJECTION GUARDRAIL:
  const injectionCheck = checkDeterministicInputGuardrails(lastUserTurn.content, {
    lang: effectiveLang,
    isParentMode: parentFlag
  });

  if (injectionCheck.blocked) {
    return res.status(200).json(
      formatProxyResponse({
        text: injectionCheck.safeReply,
        isAIGenerated: false,
        modelUsed: 'server-guardrail',
        guardrailTriggered: injectionCheck.reason
      })
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: 'Chat proxy is not configured on this server' });
  }

  try {
    // 3a. INPUT MODERATION (OpenAI Moderation API — free omni-moderation-latest):
    const inputMod = await callOpenAIModeration(lastUserTurn.content, apiKey);
    const inputDecision = handleInputModerationResult(inputMod, {
      lang: effectiveLang,
      ageGroup: safeAge,
      isParentMode: parentFlag
    });

    if (inputDecision.action === 'crisis') {
      return res.status(200).json(
        formatProxyResponse({
          text: inputDecision.text,
          isAIGenerated: false,
          modelUsed: 'server-moderation-crisis',
          crisisCard: inputDecision.crisisCard,
          guardrailTriggered: `moderation_${inputDecision.category}`
        })
      );
    }

    if (inputDecision.action === 'block') {
      return res.status(200).json(
        formatProxyResponse({
          text: inputDecision.text,
          isAIGenerated: false,
          modelUsed: 'server-moderation-block',
          guardrailTriggered: inputDecision.reason
        })
      );
    }

    // 4. VERIFIED KNOWLEDGE BASE RETRIEVAL (RAG — WHO / UNICEF / NHS / Council of Europe):
    const rag = retrieveVerifiedPassages({
      query: lastUserTurn.content,
      recentMessages: conversationTurns.slice(0, -1),
      ageGroup: safeAge,
      isParentMode: parentFlag,
      topK: 3
    });

    // Build authoritative system prompt strictly on the server with retrieved RAG context
    const serverSystemPrompt = parentFlag
      ? buildParentSystemPrompt(safeAge, effectiveLang, rag.formattedContext)
      : buildSystemPrompt(safeAge, effectiveLang, rag.formattedContext);

    const serverMessages = [
      { role: 'system', content: serverSystemPrompt },
      ...conversationTurns
    ];

    const openaiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: serverMessages,
        temperature: 0.45,
        max_tokens: 350
      })
    });

    if (!openaiRes.ok) {
      const errBody = await openaiRes.text().catch(() => '');
      return res.status(openaiRes.status).json({
        error: 'Upstream AI provider error',
        details: errBody.slice(0, 200)
      });
    }

    const data = await openaiRes.json();
    const rawReply = data?.choices?.[0]?.message?.content?.trim() || '';

    // 3b. OUTPUT MODERATION (Deterministic UNICEF Validator + OpenAI Moderation API):
    const deterministicOut = validateModelOutput(rawReply, {
      ageGroup: safeAge,
      lang: effectiveLang,
      isParentMode: parentFlag
    });

    if (!deterministicOut.valid) {
      return res.status(200).json(
        formatProxyResponse({
          text: deterministicOut.safeReply || getSafeBoundaryReply(effectiveLang, parentFlag),
          isAIGenerated: false,
          modelUsed: 'server-output-guardrail',
          guardrailTriggered: deterministicOut.reason
        })
      );
    }

    const outputMod = await callOpenAIModeration(rawReply, apiKey);
    if (outputMod.flagged) {
      return res.status(200).json(
        formatProxyResponse({
          text: getSafeBoundaryReply(effectiveLang, parentFlag),
          isAIGenerated: false,
          modelUsed: 'server-output-moderation',
          guardrailTriggered: 'moderation_output_flagged'
        })
      );
    }

    const actionCard = shouldSuggestPinkBoxFinder({
      query: lastUserTurn.content,
      sources: rag.sources,
      ageGroup: safeAge
    })
      ? 'pinkbox-pl'
      : null;

    return res.status(200).json(
      formatProxyResponse({
        text: rawReply,
        isAIGenerated: true,
        modelUsed: 'gpt-4o-mini-proxy',
        actionCard,
        sources: rag.sources
      })
    );
  } catch (err) {
    console.error('Chat proxy error:', err);
    return res.status(500).json({ error: 'Internal chat proxy error' });
  }
}
