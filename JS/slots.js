/* запись на маникюр: проверка полей и модальное окно Bootstrap */
(function () {
  "use strict";

  const form = document.getElementById("booking-form");
  const nameInput = document.getElementById("client-name");
  const phoneInput = document.getElementById("client-phone");
  const errorBox = document.getElementById("booking-error");
  const modalElement = document.getElementById("bookingModal");


  /* проверка наличия обязательных элементов страницы, чтобы скрипт не выполнялся с ошибками, если чего-то не хватает */
  if (!form || !nameInput || !phoneInput || !errorBox || !modalElement || !window.bootstrap) {
    return;
  }

  const modal = new bootstrap.Modal(modalElement);
  const summaryBox = document.getElementById("bookingSummary");
  const successBox = document.getElementById("bookingSuccess");
  const confirmButton = document.getElementById("confirmBooking");
  const backButton = document.getElementById("bookingBack");
  const total = modalElement.querySelector(".slots-modal__total");
  const summaryServices = document.getElementById("summary-services");
  const summaryLength = document.getElementById("summary-length");
  const summaryDate = document.getElementById("summary-date");
  const summaryName = document.getElementById("summary-name");
  const summaryPhone = document.getElementById("summary-phone");

  const serviceInputs = Array.from(document.querySelectorAll('input[name="service"]'));
  const lengthInputs = Array.from(document.querySelectorAll('input[name="length"]'));
  const dateInputs = Array.from(document.querySelectorAll('input[name="date"]'));

  function selectedNames(inputs) {
    return inputs
      .filter(function (input) {
        return input.checked;
      })
      .map(function (input) {
        const service = input.closest(".slots-service");
        const name = service && service.querySelector(".slots-service__name");
        return name ? name.textContent.trim() : input.value;
      });
  }

  function formatDate(value) {
    const date = new Date(value + "T00:00:00");
    if (Number.isNaN(date.getTime())) {
      return "—";
    }
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function clearError() {
    errorBox.hidden = true;
    errorBox.textContent = "";
    nameInput.classList.remove("is-invalid");
    phoneInput.classList.remove("is-invalid");
    nameInput.removeAttribute("aria-invalid");
    phoneInput.removeAttribute("aria-invalid");
  }

  function showError(message, field) {
    errorBox.textContent = message;
    errorBox.hidden = false;

    if (field === nameInput || field === phoneInput) {
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
      field.focus();
      return;
    }

    if (field) {
      field.focus({ preventScroll: true });
      field.closest(".slots-panel").scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    const services = selectedNames(serviceInputs);
    const lengths = selectedNames(lengthInputs);
    const selectedDate = dateInputs.find(function (input) {
      return input.checked;
    });
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (services.length === 0) {
      showError("Выберите хотя бы одну услугу", serviceInputs[0]);
      return;
    }

    if (name.length < 2) {
      showError("Укажите имя — минимум 2 символа", nameInput);
      return;
    }

    if (!/^[\d\s()+-]+$/.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 11) {
      showError("Укажите корректный номер телефона", phoneInput);
      return;
    }

    summaryServices.textContent = services.join(", ");
    summaryLength.textContent = lengths.length ? lengths.join(", ") : "—";
    summaryDate.textContent = selectedDate ? formatDate(selectedDate.value) : "—";
    summaryName.textContent = name;
    summaryPhone.textContent = phone;

    modal.show();
  });

  [nameInput, phoneInput].forEach(function (input) {
    input.addEventListener("input", function () {
      if (!errorBox.hidden) {
        clearError();
      }
    });
  });

  serviceInputs.forEach(function (input) {
    input.addEventListener("change", function () {
      if (!errorBox.hidden) {
        clearError();
      }
    });
  });

  modalElement.addEventListener("show.bs.modal", function () {
    summaryBox.hidden = false;
    total.hidden = false;
    successBox.hidden = true;
    confirmButton.hidden = false;
    backButton.textContent = "Изменить";
  });

  confirmButton.addEventListener("click", function () {
    summaryBox.hidden = true;
    total.hidden = true;
    successBox.hidden = false;
    confirmButton.hidden = true;
    backButton.textContent = "Закрыть";
    backButton.focus();
  });
})();
