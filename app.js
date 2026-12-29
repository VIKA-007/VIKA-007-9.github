/**
 * Реактивное состояние и роутинг.
 * Van — лёгкий реактивный фреймворк (аналог Vue/MobX).
 * В React это было бы: useState + Context/Redux, в Vue — reactive() + Vue Router.
 */
(function () {
  'use strict';

  // ---------- РЕАКТИВНОЕ СОСТОЯНИЕ (аналог Redux/MobX store) ----------
  const state = Van.state({
    popupOpen: false,
    catalog: [
      { id: 'guitar', title: 'Электрогитара Stratocaster', price: '45 900 ₽', img: 'img/guitar.png' },
      { id: 'piano', title: 'Цифровое пианино 88 клавиш', price: '89 500 ₽', img: 'img/piano.png' },
      { id: 'drums', title: 'Ударная установка Stage', price: '67 000 ₽', img: 'img/drums.png' },
      { id: 'winds', title: 'Саксофон альт', price: '120 300 ₽', img: 'img/sax.png' },
      { id: 'bass', title: 'Бас-гитара Jazz', price: '52 400 ₽', img: 'img/bass.png' },
      { id: 'violin', title: 'Скрипка 4/4', price: '34 900 ₽', img: 'img/violin.png' }
    ]
  });

  // ---------- РЕНДЕР КАТАЛОГА ----------
  const grid = document.getElementById('catalogGrid');
  if (grid) {
    const frag = document.createDocumentFragment();
    state.catalog.forEach(function (item) {
      const card = document.createElement('article');
      card.className = 'card';
      card.id = item.id;

      const img = document.createElement('img');
      img.className = 'card__img';
      img.src = item.img;
      img.alt = item.title;
      img.loading = 'lazy';

      const body = document.createElement('div');
      body.className = 'card__body';

      const title = document.createElement('h3');
      title.className = 'card__title';
      title.textContent = item.title;

      const price = document.createElement('p');
      price.className = 'card__price';
      price.textContent = item.price;

      body.appendChild(title);
      body.appendChild(price);
      card.appendChild(img);
      card.appendChild(body);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  // ---------- РОУТИНГ ЧЕРЕЗ HISTORY API ----------
  // Обрабатываем кнопку «Назад» и переходы по ссылкам без перезагрузки
  const routes = ['/', '/catalog', '/about', '/contacts'];

  function renderRoute(path) {
    // Прокрутка к соответствующей секции
    const map = {
      '/': '#header',
      '/catalog': '#catalog',
      '/about': '#about',
      '/contacts': '#contacts'
    };
    const target = document.querySelector(map[path] || '#header');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    document.title = 'МузМагазин — ' + path;
  }

  function navigate(path) {
    if (window.location.pathname !== path) {
      window.history.pushState({ path: path }, '', path);
    }
    renderRoute(path);
  }

  // Перехват кликов по внутренним ссылкам
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="/"]');
    if (!a) return;
    const path = a.getAttribute('href').split('#')[0] || '/';
    if (routes.indexOf(path) === -1) return;

    e.preventDefault();
    navigate(path);
    // Закрываем мобильное меню после перехода
    if (window.Menu && typeof window.Menu.close === 'function') {
      window.Menu.close();
    }
  });

  // Кнопка «Назад» в браузере
  window.addEventListener('popstate', function (e) {
    const path = (e.state && e.state.path) || window.location.pathname || '/';
    renderRoute(path);
  });

  // Инициализация при загрузке
  window.addEventListener('DOMContentLoaded', function () {
    window.history.replaceState({ path: window.location.pathname || '/' }, '', window.location.pathname || '/');
    renderRoute(window.location.pathname || '/');
  });

  // Экспортируем состояние для других модулей
  window.AppState = state;
  window.AppNavigate = navigate;
})();
