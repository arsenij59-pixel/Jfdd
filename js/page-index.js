import { $, $$ } from './utils.js';
import { TOURS, REVIEWS, POSTS, FAQ } from './data.js';
import { tourCard, reviewCard, postCard } from './templates.js';
import { initLangSwitcher, t } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal, initCountdown,
  updateAuthUI, initBookingDelegation
} from './ui.js';
import { initCatalog, setSearch } from './catalog.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';

function renderPopular() {
  const grid = $('#popular-grid');
  if (!grid) return;
  const ids = ['santorini', 'maldives', 'paris', 'cappadocia', 'dubai', 'phuket'];
  grid.innerHTML = TOURS.filter(t => ids.includes(t.id)).map(tourCard).join('');
}

function renderHot() {
  const grid = $('#hot-grid');
  if (!grid) return;
  grid.innerHTML = TOURS.filter(t => t.hot).map(tourCard).join('');
}

function renderReviews() {
  const grid = $('#reviews-grid');
  if (grid) grid.innerHTML = REVIEWS.map(reviewCard).join('');
}

function renderBlog() {
  const grid = $('#blog-grid');
  if (grid) grid.innerHTML = POSTS.map(postCard).join('');
}

function renderFAQ() {
  const list = $('#faq-list');
  if (!list) return;
  list.innerHTML = FAQ.map((item, i) => `
    <details class="faq__item" ${i === 0 ? 'open' : ''}>
      <summary>${item.q}</summary>
      <div class="faq__answer">${item.a}</div>
    </details>
  `).join('');
}

function initHeroSearch() {
  const form = $('#hero-search');
  const dest = $('#search-dest');
  if (!form || !dest) return;

  const countries = [...new Set(TOURS.map(t => t.country))].sort();
  countries.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    dest.appendChild(opt);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = dest.value;
    setSearch(value);
    document.getElementById('catalog')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus(form, t('auth.error.fillAll'), true);
      return;
    }
    await fakeSubmit(form, t('form.sent'));
  });
}

function init() {
  // 1. i18n
  initLangSwitcher();

  // 2. UI
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();

  // 3. Content
  renderPopular();
  renderHot();
  renderReviews();
  renderBlog();
  renderFAQ();

  // 4. Catalog & interactions
  initCatalog();
  initHeroSearch();
  initCountdown();
  initBookingDelegation();
  initContactForm();

  // 5. Reveal (после рендера)
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
