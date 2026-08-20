const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  alert('¡Gracias! Pronto te ayudaremos a planear tu viaje por el Caribe colombiano.');
});
