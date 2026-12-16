/* появление блоков страницы при прокрутке */
(function () {
  "use strict";

  /* скрипт пров не попр пользов откл анимацию; 
  const - создание переменной, значение которой нельзя переназначить
  reduceMotion назв переме
  window.matchMedia проверяет настройки отображения и устройства пользователя
  && — логическое «И»
  Проверяет, существует ли matchMedia, прежде чем использовать его
  "(prefers-reduced-motion: reduce)" — проверяет, включил ли пользователь в настройках устройства уменьшение анимации
  .matches — возвращает true или false, то есть совпало ли условие*/
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* если пользователь предп уменьш движение, анимация появл блоков не запускается */  
  if (reduceMotion) {
    return;
  }

  /* созд массив groups - список элементов страницы, которые должны появл при прокрутке */
  const groups = [
    /* класс заголовка,CSS-класс, задержка 0 миллисекунд */
    [".slots-title", 0],
    [".slots-panel__title", 0],
    [".slots-service", 60],
    [".slots-extension__label", 0],
    [".slots-length__title", 60],
    [".slots-data__title", 0],
    [".slots-field", 70],
    [".slots-total", 140],
    [".slots-calendar", 80],
    [".slots-cta", 0],
    [".slots-footer__brand", 0],
    [".slots-footer__tagline", 60],
    [".slots-footer__cols", 120],
    [".slots-footer__copy", 60]
  ];

  const elements = [];

  groups.forEach(function (group) {
    document.querySelectorAll(group[0]).forEach(function (element, index) {
      const delay = Math.min(index, 7) * group[1];
      element.classList.add("slots-reveal");
      element.style.setProperty("--slots-reveal-delay", delay + "ms");
      elements.push(element);
    });
  });

  function show(element) {
    element.classList.add("slots-reveal--shown");
  }

  if (!("IntersectionObserver" in window)) {
    elements.forEach(show);
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) {
        return;
      }

      show(entry.target);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -6% 0px"
  });

  elements.forEach(function (element) {
    observer.observe(element);
  });
})();
