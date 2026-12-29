/**
 * Анимация открытия/закрытия попапа контактной формы
 * с использованием window.requestAnimationFrame().
 * Учитывается положение нажатой кнопки на экране.
 */
(function () {
  'use strict';

  const popup = document.getElementById('popup');
  const content = document.getElementById('popupContent');
  const openBtns = [
    document.getElementById('openPopupBtn'),
    document.getElementById('openPopupBtnMobile')
  ];

  let rafId = null;
  let isOpen = false;

  const DURATION = 350; // мс

  /**
   * Плавная интерполяция (ease-out cubic).
   */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /**
   * Анимация открытия: масштаб от 0.8 до 1, прозрачность 0 → 1.
   * Плюс смещение от точки клика (для «материализации» из кнопки).
   */
  function animateOpen(fromX, fromY) {
    cancelAnimationFrame(rafId);
    const start = performance.now();

    // Начальное смещение относительно центра экрана
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const offsetX = fromX ? (fromX - centerX) * 0.3 : 0;
    const offsetY = fromY ? (fromY - centerY) * 0.3 : 0;

    function step(now) {
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = easeOutCubic(t);

      // Интерполяция
      content.style.transform =
        `translate(${offsetX * (1 - eased)}px, ${offsetY * (1 - eased)}px) ` +
        `scale(${0.8 + 0.2 * eased})`;
      content.style.opacity = eased;

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        content.style.transform = 'translate(0,0) scale(1)';
        content.style.opacity = 1;
      }
    }

    rafId = requestAnimationFrame(step);
  }

  /**
   * Анимация закрытия: scale 1 → 0.8, opacity 1 → 0.
   */
  function animateClose(callback) {
    cancelAnimationFrame(rafId);
    const start = performance.now();
    const startOpacity = parseFloat(getComputedStyle(content).opacity) || 1;

    function step(now) {
      const elapsed = now - start;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = easeOutCubic(t);

      content.style.transform = `scale(${1 - 0.2 * eased})`;
      content.style.opacity = startOpacity * (1 - eased);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else if (callback) {
        callback();
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function open(event) {
    if (isOpen || !popup) return;
    isOpen = true;

    const rect = event && event.currentTarget
      ? event.currentTarget.getBoundingClientRect()
      : null;
    const fromX = rect ? rect.left + rect.width / 2 : null;
    const fromY = rect ? rect.top + rect.height / 2 : null;

    popup.hidden = false;
    // Форсируем reflow, чтобы transition overlay сработал
    void popup.offsetWidth;
    popup.classList.add('is-open');

    // Предустановка начального состояния
    content.style.transform = 'scale(0.8)';
    content.style.opacity = '0';

    // Запускаем rAF-анимацию
    animateOpen(fromX, fromY);

    // Фокус на первый input для доступности
    const firstInput = content.querySelector('input');
    if (firstInput) setTimeout(function () { firstInput.focus(); }, DURATION);
  }

  function close() {
    if (!isOpen || !popup) return;
    isOpen = false;

    animateClose(function () {
      popup.hidden = true;
      popup.classList.remove('is-open');
      content.style.transform = '';
      content.style.opacity = '';
    });
  }

  // Обработчики
  openBtns.forEach(function (btn) {
    if (btn) btn.addEventListener('click', open);
  });

  if (popup) {
    popup.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close')) close();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });

  window.Popup = { open: open, close: close };
})();
