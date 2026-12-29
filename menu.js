/**
 * Меню сайта и мобильное меню.
 * Десктоп: выпадающее по наведению (CSS-transition в style.css).
 * Мобильное: анимация открытия/закрытия через CSS-transition (.is-open).
 */
(function () {
  'use strict';

  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function open() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-open');
    if (burger) {
      burger.classList.add('is-active');
      burger.setAttribute('aria-expanded', 'true');
    }
  }

  function close() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    if (burger) {
      burger.classList.remove('is-active');
      burger.setAttribute('aria-expanded', 'false');
    }
  }

  function toggle() {
    if (mobileMenu && mobileMenu.classList.contains('is-open')) close();
    else open();
  }

  if (burger) {
    burger.addEventListener('click', toggle);
  }

  // Закрытие при клике вне меню
  document.addEventListener('click', function (e) {
    if (!mobileMenu || !burger) return;
    if (mobileMenu.classList.contains('is-open') &&
        !mobileMenu.contains(e.target) &&
        !burger.contains(e.target)) {
      close();
    }
  });

  // Закрытие по Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  // Экспорт для роутера
  window.Menu = { open: open, close: close, toggle: toggle };
})();
