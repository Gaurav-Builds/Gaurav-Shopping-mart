/* ==========================================================================
   GauravMart — Page Controllers (Shop, Cart, Auth, Checkout, Invoice, Orders)
   ========================================================================== */

(function () {
  const GM = window.GM;

  const DEPT_ICONS = {
    Electronics: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    'Audio & Gaming': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>',
    Fashion: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
    Travel: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/></svg>',
    'Home & Kitchen': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    'Health & Fitness': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    'Beauty & Living': '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>'
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page || 'shop';
    GM.renderHeader(page);
    GM.renderFooter();
    GM.renderCompareDock();
    GM.initConcierge();

    if (page === 'shop') initShopPage();
    if (page === 'cart') initCartPage();
    if (page === 'login') initLoginPage();
    if (page === 'payment') initPaymentPage();
    if (page === 'success') initSuccessPage();
    if (page === 'orders') initOrdersPage();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        GM.closeCartDrawer();
        document.getElementById('quickViewBackdrop')?.classList.remove('open');
        document.getElementById('compareModalBackdrop')?.classList.remove('open');
      }
    });
  });

  /* ========================================================================
     1. SHOP PAGE (index.html)
     ======================================================================== */
  function initShopPage() {
    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get('cat') || (window.location.hash === '#saved' ? 'Saved' : 'All'),
      search: params.get('q') || '',
      maxPrice: 80000,
      topRatedOnly: false,
      dealsOnly: false,
      sort: 'featured'
    };

    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput && state.search) {
      searchInput.value = state.search;
      document.getElementById('globalSearchClear')?.classList.add('visible');
    }

    window.onShopSearchChange = (val) => {
      state.search = val;
      renderCatalog();
    };

    window.selectWishlistFilter = () => {
      state.category = 'Saved';
      renderDepartments();
      renderCategoryPills();
      renderCatalog();
      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
    };

    window.refreshCurrentPageUI = () => {
      renderCatalog();
      renderFlashDeals();
      renderRecentlyViewed();
    };

    window.openProductQuickView = openQuickView;

    // Bind price range & toggles
    const priceRange = document.getElementById('priceRangeInput');
    const priceBadge = document.getElementById('priceRangeBadge');
    priceRange?.addEventListener('input', (e) => {
      state.maxPrice = Number(e.target.value);
      if (priceBadge) priceBadge.textContent = state.maxPrice >= 80000 ? 'Any Price' : `Up to ${GM.formatINR(state.maxPrice)}`;
      renderCatalog();
    });

    const topRatedBtn = document.getElementById('filterTopRated');
    topRatedBtn?.addEventListener('click', () => {
      state.topRatedOnly = !state.topRatedOnly;
      topRatedBtn.classList.toggle('active', state.topRatedOnly);
      renderCatalog();
    });

    const dealsBtn = document.getElementById('filterDealsOnly');
    dealsBtn?.addEventListener('click', () => {
      state.dealsOnly = !state.dealsOnly;
      dealsBtn.classList.toggle('active', state.dealsOnly);
      renderCatalog();
    });

    const sortSelect = document.getElementById('sortSelect');
    sortSelect?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });

    function renderDepartments() {
      const grid = document.getElementById('departmentsGrid');
      if (!grid) return;
      const depts = window.GAURAV_DEPARTMENTS.filter((d) => d.id !== 'All');
      grid.innerHTML = depts
        .map((d) => {
          const count = window.GAURAV_PRODUCTS.filter((p) => p.category === d.id).length;
          return `
            <button type="button" class="dept-card ${state.category === d.id ? 'active' : ''}" data-dept="${GM.escapeHTML(d.id)}">
              <span class="dept-icon">${DEPT_ICONS[d.id] || GM.ICONS.bag}</span>
              <strong>${GM.escapeHTML(d.short)}</strong>
              <span>${count} items</span>
            </button>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-dept]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = state.category === btn.dataset.dept ? 'All' : btn.dataset.dept;
          renderDepartments();
          renderCategoryPills();
          renderCatalog();
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    function renderCategoryPills() {
      const wrap = document.getElementById('categoryPills');
      if (!wrap) return;
      const wishCount = GM.getWishlist().length;
      const pills = [
        ...window.GAURAV_DEPARTMENTS.map((d) => ({ id: d.id, label: d.short })),
        { id: 'Saved', label: `Saved (${wishCount})` }
      ];
      wrap.innerHTML = pills
        .map(
          (p) =>
            `<button type="button" class="pill-btn ${state.category === p.id ? 'active' : ''}" data-cat="${GM.escapeHTML(p.id)}">${GM.escapeHTML(p.label)}</button>`
        )
        .join('');

      wrap.querySelectorAll('[data-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.cat;
          renderDepartments();
          renderCategoryPills();
          renderCatalog();
        });
      });
    }

    function renderFlashDeals() {
      const grid = document.getElementById('flashDealsGrid');
      if (!grid) return;
      const deals = window.GAURAV_PRODUCTS.filter((p) => p.flashDeal).slice(0, 4);
      grid.innerHTML = deals
        .map((p) => {
          const disc = GM.getDiscountPercent(p.price, p.mrp);
          return `
            <article class="flash-card">
              <div class="flash-card-top">
                <img src="${p.image}" alt="${GM.escapeHTML(p.name)}" data-qv="${p.id}">
                <div class="flash-card-meta">
                  <span class="flash-discount-tag">${disc}% OFF</span>
                  <h3 data-qv="${p.id}">${GM.escapeHTML(p.name)}</h3>
                </div>
              </div>
              <div class="flash-price-row">
                <strong>${GM.formatINR(p.price)}</strong>
                <span>${GM.formatINR(p.mrp)}</span>
              </div>
              <div class="stock-meter">
                <div class="stock-meter-label">
                  <span>${p.claimedPercent || 78}% claimed</span>
                  <span>Only ${p.stock} left</span>
                </div>
                <div class="stock-track"><div class="stock-fill" style="width:${p.claimedPercent || 78}%;"></div></div>
              </div>
              <button type="button" class="btn btn-accent btn-sm btn-block" data-flash-add="${p.id}">Grab Deal</button>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-qv]').forEach((el) => {
        el.addEventListener('click', () => openQuickView(el.dataset.qv));
      });
      grid.querySelectorAll('[data-flash-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          GM.addToCart(btn.dataset.flashAdd, 1, null, true);
          renderCatalog();
        });
      });
    }

    function startCountdown() {
      const hEl = document.getElementById('cdHours');
      const mEl = document.getElementById('cdMins');
      const sEl = document.getElementById('cdSecs');
      if (!hEl || !mEl || !sEl) return;

      let remaining = 5 * 3600 + 42 * 60 + 19;
      function tick() {
        const hrs = Math.floor(remaining / 3600);
        const mins = Math.floor((remaining % 3600) / 60);
        const secs = remaining % 60;
        hEl.textContent = String(hrs).padStart(2, '0');
        mEl.textContent = String(mins).padStart(2, '0');
        sEl.textContent = String(secs).padStart(2, '0');
        remaining = remaining > 0 ? remaining - 1 : 6 * 3600;
      }
      tick();
      setInterval(tick, 1000);
    }

    function renderCatalog() {
      const grid = document.getElementById('productsGrid');
      const countEl = document.getElementById('resultCount');
      if (!grid) return;

      const wishlist = GM.getWishlist();
      const compareList = GM.getCompareList();
      const term = state.search.trim().toLowerCase();

      let list = window.GAURAV_PRODUCTS.filter((p) => {
        if (state.category === 'Saved' && !wishlist.includes(p.id)) return false;
        if (state.category !== 'All' && state.category !== 'Saved' && p.category !== state.category) return false;
        if (p.price > state.maxPrice) return false;
        if (state.topRatedOnly && p.rating < 4.8) return false;
        if (state.dealsOnly && GM.getDiscountPercent(p.price, p.mrp) < 30) return false;
        if (term) {
          const hay = `${p.name} ${p.brand} ${p.category} ${p.shortDesc}`.toLowerCase();
          if (!hay.includes(term)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
      else if (state.sort === 'discount') {
        list.sort((a, b) => GM.getDiscountPercent(b.price, b.mrp) - GM.getDiscountPercent(a.price, a.mrp));
      }

      if (countEl) {
        countEl.textContent = `Showing ${list.length} of ${window.GAURAV_PRODUCTS.length} items`;
      }

      if (list.length === 0) {
        grid.style.display = 'block';
        grid.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">${GM.ICONS.search}</div>
            <h3>No products match these filters</h3>
            <p>Try widening your price limit, switching departments, or clearing your search query.</p>
            <button type="button" class="btn btn-primary" id="resetFiltersBtn">Reset All Filters</button>
          </div>
        `;
        document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
          state.category = 'All';
          state.search = '';
          state.maxPrice = 80000;
          state.topRatedOnly = false;
          state.dealsOnly = false;
          if (searchInput) searchInput.value = '';
          if (priceRange) priceRange.value = '80000';
          if (priceBadge) priceBadge.textContent = 'Any Price';
          topRatedBtn?.classList.remove('active');
          dealsBtn?.classList.remove('active');
          renderDepartments();
          renderCategoryPills();
          renderCatalog();
        });
        return;
      }

      grid.style.display = '';
      grid.innerHTML = list
        .map((p) => {
          const disc = GM.getDiscountPercent(p.price, p.mrp);
          const qty = GM.getItemQty(p.id);
          const wished = wishlist.includes(p.id);
          const compared = compareList.includes(p.id);
          const badgeCls = p.badgeType === 'deal' ? 'badge-deal' : p.badgeType === 'new' ? 'badge-new' : '';

          return `
            <article class="product-card">
              <div class="product-media" data-qv="${p.id}">
                <img src="${p.image}" alt="${GM.escapeHTML(p.name)}" loading="lazy">
                <span class="product-badge ${badgeCls}">${GM.escapeHTML(p.badge)}</span>
                <div class="card-float-actions">
                  <button type="button" class="float-circle-btn ${wished ? 'wishlist-active' : ''}" data-wish="${p.id}" title="${wished ? 'Remove from Wishlist' : 'Save to Wishlist'}" aria-label="Toggle wishlist">
                    ${wished ? GM.ICONS.heartFilled : GM.ICONS.heart}
                  </button>
                  <button type="button" class="float-circle-btn ${compared ? 'compare-active' : ''}" data-compare="${p.id}" title="Compare product" aria-label="Toggle compare">
                    ${GM.ICONS.compare}
                  </button>
                </div>
                <div class="quick-view-overlay">
                  <button type="button" class="quick-view-btn" data-qv="${p.id}">
                    ${GM.ICONS.eye} Quick View &amp; Reviews
                  </button>
                </div>
              </div>
              <div class="product-body">
                <div class="product-meta-top">
                  <span class="product-brand">${GM.escapeHTML(p.brand)}</span>
                  <span class="rating-pill"><span class="rating-star">★</span> ${p.rating} <span class="rating-count">(${p.reviewsCount})</span></span>
                </div>
                <h3 class="product-title" data-qv="${p.id}">${GM.escapeHTML(p.name)}</h3>
                <p class="product-short-desc">${GM.escapeHTML(p.shortDesc)}</p>
                <div class="product-footer">
                  <div class="price-block">
                    <span class="price-current">${GM.formatINR(p.price)}</span>
                    <span class="price-mrp">${GM.formatINR(p.mrp)}</span>
                    ${disc > 0 ? `<span class="price-discount">${disc}% off</span>` : ''}
                  </div>
                  ${
                    qty > 0
                      ? `<div class="qty-stepper full-width">
                           <button type="button" class="qty-btn" data-card-dec="${p.id}" aria-label="Decrease quantity">−</button>
                           <span class="qty-value">${qty} in bag</span>
                           <button type="button" class="qty-btn" data-card-inc="${p.id}" aria-label="Increase quantity">+</button>
                         </div>`
                      : `<button type="button" class="btn btn-primary btn-block" data-card-add="${p.id}">Add to Bag</button>`
                  }
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-qv]').forEach((el) => {
        el.addEventListener('click', (e) => {
          if (e.target.closest('.card-float-actions')) return;
          openQuickView(el.dataset.qv);
        });
      });

      grid.querySelectorAll('[data-wish]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          GM.toggleWishlist(btn.dataset.wish);
          renderCategoryPills();
          renderCatalog();
        });
      });

      grid.querySelectorAll('[data-compare]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          GM.toggleCompare(btn.dataset.compare);
          renderCatalog();
        });
      });

      grid.querySelectorAll('[data-card-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          GM.addToCart(btn.dataset.cardAdd, 1);
          renderCatalog();
        });
      });

      grid.querySelectorAll('[data-card-inc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          GM.updateCartQty(btn.dataset.cardInc, 1);
          renderCatalog();
        });
      });

      grid.querySelectorAll('[data-card-dec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          GM.updateCartQty(btn.dataset.cardDec, -1);
          renderCatalog();
        });
      });
    }

    function renderRecentlyViewed() {
      const section = document.getElementById('recentlyViewedSection');
      const grid = document.getElementById('recentlyViewedGrid');
      if (!section || !grid) return;
      const recent = GM.getRecentlyViewed();
      if (recent.length === 0) {
        section.style.display = 'none';
        return;
      }
      section.style.display = 'block';
      grid.innerHTML = recent
        .map(
          (p) => `
        <div class="recent-card" data-recent-id="${p.id}">
          <img src="${p.image}" alt="${GM.escapeHTML(p.name)}">
          <div class="recent-card-info">
            <strong>${GM.escapeHTML(p.name)}</strong>
            <span>${GM.formatINR(p.price)}</span>
          </div>
        </div>`
        )
        .join('');
      grid.querySelectorAll('[data-recent-id]').forEach((card) => {
        card.addEventListener('click', () => openQuickView(card.dataset.recentId));
      });
    }

    /* Quick View Modal with Variants & Customer Reviews */
    function openQuickView(productId) {
      const p = GM.getProductById(productId);
      const backdrop = document.getElementById('quickViewBackdrop');
      const body = document.getElementById('quickViewBody');
      if (!p || !backdrop || !body) return;

      GM.addRecentlyViewed(productId);
      renderRecentlyViewed();

      let selectedVariant = (p.variants && p.variants[0]) || 'Standard';
      let modalQty = 1;
      const disc = GM.getDiscountPercent(p.price, p.mrp);

      function renderModal() {
        const reviews = GM.getProductReviews(p.id);
        body.innerHTML = `
          <div class="modal-grid">
            <div class="modal-media">
              <img src="${p.image}" alt="${GM.escapeHTML(p.name)}">
            </div>
            <div class="modal-content">
              <div class="product-meta-top">
                <span class="product-brand">${GM.escapeHTML(p.brand)} • ${GM.escapeHTML(p.category)}</span>
                <span class="rating-pill"><span class="rating-star">★</span> ${p.rating} (${p.reviewsCount + reviews.length - (p.reviews || []).length} reviews)</span>
              </div>
              <h2 class="section-title" style="font-size:1.5rem;margin-bottom:10px;">${GM.escapeHTML(p.name)}</h2>
              <div class="price-block" style="margin-bottom:12px;">
                <span class="price-current" style="font-size:1.5rem;">${GM.formatINR(p.price)}</span>
                <span class="price-mrp">${GM.formatINR(p.mrp)}</span>
                ${disc > 0 ? `<span class="price-discount">Save ${disc}%</span>` : ''}
              </div>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:10px;">${GM.escapeHTML(p.description)}</p>

              ${
                p.variants && p.variants.length
                  ? `<div class="variant-group">
                       <span class="variant-label">Select Option: ${GM.escapeHTML(selectedVariant)}</span>
                       <div class="variant-chips">
                         ${p.variants
                           .map(
                             (v) =>
                               `<button type="button" class="variant-chip ${v === selectedVariant ? 'active' : ''}" data-variant="${GM.escapeHTML(v)}">${GM.escapeHTML(v)}</button>`
                           )
                           .join('')}
                       </div>
                     </div>`
                  : ''
              }

              <div class="modal-specs">
                ${Object.entries(p.specs)
                  .map(
                    ([k, v]) => `
                  <div class="spec-item">
                    <span>${GM.escapeHTML(k)}</span>
                    <strong>${GM.escapeHTML(v)}</strong>
                  </div>`
                  )
                  .join('')}
              </div>

              <ul class="modal-highlights">
                ${p.highlights.map((h) => `<li>${GM.escapeHTML(h)}</li>`).join('')}
              </ul>

              <div class="modal-actions">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" id="qvDec">−</button>
                  <span class="qty-value" id="qvQty">${modalQty}</span>
                  <button type="button" class="qty-btn" id="qvInc">+</button>
                </div>
                <button type="button" class="btn btn-primary" style="flex:1;" id="qvAddBtn">Add to Bag</button>
                <button type="button" class="btn btn-accent" id="qvBuyNowBtn">Buy Now</button>
              </div>
              <p style="font-size:0.78rem;color:var(--text-muted);margin-top:10px;">${GM.escapeHTML(p.warranty)} • In Stock (${p.stock} units ready to ship)</p>
            </div>
          </div>

          <div class="modal-reviews-section">
            <h3 style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;">Verified Buyer Reviews (${reviews.length})</h3>
            <div class="reviews-list">
              ${reviews
                .map(
                  (r) => `
                <div class="review-card">
                  <div class="review-card-head">
                    <strong>${GM.escapeHTML(r.user)}</strong>
                    <span style="color:#f59e0b;">${'★'.repeat(r.rating)} <small style="color:var(--text-muted);">${GM.escapeHTML(r.date)}</small></span>
                  </div>
                  <p>${GM.escapeHTML(r.text)}</p>
                </div>`
                )
                .join('')}
            </div>
            <form class="review-form" id="qvReviewForm">
              <select class="sort-select" id="qvReviewRating" aria-label="Rating">
                <option value="5">★★★★★ (5)</option>
                <option value="4">★★★★☆ (4)</option>
                <option value="3">★★★☆☆ (3)</option>
              </select>
              <input type="text" class="form-control" id="qvReviewText" placeholder="Share your thoughts about this product..." required>
              <button type="submit" class="btn btn-outline btn-sm">Post Review</button>
            </form>
          </div>
        `;

        body.querySelectorAll('[data-variant]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedVariant = btn.dataset.variant;
            renderModal();
          });
        });

        document.getElementById('qvDec')?.addEventListener('click', () => {
          if (modalQty > 1) {
            modalQty--;
            document.getElementById('qvQty').textContent = modalQty;
          }
        });
        document.getElementById('qvInc')?.addEventListener('click', () => {
          if (modalQty < p.stock) {
            modalQty++;
            document.getElementById('qvQty').textContent = modalQty;
          }
        });
        document.getElementById('qvAddBtn')?.addEventListener('click', () => {
          GM.addToCart(p.id, modalQty, selectedVariant, true);
          backdrop.classList.remove('open');
          renderCatalog();
        });
        document.getElementById('qvBuyNowBtn')?.addEventListener('click', () => {
          GM.addToCart(p.id, modalQty, selectedVariant, false);
          window.location.href = 'payment.html';
        });
        document.getElementById('qvReviewForm')?.addEventListener('submit', (e) => {
          e.preventDefault();
          const txt = document.getElementById('qvReviewText')?.value.trim();
          const rating = document.getElementById('qvReviewRating')?.value;
          if (!txt) return;
          const u = GM.getUser();
          GM.addProductReview(p.id, { user: u ? u.name : 'Verified Shopper', rating, text: txt });
          GM.showToast('Review Published', 'Thank you for sharing your feedback!', 'success');
          renderModal();
        });
      }

      renderModal();
      backdrop.classList.add('open');
    }

    const qvBackdrop = document.getElementById('quickViewBackdrop');
    qvBackdrop?.addEventListener('click', (e) => {
      if (e.target === qvBackdrop) qvBackdrop.classList.remove('open');
    });
    document.getElementById('closeQuickViewBtn')?.addEventListener('click', () => {
      qvBackdrop?.classList.remove('open');
    });

    renderDepartments();
    renderCategoryPills();
    renderFlashDeals();
    renderCatalog();
    renderRecentlyViewed();
    startCountdown();

    const openId = params.get('product');
    if (openId) openQuickView(openId);
  }

  /* ========================================================================
     2. CART PAGE (cart.html)
     ======================================================================== */
  function initCartPage() {
    window.refreshCurrentPageUI = renderCartPage;

    function renderCartPage() {
      const container = document.getElementById('cartPageContent');
      const countLabel = document.getElementById('cartHeaderCount');
      if (!container) return;

      const summary = GM.computeCartTotals();
      if (countLabel) countLabel.textContent = `${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'}`;

      if (summary.items.length === 0) {
        container.innerHTML = `
          <div class="empty-state" style="margin-bottom:56px;">
            <div class="empty-state-icon">${GM.ICONS.bag}</div>
            <h3>Your shopping bag is currently empty</h3>
            <p>Browse 24 curated products across Electronics, Audio, Fashion, Luggage, Home, Fitness, and Gourmet.</p>
            <a href="index.html" class="btn btn-primary btn-lg">Explore GauravMart</a>
          </div>
        `;
        renderCrossSell();
        return;
      }

      const pct = Math.min(100, Math.round((summary.subtotal / summary.freeShippingThreshold) * 100));
      const unlocked = summary.amountToFreeShipping === 0;

      container.innerHTML = `
        <div class="two-col-layout">
          <div>
            <div class="shipping-progress ${unlocked ? 'unlocked' : ''}">
              <div class="shipping-progress-text">
                ${unlocked ? 'Congratulations! You unlocked FREE Express Delivery.' : `Add ${GM.formatINR(summary.amountToFreeShipping)} more to unlock FREE Express Delivery`}
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            </div>

            <div class="surface-card">
              <div class="card-heading">
                <span>Bag Items (${summary.itemCount})</span>
                <button type="button" class="btn btn-ghost btn-sm" id="clearCartBtn">Clear Bag</button>
              </div>
              ${summary.items
                .map(
                  (item) => `
                <div class="cart-item">
                  <div class="cart-item-img"><img src="${item.image}" alt="${GM.escapeHTML(item.name)}"></div>
                  <div class="cart-item-info">
                    <h3>${GM.escapeHTML(item.name)}</h3>
                    <div class="cart-item-meta">${GM.escapeHTML(item.brand)} • Option: <strong>${GM.escapeHTML(item.variant)}</strong> • ${GM.escapeHTML(item.warranty)}</div>
                    <div class="cart-item-actions">
                      <div class="qty-stepper">
                        <button type="button" class="qty-btn" data-dec="${item.id}" data-variant="${GM.escapeHTML(item.variant)}">−</button>
                        <span class="qty-value">${item.qty}</span>
                        <button type="button" class="qty-btn" data-inc="${item.id}" data-variant="${GM.escapeHTML(item.variant)}">+</button>
                      </div>
                      <button type="button" class="btn btn-ghost btn-sm" data-save="${item.id}" data-variant="${GM.escapeHTML(item.variant)}">Move to Wishlist</button>
                      <button type="button" class="btn btn-danger-soft btn-sm" data-remove="${item.id}" data-variant="${GM.escapeHTML(item.variant)}">Remove</button>
                    </div>
                  </div>
                  <div class="cart-item-pricing">
                    <div>
                      <div class="cart-line-total">${GM.formatINR(item.lineTotal)}</div>
                      <div class="cart-unit-price">${GM.formatINR(item.price)} each</div>
                    </div>
                    <span class="price-discount">Save ${GM.formatINR(item.lineMrp - item.lineTotal)}</span>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <aside class="surface-card summary-sticky">
            <h2 class="card-heading">Order Summary</h2>
            ${
              summary.promoCode
                ? `<div class="promo-applied-banner">
                     <span>Code <strong>${GM.escapeHTML(summary.promoCode)}</strong> applied!</span>
                     <button type="button" id="removePromoBtn" style="color:inherit;font-weight:700;">Remove</button>
                   </div>`
                : `<form class="promo-form" id="promoForm">
                     <input type="text" class="form-control" id="promoInput" placeholder="Enter promo code">
                     <button type="submit" class="btn btn-dark btn-sm">Apply</button>
                   </form>
                   <div class="promo-chips">
                     <button type="button" class="promo-chip" data-code="WELCOME10">WELCOME10</button>
                     <button type="button" class="promo-chip" data-code="GAURAV500">GAURAV500</button>
                     <button type="button" class="promo-chip" data-code="MEGA15">MEGA15</button>
                     <button type="button" class="promo-chip" data-code="FREESHIP">FREESHIP</button>
                   </div>`
            }
            <div class="summary-lines">
              <div class="summary-row"><span>Total MRP</span><strong>${GM.formatINR(summary.mrpTotal)}</strong></div>
              <div class="summary-row savings"><span>Catalog Discount</span><strong>− ${GM.formatINR(summary.productSavings)}</strong></div>
              ${summary.promoDiscount > 0 ? `<div class="summary-row savings"><span>Promo (${GM.escapeHTML(summary.promoCode)})</span><strong>− ${GM.formatINR(summary.promoDiscount)}</strong></div>` : ''}
              <div class="summary-row"><span>Delivery</span><strong>${summary.deliveryFee === 0 ? '<span style="color:var(--success);">FREE</span>' : GM.formatINR(summary.deliveryFee)}</strong></div>
            </div>
            <div class="summary-total">
              <span>Total Payable</span>
              <strong>${GM.formatINR(summary.total)}</strong>
            </div>
            <p class="tax-note">Inclusive of all GST &amp; taxes</p>
            ${summary.totalSavings > 0 ? `<div class="savings-pill">You save ${GM.formatINR(summary.totalSavings)} on this order!</div>` : ''}
            <a href="payment.html" class="btn btn-primary btn-lg btn-block">Proceed to Checkout</a>
            <div class="checkout-trust-note">${GM.ICONS.lock} 256-bit Encrypted Checkout • 7-Day Easy Returns</div>
          </aside>
        </div>
      `;

      document.getElementById('clearCartBtn')?.addEventListener('click', () => {
        GM.clearCart();
        renderCartPage();
      });

      container.querySelectorAll('[data-inc]').forEach((b) =>
        b.addEventListener('click', () => {
          GM.updateCartQty(b.dataset.inc, 1, b.dataset.variant);
          renderCartPage();
        })
      );
      container.querySelectorAll('[data-dec]').forEach((b) =>
        b.addEventListener('click', () => {
          GM.updateCartQty(b.dataset.dec, -1, b.dataset.variant);
          renderCartPage();
        })
      );
      container.querySelectorAll('[data-remove]').forEach((b) =>
        b.addEventListener('click', () => {
          GM.removeFromCart(b.dataset.remove, b.dataset.variant);
          renderCartPage();
        })
      );
      container.querySelectorAll('[data-save]').forEach((b) =>
        b.addEventListener('click', () => {
          if (!GM.isWishlisted(b.dataset.save)) GM.toggleWishlist(b.dataset.save);
          GM.removeFromCart(b.dataset.save, b.dataset.variant);
          renderCartPage();
        })
      );

      document.getElementById('promoForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('promoInput')?.value;
        const res = GM.applyPromoCode(code);
        if (!res.ok) GM.showToast('Promo Unavailable', res.error, 'error');
        else GM.showToast('Promo Applied!', res.promo.label, 'success');
        renderCartPage();
      });

      container.querySelectorAll('[data-code]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const res = GM.applyPromoCode(chip.dataset.code);
          if (!res.ok) GM.showToast('Promo Unavailable', res.error, 'error');
          else GM.showToast('Promo Applied!', res.promo.label, 'success');
          renderCartPage();
        });
      });

      document.getElementById('removePromoBtn')?.addEventListener('click', () => {
        GM.removePromoCode();
        GM.showToast('Promo Removed', '', 'info');
        renderCartPage();
      });

      renderCrossSell();
    }

    function renderCrossSell() {
      const wrap = document.getElementById('crossSellGrid');
      if (!wrap) return;
      const inCartIds = new Set(GM.getCart().map((i) => i.id));
      const picks = window.GAURAV_PRODUCTS.filter((p) => !inCartIds.has(p.id)).slice(0, 4);
      wrap.innerHTML = picks
        .map(
          (p) => `
        <article class="product-card">
          <div class="product-media"><img src="${p.image}" alt="${GM.escapeHTML(p.name)}" loading="lazy"></div>
          <div class="product-body">
            <span class="product-brand">${GM.escapeHTML(p.brand)}</span>
            <h3 class="product-title">${GM.escapeHTML(p.name)}</h3>
            <div class="product-footer">
              <div class="price-block"><span class="price-current">${GM.formatINR(p.price)}</span></div>
              <button type="button" class="btn btn-outline btn-sm btn-block" data-cs-add="${p.id}">+ Add to Bag</button>
            </div>
          </div>
        </article>`
        )
        .join('');

      wrap.querySelectorAll('[data-cs-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          GM.addToCart(btn.dataset.csAdd, 1);
          renderCartPage();
        });
      });
    }

    renderCartPage();
  }

  /* ========================================================================
     3. LOGIN & REGISTRATION PAGE (login.html)
     ======================================================================== */
  function initLoginPage() {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect') || 'index.html';

    const tabSignIn = document.getElementById('tabSignIn');
    const tabRegister = document.getElementById('tabRegister');
    const signInForm = document.getElementById('signInForm');
    const registerForm = document.getElementById('registerForm');

    function setTab(mode) {
      const isLogin = mode === 'login';
      tabSignIn?.classList.toggle('active', isLogin);
      tabRegister?.classList.toggle('active', !isLogin);
      if (signInForm) signInForm.style.display = isLogin ? 'block' : 'none';
      if (registerForm) registerForm.style.display = isLogin ? 'none' : 'block';
    }

    tabSignIn?.addEventListener('click', () => setTab('login'));
    tabRegister?.addEventListener('click', () => setTab('register'));

    document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.togglePw);
        if (!input) return;
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    });

    signInForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const idEl = document.getElementById('loginIdentifier');
      const pwEl = document.getElementById('loginPassword');
      const errEl = document.getElementById('loginError');
      if (errEl) errEl.textContent = '';

      if (!idEl.value.trim() || !pwEl.value) {
        if (errEl) errEl.textContent = 'Please enter both your email/username and password.';
        return;
      }

      const res = GM.signInAccount({ identifier: idEl.value, password: pwEl.value });
      if (!res.ok) {
        if (errEl) errEl.textContent = res.error;
        return;
      }
      GM.showToast(`Welcome back, ${res.user.name.split(' ')[0]}!`, 'Redirecting to GauravMart...', 'success');
      setTimeout(() => {
        window.location.href = redirect;
      }, 450);
    });

    registerForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const password = document.getElementById('regPassword').value;
      const errEl = document.getElementById('regError');
      if (errEl) errEl.textContent = '';

      if (name.length < 2) {
        if (errEl) errEl.textContent = 'Please enter your full name.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (errEl) errEl.textContent = 'Please enter a valid email address.';
        return;
      }
      if (password.length < 6) {
        if (errEl) errEl.textContent = 'Password must be at least 6 characters.';
        return;
      }

      const res = GM.registerAccount({ name, email, password });
      if (!res.ok) {
        if (errEl) errEl.textContent = res.error;
        return;
      }
      GM.showToast('Account Created!', `Welcome to GauravMart, ${name.split(' ')[0]}!`, 'success');
      setTimeout(() => {
        window.location.href = redirect;
      }, 450);
    });

    document.getElementById('demoLoginBtn')?.addEventListener('click', () => {
      const user = GM.demoLogin();
      GM.showToast('Demo Account Activated', `Signed in as ${user.name}`, 'success');
      setTimeout(() => {
        window.location.href = redirect;
      }, 400);
    });
  }

  /* ========================================================================
     4. CHECKOUT & PAYMENT PAGE (payment.html)
     ======================================================================== */
  function initPaymentPage() {
    const summaryCheck = GM.computeCartTotals();
    if (summaryCheck.items.length === 0) {
      const shell = document.getElementById('checkoutShell');
      if (shell) {
        shell.innerHTML = `
          <div class="empty-state" style="margin:32px 0 72px;">
            <div class="empty-state-icon">${GM.ICONS.bag}</div>
            <h3>No items ready for checkout</h3>
            <p>Add items to your shopping bag before proceeding to payment.</p>
            <a href="index.html" class="btn btn-primary">Return to Store</a>
          </div>
        `;
      }
      return;
    }

    let deliveryMethod = 'standard';
    let paymentMethod = 'upi';

    // Prefill saved address or signed-in user info
    const saved = GM.getSavedAddress();
    const user = GM.getUser();
    if (saved) {
      ['fullName', 'phone', 'email', 'addressLine', 'city', 'state', 'pincode'].forEach((f) => {
        const el = document.getElementById(f);
        if (el && saved[f]) el.value = saved[f];
      });
    } else if (user) {
      const nEl = document.getElementById('fullName');
      const eEl = document.getElementById('email');
      if (nEl) nEl.value = user.name;
      if (eEl) eEl.value = user.email;
    }

    document.getElementById('fillDemoAddressBtn')?.addEventListener('click', () => {
      const demo = {
        fullName: user ? user.name : 'Gaurav Sharma',
        phone: '9876543210',
        email: user ? user.email : 'gaurav.sharma@example.com',
        addressLine: '402 Horizon Residency, Indiranagar 100 Feet Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038'
      };
      Object.entries(demo).forEach(([k, v]) => {
        const el = document.getElementById(k);
        if (el) {
          el.value = v;
          el.classList.remove('is-invalid');
        }
      });
      GM.showToast('Demo Address Filled', 'Ready for instant checkout verification.', 'info');
    });

    // Delivery radio cards
    document.querySelectorAll('[data-delivery]').forEach((card) => {
      card.addEventListener('click', () => {
        deliveryMethod = card.dataset.delivery;
        document.querySelectorAll('[data-delivery]').forEach((c) => {
          const active = c.dataset.delivery === deliveryMethod;
          c.classList.toggle('selected', active);
          const radio = c.querySelector('input');
          if (radio) radio.checked = active;
        });
        renderCheckoutSummary();
      });
    });

    // Payment tabs
    document.querySelectorAll('[data-pay-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        paymentMethod = tab.dataset.payTab;
        document.querySelectorAll('[data-pay-tab]').forEach((t) => t.classList.toggle('active', t.dataset.payTab === paymentMethod));
        document.querySelectorAll('[data-pay-pane]').forEach((p) => p.classList.toggle('active', p.dataset.payPane === paymentMethod));
        renderCheckoutSummary();
      });
    });

    // UPI quick chips
    document.querySelectorAll('[data-upi-handle]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-upi-handle]').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        const upiEl = document.getElementById('upiId');
        if (upiEl) {
          const prefix = (upiEl.value.split('@')[0] || 'gaurav').replace(/[^a-z0-9._-]/gi, '') || 'gaurav';
          upiEl.value = `${prefix}${chip.dataset.upiHandle}`;
        }
      });
    });

    // Live Virtual Card Preview bindings
    const cardNumInput = document.getElementById('cardNumber');
    const cardHolderInput = document.getElementById('cardHolder');
    const cardExpInput = document.getElementById('cardExpiry');

    cardNumInput?.addEventListener('input', (e) => {
      const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
      const formatted = digits.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = formatted;
      const preview = document.getElementById('vcNumber');
      if (preview) preview.textContent = formatted || '•••• •••• •••• ••••';
    });

    cardHolderInput?.addEventListener('input', (e) => {
      const preview = document.getElementById('vcHolder');
      if (preview) preview.textContent = e.target.value.trim() || 'CARDHOLDER NAME';
    });

    cardExpInput?.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 4);
      if (digits.length >= 3) digits = digits.slice(0, 2) + '/' + digits.slice(2);
      e.target.value = digits;
      const preview = document.getElementById('vcExpiry');
      if (preview) preview.textContent = digits || 'MM/YY';
    });

    function renderCheckoutSummary() {
      const s = GM.computeCartTotals(deliveryMethod, paymentMethod);
      const miniWrap = document.getElementById('checkoutMiniItems');
      const linesWrap = document.getElementById('checkoutSummaryLines');
      const totalEl = document.getElementById('checkoutGrandTotal');
      const payBtn = document.getElementById('placeOrderBtn');

      if (miniWrap) {
        miniWrap.innerHTML = s.items
          .map(
            (i) => `
          <div class="mini-item">
            <img src="${i.image}" alt="${GM.escapeHTML(i.name)}">
            <div class="mini-item-info">
              <strong>${GM.escapeHTML(i.name)}</strong>
              <span>${GM.escapeHTML(i.variant)} • Qty ${i.qty}</span>
            </div>
            <span class="mini-item-price">${GM.formatINR(i.lineTotal)}</span>
          </div>`
          )
          .join('');
      }

      if (linesWrap) {
        linesWrap.innerHTML = `
          <div class="summary-row"><span>Items Subtotal (${s.itemCount})</span><strong>${GM.formatINR(s.subtotal)}</strong></div>
          ${s.promoDiscount > 0 ? `<div class="summary-row savings"><span>Promo (${GM.escapeHTML(s.promoCode)})</span><strong>− ${GM.formatINR(s.promoDiscount)}</strong></div>` : ''}
          <div class="summary-row"><span>Delivery (${deliveryMethod === 'sameday' ? 'Same-Day' : deliveryMethod === 'express' ? 'Express' : 'Standard'})</span><strong>${s.deliveryFee === 0 ? '<span style="color:var(--success);">FREE</span>' : GM.formatINR(s.deliveryFee)}</strong></div>
          ${s.codFee > 0 ? `<div class="summary-row"><span>COD Handling</span><strong>${GM.formatINR(s.codFee)}</strong></div>` : ''}
        `;
      }

      if (totalEl) totalEl.textContent = GM.formatINR(s.total);
      if (payBtn && !payBtn.disabled) {
        payBtn.textContent = paymentMethod === 'cod' ? `Place COD Order • ${GM.formatINR(s.total)}` : `Pay Securely • ${GM.formatINR(s.total)}`;
      }
    }

    document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = [
        { id: 'fullName', check: (v) => v.length >= 2, msg: 'Enter recipient full name' },
        { id: 'phone', check: (v) => /^\d{10}$/.test(v.replace(/\D/g, '')), msg: 'Enter a valid 10-digit mobile number' },
        { id: 'email', check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email address' },
        { id: 'addressLine', check: (v) => v.length >= 6, msg: 'Enter complete street address' },
        { id: 'city', check: (v) => v.length >= 2, msg: 'Enter city' },
        { id: 'state', check: (v) => v.length >= 2, msg: 'Enter state' },
        { id: 'pincode', check: (v) => /^\d{6}$/.test(v.trim()), msg: 'Enter 6-digit PIN code' }
      ];

      let valid = true;
      const addr = {};
      fields.forEach((f) => {
        const el = document.getElementById(f.id);
        const val = (el?.value || '').trim();
        addr[f.id] = val;
        const ok = f.check(val);
        el?.classList.toggle('is-invalid', !ok);
        if (!ok && valid) {
          valid = false;
          GM.showToast('Missing Details', f.msg, 'error');
          el?.focus();
        }
      });
      if (!valid) return;

      let paymentLabel = 'Cash on Delivery';
      if (paymentMethod === 'upi') {
        const upi = (document.getElementById('upiId')?.value || '').trim();
        if (!/^[\w.-]+@[\w.-]+$/.test(upi)) {
          GM.showToast('Invalid UPI ID', 'Use a format like name@okaxis or name@ybl', 'error');
          document.getElementById('upiId')?.focus();
          return;
        }
        paymentLabel = `UPI (${upi})`;
      } else if (paymentMethod === 'card') {
        const num = (cardNumInput?.value || '').replace(/\s/g, '');
        const exp = (cardExpInput?.value || '').trim();
        const cvv = (document.getElementById('cardCvv')?.value || '').trim();
        if (num.length < 16 || !/^\d{2}\/\d{2}$/.test(exp) || cvv.length < 3) {
          GM.showToast('Invalid Card Details', 'Enter a 16-digit card number, MM/YY expiry, and 3-digit CVV.', 'error');
          return;
        }
        paymentLabel = `Card ending •••• ${num.slice(-4)}`;
      } else if (paymentMethod === 'netbanking') {
        const bank = document.getElementById('bankSelect')?.value || 'HDFC Bank';
        paymentLabel = `Net Banking (${bank})`;
      }

      GM.saveAddress(addr);

      const btn = document.getElementById('placeOrderBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner"></span> Authorizing Payment...`;
      }

      const totals = GM.computeCartTotals(deliveryMethod, paymentMethod);
      const etaDays = deliveryMethod === 'sameday' ? 0 : deliveryMethod === 'express' ? 2 : 4;
      const etaDate = new Date();
      etaDate.setDate(etaDate.getDate() + etaDays);

      const order = {
        id: 'GM-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000),
        createdAt: new Date().toISOString(),
        eta: etaDays === 0 ? 'Today by 9:00 PM' : etaDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
        status: 'Order Confirmed',
        deliveryMethod,
        paymentMethod,
        paymentLabel,
        shipping: addr,
        items: totals.items.map((i) => ({
          id: i.id,
          name: i.name,
          brand: i.brand,
          image: i.image,
          variant: i.variant,
          price: i.price,
          qty: i.qty,
          lineTotal: i.lineTotal
        })),
        subtotal: totals.subtotal,
        promoCode: totals.promoCode,
        promoDiscount: totals.promoDiscount,
        deliveryFee: totals.deliveryFee,
        codFee: totals.codFee,
        total: totals.total,
        totalSavings: totals.totalSavings
      };

      setTimeout(() => {
        GM.saveOrder(order);
        GM.clearCart();
        window.location.href = `success.html?order=${encodeURIComponent(order.id)}`;
      }, 950);
    });

    renderCheckoutSummary();
  }

  /* ========================================================================
     5. ORDER CONFIRMATION & PRINTABLE INVOICE PAGE (success.html)
     ======================================================================== */
  function initSuccessPage() {
    const container = document.getElementById('confirmationContent');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('order');
    const order = (id && GM.getOrderById(id)) || GM.getOrders()[0] || null;

    if (!order) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${GM.ICONS.box}</div>
          <h3>No recent order found</h3>
          <p>Start shopping to generate your first GauravMart order and printable GST invoice.</p>
          <a href="index.html" class="btn btn-primary">Explore Store</a>
        </div>
      `;
      return;
    }

    const placedDate = new Date(order.createdAt).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    container.innerHTML = `
      <div class="confirmation-card">
        <div class="confirmation-header">
          <div class="success-badge-ring">${GM.ICONS.check}</div>
          <h1>Order Confirmed!</h1>
          <p>Thank you, <strong>${GM.escapeHTML(order.shipping.fullName)}</strong>. A confirmation receipt has been prepared for <strong>${GM.escapeHTML(order.shipping.email)}</strong>.</p>
          <button type="button" class="order-id-pill" id="copyOrderIdBtn" title="Click to copy Order ID">
            Order #${GM.escapeHTML(order.id)}
          </button>
        </div>

        <div class="invoice-meta-grid">
          <div class="invoice-meta-box">
            <span>Shipping Destination</span>
            <strong>${GM.escapeHTML(order.shipping.fullName)}</strong>
            <small>${GM.escapeHTML(order.shipping.addressLine)}, ${GM.escapeHTML(order.shipping.city)}, ${GM.escapeHTML(order.shipping.state)} – ${GM.escapeHTML(order.shipping.pincode)}</small>
          </div>
          <div class="invoice-meta-box">
            <span>Estimated Delivery</span>
            <strong style="color:var(--success);">${GM.escapeHTML(order.eta)}</strong>
            <small>Placed on ${GM.escapeHTML(placedDate)}</small>
          </div>
          <div class="invoice-meta-box">
            <span>Payment Method</span>
            <strong>${GM.escapeHTML(order.paymentLabel)}</strong>
            <small>Status: ${order.paymentMethod === 'cod' ? 'Pay on Delivery' : 'Paid & Verified'}</small>
          </div>
        </div>

        <table class="invoice-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${order.items
              .map(
                (i) => `
              <tr>
                <td>
                  <strong>${GM.escapeHTML(i.name)}</strong><br>
                  <small style="color:var(--text-muted);">${GM.escapeHTML(i.brand)} • ${GM.escapeHTML(i.variant)}</small>
                </td>
                <td>${i.qty}</td>
                <td>${GM.formatINR(i.lineTotal)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>

        <div style="max-width:340px;margin-left:auto;">
          <div class="summary-row" style="margin-bottom:8px;"><span>Subtotal</span><strong>${GM.formatINR(order.subtotal)}</strong></div>
          ${order.promoDiscount > 0 ? `<div class="summary-row savings" style="margin-bottom:8px;"><span>Promo (${GM.escapeHTML(order.promoCode)})</span><strong>− ${GM.formatINR(order.promoDiscount)}</strong></div>` : ''}
          <div class="summary-row" style="margin-bottom:8px;"><span>Delivery</span><strong>${order.deliveryFee === 0 ? 'FREE' : GM.formatINR(order.deliveryFee)}</strong></div>
          ${order.codFee > 0 ? `<div class="summary-row" style="margin-bottom:8px;"><span>COD Fee</span><strong>${GM.formatINR(order.codFee)}</strong></div>` : ''}
          <div class="summary-total" style="padding-top:12px;border-top:1px solid var(--border-light);">
            <span>Grand Total</span>
            <strong>${GM.formatINR(order.total)}</strong>
          </div>
        </div>

        <div class="confirmation-actions">
          <button type="button" class="btn btn-outline" id="printInvoiceBtn">Print / Save Invoice PDF</button>
          <a href="orders.html" class="btn btn-dark">Track My Orders</a>
          <a href="index.html" class="btn btn-primary">Continue Shopping</a>
        </div>
      </div>
    `;

    document.getElementById('printInvoiceBtn')?.addEventListener('click', () => window.print());
    document.getElementById('copyOrderIdBtn')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(order.id).catch(() => {});
      GM.showToast('Order ID Copied', order.id, 'info');
    });
  }

  /* ========================================================================
     6. ORDERS HISTORY PAGE (orders.html)
     ======================================================================== */
  function initOrdersPage() {
    const listWrap = document.getElementById('ordersList');
    if (!listWrap) return;

    const orders = GM.getOrders();
    if (orders.length === 0) {
      listWrap.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">${GM.ICONS.box}</div>
          <h3>You haven't placed any orders yet</h3>
          <p>Once you complete checkout, your orders, live fulfillment stages, and printable invoices will appear here.</p>
          <a href="index.html" class="btn btn-primary btn-lg">Start Shopping</a>
        </div>
      `;
      return;
    }

    listWrap.innerHTML = orders
      .map((order) => {
        const dateStr = new Date(order.createdAt).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        });
        return `
          <article class="order-card">
            <div class="order-card-header">
              <div class="order-header-meta">
                <div><span>Order ID</span><strong>${GM.escapeHTML(order.id)}</strong></div>
                <div><span>Placed On</span><strong>${GM.escapeHTML(dateStr)}</strong></div>
                <div><span>Total Paid</span><strong>${GM.formatINR(order.total)}</strong></div>
                <div><span>Est. Delivery</span><strong>${GM.escapeHTML(order.eta)}</strong></div>
              </div>
              <span class="status-pill">● ${GM.escapeHTML(order.status)}</span>
            </div>
            <div class="order-card-body">
              <div class="order-timeline">
                <div class="timeline-step done"><span class="timeline-dot"></span> Order Confirmed</div>
                <div class="timeline-step done"><span class="timeline-dot"></span> Quality Checked</div>
                <div class="timeline-step"><span class="timeline-dot"></span> Dispatched</div>
                <div class="timeline-step"><span class="timeline-dot"></span> Delivered</div>
              </div>
              <div class="order-items-strip">
                ${order.items
                  .map(
                    (i) => `
                  <div class="mini-item">
                    <img src="${i.image}" alt="${GM.escapeHTML(i.name)}">
                    <div class="mini-item-info">
                      <strong>${GM.escapeHTML(i.name)}</strong>
                      <span>${GM.escapeHTML(i.variant)} • Qty ${i.qty}</span>
                    </div>
                    <span class="mini-item-price">${GM.formatINR(i.lineTotal)}</span>
                  </div>`
                  )
                  .join('')}
              </div>
              <div class="order-card-footer">
                <span style="font-size:0.84rem;color:var(--text-muted);">Paid via ${GM.escapeHTML(order.paymentLabel)} • Delivering to ${GM.escapeHTML(order.shipping.city)}</span>
                <div style="display:flex;gap:10px;">
                  <button type="button" class="btn btn-outline btn-sm" data-reorder="${GM.escapeHTML(order.id)}">Buy Again</button>
                  <a href="success.html?order=${encodeURIComponent(order.id)}" class="btn btn-primary btn-sm">View Invoice</a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    listWrap.querySelectorAll('[data-reorder]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const order = GM.getOrderById(btn.dataset.reorder);
        if (!order) return;
        order.items.forEach((i) => GM.addToCart(i.id, i.qty, i.variant, false));
        GM.openCartDrawer();
      });
    });
  }
})();
