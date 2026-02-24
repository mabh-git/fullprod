import { getSiteData } from './data.js';

const langDict = {
  en: {
    tagline: 'Social Media & Digital Growth',
    heroCopy: 'We help businesses grow with smart strategy, high-quality content, and performance-driven ads.'
  },
  fr: {
    tagline: 'Réseaux Sociaux & Croissance Digitale',
    heroCopy: 'Nous aidons les entreprises à grandir avec une stratégie intelligente, du contenu premium et des publicités performantes.'
  },
  ar: {
    tagline: 'النمو عبر السوشال ميديا والتسويق الرقمي',
    heroCopy: 'نساعد الشركات على النمو عبر استراتيجية ذكية ومحتوى احترافي وإعلانات تحقق النتائج.'
  }
};

export function setupShell() {
  const loader = document.querySelector('.loader');
  setTimeout(() => loader?.classList.add('hide'), 550);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible'));
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  highlightNav();
  languageToggle();
}

function highlightNav() {
  const links = [...document.querySelectorAll('.nav-links a[data-nav]')];
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach((link) => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
}

function languageToggle() {
  const buttons = document.querySelectorAll('[data-lang-btn]');
  if (!buttons.length) return;
  const selected = localStorage.getItem('fullprod_lang') || 'en';
  applyLang(selected);

  buttons.forEach((btn) => {
    if (btn.dataset.langBtn === selected) btn.classList.add('active');
    btn.addEventListener('click', () => {
      const lang = btn.dataset.langBtn;
      localStorage.setItem('fullprod_lang', lang);
      applyLang(lang);
      buttons.forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
}

function applyLang(lang) {
  const dict = langDict[lang] || langDict.en;
  document.querySelectorAll('[data-i18n="tagline"]').forEach((el) => (el.textContent = dict.tagline));
  document.querySelectorAll('[data-i18n="heroCopy"]').forEach((el) => (el.textContent = dict.heroCopy));
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function renderFooter() {
  const year = new Date().getFullYear();
  const target = document.querySelector('[data-year]');
  if (target) target.textContent = year;
}

export function renderStats() {
  const data = getSiteData();
  const wrap = document.querySelector('[data-stats]');
  if (!wrap) return;
  wrap.innerHTML = data.counters.map((c) => `
    <article class="stat reveal">
      <strong data-counter="${c.value}">0</strong>
      <span>${c.label}</span>
    </article>
  `).join('');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const max = Number(el.dataset.counter);
      let val = 0;
      const step = Math.max(1, Math.ceil(max / 28));
      const timer = setInterval(() => {
        val += step;
        el.textContent = `${Math.min(val, max)}+`;
        if (val >= max) clearInterval(timer);
      }, 35);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  wrap.querySelectorAll('[data-counter]').forEach((el) => counterObserver.observe(el));
}
