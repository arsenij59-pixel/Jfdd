import { $, $$, reduceMotion } from './utils.js';
import { getCurrentUser } from './auth.js';
import { t } from './i18n.js';
import { TOURS } from './data.js';
import { openBookingModal } from './booking-modal.js';

export function initStickyHeader() {
  const header = $('#header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

export function initMobileMenu() {
  const burger = $('#burger');
  const nav = $('#nav');
  if (!burger || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });
  $$('#nav a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1000) close();
  });
}

export function initReveal() {
  const items = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach((el, i) => {
    el.style.setProperty('--delay', `${Math.min(i * 60, 300)}ms`);
    io.observe(el);
  });
}

export function initCountdown() {
  const el = $('#countdown');
  if (!el) return;
  const h = el.querySelector('[data-unit="h"]');
  const m = el.querySelector('[data-unit="m"]');
  const s = el.querySelector('[data-unit="s"]');
  if (!h || !m || !s) return;

  const tick = () => {
    const now = new Date();
    const end = new Date(now);
    end.setHours(23, 59, 59, 999);
    const diff = Math.max(0, end - now);
    h.textContent = String(Math.floor(diff / 3_600_000)).padStart(2, '0');
    m.textContent = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, '0');
    s.textContent = String(Math.floor((diff % 60_000) / 1000)).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}

export function updateAuthUI() {
  const link = $('#header-account');
  if (!link) return;
  const user = getCurrentUser();
  const label = link.querySelector('span');
  if (user) {
    label.textContent = user.name.split(' ')[0] || user.name;
    link.setAttribute('aria-label', `${t('cabinet.eyebrow') || 'Кабинет'}: ${user.name}`);
  } else {
    label.textContent = t('header.login');
  }
}

/** Делегирование клика по "Забронировать" */
export function initBookingDelegation() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book]');
    if (!btn) return;
    e.preventDefault();

    const user = getCurrentUser();
    if (!user) {
      const redirect = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `account.html?redirect=${redirect}`;
      return;
    }

    const tourId = btn.dataset.book;
    const tour = TOURS.find(t => t.id === tourId);
    if (!tour) return;
    openBookingModal(tour, user);
  });
}
