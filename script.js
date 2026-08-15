const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const topBtn = document.getElementById('topBtn');
const year = document.getElementById('year');

if (year) year.textContent = new Date().getFullYear();

menuToggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', opened);
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) topBtn.classList.add('show');
  else topBtn.classList.remove('show');

  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav a');
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });

  links.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
