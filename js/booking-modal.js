import { $, esc } from './utils.js';
import { formatBYN } from './utils.js';
import { createBooking } from './bookings.js';
import { t } from './i18n.js';
import { validateForm, setStatus, fakeSubmit } from './forms.js';

let modalEl = null;
let currentTour = null;
let currentUser = null;
let lastFocus = null;

function ensureModal() {
  if (modalEl) return modalEl;
  modalEl = document.getElementById('booking-modal');
  if (!modalEl) return null;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('is-open')) close();
  });
  modalEl.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', close);
  });

  const form = modalEl.querySelector('form');
  form?.addEventListener('submit', handleSubmit);

  return modalEl;
}

export function openBookingModal(tour, user) {
  const el = ensureModal();
  if (!el) return;
  currentTour = tour;
  currentUser = user;
  lastFocus = document.activeElement;

  const tourLabel = el.querySelector('#modal-tour');
  if (tourLabel) tourLabel.textContent = `${tour.title} — от ${formatBYN(tour.price)}`;

  const nameInput = el.querySelector('input[name="name"]');
  if (nameInput && user?.name) nameInput.value = user.name;
  const emailInput = el.querySelector('input[name="email"]');
  if (emailInput && user?.email) emailInput.value = user.email;

  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  setTimeout(() => nameInput?.focus(), 120);
  trapFocus(el);
}

export function close() {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  const form = modalEl.querySelector('form');
  if (form) {
    form.reset();
    setStatus(form, '');
  }
  lastFocus?.focus();
}

function trapFocus(el) {
  const focusables = el.querySelectorAll('button, input, textarea, select, a[href]');
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  el.addEventListener('keydown', function handler(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

async function handleSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  if (!validateForm(form)) {
    setStatus(form, t('auth.error.fillAll'), true);
    return;
  }
  if (!currentTour || !currentUser) return;

  const data = Object.fromEntries(new FormData(form));

  const btn = form.querySelector('button[type="submit"]');
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> ${t('form.sending') || 'Отправляем…'}`;
  setStatus(form, '');

  await new Promise(r => setTimeout(r, 1200));

  createBooking({ userId: currentUser.id, tour: currentTour });

  btn.innerHTML = original;
  btn.disabled = false;
  setStatus(form, t('booking.success'));

  setTimeout(close, 2200);
}
