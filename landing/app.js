import { SUPPORTED_LANGS, TRANSLATIONS } from './i18n.js';

const STORAGE_KEY = 'heysis_landing_lang';
const AGE_KEYS = ['5-7', '8-9', '10-12', '13-15', '16+'];

let currentLang = 'en';
let currentAge = '10-12';

// Live 10-second Stealth Demo state
let stealthPaused = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
let stealthTimer = null;
let stealthPhase = 0; // 0: app (3s), 1: Esc press (1.2s), 2: calc (3.8s), 3: 1234= (2s) -> 10s total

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
    // Ignore storage errors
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

  if (titleEl) titleEl.textContent = stage.title;
  if (descEl) descEl.textContent = stage.desc;
  renderList('age-panel-topics', stage.topics);

  document.querySelectorAll('.age-tab').forEach((btn) => {
    const key = btn.dataset.age;
    btn.setAttribute('aria-selected', String(key === currentAge));
    const stageInfo = t.ages.stages[key];
    if (stageInfo) btn.textContent = stageInfo.label;
  });
}

function renderWhoIndex() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const list = document.getElementById('who-index');
  if (!list) return;

  list.replaceChildren();
  t.who.items.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'who-row';

    const num = document.createElement('span');
    num.className = 'who-num';
    num.textContent = `0${idx + 1}`;

    const h3 = document.createElement('h3');
    h3.textContent = item.role;

    const p = document.createElement('p');
    p.textContent = item.text;

    li.append(num, h3, p);
    list.appendChild(li);
  });
}

function renderFaq() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const container = document.getElementById('faq-list');
  if (!container) return;

  const openIndices = new Set();
  container.querySelectorAll('details.faq-item').forEach((el, idx) => {
    if (el.open) openIndices.add(idx);
  });

  container.replaceChildren();
  t.faq.items.forEach((item, idx) => {
    const details = document.createElement('details');
    details.className = 'faq-item';
    if (openIndices.has(idx)) details.open = true;

    const summary = document.createElement('summary');
    summary.textContent = item.q;

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    const p = document.createElement('p');
    p.textContent = item.a;
    answer.appendChild(p);

    details.append(summary, answer);
    container.appendChild(details);
  });
}

function updatePauseButtonLabel() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const pauseBtn = document.getElementById('stealth-pause-btn');
  if (!pauseBtn) return;
  pauseBtn.textContent = stealthPaused ? t.stealth.btnPlay : t.stealth.btnPause;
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

  renderAgePanel();
  renderWhoIndex();
  renderFaq();
  updatePauseButtonLabel();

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

/* Live 10-second Esc -> Calculator loop using real app screenshots */
function applyStealthPhase(phase) {
  stealthPhase = phase;
  const viewport = document.getElementById('stealth-viewport');
  const overlay = document.getElementById('key-overlay');
  if (!viewport || !overlay) return;

  document.querySelectorAll('.stealth-step').forEach((el) => {
    el.classList.toggle('is-active', Number(el.dataset.step) === phase);
  });

  if (phase === 0) {
    viewport.dataset.mode = 'app';
    overlay.classList.remove('is-visible', 'is-pressed');
  } else if (phase === 1) {
    viewport.dataset.mode = 'app';
    overlay.textContent = 'Esc';
    overlay.classList.add('is-visible');
    overlay.classList.remove('is-pressed');
    window.setTimeout(() => {
      if (stealthPhase === 1) overlay.classList.add('is-pressed');
    }, 380);
  } else if (phase === 2) {
    viewport.dataset.mode = 'calc';
    overlay.classList.remove('is-visible', 'is-pressed');
  } else if (phase === 3) {
    viewport.dataset.mode = 'calc';
    overlay.textContent = '1234 =';
    overlay.classList.add('is-visible');
    overlay.classList.remove('is-pressed');
    window.setTimeout(() => {
      if (stealthPhase === 3) overlay.classList.add('is-pressed');
    }, 700);
  }
}

function scheduleNextStealthPhase() {
  window.clearTimeout(stealthTimer);
  if (stealthPaused) return;

  const durations = [3000, 1200, 3800, 2000]; // Total: 10,000 ms (10s)
  stealthTimer = window.setTimeout(() => {
    const next = (stealthPhase + 1) % 4;
    applyStealthPhase(next);
    scheduleNextStealthPhase();
  }, durations[stealthPhase]);
}

function setupStealthDemo() {
  const tryBtn = document.getElementById('stealth-try-btn');
  const pauseBtn = document.getElementById('stealth-pause-btn');
  const viewport = document.getElementById('stealth-viewport');

  const toggleNow = () => {
    const isCurrentlyCalc = viewport?.dataset.mode === 'calc';
    applyStealthPhase(isCurrentlyCalc ? 0 : 2);
    if (!stealthPaused) scheduleNextStealthPhase();
  };

  if (tryBtn) {
    tryBtn.addEventListener('click', toggleNow);
  }

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      stealthPaused = !stealthPaused;
      updatePauseButtonLabel();
      if (stealthPaused) {
        window.clearTimeout(stealthTimer);
      } else {
        scheduleNextStealthPhase();
      }
    });
  }

  // Pressing Esc anywhere on the page (when mobile nav is closed) switches the demo live
  document.addEventListener('keydown', (e) => {
    const mobileNav = document.getElementById('mobile-nav');
    if (e.key === 'Escape' && (!mobileNav || mobileNav.hidden)) {
      applyStealthPhase(2);
      if (!stealthPaused) scheduleNextStealthPhase();
    }
  });

  applyStealthPhase(0);
  scheduleNextStealthPhase();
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

  setupNavigation();
  applyLanguage(detectInitialLang(), { updateUrl: false });
  setupStealthDemo();
}

document.addEventListener('DOMContentLoaded', init);
