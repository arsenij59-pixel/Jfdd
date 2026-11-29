import { $, $$, getParam, formatBYN, formatDate, esc } from './utils.js';
import { initLangSwitcher, t } from './i18n.js';
import { getCurrentUser, login, register, logout } from './auth.js';
import { getBookings, cancelBooking } from './bookings.js';
import {
  initStickyHeader, initMobileMenu, initReveal, updateAuthUI
} from './ui.js';
import { validateForm, setStatus } from './forms.js';

function init() {
  initLangSwitcher();
  initStickyHeader();
  initMobileMenu();

  const user = getCurrentUser();
  const redirect = getParam('redirect');

  // Уже залогинен и есть ?redirect=... → уходим сразу
  if (user && redirect) {
    window.location.replace(redirect);
    return;
  }

  updateAuthUI();

  if (user) {
    showCabinet(user);
  } else {
    showAuth();
  }

  initReveal();
}

function showAuth() {
  $('#auth-view').hidden = false;
  $('#cabinet-view').hidden = true;
  initAuthForms();
}

function showCabinet(user) {
  $('#auth-view').hidden = true;
  $('#cabinet-view').hidden = false;
  renderCabinet(user);
}

/* ============ AUTH ============ */

function initAuthForms() {
  const tabs = $$('.auth__tab');
  const forms = $$('.auth__form');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      forms.forEach(f => { f.hidden = f.dataset.form !== tab.dataset.tab; });
    });
  });

  const loginForm = $('#login-form');
  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(loginForm)) {
      setStatus(loginForm, t('auth.error.fillAll'), true);
      return;
    }
    const data = Object.fromEntries(new FormData(loginForm));
    const res = login({ email: data.email, password: data.password });
    if (!res.ok) {
      setStatus(loginForm, t(res.error), true);
      return;
    }
    onAuthSuccess();
  });

  const registerForm = $('#register-form');
  registerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(registerForm)) {
      setStatus(registerForm, t('auth.error.fillAll'), true);
      return;
    }
    const data = Object.fromEntries(new FormData(registerForm));
    if (data.password.length < 6) {
      setStatus(registerForm, t('auth.error.shortPassword'), true);
      return;
    }
    if (data.password !== data.password2) {
      setStatus(registerForm, t('auth.error.mismatch'), true);
      return;
    }
    const res = register({ email: data.email, password: data.password, name: data.name });
    if (!res.ok) {
      setStatus(registerForm, t(res.error), true);
      return;
    }
    onAuthSuccess();
  });
}

function onAuthSuccess() {
  const redirect = getParam('redirect');
  if (redirect) {
    window.location.replace(redirect);
  } else {
    window.location.reload();
  }
}

/* ============ CABINET ============ */

function renderCabinet(user) {
  $('#cabinet-name').textContent = user.name.split(' ')[0] || user.name;
  $('#cabinet-email').textContent = user.email;
  $('#profile-name').textContent = user.name;
  $('#profile-email').textContent = user.email;
  $('#profile-since').textContent = formatDate(user.createdAt);

  // Tabs
  const tabs = $$('.cabinet__tab');
  const panels = $$('.cabinet__panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      panels.forEach(p => {
        p.hidden = p.dataset.cabPanel !== tab.dataset.cabTab;
      });
    });
  });

  // Logout
  $('#logout-btn')?.addEventListener('click', () => {
    logout();
    window.location.href = 'index.html';
  });

  renderBookings(user);
}

function renderBookings(user) {
  const list = $('#bookings-list');
  const empty = $('#bookings-empty');
  if (!list) return;

  const bookings = getBookings(user.id);
  if (bookings.length === 0) {
    list.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;
  list.innerHTML = bookings.map(bookingCard).join('');

  list.querySelectorAll('[data-cancel-booking]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!confirm(t('booking.confirmCancel'))) return;
      cancelBooking(btn.dataset.cancelBooking);
      renderBookings(user);
    });
  });
}

function bookingCard(b) {
  const statusLabel = t(`booking.status.${b.status}`) || b.status;
  const statusClass = b.status === 'cancelled' ? 'cancelled' : 'pending';
  const cancelBtn = b.status !== 'cancelled'
    ? `<button type="button" class="booking-item__cancel" data-cancel-booking="${esc(b.id)}">
        ${t('booking.cancel')}
      </button>`
    : '';

  return `
    <div class="booking-item">
      <img class="booking-item__img" src="${esc(b.image)}" alt="${esc(b.tourTitle)}" loading="lazy">
      <div class="booking-item__info">
        <a class="booking-item__title" href="tour.html?tour=${encodeURIComponent(b.tourId)}">
          ${esc(b.tourTitle)}
        </a>
        <div class="booking-item__meta">
          ${esc(b.dates)} · ${b.days} дн. · ${esc(b.country)}
        </div>
        <span class="booking-item__status booking-item__status--${statusClass}">${esc(statusLabel)}</span>
      </div>
      <div class="booking-item__actions">
        <div class="booking-item__price">${formatBYN(b.price)}</div>
        ${cancelBtn}
      </div>
    </div>
  `;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
