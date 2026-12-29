/**
 * Отправка контактной формы (нижней и в попапе) через fetch
 * без перезагрузки страницы.
 * - Валидация полей
 * - Блокировка кнопки + спиннер во время запроса
 * - Обработка ошибки с просьбой повторить
 * - Сохранение введённых значений в LocalStorage
 */
(function () {
  'use strict';

  // Endpoint сервиса форм из предыдущего задания (замените на свой)
  const FORM_ENDPOINT = 'https://formspree.io/f/your-form-id';

  const STORAGE_KEY = 'music-shop-form';

  /**
   * Восстановление сохранённых значений из LocalStorage.
   */
  function restoreValues(form) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.keys(saved).forEach(function (key) {
        const field = form.elements[key];
        if (field) field.value = saved[key];
      });
    } catch (err) {
      console.warn('LocalStorage restore failed:', err);
    }
  }

  /**
   * Сохранение значений формы в LocalStorage.
   */
  function saveValues(form) {
    try {
      const data = {};
      Array.prototype.forEach.call(form.elements, function (field) {
        if (field.name) data[field.name] = field.value;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }
  }

  /**
   * Валидация формы.
   * Возвращает массив сообщений об ошибках (пустой — всё ок).
   */
  function validate(form) {
    const errors = [];
    const name = form.elements.name;
    const email = form.elements.email;

    if (!name || name.value.trim().length < 2) {
      errors.push('Введите имя (минимум 2 символа).');
      if (name) name.classList.add('invalid');
    } else {
      name.classList.remove('invalid');
    }

    if (!email ||
