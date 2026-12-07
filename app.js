'use strict';

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('section-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach(section => observer.observe(section));
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

const photoDialog = document.querySelector('#photo-dialog');
const largeImage = photoDialog.querySelector('img');
document.querySelector('#works').addEventListener('click', event => {
  const button = event.target.closest('.work-image');
  if (!button) return;
  const image = button.querySelector('img');
  largeImage.src = image.currentSrc;
  largeImage.alt = image.alt;
  photoDialog.querySelector('p').textContent = image.alt;
  photoDialog.showModal();
});
photoDialog.querySelector('button').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('click', event => {
  if (event.target === photoDialog) photoDialog.close();
});

const metrikaId = null;
const contactGoals = { phone: 'click_phone', telegram: 'click_tg', max: 'click_max' };
for (const link of document.querySelectorAll('a[data-contact]')) {
  link.addEventListener('click', () => {
    if (metrikaId && typeof window.ym === 'function') {
      window.ym(metrikaId, 'reachGoal', contactGoals[link.dataset.contact]);
    }
  });
}
