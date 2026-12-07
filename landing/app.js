import { SUPPORTED_LANGS, TRANSLATIONS } from './i18n.js';

const STORAGE_KEY = 'heysis_landing_lang';
const AGE_KEYS = ['5-7', '8-9', '10-12', '13-15', '16+'];

let currentLang = 'en';
let currentAge = '10-12';
let stealthDemoActive = false;
let calcExpression = '0';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('lang')?.toLowerCase().slice(0, 2);
  if (fromQuery && SUPPORTED_LANGS.includes(fromQuery)) {
    return fromQuery;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }

  const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  for (const locale of browserLangs) {
    const code = locale.toLowerCase().slice(0, 2);
    if (SUPPORTED_LANGS.includes(code)) {
      return code;
    }
  }

  return 'en';
}

function renderList(containerId, items) {
  const list = document.getElementById(containerId);
  if (!list || !Array.isArray(items)) return;
  list.replaceChildren();
  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    list.appendChild(li);
  }
}

function renderAgePanel() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const stage = t.ages.stages[currentAge] || t.ages.stages['10-12'];

  const titleEl = document.getElementById('age-panel-title');
  const descEl = document.getElementById('age-panel-desc');
  const badgeEl = document.getElementById('age-panel-badge');

  if (badgeEl) badgeEl.textContent = stage.label;
  if (titleEl) titleEl.textContent = stage.title;
  if (descEl) descEl.textContent = stage.desc;
  renderList('age-panel-topics', stage.topics);

  document.querySelectorAll('.age-tab').forEach((btn) => {
    const key = btn.dataset.age;
    const isSelected = key === currentAge;
    btn.setAttribute('aria-selected', String(isSelected));
    const stageInfo = t.ages.stages[key];
    if (stageInfo) {
      btn.textContent = stageInfo.label;
    }
  });
}

function renderFaq() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const container = document.getElementById('faq-list');
  if (!container) return;

  // Preserve open states by index when switching languages
  const openIndices = new Set();
  container.querySelectorAll('details.faq-item').forEach((el, idx) => {
    if (el.open) openIndices.add(idx);
  });

  container.replaceChildren();
  t.faq.items.forEach((item, idx) => {
    const details = document.createElement('details');
    details.className = 'faq-item';
    if (openIndices.has(idx)) {
      details.open = true;
    }

    const summary = document.createElement('summary');
    summary.textContent = item.q;

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    const p = document.createElement('p');
    p.textContent = item.a;
    answer.appendChild(p);

    details.appendChild(summary);
    details.appendChild(answer);
    container.appendChild(details);
  });
}

function updateStealthPreviewUI() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const normalView = document.getElementById('phone-normal');
  const decoyView = document.getElementById('calc-decoy');
  const toggleBtn = document.getElementById('panic-demo-btn');
  const appLabel = document.getElementById('preview-app-name');

  if (!normalView || !decoyView || !toggleBtn) return;

  normalView.hidden = stealthDemoActive;
  decoyView.hidden = !stealthDemoActive;
  toggleBtn.setAttribute('aria-pressed', String(stealthDemoActive));
  toggleBtn.textContent = stealthDemoActive ? t.hero.previewReturnBtn : t.hero.previewPanicBtn;
  if (appLabel) {
    appLabel.textContent = stealthDemoActive ? t.hero.calcTitle : t.hero.previewAppName;
  }
}

function applyLanguage(lang, { updateUrl = true } = {}) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  document.documentElement.lang = currentLang;
  document.title = t.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t.meta.description);

  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.setAttribute('aria-label', t.nav.langLabel);
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedValue(t, key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  renderList('what-c1-bullets', t.what.c1Bullets);
  renderList('what-c2-bullets', t.what.c2Bullets);
  renderList('what-c3-bullets', t.what.c3Bullets);

  renderList('who-a1-list', t.who.a1List);
  renderList('who-a2-list', t.who.a2List);
  renderList('who-a3-list', t.who.a3List);
  renderList('who-a4-list', t.who.a4List);

  renderAgePanel();
  renderFaq();
  updateStealthPreviewUI();

  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    // Ignore storage errors
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', currentLang);
    window.history.replaceState({}, '', url);
  }
}

function setupCalculatorDemo() {
  const display = document.getElementById('calc-display');
  const keys = document.querySelectorAll('[data-calc]');
  if (!display || !keys.length) return;

  const updateDisplay = () => {
    display.textContent = calcExpression;
  };

  keys.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.calc;
      if (val === 'C') {
        calcExpression = '0';
        updateDisplay();
        return;
      }

      if (val === '=') {
        if (calcExpression === '1234') {
          stealthDemoActive = false;
          calcExpression = '0';
          updateDisplay();
          updateStealthPreviewUI();
          return;
        }
        // Safe simple arithmetic evaluation for the demo calculator
        const safeMatch = /^[\d.+\-*/\s]+$/.test(calcExpression);
        if (safeMatch) {
          try {
            const result = Function(`"use strict"; return (${calcExpression})`)();
            calcExpression = Number.isFinite(result) ? String(Number(result.toFixed(6))) : '0';
          } catch {
            calcExpression = '0';
          }
        }
        updateDisplay();
        return;
      }

      if (calcExpression === '0' && /\d/.test(val)) {
        calcExpression = val;
      } else if (calcExpression.length < 14) {
        calcExpression += val;
      }
      updateDisplay();
    });
  });
}

function setupNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (!toggle || !mobileNav) return;

  const closeMenu = () => {
    mobileNav.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const willOpen = mobileNav.hidden;
    mobileNav.hidden = !willOpen;
    toggle.setAttribute('aria-expanded', String(willOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileNav.hidden) {
      closeMenu();
      toggle.focus();
    }
  });
}

function init() {
  const langSelect = document.getElementById('lang-select');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      applyLanguage(e.target.value, { updateUrl: true });
    });
  }

  document.querySelectorAll('.age-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextAge = btn.dataset.age;
      if (AGE_KEYS.includes(nextAge)) {
        currentAge = nextAge;
        renderAgePanel();
      }
    });
  });

  const panicBtn = document.getElementById('panic-demo-btn');
  if (panicBtn) {
    panicBtn.addEventListener('click', () => {
      stealthDemoActive = !stealthDemoActive;
      calcExpression = '0';
      const display = document.getElementById('calc-display');
      if (display) display.textContent = '0';
      updateStealthPreviewUI();
    });
  }

  setupCalculatorDemo();
  setupNavigation();
  applyLanguage(detectInitialLang(), { updateUrl: false });
}

document.addEventListener('DOMContentLoaded', init);
