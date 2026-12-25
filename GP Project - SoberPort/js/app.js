const CART_STORAGE_KEY = 'soberport_cart_v2';
const PROMO_STORAGE_KEY = 'soberport_promo_v2';
const ORDER_STORAGE_KEY = 'soberport_last_order_v2';
const REVIEWS_STORAGE_KEY = 'soberport_reviews_v2';
const USERS_STORAGE_KEY = 'soberport_users_v2';
const CURRENT_USER_KEY = 'soberport_current_user_v2';

function formatRM(amount) {
  return 'RM ' + Number(amount || 0).toFixed(2);
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function addItemToCart(item) {
  const cart = getCart();
  const signature = `${item.id}|${item.sugar}|${(item.addons || []).slice().sort().join(',')}`;
  const existingIndex = cart.findIndex((c) => c.signature === signature);

  if (existingIndex > -1) {
    cart[existingIndex].qty += item.qty || 1;
  } else {
    cart.push({
      signature,
      id: item.id,
      menuName: item.menuName,
      basePrice: Number(item.basePrice),
      unitPrice: Number(item.unitPrice),
      sugar: item.sugar || 'Medium',
      addons: item.addons || [],
      qty: item.qty || 1,
      image: item.image || '',
      fallbackGradient: item.fallbackGradient || 'linear-gradient(135deg, #D14924, #E89D31)',
      emoji: item.emoji || '🥤'
    });
  }

  saveCart(cart);
}

function updateCartBadges() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  document.querySelectorAll('.cart-badge').forEach((badge) => {
    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
  });
}

function showToast(message) {
  let toast = document.getElementById('soberToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'soberToast';
    toast.className = 'sober-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window._soberToastTimer);
  window._soberToastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function handleImgFallback(imgEl, labelText = 'SOBERPORT') {
  imgEl.onerror = null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1E1612"/>
        <stop offset="55%" stop-color="#D14924"/>
        <stop offset="100%" stop-color="#E89D31"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#g)"/>
    <circle cx="200" cy="128" r="44" fill="rgba(255,253,249,0.18)"/>
    <text x="200" y="138" font-family="Georgia, serif" font-size="30" font-weight="bold" fill="#FFFDF9" text-anchor="middle">SP</text>
    <text x="200" y="205" font-family="sans-serif" font-size="15" font-weight="bold" fill="#FAF3E7" text-anchor="middle">${labelText}</text>
  </svg>`;
  imgEl.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function enforceRoleAccess() {
  try {
    const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const user = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');
    const role = user && user.role ? user.role : 'customer';

    if (page === 'admin.html') {
      if (!user || role !== 'admin') {
        window.location.replace(user && role === 'rider' ? 'rider.html' : 'login.html');
      }
      return;
    }

    if (page === 'rider.html') {
      if (!user || role !== 'rider') {
        window.location.replace(user && role === 'admin' ? 'admin.html' : 'login.html');
      }
      return;
    }

    // Admin and Rider sessions may only access their own portal (never storefront or each other's portal)
    if (page !== 'login.html') {
      if (user && role === 'admin') {
        window.location.replace('admin.html');
        return;
      }
      if (user && role === 'rider') {
        window.location.replace('rider.html');
        return;
      }
    }
  } catch (e) {}
}

enforceRoleAccess();

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadges();
});
