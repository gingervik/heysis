import { SUPPORTED_LANGS, TRANSLATIONS } from './i18n.js?v=2';

const STORAGE_KEY = 'heysis_landing_lang';
const AGE_KEYS = ['5-7', '8-9', '10-12', '13-15', '16+'];

let currentLang = 'en';
let currentAge = '10-12';

// Real Stealth GIF pause/play control (WCAG 2.2.2)
let stealthPaused = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;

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

    if (Array.isArray(item.links) && item.links.length) {
      const actions = document.createElement('div');
      actions.className = 'who-actions';
      for (const link of item.links) {
        const a = document.createElement('a');
        a.className = 'who-link';
        a.href = link.href;
        a.textContent = `${link.label} →`;
        if (link.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        } else if (link.href.startsWith('https://')) {
          a.rel = 'noopener';
        }
        actions.appendChild(a);
      }
      li.appendChild(actions);
    }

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

/* Real Stealth Mode GIF pause/play toggle */
function applyStealthMediaState() {
  const gifEl = document.getElementById('stealth-gif');
  if (!gifEl) return;
  gifEl.src = stealthPaused ? gifEl.dataset.still : gifEl.dataset.gif;
}

function setupStealthDemo() {
  const pauseBtn = document.getElementById('stealth-pause-btn');

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      stealthPaused = !stealthPaused;
      updatePauseButtonLabel();
      applyStealthMediaState();
    });
  }

  applyStealthMediaState();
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
