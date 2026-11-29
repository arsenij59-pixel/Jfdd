import { $, $$, getParam, formatBYN, esc } from './utils.js';
import { TOURS } from './data.js';
import { tourCard } from './templates.js';
import { initLangSwitcher, t } from './i18n.js';
import {
  initStickyHeader, initMobileMenu, initReveal,
  updateAuthUI, initBookingDelegation
} from './ui.js';
import { getCurrentUser } from './auth.js';
import { openBookingModal } from './booking-modal.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';

function renderTour(tour) {
  document.title = `${tour.title} — Меридиан`;

  const img = $('#tour-image');
  img.src = tour.image;
  img.alt = `${tour.title} — ${tour.country}`;

  $('#crumb-current').textContent = tour.title;
  $('#tour-country').textContent = `${tour.country} · ${tour.city}`;
  $('#tour-title').textContent = tour.title;
  $('#tour-dates').textContent = tour.dates;
  $('#tour-days').textContent = `${tour.days} дней`;
  $('#tour-rating').textContent = tour.rating.toFixed(1);
  $('#tour-description').textContent = tour.description;

  $('#tour-highlights').innerHTML = tour.highlights
    .map(h => `<li>${esc(h)}</li>`).join('');
  $('#tour-included').innerHTML = tour.included
    .map(i => `<li>${esc(i)}</li>`).join('');

  $('#tour-price').textContent = formatBYN(tour.price);
  const old = $('#tour-old-price');
  old.textContent = tour.oldPrice ? formatBYN(tour.oldPrice) : '';

  // Кнопка бронирования на странице
  const bookBtn = $('#tour-book-btn');
  bookBtn.dataset.book = tour.id;
  bookBtn.textContent = t('tour.book');
  bookBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      const redirect = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `account.html?redirect=${redirect}`;
      return;
    }
    openBookingModal(tour, user);
  });

  const consultBtn = $('#tour-consult-btn');
  consultBtn?.addEventListener('click', () => {
    window.location.href = 'index.html#contact';
  });
}

function renderRelated(tour) {
  const grid = $('#related-tours');
  if (!grid) return;
  const related = TOURS
    .filter(t => t.id !== tour.id)
    .sort((a, b) => {
      const sameA = a.type === tour.type ? 0 : 1;
      const sameB = b.type === tour.type ? 0 : 1;
      return sameA - sameB || b.rating - a.rating;
    })
    .slice(0, 3);
  grid.innerHTML = related.map(tourCard).join('');
}

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();
  updateAuthUI();

  const id = getParam('tour');
  const tour = TOURS.find(t => t.id === id);

  if (!tour) {
    const main = document.getElementById('main');
    main.innerHTML = `<div class="container" style="padding:80px 0;text-align:center;">
      <h1>Тур не найден</h1>
      <p style="margin:16px 0;"><a href="index.html#catalog" class="btn btn--primary">Перейти в каталог</a></p>
    </div>`;
    return;
  }

  renderTour(tour);
  renderRelated(tour);
  initBookingDelegation();
  initReveal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
