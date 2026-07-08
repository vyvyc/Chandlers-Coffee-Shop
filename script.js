const header = document.querySelector('.site-header');
const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const setHeaderState = () => {
  header?.classList.toggle('is-compact', window.scrollY > 18);
};

const setCurrentNav = () => {
  if (!sections.length) return;

  const marker = window.scrollY + Math.min(window.innerHeight * 0.42, 380);
  const current = sections.reduce((active, section) => (
    section.offsetTop <= marker ? section : active
  ), sections[0]);

  navLinks.forEach((link) => {
    const isCurrent = link.getAttribute('href') === `#${current.id}`;
    link.toggleAttribute('aria-current', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
  });
};

const revealItems = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

window.addEventListener('scroll', () => {
  setHeaderState();
  setCurrentNav();
}, { passive: true });

window.addEventListener('resize', setCurrentNav);

setHeaderState();
setCurrentNav();
