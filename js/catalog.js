import { $, $$ } from './utils.js';
import { TOURS } from './data.js';
import { tourCard } from './templates.js';
import { reduceMotion } from './utils.js';

const state = {
  search: '',
  type: 'all',
  budget: 'all',
  sort: 'popular'
};

export function initCatalog() {
  const search = $('#filters-search');
  const budget = $('#filters-budget');
  const sort   = $('#filters-sort');

  search?.addEventListener('input', (e) => {
    state.search = e.target.value;
    apply();
  });
  budget?.addEventListener('change', (e) => {
    state.budget = e.target.value;
    apply();
  });
  sort?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    apply();
  });

  $$('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      $$('.chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.type = chip.dataset.type;
      apply();
    });
  });

  apply();
}

export function setSearch(value) {
  state.search = value;
  const input = $('#filters-search');
  if (input) input.value = value;
  apply();
}

export function apply() {
  const q = state.search.trim().toLowerCase();

  let list = TOURS.filter(tour => {
    if (q) {
      const hay = `${tour.country} ${tour.city} ${tour.title}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (state.type !== 'all' && tour.type !== state.type) return false;
    if (state.budget !== 'all') {
      const [minStr, maxStr] = state.budget.split('-');
      const min = Number(minStr);
      const max = maxStr === 'Infinity' || state.budget === '5000+' ? Infinity : Number(maxStr);
      if (tour.price < min) return false;
      if (Number.isFinite(max) && tour.price > max) return false;
    }
    return true;
  });

  const sorters = {
    'popular':    (a, b) => b.reviews - a.reviews,
    'price-asc':  (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'rating':     (a, b) => b.rating - a.rating
  };
  list.sort(sorters[state.sort] || sorters.popular);

  const grid  = $('#catalog-grid');
  const empty = $('#catalog-empty');
  const count = $('#catalog-count');
  if (!grid) return;

  grid.innerHTML = list.map(tourCard).join('');
  if (empty) empty.hidden = list.length !== 0;
  if (count) count.textContent = list.length
    ? `Найдено туров: ${list.length}`
    : 'Ничего не найдено';

  if (!reduceMotion) {
    $$('.tour', grid).forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(16px)';
      requestAnimationFrame(() => {
        card.style.transition = 'opacity .4s ease, transform .4s ease';
        card.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
    });
  }
}
