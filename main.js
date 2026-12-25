const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const estimateForm = document.querySelector('#estimate-form');
const formStatus = document.querySelector('#form-status');

if (estimateForm && formStatus) {
  estimateForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Concept project: this form is a design demo and does not submit real inquiries.';
    estimateForm.reset();
  });
}