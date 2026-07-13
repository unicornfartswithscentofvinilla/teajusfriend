'use strict';
/* =====================================================
   GrowLocal — produce.js
   Produce card filter + click-to-add interaction
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initFilter();
  initProduceClick();
});

function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.produce-card[data-category]');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const show = cat === 'all' || card.getAttribute('data-category') === cat;
        card.classList.toggle('hidden', !show);
        if (show) {
          card.style.animation = 'none';
          // reflow trick to re-trigger animation
          void card.offsetWidth;
          card.style.animation = 'popIn 0.35s ease both';
        }
      });
    });
  });
}

function initProduceClick() {
  const grid = document.getElementById('produceGrid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const card = e.target.closest('.produce-card');
    if (!card) return;
    const name = card.querySelector('.produce-name')?.textContent;
    if (name) window.showToast?.(`🌱 ${name} added to your garden list!`);
  });
}
