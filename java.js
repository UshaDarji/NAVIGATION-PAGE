// Select DOM elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');

// Toggle menu on hamburger click
navToggle.addEventListener('click', () => {
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';

  navToggle.setAttribute('aria-expanded', !isExpanded);
  navMenu.classList.toggle('active');
});