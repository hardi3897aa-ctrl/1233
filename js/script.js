// Калькулятор, який використовує безкоштовний Math.js API
const calculatorForm = document.querySelector('#calculator-form');
const result = document.querySelector('#result');

calculatorForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const expression = document.querySelector('#expression').value;
  const apiUrl = 'https://api.mathjs.org/v4/?expr=' + encodeURIComponent(expression);

  result.textContent = 'Обчислення...';

  fetch(apiUrl)
    .then(function (response) {
      return response.text();
    })
    .then(function (answer) {
      result.textContent = 'Результат: ' + answer;
    })
    .catch(function () {
      result.textContent = 'Помилка. Перевірте введений вираз.';
    });
});

// Повідомлення після надсилання форми
const contactForm = document.querySelector('#contact-form');
const message = document.querySelector('#message');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();
  message.textContent = 'Дякую! Вашу заявку прийнято.';
  contactForm.reset();
});
