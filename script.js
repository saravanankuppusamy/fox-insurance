const quoteForm = document.querySelector('#quoteForm');
const formMessage = document.querySelector('#formMessage');

quoteForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const insuranceType = document.querySelector('#insuranceType').value;

  formMessage.textContent = `Thanks, ${name}! A Fox Insurance agent will contact you about ${insuranceType} insurance.`;
  quoteForm.reset();
});
