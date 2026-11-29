import { formatBYN, esc } from './utils.js';

export function tourCard(tour) {
  const oldHtml = tour.oldPrice ? `<s>${formatBYN(tour.oldPrice)}</s>` : '';
  const badge = tour.tag ? `<span class="tour__badge">${esc(tour.tag)}</span>` : '';
  const url = `tour.html?tour=${encodeURIComponent(tour.id)}`;

  return `
    <article class="tour" data-tour-id="${esc(tour.id)}">
      <a class="tour__media" href="${url}" aria-label="${esc(tour.title)}">
        ${badge}
        <img src="${esc(tour.image)}" alt="${esc(tour.title)} — ${esc(tour.country)}" loading="lazy" decoding="async">
      </a>
      <div class="tour__body">
        <div class="tour__meta">
          <span class="tour__country">${esc(tour.country)}</span>
          <span class="tour__rating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 6.8L12 17.7 5.8 21l1.4-6.8L2 9.4l7-.9L12 2z"/>
            </svg>
            ${tour.rating.toFixed(1)}
          </span>
        </div>
        <h3 class="tour__title"><a href="${url}">${esc(tour.title)}</a></h3>
        <p class="tour__dates">${esc(tour.dates)} · ${tour.days} дн. · ${esc(tour.type)}</p>
        <div class="tour__footer">
          <div>
            <div class="tour__price-label">цена от</div>
            <div class="tour__price">${oldHtml}${formatBYN(tour.price)}</div>
          </div>
          <button type="button" class="btn btn--primary tour__btn" data-book="${esc(tour.id)}">
            Забронировать
          </button>
        </div>
      </div>
    </article>
  `;
}

export function reviewCard(r) {
  const stars = Array.from({ length: r.rating }, () =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 6.8L12 17.7 5.8 21l1.4-6.8L2 9.4l7-.9L12 2z"/>
    </svg>`).join('');

  return `
    <article class="review" data-reveal>
      <div class="review__stars" aria-label="Оценка ${r.rating} из 5">${stars}</div>
      <p class="review__text">«${esc(r.text)}»</p>
      <div class="review__author">
        <img class="review__avatar" src="${esc(r.avatar)}" alt="" loading="lazy" decoding="async">
        <div>
          <div class="review__name">${esc(r.name)}</div>
          <div class="review__tour">${esc(r.tour)}</div>
        </div>
      </div>
    </article>
  `;
}

export function postCard(p) {
  return `
    <article class="post" data-reveal>
      <div class="post__media">
        <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
      </div>
      <div class="post__body">
        <span class="post__tag">${esc(p.tag)}</span>
        <h3 class="post__title">${esc(p.title)}</h3>
        <p class="post__excerpt">${esc(p.excerpt)}</p>
        <a href="#" class="post__link">Читать →</a>
      </div>
    </article>
  `;
}
