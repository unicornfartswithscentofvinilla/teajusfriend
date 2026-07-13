'use strict';
/* =====================================================
   GrowLocal — community.js
   Newsletter form + kit button interactions
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNewsletter();
  initKitButtons();
});

function initNewsletter() {
  const form    = document.getElementById('newsletterForm');
  const success = document.getElementById('newsletterSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail')?.value.trim();
    if (!email) return;

    const btn = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '⏳ Signing you up...';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      success.style.display = 'flex';
      window.showToast?.('🌱 Welcome to the GrowLocal family!');
    }, 1200);
  });
}

function initKitButtons() {
  const kitBtns = document.querySelectorAll('[id^="kit"]');
  kitBtns.forEach(btn => {
    btn.addEventListener('click', e => {
      const kit = btn.closest('.kit-card')?.querySelector('.kit-title')?.textContent;
      if (kit) window.showToast?.(`✅ Great choice! Sign up below to claim your "${kit}"`);
    });
  });
}
