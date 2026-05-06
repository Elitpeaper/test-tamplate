// --- STATE ---
let cartItems = [];
let toastTimer;

// --- HEADER SCROLL ---
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 10);
});

// --- CART ---
function toggleCart() {
  document.getElementById('cart-overlay').classList.toggle('open');
  document.getElementById('cart-drawer').classList.toggle('open');
}

function addToCart(name) {
  const prices = {
    'Rose Hip Face Oil': 42,
    'Green Clay Mask': 28,
    'Vitamin C Serum': 56,
    'Shea Body Butter': 34,
    'Lavender Body Scrub': 26,
    'Argan Hair Serum': 38,
  };
  const emojis = {
    'Rose Hip Face Oil': '🌹',
    'Green Clay Mask': '🌿',
    'Vitamin C Serum': '✨',
    'Shea Body Butter': '🥭',
    'Lavender Body Scrub': '💜',
    'Argan Hair Serum': '💧',
  };
  const existing = cartItems.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cartItems.push({ name, price: prices[name] || 30, emoji: emojis[name] || '✦', qty: 1 });
  }
  renderCart();
  showToast('✓ ' + name + ' added to cart');
}

function renderCart() {
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cartItems.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-badge').textContent = count;
  document.getElementById('cart-total-display').textContent = '$' + total;
  const body = document.getElementById('cart-body');
  if (!cartItems.length) {
    body.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:40px 0;font-size:14px">Your cart is empty.<br>Add something lovely 🌿</p>';
    return;
  }
  body.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div class="cart-item-img" style="background:var(--cream-dark)">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
        <div class="cart-qty">
          <button class="cart-qty-btn" onclick="updateQty('${item.name}',-1)">−</button>
          <span class="cart-qty-num">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateQty('${item.name}',1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateQty(name, d) {
  const item = cartItems.find(i => i.name === name);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cartItems = cartItems.filter(i => i.name !== name);
  renderCart();
}

// --- FILTER TABS ---
function setTab(el) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  // BACKEND: Fetch products with category filter
}

// --- NEWSLETTER ---
function subscribeNewsletter() {
  const email = document.getElementById('nl-email').value;
  if (!email || !email.includes('@')) { alert('Please enter a valid email.'); return; }
  // BACKEND: POST /api/newsletter { email }
  showToast('🌿 Welcome to the Lumière family!');
  document.getElementById('nl-email').value = '';
}

// --- TOAST ---
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}