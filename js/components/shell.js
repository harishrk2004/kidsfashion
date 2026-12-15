(function (global) {
  'use strict';

  function currentPageName() {
    const path = (global.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function renderAnnouncementBar() {
    const items = [
      'FREE SHIPPING ACROSS INDIA ABOVE ₹999',
      'AS SEEN ON SHARK TANK INDIA SEASON 4',
      'USE CODE TAFFY10 FOR 10% OFF YOUR FIRST ORDER',
      '7-DAY EASY RETURNS & EXCHANGES',
      'SOFT-TOUCH KID-FRIENDLY FABRICS (2-12 YEARS)'
    ];
    const markup = items
      .map(function (text) {
        return '<span class="announcement-item"><span class="announcement-dot"></span>' + text + '</span>';
      })
      .join('');

    return (
      '<div class="announcement-bar" role="region" aria-label="Store promotions">' +
      '<div class="announcement-track">' + markup + markup + '</div>' +
      '</div>'
    );
  }

  function renderHeader() {
    const page = currentPageName();
    const isActive = function (name) {
      return page === name ? ' is-active' : '';
    };

    return (
      '<header class="site-header" id="site-header">' +
      '  <div class="container header-inner">' +
      '    <div class="header-left">' +
      '      <button type="button" class="mobile-menu-btn" id="mobile-menu-open" aria-label="Open menu">' +
      '        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '          <line x1="3" y1="6" x2="21" y2="6"></line>' +
      '          <line x1="3" y1="12" x2="21" y2="12"></line>' +
      '          <line x1="3" y1="18" x2="21" y2="18"></line>' +
      '        </svg>' +
      '      </button>' +
      '      <nav class="primary-nav" aria-label="Primary navigation">' +
      '        <div class="nav-item" id="shop-by-trigger">' +
      '          <a href="collections.html" class="nav-link' + isActive('collections.html') + '" aria-expanded="false">Shop By' +
      '            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
      '          </a>' +
      '        </div>' +
      '        <a href="collections.html?filter=new" class="nav-link">New Arrivals</a>' +
      '        <a href="collections.html?gender=Girls" class="nav-link">Girls</a>' +
      '        <a href="collections.html?gender=Boys" class="nav-link">Boys</a>' +
      '        <a href="about.html" class="nav-link' + isActive('about.html') + '">Our Story</a>' +
      '      </nav>' +
      '    </div>' +
      '    <a href="index.html" class="brand-logo" aria-label="Taffykids home">' +
      '      <span class="brand-wordmark">TAFFY<span>KIDS</span></span>' +
      '      <span class="brand-tagline">You Are Special</span>' +
      '    </a>' +
      '    <div class="header-actions">' +
      '      <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search products">' +
      '        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '          <circle cx="11" cy="11" r="8"></circle>' +
      '          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
      '        </svg>' +
      '      </button>' +
      '      <button type="button" class="icon-btn" id="open-wishlist-btn" aria-label="Open wishlist">' +
      '        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>' +
      '        </svg>' +
      '        <span class="icon-badge" id="wishlist-count-badge" hidden>0</span>' +
      '      </button>' +
      '      <button type="button" class="icon-btn" id="open-cart-btn" aria-label="Open shopping bag">' +
      '        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
      '          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>' +
      '          <line x1="3" y1="6" x2="21" y2="6"></line>' +
      '          <path d="M16 10a4 4 0 0 1-8 0"></path>' +
      '        </svg>' +
      '        <span class="icon-badge" id="cart-count-badge" hidden>0</span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="mega-menu" id="shop-mega-menu" aria-label="Shop categories menu">' +
      '    <div class="container mega-grid">' +
      '      <div>' +
      '        <h3 class="mega-heading">Shop By Category</h3>' +
      '        <ul class="mega-links">' +
      '          <li><a href="collections.html?category=Dresses">Dresses</a></li>' +
      '          <li><a href="collections.html?category=Sets+%26+Suits">Sets &amp; Suits</a></li>' +
      '          <li><a href="collections.html?category=Tops">Tops &amp; Tees</a></li>' +
      '          <li><a href="collections.html?category=Jumpsuits">Jumpsuits</a></li>' +
      '          <li><a href="collections.html?category=Bottoms">Bottoms &amp; Cargos</a></li>' +
      '          <li><a href="collections.html?category=Winterwear">Winterwear</a></li>' +
      '          <li><a href="collections.html?category=Nightwear">Nightwear</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="mega-heading">Shop By Age</h3>' +
      '        <ul class="mega-links">' +
      '          <li><a href="collections.html?age=2-3Y">2 - 3 Years</a></li>' +
      '          <li><a href="collections.html?age=3-4Y">3 - 4 Years</a></li>' +
      '          <li><a href="collections.html?age=5-6Y">5 - 6 Years</a></li>' +
      '          <li><a href="collections.html?age=7-8Y">7 - 8 Years</a></li>' +
      '          <li><a href="collections.html?age=9-10Y">9 - 10 Years</a></li>' +
      '          <li><a href="collections.html?age=11-12Y">11 - 12 Years</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="mega-heading">Shop By Occasion</h3>' +
      '        <ul class="mega-links">' +
      '          <li><a href="collections.html?occasion=Birthday">Birthday &amp; Party</a></li>' +
      '          <li><a href="collections.html?occasion=Holiday">Holiday &amp; Resort</a></li>' +
      '          <li><a href="collections.html?occasion=Playdate">Playdate Edit</a></li>' +
      '          <li><a href="collections.html?occasion=Casual">Everyday Casual</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="mega-heading">Trending Edits</h3>' +
      '        <ul class="mega-links">' +
      '          <li><a href="collections.html?trend=Floral+Fantasy">Floral Fantasy</a></li>' +
      '          <li><a href="collections.html?trend=Sparkle+n+Shine">Sparkle n Shine</a></li>' +
      '          <li><a href="collections.html?trend=Y2K+Retro">Y2K Retro</a></li>' +
      '          <li><a href="collections.html?trend=Boss+Girl">Boss Girl</a></li>' +
      '          <li><a href="collections.html?trend=Resort+Ready">Resort Ready</a></li>' +
      '        </ul>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</header>' +
      '<div class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">' +
      '  <div class="drawer-backdrop" id="mobile-nav-backdrop"></div>' +
      '  <div class="mobile-nav-panel">' +
      '    <div class="mobile-nav-header">' +
      '      <span class="brand-wordmark">TAFFY<span>KIDS</span></span>' +
      '      <button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Close menu">&times;</button>' +
      '    </div>' +
      '    <div class="mobile-nav-links">' +
      '      <a href="collections.html?filter=new" class="mobile-nav-link">New Arrivals <span>&rarr;</span></a>' +
      '      <a href="collections.html?gender=Girls" class="mobile-nav-link">Girls Collection <span>&rarr;</span></a>' +
      '      <a href="collections.html?gender=Boys" class="mobile-nav-link">Boys Collection <span>&rarr;</span></a>' +
      '      <a href="collections.html" class="mobile-nav-link">Shop All Styles <span>&rarr;</span></a>' +
      '      <a href="about.html" class="mobile-nav-link">Our Story (Shark Tank S4) <span>&rarr;</span></a>' +
      '      <a href="contact.html" class="mobile-nav-link">Support &amp; Policies <span>&rarr;</span></a>' +
      '    </div>' +
      '    <div class="mobile-nav-group">' +
      '      <h4>Shop By Age</h4>' +
      '      <div class="mobile-nav-pills">' +
      '        <a href="collections.html?age=2-3Y">2-3Y</a>' +
      '        <a href="collections.html?age=3-4Y">3-4Y</a>' +
      '        <a href="collections.html?age=5-6Y">5-6Y</a>' +
      '        <a href="collections.html?age=7-8Y">7-8Y</a>' +
      '        <a href="collections.html?age=9-10Y">9-10Y</a>' +
      '        <a href="collections.html?age=11-12Y">11-12Y</a>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function renderFooter() {
    const meta = global.TaffyData.SITE_META;
    return (
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-grid">' +
      '      <div class="footer-brand">' +
      '        <span class="brand-wordmark">TAFFY<span>KIDS</span></span>' +
      '        <p>Outfits that Gen-Alpha kids actually want to wear. Trend-forward, soft-touch fashion for ages 2 to 12, designed in Mumbai.</p>' +
      '        <p class="footer-address">' +
      '          <strong>' + meta.legalName + '</strong><br>' +
      '          ' + meta.address + '<br>' +
      '          Care: ' + meta.supportPhone + ' (' + meta.supportHours + ')<br>' +
      '          Email: ' + meta.supportEmail +
      '        </p>' +
      '        <div class="footer-socials">' +
      '          <a href="https://www.instagram.com/taffykids_official" target="_blank" rel="noopener noreferrer" class="social-pill">@taffykids_official</a>' +
      '          <a href="about.html" class="social-pill">Shark Tank S4 Story</a>' +
      '        </div>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="footer-heading">Shop</h3>' +
      '        <ul class="footer-links">' +
      '          <li><a href="collections.html?filter=new">New Arrivals</a></li>' +
      '          <li><a href="collections.html?gender=Girls">Girls Fashion</a></li>' +
      '          <li><a href="collections.html?gender=Boys">Boys Fashion</a></li>' +
      '          <li><a href="collections.html?category=Dresses">Party Dresses</a></li>' +
      '          <li><a href="collections.html?category=Sets+%26+Suits">Co-ord Sets</a></li>' +
      '          <li><a href="collections.html?category=Nightwear">Organic Nightwear</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="footer-heading">Customer Care</h3>' +
      '        <ul class="footer-links">' +
      '          <li><a href="contact.html#shipping">Shipping Policy (2-3 Days)</a></li>' +
      '          <li><a href="contact.html#returns">7-Day Returns &amp; Exchanges</a></li>' +
      '          <li><a href="contact.html#privacy">Privacy Policy</a></li>' +
      '          <li><a href="contact.html#terms">Terms &amp; Conditions</a></li>' +
      '          <li><a href="contact.html">Contact Support</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h3 class="footer-heading">Join The Taffy Club</h3>' +
      '        <p style="font-size: 0.875rem; color: #c7bfc9;">Get early access to weekly drops and 10% off your first order with code <strong>TAFFY10</strong>.</p>' +
      '        <form class="newsletter-form" id="footer-newsletter-form">' +
      '          <label for="newsletter-email" class="sr-only">Email address</label>' +
      '          <input type="email" id="newsletter-email" required placeholder="parent@email.com">' +
      '          <button type="submit" class="btn btn--accent btn--sm">Join</button>' +
      '        </form>' +
      '        <p class="newsletter-note" id="newsletter-feedback">No spam. Just fresh drops for ages 2-12.</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="footer-bottom">' +
      '      <span>&copy; 2026 ' + meta.legalName + ' (Taffykids). All rights reserved.</span>' +
      '      <div class="payment-badges">' +
      '        <span class="payment-badge">UPI</span>' +
      '        <span class="payment-badge">VISA / MASTERCARD</span>' +
      '        <span class="payment-badge">RUPAY</span>' +
      '        <span class="payment-badge">CASH ON DELIVERY</span>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '</footer>'
    );
  }

  function showToast(message) {
    let region = document.getElementById('toast-region');
    if (!region) {
      region = document.createElement('div');
      region.id = 'toast-region';
      region.className = 'toast-region';
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 2800);
  }

  function bindHeaderInteractions() {
    const trigger = document.getElementById('shop-by-trigger');
    const megaMenu = document.getElementById('shop-mega-menu');
    const header = document.getElementById('site-header');

    if (trigger && megaMenu && header) {
      let closeTimer = null;
      const openMenu = function () {
        clearTimeout(closeTimer);
        megaMenu.classList.add('is-open');
        const link = trigger.querySelector('a');
        if (link) link.setAttribute('aria-expanded', 'true');
      };
      const scheduleClose = function () {
        closeTimer = setTimeout(function () {
          megaMenu.classList.remove('is-open');
          const link = trigger.querySelector('a');
          if (link) link.setAttribute('aria-expanded', 'false');
        }, 120);
      };

      trigger.addEventListener('mouseenter', openMenu);
      trigger.addEventListener('mouseleave', scheduleClose);
      megaMenu.addEventListener('mouseenter', openMenu);
      megaMenu.addEventListener('mouseleave', scheduleClose);
    }

    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const openMobileBtn = document.getElementById('mobile-menu-open');
    const closeMobileBtn = document.getElementById('mobile-menu-close');
    const mobileBackdrop = document.getElementById('mobile-nav-backdrop');

    const setMobileOpen = function (open) {
      if (!mobileDrawer) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (mobileBackdrop) mobileBackdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('no-scroll', open);
    };

    if (openMobileBtn) openMobileBtn.addEventListener('click', function () { setMobileOpen(true); });
    if (closeMobileBtn) closeMobileBtn.addEventListener('click', function () { setMobileOpen(false); });
    if (mobileBackdrop) mobileBackdrop.addEventListener('click', function () { setMobileOpen(false); });

    const newsletterForm = document.getElementById('footer-newsletter-form');
    const newsletterFeedback = document.getElementById('newsletter-feedback');
    if (newsletterForm && newsletterFeedback) {
      newsletterForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const input = document.getElementById('newsletter-email');
        if (!input || !input.value.trim()) return;
        newsletterFeedback.textContent = 'Welcome to Taffy Club! Use code TAFFY10 at checkout.';
        newsletterFeedback.style.color = '#ff9bb7';
        input.value = '';
        showToast('Subscribed! Code TAFFY10 unlocked.');
      });
    }
  }

  function syncBadges() {
    const totals = global.TaffyStore.getTotals();
    const state = global.TaffyStore.getState();

    const cartBadge = document.getElementById('cart-count-badge');
    if (cartBadge) {
      cartBadge.textContent = String(totals.itemCount);
      cartBadge.hidden = totals.itemCount === 0;
    }

    const wishBadge = document.getElementById('wishlist-count-badge');
    if (wishBadge) {
      wishBadge.textContent = String(state.wishlist.length);
      wishBadge.hidden = state.wishlist.length === 0;
    }
  }

  function mountShell() {
    const headerMount = document.getElementById('app-header');
    const footerMount = document.getElementById('app-footer');

    if (headerMount) {
      headerMount.innerHTML = renderAnnouncementBar() + renderHeader();
    }
    if (footerMount) {
      footerMount.innerHTML = renderFooter();
    }

    bindHeaderInteractions();
    syncBadges();
    global.TaffyStore.subscribe(syncBadges);
  }

  global.TaffyShell = {
    mountShell: mountShell,
    showToast: showToast
  };
})(window);
