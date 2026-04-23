'use strict';

import '../scss/style.scss';

// ===== TIMER =====
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

let timeLeft = 4 * 60 * 60;

function updateTimer() {
  const days = Math.floor(timeLeft / (60 * 60 * 24));
  const hours = Math.floor((timeLeft % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((timeLeft % (60 * 60)) / 60);
  const seconds = timeLeft % 60;

  if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
  if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

  if (timeLeft > 0) {
    timeLeft--;
  } else {
    clearInterval(timerInterval);
  }
}

updateTimer();
const timerInterval = setInterval(updateTimer, 1000);


// ===== PHONE VALIDATION (+380) =====
const phoneInput = document.querySelector('input[name="phone"]');

if (phoneInput) {
  phoneInput.addEventListener('input', function () {
    let value = this.value.replace(/\D/g, '');

    if (value.startsWith('0')) {
      value = '380' + value.slice(1);
    }

    value = value.slice(0, 12);

    this.value = value.length ? '+' + value : '';
  });
}


// ===== GOOGLE SHEETS =====
const form = document.getElementById('form');
const message = document.getElementById('form-message');

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbySfP369i0NON5o_seZJnKC11xWIvTG05HPQ9oi6K4J_rb4dShB0QiAYid-dxCDdsB47g/exec';

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitButton = form.querySelector('.form__btn');
    const formData = new FormData(form);

    submitButton.disabled = true;
    submitButton.textContent = 'Відправка...';
    if (message) message.textContent = '';

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Помилка мережі');
      }

      // 🔥 FACEBOOK LEAD EVENT
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead');
      }

      if (message) {
        message.textContent = "Дякуємо! Ваша заявка успішно відправлена.";
      }

      form.reset();

    } catch (error) {
      if (message) {
        message.textContent = 'Сталася помилка. Спробуйте ще раз.';
      }
      console.error(error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Оформити замовлення';
    }
  });
}