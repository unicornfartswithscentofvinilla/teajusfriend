'use strict';
/* =====================================================
   GrowLocal — main.js
   Shared across all pages:
   Navbar · Counters · Scroll Reveal · Back-to-top · Plant of Week · Leaves · Toast
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initCounters();
  initBackToTop();
  initFloatingLeaves();
  initPlantOfWeek();
});

/* ---- NAVBAR ---- */
function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ---- SCROLL REVEAL ---- */
function initScrollReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.getAttribute('data-reveal-delay') || 0);
        setTimeout(() => e.target.classList.add('revealed'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

/* ---- ANIMATED COUNTERS ---- */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target   = parseInt(el.getAttribute('data-count'));
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start    = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => obs.observe(c));
}

/* ---- BACK TO TOP ---- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- FLOATING LEAVES (hero only) ---- */
function initFloatingLeaves() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  const emojis = ['🌿', '🍃', '🌱', '🍀', '🌾'];
  for (let i = 0; i < 10; i++) {
    const leaf = document.createElement('span');
    leaf.className = 'hero-leaf';
    leaf.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    leaf.style.cssText = `
      left: ${5 + Math.random() * 90}%;
      animation-duration: ${9 + Math.random() * 12}s;
      animation-delay: ${-Math.random() * 20}s;
      font-size: ${0.9 + Math.random() * 1.2}rem;
    `;
    hero.appendChild(leaf);
  }
}

/* ---- PLANT OF THE WEEK (index.html) ---- */
const POTW_DATA = [
  {
    emoji: '🌿', name: 'Holy Basil',
    desc: 'Rich in antioxidants and essential for home cooking. The #1 herb every beginner should start with — grows fast and smells incredible!',
    diff: 'Easy', days: '30–45 days', water: 'Daily'
  },
  {
    emoji: '🌶️', name: 'Chili Pepper',
    desc: 'Resilient and rewarding! Chilis love heat and sun. Once fruiting, one plant keeps producing for the whole season.',
    diff: 'Easy', days: '60–90 days', water: 'Every 2 days'
  },
  {
    emoji: '🥬', name: 'Morning Glory',
    desc: 'The speediest veggie around! From seed to harvest in just 3 weeks. Rich in iron and perfect for stir-fry dishes.',
    diff: 'Easy', days: '21–30 days', water: 'Daily'
  },
  {
    emoji: '🍃', name: 'Lemongrass',
    desc: 'Plant once, enjoy forever. Lemongrass naturally repels mosquitoes and adds amazing aroma to cooking and herbal tea.',
    diff: 'Easy', days: '90–120 days', water: 'Every 2 days'
  },
  {
    emoji: '🥒', name: 'Cucumber',
    desc: 'A great climber for balconies and small spaces. Cucumbers are hydrating, fast-growing, and incredibly satisfying to harvest.',
    diff: 'Medium', days: '50–70 days', water: 'Daily'
  }
];

function initPlantOfWeek() {
  const nameEl  = document.getElementById('potwName');
  const emojiEl = document.getElementById('potwEmoji');
  const descEl  = document.getElementById('potwDesc');
  const diffEl  = document.getElementById('potwDiff');
  const daysEl  = document.getElementById('potwDays');
  const waterEl = document.getElementById('potwWater');
  if (!nameEl) return;

  const weekIdx = Math.floor(Date.now() / (1000 * 60 * 60 * 24 * 7)) % POTW_DATA.length;
  const p = POTW_DATA[weekIdx];
  nameEl.textContent  = p.name;
  emojiEl.textContent = p.emoji;
  descEl.textContent  = p.desc;
  diffEl.textContent  = p.diff;
  daysEl.textContent  = p.days;
  waterEl.textContent = p.water;
}

/* ---- TOAST UTILITY (global) ---- */
window.showToast = function(message, duration = 3500) {
  let container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast-farm';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
};
