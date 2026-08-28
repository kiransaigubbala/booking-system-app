const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const backToTop = document.getElementById('backToTop');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');
const dateInput = document.getElementById('date');

function setMinDate() {
  const today = new Date();
  const offset = today.getTimezoneOffset() * 60000;
  const localDate = new Date(today.getTime() - offset).toISOString().split('T')[0];
  dateInput.min = localDate;
}

function toggleMenu() {
  navMenu.classList.toggle('open');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^\d{7,15}$/.test(phone);
}

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}

function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const date = form.date.value;
  const time = form.time.value;
  const guests = form.guests.value.trim();
  const selectedDate = date ? new Date(date) : null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!name) {
    showMessage('Please enter your name.', 'error');
    return;
  }

  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address.', 'error');
    return;
  }

  if (!validatePhone(phone)) {
    showMessage('Please enter a valid phone number with digits only.', 'error');
    return;
  }

  if (!date || !selectedDate || selectedDate < today) {
    showMessage('Please choose a valid date that is not in the past.', 'error');
    return;
  }

  if (!time) {
    showMessage('Please choose a reservation time.', 'error');
    return;
  }

  if (!guests || Number(guests) < 1) {
    showMessage('Please enter the number of guests.', 'error');
    return;
  }

  showMessage('Your reservation request has been sent successfully. We will confirm shortly!', 'success');
  form.reset();
}

function handleScroll() {
  if (window.scrollY > 540) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

function handleBackToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navToggle.addEventListener('click', toggleMenu);
bookingForm.addEventListener('submit', handleSubmit);
backToTop.addEventListener('click', handleBackToTop);
window.addEventListener('scroll', handleScroll);
window.addEventListener('load', setMinDate);

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});
