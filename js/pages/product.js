(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    global.TaffyShell.mountShell();
    global.TaffyDrawers.init();
    global.TaffyProductCard.bindGridEvents(document);

    const params = new URLSearchParams(global.location.search);
    const lookup = params.get('id');
    const product =
      global.TaffyStore.findProduct(lookup) || global.TaffyData.PRODUCTS[0];

    const mount = document.getElementById('pdp-mount');
    const relatedMount = document.getElementById('related-products-grid');
    if (!mount || !product) return;

    document.title = product.name + ' | TAFFYKIDS';

    const store = global.TaffyStore;
    let selectedSize = product.sizes[0];
    let qty = 1;

    const thumbsHtml = product.images
      .map(function (src, idx) {
        return (
          '<button type="button" class="pdp-thumb' + (idx === 0 ? ' is-active' : '') + '" data-pdp-img="' + src + '">' +
          '  <img src="' + src + '" alt="' + product.name + ' view ' + (idx + 1) + '">' +
          '</button>'
        );
      })
      .join('');

    const sizesHtml = product.sizes
      .map(function (size, idx) {
        return (
          '<button type="button" class="size-pill' + (idx === 0 ? ' is-selected' : '') + '" data-pdp-size="' + size + '">' +
          size +
          '</button>'
        );
      })
      .join('');

    const saveAmount = product.mrp - product.price;

    mount.innerHTML =
      '<div class="breadcrumbs">' +
      '  <a href="index.html">Home</a> <span>/</span>' +
      '  <a href="collections.html?gender=' + encodeURIComponent(product.gender) + '">' + product.gender + '</a> <span>/</span>' +
      '  <span>' + product.category + '</span>' +
      '</div>' +
      '<div class="pdp-grid">' +
      '  <div class="pdp-gallery">' +
      '    <img id="pdp-main-photo" class="pdp-main-img" src="' + product.images[0] + '" alt="' + product.name + '">' +
      '    <div class="pdp-thumbs">' + thumbsHtml + '</div>' +
      '  </div>' +
      '  <div>' +
      '    <span class="section-eyebrow">' + product.trend + ' &middot; ' + product.occasion + '</span>' +
      '    <h1 style="font-size: clamp(1.5rem, 2.5vw, 2rem); line-height: 1.2;">' + product.name + '</h1>' +
      '    <div class="product-price-row" style="margin-top:0.85rem;">' +
      '      <span class="price-current" style="font-size:1.5rem;">' + store.formatINR(product.price) + '</span>' +
      (saveAmount > 0
        ? '<span class="price-mrp" style="font-size:1rem;">' + store.formatINR(product.mrp) + '</span>' +
          '<span class="price-discount">Inclusive of all taxes &bull; Save ' + store.formatINR(saveAmount) + '</span>'
        : '') +
      '    </div>' +
      '    <p style="margin-top:1rem; color:var(--color-ink-muted); font-size:0.95rem;">' + product.description + '</p>' +
      '    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.35rem;">' +
      '      <span style="font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">Select Age Size</span>' +
      '      <button type="button" id="open-size-guide" class="link-arrow" style="font-size:0.78rem;">Size Guide</button>' +
      '    </div>' +
      '    <div class="size-pills">' + sizesHtml + '</div>' +
      '    <div style="display:flex; gap:0.75rem; align-items:center; flex-wrap:wrap;">' +
      '      <div class="qty-stepper" style="height:44px;">' +
      '        <button type="button" id="pdp-qty-minus" aria-label="Decrease quantity">&minus;</button>' +
      '        <span id="pdp-qty-val">1</span>' +
      '        <button type="button" id="pdp-qty-plus" aria-label="Increase quantity">+</button>' +
      '      </div>' +
      '      <button type="button" id="pdp-add-bag" class="btn btn--accent" style="flex:1; min-width:190px;">Add to Bag</button>' +
      '      <button type="button" id="pdp-wishlist-btn" class="btn btn--outline">' +
      (store.isWishlisted(product.id) ? 'Saved' : 'Wishlist') +
      '      </button>' +
      '    </div>' +
      '    <div class="pdp-details-accordion">' +
      '      <details open>' +
      '        <summary>Fabric &amp; Color Details</summary>' +
      '        <p><strong>Color:</strong> ' + product.color + '<br><strong>Material:</strong> ' + product.fabric + '</p>' +
      '      </details>' +
      '      <details>' +
      '        <summary>Wash &amp; Care Instructions</summary>' +
      '        <p>' + product.care + '</p>' +
      '      </details>' +
      '      <details>' +
      '        <summary>Shipping &amp; 7-Day Returns</summary>' +
      '        <p>Dispatched within 24 hours from Mumbai. Delivery in 2-3 business days across India. Free shipping above ₹999. Easy 7-day returns &amp; exchanges on unused tagged items.</p>' +
      '      </details>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    mount.addEventListener('click', function (event) {
      const thumb = event.target.closest('[data-pdp-img]');
      if (thumb) {
        const mainPhoto = document.getElementById('pdp-main-photo');
        if (mainPhoto) mainPhoto.src = thumb.getAttribute('data-pdp-img');
        mount.querySelectorAll('.pdp-thumb').forEach(function (el) { el.classList.remove('is-active'); });
        thumb.classList.add('is-active');
        return;
      }

      const sizePill = event.target.closest('[data-pdp-size]');
      if (sizePill) {
        selectedSize = sizePill.getAttribute('data-pdp-size');
        mount.querySelectorAll('[data-pdp-size]').forEach(function (el) { el.classList.remove('is-selected'); });
        sizePill.classList.add('is-selected');
        return;
      }

      if (event.target.id === 'pdp-qty-minus') {
        qty = Math.max(1, qty - 1);
        document.getElementById('pdp-qty-val').textContent = String(qty);
      } else if (event.target.id === 'pdp-qty-plus') {
        qty += 1;
        document.getElementById('pdp-qty-val').textContent = String(qty);
      } else if (event.target.id === 'pdp-add-bag') {
        store.addToCart(product.id, selectedSize, qty);
        global.TaffyShell.showToast('Added ' + qty + ' x (' + selectedSize + ') to bag');
        global.TaffyDrawers.openCart();
      } else if (event.target.id === 'pdp-wishlist-btn') {
        const saved = store.toggleWishlist(product.id);
        event.target.textContent = saved ? 'Saved' : 'Wishlist';
        global.TaffyShell.showToast(saved ? 'Saved to wishlist' : 'Removed from wishlist');
      } else if (event.target.id === 'open-size-guide') {
        const modal = document.getElementById('size-guide-modal');
        if (modal) modal.classList.add('is-open');
      }
    });

    const sizeModal = document.getElementById('size-guide-modal');
    if (sizeModal) {
      sizeModal.addEventListener('click', function (event) {
        if (event.target.hasAttribute('data-close-size') || event.target.classList.contains('modal-backdrop')) {
          sizeModal.classList.remove('is-open');
        }
      });
    }

    if (relatedMount) {
      const related = global.TaffyData.PRODUCTS.filter(function (item) {
        return item.id !== product.id;
      }).slice(0, 4);
      relatedMount.innerHTML = related.map(global.TaffyProductCard.render).join('');
    }
  });
})(window);
