// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
const menuLabel = document.querySelector('[data-menu-label]');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Close menu' : 'Open menu';
  nav.classList.toggle('open', open);
}

menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('.header')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

// Highlight the section being read
const links = [...nav.querySelectorAll('a')];
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of links) {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }
}, { rootMargin: '-40% 0px -59% 0px' });
document.querySelectorAll('[data-section]').forEach((s) => spy.observe(s));

// Fade content in once as it enters the screen
const reveal = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('seen');
    reveal.unobserve(entry.target);
  }
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

// Copy email address
const copyBtn = document.querySelector('[data-copy]');
if (navigator.clipboard) {
  const status = document.querySelector('[data-copy-status]');
  const original = copyBtn.textContent;
  copyBtn.hidden = false;
  copyBtn.addEventListener('click', async () => {
    let message = 'Email address copied';
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.copy);
    } catch {
      message = 'Could not copy. Please select the address above.';
    }
    copyBtn.textContent = message;
    status.textContent = message;
    setTimeout(() => { copyBtn.textContent = original; status.textContent = ''; }, 2500);
  });
}
