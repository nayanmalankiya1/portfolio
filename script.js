const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const topBtn = document.getElementById('topBtn');
const year = document.getElementById('year');
const emailLink = document.getElementById('email-link');
const copyEmail = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');

year.textContent = new Date().getFullYear();
header.classList.add('menu-ready');
copyEmail.hidden = false;

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});

window.matchMedia('(max-width: 48rem)').addEventListener('change', closeMenu);

const navigation = Array.from(nav.querySelectorAll('a'), (link) => ({
  link,
  section: document.getElementById(link.hash.slice(1)),
}));
let activeLink = nav.querySelector('[aria-current]');

function updateNavigation() {
  topBtn.classList.toggle('show', window.scrollY > 500);
  const activationLine = header.offsetHeight + 96;
  let nextLink = navigation[0].link;

  for (const { link, section } of navigation) {
    if (section.getBoundingClientRect().top > activationLine) break;
    nextLink = link;
  }

  const pageBottom = window.scrollY + window.innerHeight;
  if (window.scrollY > 0 && pageBottom >= document.documentElement.scrollHeight - 1) {
    nextLink = navigation[navigation.length - 1].link;
  }

  if (nextLink === activeLink) return;
  activeLink.classList.remove('active');
  activeLink.removeAttribute('aria-current');
  nextLink.classList.add('active');
  nextLink.setAttribute('aria-current', 'location');
  activeLink = nextLink;
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
  header.querySelector('.logo').focus({ preventScroll: true });
});

copyEmail.addEventListener('click', async () => {
  const address = emailLink.getAttribute('href').slice('mailto:'.length);
  copyStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = 'Email address copied.';
  } catch {
    copyStatus.textContent = `Copy this email address: ${address}`;
  }
});
