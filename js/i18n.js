import { storage } from './utils.js';

const LANG_KEY = 'meridian_lang';

export const TRANSLATIONS = {
  ru: {
    'nav.destinations': 'Направления', 'nav.hot': 'Горячие туры',
    'nav.about': 'О нас', 'nav.reviews': 'Отзывы', 'nav.blog': 'Блог', 'nav.contact': 'Контакты',
    'header.login': 'Войти', 'header.pick': 'Подобрать тур',

    'hero.eyebrow': 'Туристическое агентство · Минск',
    'hero.line1': 'Путешествия,', 'hero.line2': 'которые остаются', 'hero.line3': 'с вами',
    'hero.subtitle': 'Подберём тур под ваш бюджет и настроение. Цены — в белорусских рублях, без скрытых доплат.',
    'search.where': 'Куда', 'search.when': 'Когда', 'search.guests': 'Туристы',
    'search.g2a': '2 взрослых', 'search.g1a': '1 взрослый',
    'search.g2a1c': '2 + 1 ребёнок', 'search.g2a2c': '2 + 2 ребёнка', 'search.g5': 'Группа 5+',
    'search.submit': 'Найти тур',
    'trust.years': '12 лет', 'trust.yearsLabel': 'на рынке',
    'trust.clients': '25 000+', 'trust.clientsLabel': 'клиентов',
    'trust.license': 'Лицензия', 'trust.licenseLabel': 'Минтуризма',

    'popular.eyebrow': 'Направления', 'popular.title': 'Куда едут чаще всего', 'popular.all': 'Все туры',
    'hot.eyebrow': 'Специально для вас', 'hot.title': 'Горячие предложения', 'hot.timerLabel': 'До конца акции',
    'catalog.eyebrow': 'Каталог', 'catalog.title': 'Все туры', 'catalog.empty': 'Ничего не нашлось. Попробуйте изменить фильтры.',

    'filters.searchLabel': 'Поиск', 'filters.searchPlaceholder': 'Страна или город…',
    'filters.budget': 'Бюджет, BYN', 'filters.budgetAll': 'Любой',
    'filters.budget1': 'до 1 000,00 BYN', 'filters.budget2': '1 000,00 – 2 500,00 BYN',
    'filters.budget3': '2 500,00 – 5 000,00 BYN', 'filters.budget4': 'от 5 000,00 BYN',
    'filters.sort': 'Сортировка', 'filters.sortPopular': 'По популярности',
    'filters.sortCheap': 'Сначала дешевле', 'filters.sortExp': 'Сначала дороже', 'filters.sortRating': 'По рейтингу',
    'chips.all': 'Все', 'chips.beach': 'Пляжный', 'chips.family': 'Семейный',
    'chips.city': 'Городской', 'chips.active': 'Активный', 'chips.premium': 'Премиум',

    'about.eyebrow': 'Почему мы', 'about.title': 'Надёжность, которую видно',
    'features.f1.t': 'Лицензия и гарантии', 'features.f1.d': 'Работаем по лицензии Минтуризма. Все документы — официально.',
    'features.f2.t': 'Поддержка 24/7', 'features.f2.d': 'На связи в пути: поможем с отелем и любым вопросом.',
    'features.f3.t': 'Цены в BYN', 'features.f3.d': 'Все цены — в белорусских рублях, без скрытых комиссий.',
    'features.f4.t': 'Проверенные отели', 'features.f4.d': 'Лично отбираем отели и партнёров — только проверенное.',

    'reviews.eyebrow': 'Отзывы', 'reviews.title': 'Что говорят клиенты',
    'blog.eyebrow': 'Гид', 'blog.title': 'Читайте перед поездкой',
    'faq.eyebrow': 'Вопросы и ответы', 'faq.title': 'Частые вопросы',
    'contact.eyebrow': 'Контакты', 'contact.title': 'Обсудим вашу поездку?',
    'contact.lead': 'Оставьте заявку — перезвоним в течение 15 минут.',
    'contact.address': 'Адрес', 'contact.phone': 'Телефон', 'contact.email': 'Email', 'contact.messengers': 'Мессенджеры',
    'contact.formTitle': 'Заявка на подбор тура',
    'form.name': 'Имя', 'form.phone': 'Телефон', 'form.email': 'Email', 'form.comment': 'Комментарий', 'form.submit': 'Отправить заявку',

    'footer.about': 'Туры из Минска с 2013 года. Цены в BYN, поддержка 24/7.',
    'footer.company': 'Компания', 'footer.tours': 'Туры', 'footer.legal': 'Правовое',
    'footer.account': 'Личный кабинет', 'footer.terms': 'Условия бронирования',
    'footer.refund': 'Оплата и возврат', 'footer.privacy': 'Политика конфиденциальности',
    'footer.copy': '© 2026 Меридиан. Все цены указаны в BYN.',

    'crumbs.home': 'Главная', 'crumbs.tours': 'Туры',
    'tour.description': 'Описание', 'tour.highlights': 'Что вас ждёт', 'tour.included': 'Что включено',
    'tour.priceFrom': 'Цена от', 'tour.book': 'Забронировать', 'tour.consult': 'Получить консультацию',
    'tour.info1': '✓ Бесплатная отмена за 14 дней', 'tour.info2': '✓ Поддержка 24/7', 'tour.info3': '✓ Оплата в BYN',
    'related.eyebrow': 'Ещё идеи', 'related.title': 'Похожие туры',
    'booking.title': 'Бронирование тура', 'booking.submit': 'Забронировать',

    'auth.title': 'Личный кабинет', 'auth.lead': 'Войдите, чтобы бронировать туры и следить за заявками.',
    'auth.tabLogin': 'Вход', 'auth.tabRegister': 'Регистрация',
    'auth.name': 'Имя', 'auth.email': 'Email', 'auth.password': 'Пароль', 'auth.password2': 'Повторите пароль',
    'auth.submitLogin': 'Войти', 'auth.submitRegister': 'Зарегистрироваться',
    'auth.error.invalid': 'Неверный email или пароль',
    'auth.error.emailTaken': 'Этот email уже зарегистрирован',
    'auth.error.shortPassword': 'Пароль должен быть не короче 6 символов',
    'auth.error.mismatch': 'Пароли не совпадают',
    'auth.error.fillAll': 'Заполните обязательные поля.',

    'cabinet.eyebrow': 'Личный кабинет', 'cabinet.hello': 'Привет,', 'cabinet.logout': 'Выйти',
    'cabinet.tabBookings': 'Мои бронирования', 'cabinet.tabProfile': 'Профиль',
    'cabinet.noBookings': 'Пока нет бронирований.', 'cabinet.goTours': 'Выбрать тур',
    'profile.name': 'Имя', 'profile.email': 'Email', 'profile.registered': 'Дата регистрации',
    'booking.status.pending': 'Ожидает подтверждения', 'booking.status.cancelled': 'Отменено',
    'booking.cancel': 'Отменить', 'booking.confirmCancel': 'Отменить бронирование?',
    'booking.success': 'Заявка отправлена! Менеджер свяжется с вами в течение 15 минут.',
    'booking.created': 'Тур добавлен в личный кабинет.',
    'form.sent': 'Спасибо! Перезвоним в течение 15 минут.'
  },

  en: {
    'nav.destinations': 'Destinations', 'nav.hot': 'Hot deals',
    'nav.about': 'About', 'nav.reviews': 'Reviews', 'nav.blog': 'Blog', 'nav.contact': 'Contact',
    'header.login': 'Sign in', 'header.pick': 'Find a tour',
    'hero.eyebrow': 'Travel agency · Minsk',
    'hero.line1': 'Journeys that', 'hero.line2': 'stay with you', 'hero.line3': 'forever',
    'hero.subtitle': 'We find a tour for your budget and mood. All prices in BYN, no hidden fees.',
    'search.where': 'Where', 'search.when': 'When', 'search.guests': 'Guests',
    'search.g2a': '2 adults', 'search.g1a': '1 adult',
    'search.g2a1c': '2 + 1 child', 'search.g2a2c': '2 + 2 children', 'search.g5': 'Group 5+',
    'search.submit': 'Search',
    'trust.years': '12 years', 'trust.yearsLabel': 'in business',
    'trust.clients': '25,000+', 'trust.clientsLabel': 'happy clients',
    'trust.license': 'License', 'trust.licenseLabel': 'of the Ministry of Tourism',

    'popular.eyebrow': 'Destinations', 'popular.title': 'Most popular', 'popular.all': 'All tours',
    'hot.eyebrow': 'Just for you', 'hot.title': 'Hot deals', 'hot.timerLabel': 'Ends in',
    'catalog.eyebrow': 'Catalog', 'catalog.title': 'All tours', 'catalog.empty': 'Nothing found. Try changing filters.',
    'filters.searchLabel': 'Search', 'filters.searchPlaceholder': 'Country or city…',
    'filters.budget': 'Budget, BYN', 'filters.budgetAll': 'Any',
    'filters.budget1': 'up to 1 000,00 BYN', 'filters.budget2': '1 000,00 – 2 500,00 BYN',
    'filters.budget3': '2 500,00 – 5 000,00 BYN', 'filters.budget4': 'from 5 000,00 BYN',
    'filters.sort': 'Sort', 'filters.sortPopular': 'Popularity',
    'filters.sortCheap': 'Price: low to high', 'filters.sortExp': 'Price: high to low', 'filters.sortRating': 'Rating',
    'chips.all': 'All', 'chips.beach': 'Beach', 'chips.family': 'Family',
    'chips.city': 'City', 'chips.active': 'Active', 'chips.premium': 'Premium',

    'about.eyebrow': 'Why us', 'about.title': 'Trust you can see',
    'features.f1.t': 'License & guarantees', 'features.f1.d': 'Licensed by the Ministry of Tourism. All documents official.',
    'features.f2.t': '24/7 support', 'features.f2.d': 'We help with hotels, flights and anything in between.',
    'features.f3.t': 'Prices in BYN', 'features.f3.d': 'All prices in Belarusian rubles, no hidden fees.',
    'features.f4.t': 'Verified hotels', 'features.f4.d': 'We personally select hotels and partners.',

    'reviews.eyebrow': 'Reviews', 'reviews.title': 'What clients say',
    'blog.eyebrow': 'Guide', 'blog.title': 'Read before you go',
    'faq.eyebrow': 'Q&A', 'faq.title': 'Frequently asked',
    'contact.eyebrow': 'Contacts', 'contact.title': 'Let’s plan your trip?',
    'contact.lead': 'Leave a request — we will call back within 15 minutes.',
    'contact.address': 'Address', 'contact.phone': 'Phone', 'contact.email': 'Email', 'contact.messengers': 'Messengers',
    'contact.formTitle': 'Tour request',
    'form.name': 'Name', 'form.phone': 'Phone', 'form.email': 'Email', 'form.comment': 'Comment', 'form.submit': 'Send request',

    'footer.about': 'Tours from Minsk since 2013. Prices in BYN, 24/7 support.',
    'footer.company': 'Company', 'footer.tours': 'Tours', 'footer.legal': 'Legal',
    'footer.account': 'Account', 'footer.terms': 'Booking terms',
    'footer.refund': 'Payment & refund', 'footer.privacy': 'Privacy policy',
    'footer.copy': '© 2026 Meridian. All prices in BYN.',

    'crumbs.home': 'Home', 'crumbs.tours': 'Tours',
    'tour.description': 'Description', 'tour.highlights': 'Highlights', 'tour.included': 'What’s included',
    'tour.priceFrom': 'Price from', 'tour.book': 'Book now', 'tour.consult': 'Get consultation',
    'tour.info1': '✓ Free cancellation 14 days', 'tour.info2': '✓ 24/7 support', 'tour.info3': '✓ Payment in BYN',
    'related.eyebrow': 'More ideas', 'related.title': 'Similar tours',
    'booking.title': 'Book a tour', 'booking.submit': 'Book',

    'auth.title': 'My account', 'auth.lead': 'Sign in to book tours and track requests.',
    'auth.tabLogin': 'Sign in', 'auth.tabRegister': 'Sign up',
    'auth.name': 'Name', 'auth.email': 'Email', 'auth.password': 'Password', 'auth.password2': 'Confirm password',
    'auth.submitLogin': 'Sign in', 'auth.submitRegister': 'Create account',
    'auth.error.invalid': 'Invalid email or password',
    'auth.error.emailTaken': 'This email is already registered',
    'auth.error.shortPassword': 'Password must be at least 6 characters',
    'auth.error.mismatch': 'Passwords do not match',
    'auth.error.fillAll': 'Fill in required fields.',

    'cabinet.eyebrow': 'My account', 'cabinet.hello': 'Hi,', 'cabinet.logout': 'Sign out',
    'cabinet.tabBookings': 'My bookings', 'cabinet.tabProfile': 'Profile',
    'cabinet.noBookings': 'No bookings yet.', 'cabinet.goTours': 'Choose a tour',
    'profile.name': 'Name', 'profile.email': 'Email', 'profile.registered': 'Registered',
    'booking.status.pending': 'Pending confirmation', 'booking.status.cancelled': 'Cancelled',
    'booking.cancel': 'Cancel', 'booking.confirmCancel': 'Cancel this booking?',
    'booking.success': 'Request sent! We will contact you within 15 minutes.',
    'booking.created': 'Tour added to your account.',
    'form.sent': 'Thanks! We will call you back within 15 minutes.'
  },

  be: {
    'nav.destinations': 'Напрамкі', 'nav.hot': 'Гарачыя туры',
    'nav.about': 'Пра нас', 'nav.reviews': 'Водгукі', 'nav.blog': 'Блог', 'nav.contact': 'Кантакты',
    'header.login': 'Увайсці', 'header.pick': 'Падабраць тур',
    'hero.eyebrow': 'Турыстычная агенцыя · Мінск',
    'hero.line1': 'Падарожжы,', 'hero.line2': 'якія застаюцца', 'hero.line3': 'з вамі',
    'hero.subtitle': 'Падбяром тур пад ваш бюджэт і настрой. Цэны — у беларускіх рублях, без схаваных даплат.',
    'search.where': 'Куды', 'search.when': 'Калі', 'search.guests': 'Турысты',
    'search.g2a': '2 дарослых', 'search.g1a': '1 дарослы',
    'search.g2a1c': '2 + 1 дзіця', 'search.g2a2c': '2 + 2 дзяцей', 'search.g5': 'Група 5+',
    'search.submit': 'Знайсці тур',
    'trust.years': '12 гадоў', 'trust.yearsLabel': 'на рынку',
    'trust.clients': '25 000+', 'trust.clientsLabel': 'кліентаў',
    'trust.license': 'Ліцэнзія', 'trust.licenseLabel': 'Мінтурызму',

    'popular.eyebrow': 'Напрамкі', 'popular.title': 'Куды ездзяць часцей за ўсё', 'popular.all': 'Усе туры',
    'hot.eyebrow': 'Спецыяльна для вас', 'hot.title': 'Гарачыя прапановы', 'hot.timerLabel': 'Да канца акцыі',
    'catalog.eyebrow': 'Каталог', 'catalog.title': 'Усе туры', 'catalog.empty': 'Нічога не знойдзена. Паспрабуйце змяніць фільтры.',
    'filters.searchLabel': 'Пошук', 'filters.searchPlaceholder': 'Краіна або горад…',
    'filters.budget': 'Бюджэт, BYN', 'filters.budgetAll': 'Любы',
    'filters.budget1': 'да 1 000,00 BYN', 'filters.budget2': '1 000,00 – 2 500,00 BYN',
    'filters.budget3': '2 500,00 – 5 000,00 BYN', 'filters.budget4': 'ад 5 000,00 BYN',
    'filters.sort': 'Сартаванне', 'filters.sortPopular': 'Па папулярнасці',
    'filters.sortCheap': 'Спачатку танней', 'filters.sortExp': 'Спачатку даражэй', 'filters.sortRating': 'Па рэйтынгу',
    'chips.all': 'Усе', 'chips.beach': 'Пляжны', 'chips.family': 'Сямейны',
    'chips.city': 'Гарадскі', 'chips.active': 'Актыўны', 'chips.premium': 'Прэміум',

    'about.eyebrow': 'Чаму мы', 'about.title': 'Надзейнасць, якую відаць',
    'features.f1.t': 'Ліцэнзія і гарантыі', 'features.f1.d': 'Працуем па ліцэнзіі Мінтурызму. Усе дакументы — афіцыйна.',
    'features.f2.t': 'Падтрымка 24/7', 'features.f2.d': 'На сувязі ў шляху: дапаможам з гатэлем і любым пытаннем.',
    'features.f3.t': 'Цэны ў BYN', 'features.f3.d': 'Усе цэны — у беларускіх рублях, без схаваных камісій.',
    'features.f4.t': 'Правераныя гатэлі', 'features.f4.d': 'Асабіста адбіраем гатэлі і партнёраў.',

    'reviews.eyebrow': 'Водгукі', 'reviews.title': 'Што кажуць кліенты',
    'blog.eyebrow': 'Гід', 'blog.title': 'Чытайце перад паездкай',
    'faq.eyebrow': 'Пытанні і адказы', 'faq.title': 'Частыя пытанні',
    'contact.eyebrow': 'Кантакты', 'contact.title': 'Абмяркуем вашу паездку?',
    'contact.lead': 'Пакіньце заяўку — перазвонім на працягу 15 хвілін.',
    'contact.address': 'Адрас', 'contact.phone': 'Тэлефон', 'contact.email': 'Email', 'contact.messengers': 'Мэсэнджары',
    'contact.formTitle': 'Заяўка на падбор тура',
    'form.name': 'Імя', 'form.phone': 'Тэлефон', 'form.email': 'Email', 'form.comment': 'Каментар', 'form.submit': 'Адправіць заяўку',

    'footer.about': 'Туры з Мінска з 2013 года. Цэны ў BYN, падтрымка 24/7.',
    'footer.company': 'Кампанія', 'footer.tours': 'Туры', 'footer.legal': 'Прававое',
    'footer.account': 'Асабісты кабінет', 'footer.terms': 'Умовы браніравання',
    'footer.refund': 'Аплата і вяртанне', 'footer.privacy': 'Палітыка прыватнасці',
    'footer.copy': '© 2026 Мерыдыян. Усе цэны ў BYN.',

    'crumbs.home': 'Галоўная', 'crumbs.tours': 'Туры',
    'tour.description': 'Апісанне', 'tour.highlights': 'Што вас чакае', 'tour.included': 'Што ўключана',
    'tour.priceFrom': 'Цана ад', 'tour.book': 'Забраніраваць', 'tour.consult': 'Атрымаць кансультацыю',
    'tour.info1': '✓ Бясплатная адмена за 14 дзён', 'tour.info2': '✓ Падтрымка 24/7', 'tour.info3': '✓ Аплата ў BYN',
    'related.eyebrow': 'Яшчэ ідэі', 'related.title': 'Падобныя туры',
    'booking.title': 'Браніраванне тура', 'booking.submit': 'Забраніраваць',

    'auth.title': 'Асабісты кабінет', 'auth.lead': 'Увайдзіце, каб браніраваць туры і сачыць за заяўкамі.',
    'auth.tabLogin': 'Уваход', 'auth.tabRegister': 'Рэгістрацыя',
    'auth.name': 'Імя', 'auth.email': 'Email', 'auth.password': 'Пароль', 'auth.password2': 'Паўтарыце пароль',
    'auth.submitLogin': 'Увайсці', 'auth.submitRegister': 'Зарэгістравацца',
    'auth.error.invalid': 'Няправільны email або пароль',
    'auth.error.emailTaken': 'Гэты email ужо зарэгістраваны',
    'auth.error.shortPassword': 'Пароль павінен быць не карацей за 6 сімвалаў',
    'auth.error.mismatch': 'Паролі не супадаюць',
    'auth.error.fillAll': 'Запоўніце абавязковыя палі.',

    'cabinet.eyebrow': 'Асабісты кабінет', 'cabinet.hello': 'Прывітанне,', 'cabinet.logout': 'Выйсці',
    'cabinet.tabBookings': 'Мае браніраванні', 'cabinet.tabProfile': 'Профіль',
    'cabinet.noBookings': 'Пакуль няма браніраванняў.', 'cabinet.goTours': 'Выбраць тур',
    'profile.name': 'Імя', 'profile.email': 'Email', 'profile.registered': 'Дата рэгістрацыі',
    'booking.status.pending': 'Чакае пацверджання', 'booking.status.cancelled': 'Адменена',
    'booking.cancel': 'Адмяніць', 'booking.confirmCancel': 'Адмяніць браніраванне?',
    'booking.success': 'Заяўка адпраўлена! Менеджар звяжацца з вамі на працягу 15 хвілін.',
    'booking.created': 'Тур дададзены ў ваш кабінет.',
    'form.sent': 'Дзякуй! Перазвонім на працягу 15 хвілін.'
  }
};

export function getLang() {
  const stored = storage.get(LANG_KEY);
  if (stored && TRANSLATIONS[stored]) return stored;
  return 'ru';
}

export function t(key) {
  const lang = getLang();
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.ru?.[key] ?? key;
}

export function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  storage.set(LANG_KEY, lang);
  document.documentElement.lang = lang;
  applyTranslations();
  document.dispatchEvent(new CustomEvent('lang:change', { detail: { lang } }));
}

export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (val != null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
  });
}

export function initLangSwitcher() {
  document.documentElement.lang = getLang();
  applyTranslations();

  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.langSwitch));
  });

  const update = () => {
    const cur = getLang();
    document.querySelectorAll('[data-lang-switch]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.langSwitch === cur);
    });
  };
  update();
  document.addEventListener('lang:change', update);
}
