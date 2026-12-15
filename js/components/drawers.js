(function (global) {
  'use strict';

  function ensureOverlaysMounted() {
    if (document.getElementById('cart-drawer')) return;

    const wrapper = document.createElement('div');
    wrapper.innerHTML =
      '<div class="drawer-backdrop" id="overlay-backdrop"></div>' +
      '<aside class="side-drawer" id="cart-drawer" aria-label="Shopping Bag" aria-hidden="true">' +
      '  <div class="drawer-header">' +
      '    <h2 class="drawer-title">Your Bag (<span id="drawer-bag-count">0</span>)</h2>' +
      '    <button type="button" class="icon-btn" data-close-overlay aria-label="Close bag">&times;</button>' +
      '  </div>' +
      '  <div class="drawer-body" id="cart-drawer-body"></div>' +
      '  <div class="drawer-footer" id="cart-drawer-footer"></div>' +
      '</aside>' +
      '<aside class="side-drawer" id="search-drawer" aria-label="Search Products" aria-hidden="true">' +
      '  <div class="drawer-header">' +
      '    <h2 class="drawer-title">Search Taffykids</h2>' +
      '    <button type="button" class="icon-btn" data-close-overlay aria-label="Close search">&times;</button>' +
      '  </div>' +
      '  <div class="drawer-body">' +
      '    <div class="search-input-wrap">' +
      '      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
      '      </svg>' +
      '      <input type="search" id="live-search-input" placeholder="Search dresses, co-ord sets, Y2K, boys...">' +
      '    </div>' +
      '    <div class="search-results-list" id="live-search-results"></div>' +
      '  </div>' +
      '</aside>' +
      '<aside class="side-drawer" id="wishlist-drawer" aria-label="Wishlist" aria-hidden="true">' +
      '  <div class="drawer-header">' +
      '    <h2 class="drawer-title">Saved Styles</h2>' +
      '    <button type="button" class="icon-btn" data-close-overlay aria-label="Close wishlist">&times;</button>' +
      '  </div>' +
      '  <div class="drawer-body" id="wishlist-drawer-body"></div>' +
      '</aside>' +
      '<div class="modal" id="quickview-modal" aria-hidden="true">' +
      '  <div class="modal-backdrop" data-close-overlay></div>' +
      '  <div class="modal-card" id="quickview-card"></div>' +
      '</div>' +
      '<div class="modal" id="checkout-modal" aria-hidden="true">' +
      '  <div class="modal-backdrop" data-close-overlay></div>' +
      '  <div class="modal-card modal-card--narrow" id="checkout-card"></div>' +
      '</div>';

    document.body.appendChild(wrapper);
  }

  function closeAll() {
    ['cart-drawer', 'search-drawer', 'wishlist-drawer', 'quickview-modal', 'checkout-modal'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
    const backdrop = document.getElementById('overlay-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  function openDrawer(id) {
    closeAll();
    const drawer = document.getElementById(id);
    const backdrop = document.getElementById('overlay-backdrop');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function renderCart() {
    const store = global.TaffyStore;
    const state = store.getState();
    const totals = store.getTotals();
    const threshold = global.TaffyData.SITE_META.freeShippingThreshold;

    const countEl = document.getElementById('drawer-bag-count');
    const bodyEl = document.getElementById('cart-drawer-body');
    const footerEl = document.getElementById('cart-drawer-footer');
    if (!bodyEl || !footerEl) return;

    if (countEl) countEl.textContent = String(totals.itemCount);

    if (state.cart.length === 0) {
      bodyEl.innerHTML =
        '<div class="empty-state">' +
        '  <h3>Your bag is feeling light</h3>' +
        '  <p>Explore new drops, birthday dresses, and co-ord sets for ages 2-12.</p>' +
        '  <a href="collections.html" class="btn btn--primary btn--sm">Explore New Arrivals</a>' +
        '</div>';
      footerEl.innerHTML = '';
      return;
    }

    const progress = Math.min(100, Math.round(((totals.subtotal - totals.discount) / threshold) * 100));
    const meterMessage =
      totals.freeShippingRemaining > 0
        ? 'Add ' + store.formatINR(totals.freeShippingRemaining) + ' more for FREE pan-India shipping'
        : 'Awesome! You unlocked FREE pan-India shipping.';

    const itemsHtml = state.cart
      .map(function (line) {
        const p = store.findProduct(line.productId);
        if (!p) return '';
        return (
          '<div class="cart-item">' +
          '  <img class="cart-item-img" src="' + p.images[0] + '" alt="' + p.name + '">' +
          '  <div>' +
          '    <a href="product.html?id=' + encodeURIComponent(p.slug) + '" class="cart-item-title">' + p.name + '</a>' +
          '    <div class="cart-item-meta">Age: ' + line.size + ' &middot; ' + p.color + '</div>' +
          '    <div class="cart-item-controls">' +
          '      <div class="qty-stepper">' +
          '        <button type="button" data-qty-delta="-1" data-pid="' + p.id + '" data-size="' + line.size + '" aria-label="Decrease quantity">&minus;</button>' +
          '        <span>' + line.quantity + '</span>' +
          '        <button type="button" data-qty-delta="1" data-pid="' + p.id + '" data-size="' + line.size + '" aria-label="Increase quantity">+</button>' +
          '      </div>' +
          '      <strong>' + store.formatINR(p.price * line.quantity) + '</strong>' +
          '    </div>' +
          '    <button type="button" class="remove-item-btn" data-remove-pid="' + p.id + '" data-size="' + line.size + '">Remove</button>' +
          '  </div>' +
          '</div>'
        );
      })
      .join('');

    bodyEl.innerHTML =
      '<div class="shipping-meter">' +
      '  <p>' + meterMessage + '</p>' +
      '  <div class="shipping-track"><div class="shipping-fill" style="width:' + progress + '%"></div></div>' +
      '</div>' +
      '<div class="cart-items">' + itemsHtml + '</div>';

    footerEl.innerHTML =
      '<form class="promo-row" id="cart-promo-form">' +
      '  <input type="text" id="cart-promo-input" placeholder="Promo code (TAFFY10)" value="' + (totals.promoCode || '') + '">' +
      '  <button type="submit" class="btn btn--outline btn--sm">Apply</button>' +
      '</form>' +
      '<div class="cart-summary-row"><span>Subtotal</span><span>' + store.formatINR(totals.subtotal) + '</span></div>' +
      (totals.discount > 0
        ? '<div class="cart-summary-row" style="color: var(--color-success);"><span>Promo (' + totals.promoCode + ')</span><span>-' + store.formatINR(totals.discount) + '</span></div>'
        : '') +
      '<div class="cart-summary-row"><span>Shipping</span><span>' + (totals.shipping === 0 ? 'FREE' : store.formatINR(totals.shipping)) + '</span></div>' +
      '<div class="cart-summary-row cart-summary-row--total"><span>Total</span><span>' + store.formatINR(totals.total) + '</span></div>' +
      '<button type="button" class="btn btn--accent btn--full" id="proceed-checkout-btn">Proceed to Checkout</button>';
  }

  function renderWishlist() {
    const store = global.TaffyStore;
    const ids = store.getState().wishlist;
    const bodyEl = document.getElementById('wishlist-drawer-body');
    if (!bodyEl) return;

    if (ids.length === 0) {
      bodyEl.innerHTML =
        '<div class="empty-state">' +
        '  <h3>No saved styles yet</h3>' +
        '  <p>Tap the heart icon on any outfit to save it for later.</p>' +
        '  <a href="collections.html" class="btn btn--outline btn--sm">Browse Styles</a>' +
        '</div>';
      return;
    }

    bodyEl.innerHTML =
      '<div class="cart-items">' +
      ids
        .map(function (id) {
          const p = store.findProduct(id);
          if (!p) return '';
          return (
            '<div class="cart-item">' +
            '  <img class="cart-item-img" src="' + p.images[0] + '" alt="' + p.name + '">' +
            '  <div>' +
            '    <a href="product.html?id=' + encodeURIComponent(p.slug) + '" class="cart-item-title">' + p.name + '</a>' +
            '    <div class="cart-item-meta">' + store.formatINR(p.price) + ' &middot; ' + p.category + '</div>' +
            '    <div style="display:flex; gap:0.5rem; margin-top:0.65rem;">' +
            '      <button type="button" class="btn btn--primary btn--sm" data-wish-move="' + p.id + '" data-size="' + p.sizes[0] + '">Move to Bag</button>' +
            '      <button type="button" class="remove-item-btn" data-wish-remove="' + p.id + '">Remove</button>' +
            '    </div>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('') +
      '</div>';
  }

  function renderSearchResults(query) {
    const container = document.getElementById('live-search-results');
    if (!container) return;

    const term = String(query || '').trim().toLowerCase();
    const matches = global.TaffyData.PRODUCTS.filter(function (p) {
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.trend.toLowerCase().includes(term) ||
        p.occasion.toLowerCase().includes(term) ||
        p.gender.toLowerCase().includes(term)
      );
    }).slice(0, 8);

    if (matches.length === 0) {
      container.innerHTML = '<p style="font-size:0.875rem; color:var(--color-ink-muted);">No matching styles found. Try "Dress", "Co-ord", or "Boys".</p>';
      return;
    }

    container.innerHTML = matches
      .map(function (p) {
        return (
          '<a href="product.html?id=' + encodeURIComponent(p.slug) + '" class="search-result-item">' +
          '  <img src="' + p.images[0] + '" alt="' + p.name + '">' +
          '  <div>' +
          '    <div style="font-size:0.85rem; font-weight:600; line-height:1.3;">' + p.name + '</div>' +
          '    <div style="font-size:0.75rem; color:var(--color-ink-muted); margin-top:0.2rem;">' + p.gender + ' &middot; ' + global.TaffyStore.formatINR(p.price) + '</div>' +
          '  </div>' +
          '</a>'
        );
      })
      .join('');
  }

  function openQuickView(productId) {
    const product = global.TaffyStore.findProduct(productId);
    const modal = document.getElementById('quickview-modal');
    const card = document.getElementById('quickview-card');
    if (!product || !modal || !card) return;

    let selectedSize = product.sizes[0];
    const sizePills = product.sizes
      .map(function (size, idx) {
        return (
          '<button type="button" class="size-pill' + (idx === 0 ? ' is-selected' : '') + '" data-qv-size="' + size + '">' +
          size +
          '</button>'
        );
      })
      .join('');

    card.innerHTML =
      '<button type="button" class="modal-close" data-close-overlay aria-label="Close quick view">&times;</button>' +
      '<div class="quickview-layout">' +
      '  <img class="quickview-img" src="' + product.images[0] + '" alt="' + product.name + '">' +
      '  <div>' +
      '    <span class="section-eyebrow">' + product.gender + ' &middot; ' + product.trend + '</span>' +
      '    <h2 style="font-size:1.35rem; line-height:1.25;">' + product.name + '</h2>' +
      '    <div class="product-price-row" style="margin-top:0.75rem;">' +
      '      <span class="price-current" style="font-size:1.25rem;">' + global.TaffyStore.formatINR(product.price) + '</span>' +
      '      <span class="price-mrp">' + global.TaffyStore.formatINR(product.mrp) + '</span>' +
      '    </div>' +
      '    <p style="margin-top:0.85rem; font-size:0.875rem; color:var(--color-ink-muted);">' + product.description + '</p>' +
      '    <div style="margin-top:1.15rem; font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">Select Age Size</div>' +
      '    <div class="size-pills">' + sizePills + '</div>' +
      '    <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">' +
      '      <button type="button" class="btn btn--accent" id="qv-add-btn">Add to Bag</button>' +
      '      <a href="product.html?id=' + encodeURIComponent(product.slug) + '" class="btn btn--outline">Full Details</a>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    card.querySelectorAll('[data-qv-size]').forEach(function (pill) {
      pill.addEventListener('click', function () {
        card.querySelectorAll('[data-qv-size]').forEach(function (btn) { btn.classList.remove('is-selected'); });
        pill.classList.add('is-selected');
        selectedSize = pill.getAttribute('data-qv-size');
      });
    });

    const addBtn = document.getElementById('qv-add-btn');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        global.TaffyStore.addToCart(product.id, selectedSize, 1);
        global.TaffyShell.showToast('Added (' + selectedSize + ') to bag');
        openCart();
      });
    }

    closeAll();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function openCheckoutModal() {
    const totals = global.TaffyStore.getTotals();
    const modal = document.getElementById('checkout-modal');
    const card = document.getElementById('checkout-card');
    if (!modal || !card) return;

    card.innerHTML =
      '<button type="button" class="modal-close" data-close-overlay aria-label="Close checkout">&times;</button>' +
      '<span class="section-eyebrow">Express D2C Checkout</span>' +
      '<h2 style="font-size:1.4rem; margin-bottom:0.35rem;">Complete Your Order</h2>' +
      '<p style="font-size:0.85rem; color:var(--color-ink-muted); margin-bottom:1.15rem;">Order Total: <strong>' + global.TaffyStore.formatINR(totals.total) + '</strong> (' + totals.itemCount + ' item' + (totals.itemCount === 1 ? '' : 's') + ')</p>' +
      '<form class="form-grid" id="checkout-form">' +
      '  <div class="form-row-2">' +
      '    <div class="field"><label for="co-name">Parent Full Name</label><input id="co-name" required placeholder="Ananya Sharma"></div>' +
      '    <div class="field"><label for="co-phone">Mobile Number</label><input id="co-phone" type="tel" required placeholder="+91 98200 00000"></div>' +
      '  </div>' +
      '  <div class="field"><label for="co-address">Delivery Address</label><input id="co-address" required placeholder="Flat / Street / Landmark"></div>' +
      '  <div class="form-row-2">' +
      '    <div class="field"><label for="co-city">City</label><input id="co-city" required placeholder="Mumbai"></div>' +
      '    <div class="field"><label for="co-pin">PIN Code</label><input id="co-pin" required pattern="[0-9]{6}" placeholder="400072"></div>' +
      '  </div>' +
      '  <div class="field">' +
      '    <label for="co-payment">Payment Mode</label>' +
      '    <select id="co-payment">' +
      '      <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>' +
      '      <option value="Card">Credit / Debit Card</option>' +
      '      <option value="COD">Cash on Delivery (COD)</option>' +
      '    </select>' +
      '  </div>' +
      '  <button type="submit" class="btn btn--accent btn--full">Place Order &bull; ' + global.TaffyStore.formatINR(totals.total) + '</button>' +
      '</form>';

    const form = document.getElementById('checkout-form');
    if (form) {
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        const orderId = 'TK' + Math.floor(100000 + Math.random() * 900000);
        const customerName = document.getElementById('co-name').value.trim();
        global.TaffyStore.clearCart();
        card.innerHTML =
          '<button type="button" class="modal-close" data-close-overlay aria-label="Close confirmation">&times;</button>' +
          '<div style="text-align:center; padding:1.5rem 0.5rem;">' +
          '  <span class="badge badge--new" style="margin-bottom:0.75rem;">Order Confirmed</span>' +
          '  <h2 style="font-size:1.55rem;">Thank you, ' + customerName + '!</h2>' +
          '  <p style="margin-top:0.65rem; font-size:0.9rem; color:var(--color-ink-muted);">Order <strong>#' + orderId + '</strong> has been scheduled for dispatch from our Andheri, Mumbai studio (2-3 business days delivery).</p>' +
          '  <a href="collections.html" class="btn btn--primary" style="margin-top:1.35rem;">Continue Shopping</a>' +
          '</div>';
      });
    }

    closeAll();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function openCart() {
    renderCart();
    openDrawer('cart-drawer');
  }

  function openSearch() {
    renderSearchResults('');
    openDrawer('search-drawer');
    const input = document.getElementById('live-search-input');
    if (input) setTimeout(function () { input.focus(); }, 100);
  }

  function openWishlist() {
    renderWishlist();
    openDrawer('wishlist-drawer');
  }

  function bindOverlayEvents() {
    document.addEventListener('click', function (event) {
      if (event.target.closest('#open-cart-btn')) {
        openCart();
        return;
      }
      if (event.target.closest('#open-search-btn')) {
        openSearch();
        return;
      }
      if (event.target.closest('#open-wishlist-btn')) {
        openWishlist();
        return;
      }
      if (event.target.closest('[data-close-overlay]') || event.target.id === 'overlay-backdrop') {
        closeAll();
        return;
      }

      const qtyBtn = event.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const delta = Number(qtyBtn.getAttribute('data-qty-delta'));
        global.TaffyStore.updateQuantity(qtyBtn.getAttribute('data-pid'), qtyBtn.getAttribute('data-size'), delta);
        renderCart();
        return;
      }

      const removeBtn = event.target.closest('[data-remove-pid]');
      if (removeBtn) {
        global.TaffyStore.removeFromCart(removeBtn.getAttribute('data-remove-pid'), removeBtn.getAttribute('data-size'));
        renderCart();
        return;
      }

      const moveBtn = event.target.closest('[data-wish-move]');
      if (moveBtn) {
        const pid = moveBtn.getAttribute('data-wish-move');
        const size = moveBtn.getAttribute('data-size');
        global.TaffyStore.addToCart(pid, size, 1);
        global.TaffyStore.toggleWishlist(pid);
        if (global.TaffyProductCard) global.TaffyProductCard.refreshWishlistButtons();
        openCart();
        return;
      }

      const wishRemove = event.target.closest('[data-wish-remove]');
      if (wishRemove) {
        global.TaffyStore.toggleWishlist(wishRemove.getAttribute('data-wish-remove'));
        if (global.TaffyProductCard) global.TaffyProductCard.refreshWishlistButtons();
        renderWishlist();
        return;
      }

      if (event.target.closest('#proceed-checkout-btn')) {
        openCheckoutModal();
      }
    });

    document.addEventListener('submit', function (event) {
      if (event.target.id === 'cart-promo-form') {
        event.preventDefault();
        const input = document.getElementById('cart-promo-input');
        const res = global.TaffyStore.applyPromoCode(input ? input.value : '');
        global.TaffyShell.showToast(res.message);
        renderCart();
      }
    });

    document.addEventListener('input', function (event) {
      if (event.target.id === 'live-search-input') {
        renderSearchResults(event.target.value);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeAll();
    });
  }

  function initDrawers() {
    ensureOverlaysMounted();
    bindOverlayEvents();
  }

  global.TaffyDrawers = {
    init: initDrawers,
    openCart: openCart,
    openSearch: openSearch,
    openWishlist: openWishlist,
    openQuickView: openQuickView,
    closeAll: closeAll
  };
})(window);
