/*
  Переключатель отзывов.

  Что делает файл:
  - находит все карточки .review и стрелки .review-arrow;
  - по клику на стрелку показывает следующий/предыдущий отзыв;
  - помечает активную карточку классом is-current (подсветка в CSS);
  - при необходимости плавно прокручивает страницу к выбранному отзыву;
  - отключает плавную прокрутку, если пользователь попросил
    уменьшить анимацию в настройках системы.

  Если на странице нет отзывов или стрелок, скрипт просто ничего не делает.
*/
(function () {
  "use strict";

  // Карточки отзывов и кнопки-стрелки, приведённые к массивам.
  var reviews = Array.prototype.slice.call(document.querySelectorAll(".review"));
  var arrows = Array.prototype.slice.call(document.querySelectorAll(".review-arrow"));

  if (!reviews.length || !arrows.length) {
    return;
  }

  // Индекс отзыва, который сейчас считается активным.
  var current = 0;

  /**
   * Показать отзыв по индексу. Индекс «зациклен»:
   * после последнего отзыва идёт первый и наоборот.
   */
  function showReview(index) {
    current = (index + reviews.length) % reviews.length;

    reviews.forEach(function (review, i) {
      review.classList.toggle("is-current", i === current);
    });

    // На последнем (третьем) отзыве прячем картинку мастера,
    // чтобы она не перекрывала длинный текст.
    var reviewsSection = document.querySelector(".reviews");

    if (reviewsSection) {
      reviewsSection.classList.toggle(
        "is-last-review",
        current === reviews.length - 1
      );
    }

    // Если выбранный отзыв вне экрана — аккуратно подкручиваем страницу к нему.
    // window.scrollTo двигает только страницу по вертикали и не сдвигает
    // секцию отзывов по горизонтали, как это делал scrollIntoView.
    var target = reviews[current];
    var rect = target.getBoundingClientRect();

    if (rect.top < 70 || rect.bottom > window.innerHeight - 20) {
      var targetTop = window.scrollY + rect.top - (window.innerHeight - rect.height) / 2;
      window.scrollTo({ top: Math.max(0, targetTop) });
    }
  }

  // Каждая стрелка несёт направление в data-dir: -1 назад, 1 вперёд.
  arrows.forEach(function (arrow) {
    arrow.addEventListener("click", function () {
      var direction = Number(arrow.getAttribute("data-dir")) || 1;
      showReview(current + direction);
    });
  });

  // Уважаем настройку «уменьшить движение»: отключаем плавный скролл.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.scrollBehavior = "auto";
  }
})();
