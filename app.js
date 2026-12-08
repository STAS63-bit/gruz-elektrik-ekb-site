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
  document.body.classList.toggle('menu-open', open);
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
const photoCaption = photoDialog.querySelector('p');
function clearPhoto() {
  const current = photoDialog.querySelector('img');
  if (current) current.remove();
}
document.querySelector('#works').addEventListener('click', event => {
  const button = event.target.closest('.work-image');
  if (!button) return;
  const image = button.querySelector('img');
  clearPhoto();
  const largeImage = document.createElement('img');
  largeImage.alt = image.alt;
  largeImage.src = image.currentSrc || image.src;
  photoDialog.insertBefore(largeImage, photoCaption);
  photoCaption.textContent = image.alt;
  photoDialog.showModal();
});
photoDialog.querySelector('button').addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('click', event => {
  if (event.target === photoDialog) photoDialog.close();
});
photoDialog.addEventListener('close', clearPhoto);

// Счётчик Метрики не подключён. Когда будет ID аккаунта Евгения, достаточно одной строки:
// const metrikaId = 00000000;
const metrikaId = null;
for (const link of document.querySelectorAll('a[data-goal]')) {
  link.addEventListener('click', () => {
    if (metrikaId && typeof window.ym === 'function') {
      window.ym(metrikaId, 'reachGoal', link.dataset.goal);
    }
  });
}
