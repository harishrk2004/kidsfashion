(function (global) {
  'use strict';

  function discountPercent(product) {
    if (!product.mrp || product.mrp <= product.price) return 0;
    return Math.round(((product.mrp - product.price) / product.mrp) * 100);
  }

  function renderProductCard(product) {
    const store = global.TaffyStore;
    const wishlisted = store.isWishlisted(product.id);
    const pct = discountPercent(product);
    const badgeClass = product.isNew ? 'badge--new' : 'badge--best';

    const sizeButtons = product.sizes
      .map(function (size) {
        return (
          '<button type="button" class="quick-size-btn" data-quick-add="' +
          product.id +
          '" data-size="' +
          size +
          '">' +
          size +
          '</button>'
        );
      })
      .join('');

    return (
      '<article class="product-card" data-product-id="' + product.id + '">' +
      '  <div class="product-media">' +
      '    <a href="product.html?id=' + encodeURIComponent(product.slug) + '">' +
      '      <img src="' + product.images[0] + '" alt="' + product.name + '" loading="lazy">' +
      '    </a>' +
      '    <div class="product-badges">' +
      (product.badge ? '<span class="badge ' + badgeClass + '">' + product.badge + '</span>' : '') +
      (pct > 0 ? '<span class="badge badge--sale">' + pct + '% OFF</span>' : '') +
      '    </div>' +
      '    <button type="button" class="wishlist-btn' + (wishlisted ? ' is-active' : '') + '" data-wishlist-toggle="' + product.id + '" aria-label="Save to wishlist">' +
      '      <svg width="16" height="16" viewBox="0 0 24 24" fill="' + (wishlisted ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2">' +
      '        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
      '      </svg>' +
      '    </button>' +
      '    <div class="quick-size-bar">' +
      '      <span class="quick-size-label">Quick Add Age</span>' +
      '      <div class="quick-size-list">' + sizeButtons + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="product-info">' +
      '    <div class="product-meta-row">' +
      '      <span>' + product.gender + ' &middot; ' + product.category + '</span>' +
      '      <span>' + product.trend + '</span>' +
      '    </div>' +
      '    <h3 class="product-title">' +
      '      <a href="product.html?id=' + encodeURIComponent(product.slug) + '">' + product.name + '</a>' +
      '    </h3>' +
      '    <div class="product-price-row">' +
      '      <span class="price-current">' + store.formatINR(product.price) + '</span>' +
      (product.mrp > product.price
        ? '<span class="price-mrp">' + store.formatINR(product.mrp) + '</span>' +
          '<span class="price-discount">Save ' + store.formatINR(product.mrp - product.price) + '</span>'
        : '') +
      '    </div>' +
      '    <div class="product-card-actions">' +
      '      <button type="button" class="btn btn--outline btn--sm" data-quick-view="' + product.id + '">Quick View</button>' +
      '      <button type="button" class="btn btn--primary btn--sm" data-quick-add="' + product.id + '" data-size="' + product.sizes[0] + '">Add</button>' +
      '    </div>' +
      '  </div>' +
      '</article>'
    );
  }

  function refreshWishlistButtons() {
    const store = global.TaffyStore;
    document.querySelectorAll('[data-wishlist-toggle]').forEach(function (btn) {
      const id = btn.getAttribute('data-wishlist-toggle');
      const active = store.isWishlisted(id);
      btn.classList.toggle('is-active', active);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
    });
  }

  function bindProductGridEvents(root) {
    const scope = root || document;
    scope.addEventListener('click', function (event) {
      const addBtn = event.target.closest('[data-quick-add]');
      if (addBtn) {
        const productId = addBtn.getAttribute('data-quick-add');
        const size = addBtn.getAttribute('data-size');
        if (global.TaffyStore.addToCart(productId, size, 1)) {
          global.TaffyShell.showToast('Added (' + size + ') to your bag');
          if (global.TaffyDrawers) global.TaffyDrawers.openCart();
        }
        return;
      }

      const wishBtn = event.target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        const productId = wishBtn.getAttribute('data-wishlist-toggle');
        const added = global.TaffyStore.toggleWishlist(productId);
        refreshWishlistButtons();
        global.TaffyShell.showToast(added ? 'Saved to wishlist' : 'Removed from wishlist');
        return;
      }

      const viewBtn = event.target.closest('[data-quick-view]');
      if (viewBtn && global.TaffyDrawers) {
        global.TaffyDrawers.openQuickView(viewBtn.getAttribute('data-quick-view'));
      }
    });
  }

  global.TaffyProductCard = {
    render: renderProductCard,
    bindGridEvents: bindProductGridEvents,
    refreshWishlistButtons: refreshWishlistButtons
  };
})(window);
