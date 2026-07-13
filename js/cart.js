'use strict';
/* =====================================================
   GrowLocal — cart.js
   Manages cart items using localStorage and updates the UI.
   ===================================================== */

// Initialize cart from localStorage
function getCart() {
  try {
    const data = localStorage.getItem('growlocal_cart');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error parsing cart data', e);
    return [];
  }
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('growlocal_cart', JSON.stringify(cart));
  updateCartBadge();
}

// Add item to cart
function addToCart(id, name, price, emoji) {
  const cart = getCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price: parseFloat(price), emoji, quantity: 1 });
  }
  saveCart(cart);
  if (window.showToast) {
    window.showToast(`🧺 Added ${emoji} ${name} to your cart!`);
  }
}

// Update item quantity
function updateQuantity(id, qty) {
  let cart = getCart();
  const item = cart.find(item => item.id === id);
  if (item) {
    item.quantity = parseInt(qty);
    if (item.quantity <= 0) {
      cart = cart.filter(item => item.id !== id);
    }
  }
  saveCart(cart);
}

// Remove item from cart
function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
}

// Clear cart
function clearCart() {
  localStorage.removeItem('growlocal_cart');
  updateCartBadge();
}

// Update the global cart badge in header
function updateCartBadge() {
  const badge = document.getElementById('cartCountGlobal');
  if (!badge) return;
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
}

// Set up event listeners on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
