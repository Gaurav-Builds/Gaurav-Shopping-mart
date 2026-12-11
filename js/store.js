/* ==========================================================================
   GauravMart — Centralized State Engine, UI Chrome, Drawer, Compare & Concierge
   ========================================================================== */

(function () {
  const KEYS = {
    USER: 'gm_user_v2',
    USERS: 'gm_users_v2',
    CART: 'gm_cart_v2',
    WISHLIST: 'gm_wishlist_v2',
    COMPARE: 'gm_compare_v2',
    RECENT: 'gm_recent_v2',
    REVIEWS: 'gm_reviews_v2',
    ORDERS: 'gm_orders_v2',
    PROMO: 'gm_promo_v2',
    THEME: 'gm_theme_v2',
    ADDRESS: 'gm_address_v2'
  };

  const FREE_SHIPPING_THRESHOLD = 1999;

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function formatINR(amount) {
    const num = Math.round(Number(amount) || 0);
    return '₹' + num.toLocaleString('en-IN');
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getDiscountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  function getProductById(id) {
    return (window.GAURAV_PRODUCTS || []).find((p) => p.id === id) || null;
  }

  /* ---------------- Theme ---------------- */
  function getTheme() {
    return localStorage.getItem(KEYS.THEME) || 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(KEYS.THEME, theme);
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.setAttribute('title', theme === 'dark' ? 'Switch to Crisp Studio Light' : 'Switch to Midnight Luxe Dark');
      btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    }
  }

  function toggleTheme() {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(
      next === 'dark' ? 'Midnight Luxe Mode' : 'Crisp Studio Mode',
      'Theme preference saved automatically.',
      'info'
    );
  }

  /* ---------------- User & Auth ---------------- */
  function getUser() {
    return readJSON(KEYS.USER, null);
  }

  function setUser(userObj) {
    writeJSON(KEYS.USER, userObj);
  }

  function logout() {
    localStorage.removeItem(KEYS.USER);
    showToast('Signed Out', 'You have been securely logged out.', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 350);
  }

  function registerAccount({ name, email, password }) {
    const users = readJSON(KEYS.USERS, []);
    const cleanEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const newUser = {
      id: 'usr_' + Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    writeJSON(KEYS.USERS, users);
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { ok: true, user: newUser };
  }

  function signInAccount({ identifier, password }) {
    const clean = identifier.trim().toLowerCase();
    const users = readJSON(KEYS.USERS, []);
    const match = users.find(
      (u) => (u.email === clean || u.name.toLowerCase() === clean) && u.password === password
    );
    if (match) {
      setUser({ id: match.id, name: match.name, email: match.email });
      return { ok: true, user: match };
    }
    // Allow demo credentials seamlessly if no account matched
    if (clean === 'demo@gauravmart.in' || clean === 'gaurav') {
      const demo = { id: 'usr_demo', name: 'Gaurav Sharma', email: 'demo@gauravmart.in' };
      setUser(demo);
      return { ok: true, user: demo };
    }
    return { ok: false, error: 'Invalid credentials. Try creating an account or use One-Click Demo Login.' };
  }

  function demoLogin() {
    const demo = { id: 'usr_demo', name: 'Gaurav Sharma', email: 'demo@gauravmart.in' };
    setUser(demo);
    return demo;
  }

  /* ---------------- Cart ---------------- */
  function getCart() {
    return readJSON(KEYS.CART, []);
  }

  function saveCart(cart) {
    writeJSON(KEYS.CART, cart);
    syncHeaderBadges();
    renderCartDrawer();
  }

  function getCartItemCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getItemQty(productId, variant) {
    const cart = getCart();
    if (variant) {
      const found = cart.find((i) => i.id === productId && i.variant === variant);
      return found ? found.qty : 0;
    }
    return cart.filter((i) => i.id === productId).reduce((s, i) => s + i.qty, 0);
  }

  function addToCart(productId, qty = 1, variant = null, openDrawer = false) {
    const product = getProductById(productId);
    if (!product) return;
    const chosenVariant = variant || (product.variants && product.variants[0]) || 'Standard';
    const cart = getCart();
    const existing = cart.find((i) => i.id === productId && i.variant === chosenVariant);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + qty);
    } else {
      cart.push({ id: productId, variant: chosenVariant, qty: Math.min(product.stock, qty) });
    }
    saveCart(cart);
    showToast('Added to Bag', `${product.name} (${chosenVariant})`, 'success');
    if (openDrawer) openCartDrawer();
  }

  function updateCartQty(productId, delta, variant = null) {
    const cart = getCart();
    const idx = variant
      ? cart.findIndex((i) => i.id === productId && i.variant === variant)
      : cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    const product = getProductById(productId);
    const maxStock = product ? product.stock : 20;
    const nextQty = cart[idx].qty + delta;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
      showToast('Removed from Bag', product ? product.name : 'Item removed', 'info');
    } else {
      cart[idx].qty = Math.min(maxStock, nextQty);
    }
    saveCart(cart);
  }

  function removeFromCart(productId, variant = null) {
    const cart = getCart();
    const filtered = cart.filter((i) => !(i.id === productId && (!variant || i.variant === variant)));
    saveCart(filtered);
    const product = getProductById(productId);
    showToast('Item Removed', product ? product.name : 'Removed from bag', 'info');
  }

  function clearCart() {
    saveCart([]);
    localStorage.removeItem(KEYS.PROMO);
  }

  /* ---------------- Promo & Totals ---------------- */
  function getActivePromo() {
    return localStorage.getItem(KEYS.PROMO) || '';
  }

  function applyPromoCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const promo = window.GAURAV_PROMOS[code];
    if (!promo) {
      return { ok: false, error: 'Invalid code. Try WELCOME10, GAURAV500, MEGA15, or FREESHIP.' };
    }
    const summary = computeCartTotals('standard', 'upi', '');
    if (summary.subtotal < promo.minOrder) {
      return { ok: false, error: `${code} requires a minimum order of ${formatINR(promo.minOrder)}.` };
    }
    localStorage.setItem(KEYS.PROMO, code);
    return { ok: true, promo };
  }

  function removePromoCode() {
    localStorage.removeItem(KEYS.PROMO);
  }

  function computeCartTotals(deliveryMethod = 'standard', paymentMethod = 'upi', promoOverride = null) {
    const cart = getCart();
    let mrpTotal = 0;
    let subtotal = 0;
    const items = [];

    cart.forEach((entry) => {
      const p = getProductById(entry.id);
      if (!p) return;
      const lineMrp = p.mrp * entry.qty;
      const linePrice = p.price * entry.qty;
      mrpTotal += lineMrp;
      subtotal += linePrice;
      items.push({ ...p, variant: entry.variant, qty: entry.qty, lineTotal: linePrice, lineMrp });
    });

    const productSavings = Math.max(0, mrpTotal - subtotal);
    const code = promoOverride !== null ? promoOverride : getActivePromo();
    const promo = code ? window.GAURAV_PROMOS[code] : null;
    let promoDiscount = 0;
    let freeShipByPromo = false;

    if (promo && subtotal >= promo.minOrder) {
      if (promo.type === 'percent') {
        promoDiscount = Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount || Infinity);
      } else if (promo.type === 'flat') {
        promoDiscount = Math.min(subtotal, promo.value);
      } else if (promo.type === 'shipping') {
        freeShipByPromo = true;
      }
    }

    let deliveryFee = 0;
    if (items.length > 0) {
      if (deliveryMethod === 'sameday') {
        deliveryFee = 249;
      } else if (deliveryMethod === 'express') {
        deliveryFee = 149;
      } else {
        deliveryFee = subtotal >= FREE_SHIPPING_THRESHOLD || freeShipByPromo ? 0 : 99;
      }
    }

    const codFee = paymentMethod === 'cod' && subtotal < 2999 && items.length > 0 ? 49 : 0;
    const total = Math.max(0, subtotal - promoDiscount + deliveryFee + codFee);
    const totalSavings = productSavings + promoDiscount + (deliveryMethod === 'standard' && deliveryFee === 0 && items.length > 0 ? 99 : 0);

    return {
      items,
      itemCount: items.reduce((s, i) => s + i.qty, 0),
      mrpTotal,
      subtotal,
      productSavings,
      promoCode: promo && subtotal >= promo.minOrder ? promo.code : '',
      promoDiscount,
      deliveryFee,
      codFee,
      total,
      totalSavings,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountToFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
    };
  }

  /* ---------------- Wishlist, Compare, Recent & Reviews ---------------- */
  function getWishlist() {
    return readJSON(KEYS.WISHLIST, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const product = getProductById(productId);
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
      showToast('Saved to Wishlist', product ? product.name : 'Saved item', 'success');
    } else {
      list.splice(idx, 1);
      showToast('Removed from Wishlist', product ? product.name : 'Removed item', 'info');
    }
    writeJSON(KEYS.WISHLIST, list);
    syncHeaderBadges();
    return added;
  }

  function getCompareList() {
    return readJSON(KEYS.COMPARE, []);
  }

  function toggleCompare(productId) {
    const list = getCompareList();
    const product = getProductById(productId);
    const idx = list.indexOf(productId);
    if (idx !== -1) {
      list.splice(idx, 1);
      writeJSON(KEYS.COMPARE, list);
      renderCompareDock();
      showToast('Removed from Compare', product ? product.name : '', 'info');
      return false;
    }
    if (list.length >= 3) {
      showToast('Compare Limit Reached', 'You can compare up to 3 products side by side.', 'error');
      return false;
    }
    list.push(productId);
    writeJSON(KEYS.COMPARE, list);
    renderCompareDock();
    showToast('Added to Compare', product ? product.name : '', 'success');
    return true;
  }

  function clearCompare() {
    writeJSON(KEYS.COMPARE, []);
    renderCompareDock();
  }

  function addRecentlyViewed(productId) {
    const list = readJSON(KEYS.RECENT, []).filter((id) => id !== productId);
    list.unshift(productId);
    writeJSON(KEYS.RECENT, list.slice(0, 4));
  }

  function getRecentlyViewed() {
    return readJSON(KEYS.RECENT, []).map(getProductById).filter(Boolean);
  }

  function getProductReviews(productId) {
    const product = getProductById(productId);
    const base = product ? product.reviews || [] : [];
    const customMap = readJSON(KEYS.REVIEWS, {});
    const custom = customMap[productId] || [];
    return [...custom, ...base];
  }

  function addProductReview(productId, { user, rating, text }) {
    const customMap = readJSON(KEYS.REVIEWS, {});
    if (!customMap[productId]) customMap[productId] = [];
    customMap[productId].unshift({
      user: user || 'Verified Shopper',
      rating: Number(rating) || 5,
      text: text.trim(),
      date: 'Just now'
    });
    writeJSON(KEYS.REVIEWS, customMap);
  }

  /* ---------------- Orders & Address ---------------- */
  function getOrders() {
    return readJSON(KEYS.ORDERS, []);
  }

  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    writeJSON(KEYS.ORDERS, orders);
    return order;
  }

  function getOrderById(id) {
    return getOrders().find((o) => o.id === id) || null;
  }

  function saveAddress(addr) {
    writeJSON(KEYS.ADDRESS, addr);
  }

  function getSavedAddress() {
    return readJSON(KEYS.ADDRESS, null);
  }

  /* ---------------- SVG Icon Library ---------------- */
  const ICONS = {
    bag: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFilled: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    compare: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    moon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    sparkle: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    box: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>'
  };

  /* ---------------- Toast Notifications ---------------- */
  function showToast(title, subtitle = '', type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-dot"></span>
      <div class="toast-body">
        <strong>${escapeHTML(title)}</strong>
        ${subtitle ? `<span>${escapeHTML(subtitle)}</span>` : ''}
      </div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('hiding');
      setTimeout(() => toast.remove(), 240);
    }, 3000);
  }

  /* ---------------- Shared Header, Footer & Interactive Shells ---------------- */
  function renderHeader(activePage) {
    const target = document.getElementById('siteHeader');
    if (!target) return;
    const user = getUser();
    const initial = user ? user.name.trim().charAt(0).toUpperCase() : '';
    const isDark = getTheme() === 'dark';

    target.innerHTML = `
      <div class="announcement-bar">
        Mega Everything Store • Free Express Delivery above ₹1,999 • Use <strong>WELCOME10</strong> or <strong>MEGA15</strong> for up to ₹7,500 off
      </div>
      <header class="site-header">
        <div class="container navbar-inner">
          <a href="index.html" class="brand-logo" aria-label="GauravMart Home">
            <span class="brand-mark">${ICONS.bag}</span>
            <span class="brand-text">Gaurav<em>Mart</em></span>
          </a>

          <div class="nav-search" role="search">
            <span class="nav-search-icon">${ICONS.search}</span>
            <input type="search" id="globalSearchInput" placeholder="Search mobiles, laptops, shoes, coffee makers, perfume..." autocomplete="off" aria-label="Search products">
            <button type="button" id="globalSearchClear" class="nav-search-clear" aria-label="Clear search">&times;</button>
            <div id="searchDropdown" class="search-dropdown" role="listbox"></div>
          </div>

          <nav class="nav-actions" aria-label="Primary">
            <a href="index.html" class="nav-link ${activePage === 'shop' ? 'active' : ''}">Store</a>
            <a href="orders.html" class="nav-link ${activePage === 'orders' ? 'active' : ''}">Orders</a>

            <button type="button" id="themeToggleBtn" class="icon-btn" title="${isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}" aria-label="Toggle theme">
              ${isDark ? ICONS.sun : ICONS.moon}
            </button>

            <button type="button" id="navWishlistBtn" class="icon-btn" title="Saved Wishlist" aria-label="Saved wishlist">
              ${ICONS.heart}
              <span class="badge-count" id="wishlistBadge" style="display:none;">0</span>
            </button>

            <button type="button" id="navCartTrigger" class="nav-pill-btn" aria-label="Open Shopping Bag">
              ${ICONS.bag}
              <span>Bag</span>
              <span class="badge-count" id="cartBadge">0</span>
            </button>

            ${
              user
                ? `<div class="user-chip" title="${escapeHTML(user.email)}">
                     <span class="user-avatar">${escapeHTML(initial)}</span>
                     <span class="user-name-label">${escapeHTML(user.name.split(' ')[0])}</span>
                   </div>
                   <button type="button" id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>`
                : `<a href="login.html" class="btn btn-primary btn-sm">Sign In</a>`
            }
          </nav>
        </div>
      </header>
    `;

    document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    document.getElementById('navCartTrigger')?.addEventListener('click', () => {
      if (activePage === 'cart') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        openCartDrawer();
      }
    });
    document.getElementById('navWishlistBtn')?.addEventListener('click', () => {
      if (activePage === 'shop' && typeof window.selectWishlistFilter === 'function') {
        window.selectWishlistFilter();
      } else {
        window.location.href = 'index.html#saved';
      }
    });

    bindGlobalSearch(activePage);
    syncHeaderBadges();
  }

  function bindGlobalSearch(activePage) {
    const input = document.getElementById('globalSearchInput');
    const clearBtn = document.getElementById('globalSearchClear');
    const dropdown = document.getElementById('searchDropdown');
    if (!input || !dropdown) return;

    function updateDropdown(q) {
      const term = q.trim().toLowerCase();
      clearBtn?.classList.toggle('visible', term.length > 0);
      if (!term) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }
      const matches = (window.GAURAV_PRODUCTS || [])
        .filter((p) => `${p.name} ${p.brand} ${p.category} ${p.shortDesc}`.toLowerCase().includes(term))
        .slice(0, 5);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div style="padding:14px 16px;font-size:0.85rem;color:var(--text-muted);">No matches for "${escapeHTML(q)}". Try "watch", "shoes", "coffee", or "laptop".</div>`;
      } else {
        dropdown.innerHTML = matches
          .map(
            (p) => `
          <div class="search-suggestion" data-suggest-id="${p.id}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}">
            <div class="search-suggestion-info">
              <strong>${escapeHTML(p.name)}</strong>
              <span>${escapeHTML(p.brand)} • ${escapeHTML(p.category)}</span>
            </div>
            <span class="search-suggestion-price">${formatINR(p.price)}</span>
          </div>`
          )
          .join('');
      }
      dropdown.classList.add('open');
    }

    input.addEventListener('input', (e) => {
      updateDropdown(e.target.value);
      if (activePage === 'shop' && typeof window.onShopSearchChange === 'function') {
        window.onShopSearchChange(e.target.value);
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && activePage !== 'shop') {
        e.preventDefault();
        window.location.href = `index.html?q=${encodeURIComponent(input.value.trim())}`;
      }
    });

    clearBtn?.addEventListener('click', () => {
      input.value = '';
      updateDropdown('');
      if (activePage === 'shop' && typeof window.onShopSearchChange === 'function') {
        window.onShopSearchChange('');
      }
    });

    dropdown.addEventListener('click', (e) => {
      const row = e.target.closest('[data-suggest-id]');
      if (!row) return;
      const id = row.dataset.suggestId;
      dropdown.classList.remove('open');
      if (activePage === 'shop' && typeof window.openProductQuickView === 'function') {
        window.openProductQuickView(id);
      } else {
        window.location.href = `index.html?product=${encodeURIComponent(id)}`;
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-search')) dropdown.classList.remove('open');
    });
  }

  function syncHeaderBadges() {
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) cartBadge.textContent = getCartItemCount();

    const wishBadge = document.getElementById('wishlistBadge');
    if (wishBadge) {
      const count = getWishlist().length;
      wishBadge.textContent = count;
      wishBadge.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  function renderFooter() {
    const target = document.getElementById('siteFooter');
    if (!target) return;
    target.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-logo">
                <span class="brand-mark">${ICONS.bag}</span>
                <span class="brand-text">Gaurav<em>Mart</em></span>
              </a>
              <p>The next-generation all-department online shopping destination—spanning flagship electronics, audio, fashion, luggage, smart home, fitness, skincare, and gourmet essentials.</p>
            </div>
            <div class="footer-col">
              <h4>Departments</h4>
              <ul>
                <li><a href="index.html?cat=Electronics#catalog">Electronics &amp; Mobiles</a></li>
                <li><a href="index.html?cat=Audio%20%26%20Gaming#catalog">Audio &amp; Gaming</a></li>
                <li><a href="index.html?cat=Fashion#catalog">Fashion &amp; Footwear</a></li>
                <li><a href="index.html?cat=Home%20%26%20Kitchen#catalog">Home &amp; Kitchen</a></li>
                <li><a href="index.html?cat=Beauty%20%26%20Living#catalog">Beauty, Gourmet &amp; Books</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Customer Care</h4>
              <ul>
                <li><a href="orders.html">Track &amp; Manage Orders</a></li>
                <li><a href="cart.html">Shopping Bag &amp; Promos</a></li>
                <li><a href="login.html">My Account &amp; Security</a></li>
                <li><a href="index.html#flashDeals">Today's Flash Deals</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>VIP Drop Alerts</h4>
              <p style="font-size:0.84rem;color:#94a3b8;">Unlock private flash sales and get code <strong style="color:#fbbf24;">WELCOME10</strong> immediately.</p>
              <form class="newsletter-form" id="footerNewsletterForm">
                <input type="email" id="footerNewsletterEmail" placeholder="you@example.com" required aria-label="Email address">
                <button type="submit" class="btn btn-primary btn-sm">Join</button>
              </form>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} GauravMart Commerce Pvt. Ltd. Built with precision.</span>
            <div class="payment-badges">
              <span>UPI</span>
              <span>Visa</span>
              <span>Mastercard</span>
              <span>RuPay</span>
              <span>Net Banking</span>
              <span>COD</span>
            </div>
          </div>
        </div>
      </footer>
    `;

    document.getElementById('footerNewsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailEl = document.getElementById('footerNewsletterEmail');
      if (emailEl && emailEl.value.trim()) {
        emailEl.value = '';
        showToast('Welcome to GauravMart VIP!', 'Apply code WELCOME10 at checkout for 10% off.', 'success');
      }
    });
  }

  /* ---------------- Slide-Over Mini Cart Drawer ---------------- */
  function ensureCartDrawerDOM() {
    if (document.getElementById('cartDrawerBackdrop')) return;
    const el = document.createElement('div');
    el.id = 'cartDrawerBackdrop';
    el.className = 'drawer-backdrop';
    el.innerHTML = `
      <aside class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Bag">
        <div class="drawer-header">
          <h2>Your Bag (<span id="drawerCount">0</span>)</h2>
          <button type="button" id="closeDrawerBtn" class="icon-btn" aria-label="Close bag">${ICONS.close}</button>
        </div>
        <div id="drawerShippingBar" style="padding:14px 22px 0;"></div>
        <div class="drawer-body" id="drawerItems"></div>
        <div class="drawer-footer" id="drawerFooter"></div>
      </aside>
    `;
    document.body.appendChild(el);
    el.addEventListener('click', (e) => {
      if (e.target === el) closeCartDrawer();
    });
    document.getElementById('closeDrawerBtn')?.addEventListener('click', closeCartDrawer);
  }

  function openCartDrawer() {
    ensureCartDrawerDOM();
    renderCartDrawer();
    document.getElementById('cartDrawerBackdrop')?.classList.add('open');
  }

  function closeCartDrawer() {
    document.getElementById('cartDrawerBackdrop')?.classList.remove('open');
  }

  function renderCartDrawer() {
    const container = document.getElementById('drawerItems');
    if (!container) return;
    const summary = computeCartTotals();
    const countEl = document.getElementById('drawerCount');
    const shipEl = document.getElementById('drawerShippingBar');
    const footEl = document.getElementById('drawerFooter');
    if (countEl) countEl.textContent = summary.itemCount;

    if (summary.items.length === 0) {
      if (shipEl) shipEl.innerHTML = '';
      container.innerHTML = `
        <div class="empty-state" style="padding:40px 18px;margin-top:20px;">
          <div class="empty-state-icon">${ICONS.bag}</div>
          <h3>Your bag is empty</h3>
          <p>Explore 24 flagship products across 7 departments.</p>
          <button type="button" class="btn btn-primary btn-sm" id="drawerBrowseBtn">Start Shopping</button>
        </div>
      `;
      document.getElementById('drawerBrowseBtn')?.addEventListener('click', closeCartDrawer);
      if (footEl) footEl.innerHTML = '';
      return;
    }

    const pct = Math.min(100, Math.round((summary.subtotal / summary.freeShippingThreshold) * 100));
    const unlocked = summary.amountToFreeShipping === 0;
    if (shipEl) {
      shipEl.innerHTML = `
        <div class="shipping-progress ${unlocked ? 'unlocked' : ''}" style="margin-bottom:0;">
          <div class="shipping-progress-text">
            ${unlocked ? 'Free Express Delivery unlocked!' : `Add ${formatINR(summary.amountToFreeShipping)} more for Free Delivery`}
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        </div>
      `;
    }

    container.innerHTML = summary.items
      .map(
        (item) => `
      <div class="drawer-item">
        <img src="${item.image}" alt="${escapeHTML(item.name)}">
        <div class="drawer-item-info">
          <strong>${escapeHTML(item.name)}</strong>
          <div class="drawer-item-variant">${escapeHTML(item.variant)}</div>
          <div class="drawer-item-bottom">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-drawer-dec="${item.id}" data-variant="${escapeHTML(item.variant)}">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-drawer-inc="${item.id}" data-variant="${escapeHTML(item.variant)}">+</button>
            </div>
            <strong class="tabular">${formatINR(item.lineTotal)}</strong>
          </div>
        </div>
      </div>`
      )
      .join('');

    container.querySelectorAll('[data-drawer-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(btn.dataset.drawerDec, -1, btn.dataset.variant);
        if (typeof window.refreshCurrentPageUI === 'function') window.refreshCurrentPageUI();
      });
    });
    container.querySelectorAll('[data-drawer-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(btn.dataset.drawerInc, 1, btn.dataset.variant);
        if (typeof window.refreshCurrentPageUI === 'function') window.refreshCurrentPageUI();
      });
    });

    if (footEl) {
      footEl.innerHTML = `
        <div class="summary-row" style="margin-bottom:6px;">
          <span>Subtotal</span>
          <strong>${formatINR(summary.subtotal)}</strong>
        </div>
        <div class="summary-row savings" style="margin-bottom:14px;">
          <span>Total Savings</span>
          <strong>− ${formatINR(summary.totalSavings)}</strong>
        </div>
        <div style="display:flex;gap:10px;">
          <a href="cart.html" class="btn btn-outline btn-block">View Bag</a>
          <a href="payment.html" class="btn btn-primary btn-block">Checkout</a>
        </div>
      `;
    }
  }

  /* ---------------- Side-by-Side Compare Dock & Modal ---------------- */
  function ensureCompareDOM() {
    if (!document.getElementById('compareDock')) {
      const dock = document.createElement('div');
      dock.id = 'compareDock';
      dock.className = 'compare-dock';
      document.body.appendChild(dock);
    }
    if (!document.getElementById('compareModalBackdrop')) {
      const modal = document.createElement('div');
      modal.id = 'compareModalBackdrop';
      modal.className = 'modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Product Comparison');
      modal.innerHTML = `
        <div class="modal-dialog" style="padding:28px;">
          <button type="button" class="modal-close" id="closeCompareModalBtn" aria-label="Close comparison">${ICONS.close}</button>
          <h2 class="section-title" style="font-size:1.45rem;margin-bottom:6px;">Side-by-Side Comparison</h2>
          <p class="section-subtitle" style="margin-bottom:20px;">Compare pricing, ratings, warranty, and technical specifications.</p>
          <div id="compareModalBody" style="overflow-x:auto;"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.getElementById('closeCompareModalBtn')?.addEventListener('click', () => {
        modal.classList.remove('open');
      });
    }
  }

  function renderCompareDock() {
    if ((document.body.dataset.page || 'shop') !== 'shop') return;
    ensureCompareDOM();
    const dock = document.getElementById('compareDock');
    const ids = getCompareList();
    const products = ids.map(getProductById).filter(Boolean);
    if (!dock) return;
    if (products.length === 0) {
      dock.classList.remove('open');
      return;
    }
    dock.classList.add('open');
    dock.innerHTML = `
      <div class="compare-thumbs">
        ${products.map((p) => `<div class="compare-thumb" title="${escapeHTML(p.name)}"><img src="${p.image}" alt=""></div>`).join('')}
      </div>
      <span style="font-size:0.84rem;font-weight:600;">${products.length}/3 Selected</span>
      <button type="button" id="openCompareBtn" class="btn btn-primary btn-sm" ${products.length < 2 ? 'disabled' : ''}>Compare Now</button>
      <button type="button" id="clearCompareBtn" class="btn btn-ghost btn-sm" style="color:#cbd5e1;">Clear</button>
    `;
    document.getElementById('openCompareBtn')?.addEventListener('click', openCompareModal);
    document.getElementById('clearCompareBtn')?.addEventListener('click', () => {
      clearCompare();
      if (typeof window.refreshCurrentPageUI === 'function') window.refreshCurrentPageUI();
    });
  }

  function openCompareModal() {
    const products = getCompareList().map(getProductById).filter(Boolean);
    if (products.length < 2) return;
    const minPrice = Math.min(...products.map((p) => p.price));
    const maxRating = Math.max(...products.map((p) => p.rating));
    const body = document.getElementById('compareModalBody');
    if (!body) return;

    body.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Product</th>
            ${products
              .map(
                (p) => `
              <td>
                <img src="${p.image}" alt="" style="width:92px;height:92px;border-radius:12px;object-fit:cover;background:#f3f4f6;margin-bottom:8px;">
                <strong style="display:block;font-size:0.92rem;">${escapeHTML(p.name)}</strong>
                <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHTML(p.brand)}</span>
              </td>`
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Price</th>
            ${products
              .map(
                (p) =>
                  `<td class="${p.price === minPrice ? 'compare-best' : ''} tabular">${formatINR(p.price)} <small style="text-decoration:line-through;color:var(--text-muted);font-weight:400;">${formatINR(p.mrp)}</small></td>`
              )
              .join('')}
          </tr>
          <tr>
            <th>Rating</th>
            ${products
              .map(
                (p) =>
                  `<td class="${p.rating === maxRating ? 'compare-best' : ''}">★ ${p.rating} (${p.reviewsCount})</td>`
              )
              .join('')}
          </tr>
          <tr>
            <th>Department</th>
            ${products.map((p) => `<td>${escapeHTML(p.category)}</td>`).join('')}
          </tr>
          <tr>
            <th>Warranty</th>
            ${products.map((p) => `<td>${escapeHTML(p.warranty)}</td>`).join('')}
          </tr>
          <tr>
            <th>Key Specs</th>
            ${products
              .map(
                (p) =>
                  `<td>${Object.entries(p.specs)
                    .map(([k, v]) => `<div><strong>${escapeHTML(k)}:</strong> ${escapeHTML(v)}</div>`)
                    .join('')}</td>`
              )
              .join('')}
          </tr>
          <tr>
            <th>Action</th>
            ${products
              .map(
                (p) =>
                  `<td><button type="button" class="btn btn-primary btn-sm" data-compare-add="${p.id}">Add to Bag</button></td>`
              )
              .join('')}
          </tr>
        </tbody>
      </table>
    `;

    body.querySelectorAll('[data-compare-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.compareAdd, 1);
        if (typeof window.refreshCurrentPageUI === 'function') window.refreshCurrentPageUI();
      });
    });

    document.getElementById('compareModalBackdrop')?.classList.add('open');
  }

  /* ---------------- Smart Shopping Concierge Widget ---------------- */
  function initConcierge() {
    if (document.getElementById('conciergeFab')) return;
    const fab = document.createElement('button');
    fab.id = 'conciergeFab';
    fab.type = 'button';
    fab.className = 'concierge-fab';
    fab.innerHTML = `${ICONS.sparkle} <span>Shop Concierge</span>`;

    const panel = document.createElement('div');
    panel.id = 'conciergePanel';
    panel.className = 'concierge-panel';
    panel.innerHTML = `
      <div class="concierge-header">
        <div>
          <strong>GauravMart Smart Concierge</strong>
          <span>Instant product finder, gifts &amp; promo codes</span>
        </div>
        <button type="button" id="closeConciergeBtn" class="icon-btn" style="color:#ffffff;" aria-label="Close concierge">${ICONS.close}</button>
      </div>
      <div class="concierge-messages" id="conciergeMessages">
        <div class="chat-bubble bot">
          Welcome to GauravMart! Tell me what you're shopping for—like <strong>"gifts under ₹3,000"</strong>, <strong>"best audio"</strong>, <strong>"work from home"</strong>, or <strong>"promo codes"</strong>.
        </div>
      </div>
      <div class="concierge-prompts">
        <button type="button" class="prompt-chip" data-prompt="Gifts under ₹3,000">Gifts under ₹3,000</button>
        <button type="button" class="prompt-chip" data-prompt="Best tech & audio">Best tech &amp; audio</button>
        <button type="button" class="prompt-chip" data-prompt="Home & coffee upgrades">Home &amp; coffee</button>
        <button type="button" class="prompt-chip" data-prompt="Active promo codes">Promo codes</button>
      </div>
      <form class="concierge-input-row" id="conciergeForm">
        <input type="text" id="conciergeInput" placeholder="Ask for recommendations..." autocomplete="off">
        <button type="submit" class="btn btn-primary btn-sm">Ask</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    fab.addEventListener('click', () => panel.classList.toggle('open'));
    document.getElementById('closeConciergeBtn')?.addEventListener('click', () => panel.classList.remove('open'));

    panel.querySelectorAll('[data-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => handleConciergeQuery(btn.dataset.prompt));
    });

    document.getElementById('conciergeForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('conciergeInput');
      if (!input || !input.value.trim()) return;
      handleConciergeQuery(input.value.trim());
      input.value = '';
    });
  }

  function handleConciergeQuery(query) {
    const box = document.getElementById('conciergeMessages');
    if (!box) return;
    box.insertAdjacentHTML('beforeend', `<div class="chat-bubble user">${escapeHTML(query)}</div>`);

    const q = query.toLowerCase();
    const products = window.GAURAV_PRODUCTS || [];
    let reply = '';
    let picks = [];

    if (q.includes('promo') || q.includes('coupon') || q.includes('code') || q.includes('discount')) {
      reply =
        'Here are our active instant promo codes:<br>• <strong>WELCOME10</strong> — 10% off above ₹999<br>• <strong>GAURAV500</strong> — Flat ₹500 off above ₹2,499<br>• <strong>MEGA15</strong> — 15% off above ₹9,999<br>• <strong>FREESHIP</strong> — Free standard delivery!';
    } else if (q.includes('under') || q.includes('budget') || q.includes('gift') || q.includes('cheap')) {
      const numMatch = q.replace(/,/g, '').match(/(\d{3,6})/);
      const cap = numMatch ? Number(numMatch[1]) : 3500;
      picks = products.filter((p) => p.price <= cap).sort((a, b) => b.rating - a.rating).slice(0, 3);
      reply = picks.length
        ? `Top-rated picks under ${formatINR(cap)}:`
        : `Our most accessible picks start at ${formatINR(1299)}—check these out:`;
      if (!picks.length) picks = [...products].sort((a, b) => a.price - b.price).slice(0, 3);
    } else if (q.includes('audio') || q.includes('music') || q.includes('headphone') || q.includes('earbud') || q.includes('game')) {
      picks = products.filter((p) => p.category === 'Audio & Gaming').slice(0, 3);
      reply = 'Our highest-rated Audio & Gaming gear:';
    } else if (q.includes('coffee') || q.includes('home') || q.includes('kitchen') || q.includes('lamp')) {
      picks = products.filter((p) => p.category === 'Home & Kitchen').slice(0, 3);
      reply = 'Curated upgrades for your Home & Kitchen:';
    } else if (q.includes('fitness') || q.includes('gym') || q.includes('run') || q.includes('yoga')) {
      picks = products.filter((p) => p.category === 'Health & Fitness' || p.id === 'gm-shoe-09').slice(0, 3);
      reply = 'Top-performing Fitness & Running essentials:';
    } else if (q.includes('beauty') || q.includes('skin') || q.includes('perfume') || q.includes('book') || q.includes('gourmet')) {
      picks = products.filter((p) => p.category === 'Beauty & Living').slice(0, 3);
      reply = 'Handpicked Beauty, Fragrance & Gourmet favorites:';
    } else {
      picks = products
        .filter((p) => `${p.name} ${p.brand} ${p.category} ${p.shortDesc}`.toLowerCase().includes(q))
        .slice(0, 3);
      if (!picks.length) {
        picks = products.filter((p) => p.flashDeal).slice(0, 3);
        reply = 'Here are our hottest Flash Deal bestsellers right now:';
      } else {
        reply = `I found ${picks.length} strong matches for "${escapeHTML(query)}":`;
      }
    }

    const cardsHTML = picks
      .map(
        (p) => `
      <div class="concierge-rec-card">
        <img src="${p.image}" alt="${escapeHTML(p.name)}">
        <div>
          <strong>${escapeHTML(p.name)}</strong>
          <span>${formatINR(p.price)} • ★ ${p.rating}</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" style="padding:6px 10px;font-size:0.74rem;" data-concierge-add="${p.id}">+ Bag</button>
      </div>`
      )
      .join('');

    box.insertAdjacentHTML('beforeend', `<div class="chat-bubble bot">${reply}${cardsHTML}</div>`);
    box.scrollTop = box.scrollHeight;

    box.querySelectorAll('[data-concierge-add]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.conciergeAdd, 1);
        if (typeof window.refreshCurrentPageUI === 'function') window.refreshCurrentPageUI();
      });
    });
  }

  /* ---------------- Expose Public API ---------------- */
  window.GM = {
    ICONS,
    formatINR,
    escapeHTML,
    getDiscountPercent,
    getProductById,
    getTheme,
    applyTheme,
    toggleTheme,
    getUser,
    setUser,
    logout,
    registerAccount,
    signInAccount,
    demoLogin,
    getCart,
    getCartItemCount,
    getItemQty,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getActivePromo,
    applyPromoCode,
    removePromoCode,
    computeCartTotals,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getCompareList,
    toggleCompare,
    clearCompare,
    addRecentlyViewed,
    getRecentlyViewed,
    getProductReviews,
    addProductReview,
    getOrders,
    saveOrder,
    getOrderById,
    saveAddress,
    getSavedAddress,
    showToast,
    renderHeader,
    renderFooter,
    syncHeaderBadges,
    openCartDrawer,
    closeCartDrawer,
    renderCartDrawer,
    renderCompareDock,
    openCompareModal,
    initConcierge
  };

  // Apply saved theme immediately to prevent flash
  applyTheme(getTheme());
})();
