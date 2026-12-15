(function (global) {
  'use strict';

  const STORAGE_KEYS = {
    CART: 'taffykids_cart_v1',
    WISHLIST: 'taffykids_wishlist_v1',
    PROMO: 'taffykids_promo_v1'
  };

  const listeners = new Set();

  function readJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  let state = {
    cart: readJson(STORAGE_KEYS.CART, []),
    wishlist: readJson(STORAGE_KEYS.WISHLIST, []),
    promoCode: readJson(STORAGE_KEYS.PROMO, null)
  };

  function notify() {
    listeners.forEach(function (fn) {
      fn(getState());
    });
  }

  function getState() {
    return {
      cart: state.cart.slice(),
      wishlist: state.wishlist.slice(),
      promoCode: state.promoCode
    };
  }

  function subscribe(fn) {
    listeners.add(fn);
    return function unsubscribe() {
      listeners.delete(fn);
    };
  }

  function findProduct(productId) {
    return global.TaffyData.PRODUCTS.find(function (item) {
      return item.id === productId || item.slug === productId;
    });
  }

  function addToCart(productId, size, quantity) {
    const product = findProduct(productId);
    if (!product) return false;

    const chosenSize = size || product.sizes[0];
    const qty = Math.max(1, Number(quantity) || 1);
    const existing = state.cart.find(function (line) {
      return line.productId === product.id && line.size === chosenSize;
    });

    if (existing) {
      existing.quantity += qty;
    } else {
      state.cart.push({
        productId: product.id,
        size: chosenSize,
        quantity: qty
      });
    }

    writeJson(STORAGE_KEYS.CART, state.cart);
    notify();
    return true;
  }

  function updateQuantity(productId, size, delta) {
    const idx = state.cart.findIndex(function (line) {
      return line.productId === productId && line.size === size;
    });
    if (idx === -1) return;

    const nextQty = state.cart[idx].quantity + delta;
    if (nextQty <= 0) {
      state.cart.splice(idx, 1);
    } else {
      state.cart[idx].quantity = nextQty;
    }

    writeJson(STORAGE_KEYS.CART, state.cart);
    notify();
  }

  function removeFromCart(productId, size) {
    state.cart = state.cart.filter(function (line) {
      return !(line.productId === productId && line.size === size);
    });
    writeJson(STORAGE_KEYS.CART, state.cart);
    notify();
  }

  function clearCart() {
    state.cart = [];
    state.promoCode = null;
    writeJson(STORAGE_KEYS.CART, state.cart);
    writeJson(STORAGE_KEYS.PROMO, null);
    notify();
  }

  function toggleWishlist(productId) {
    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter(function (id) {
        return id !== productId;
      });
    } else {
      state.wishlist.push(productId);
    }
    writeJson(STORAGE_KEYS.WISHLIST, state.wishlist);
    notify();
    return !exists;
  }

  function isWishlisted(productId) {
    return state.wishlist.includes(productId);
  }

  function applyPromoCode(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    const catalogPromo = global.TaffyData.SITE_META.promoCodes[code];
    if (!catalogPromo) {
      return { ok: false, message: 'Invalid code. Try TAFFY10 or SHARKTANK.' };
    }
    state.promoCode = code;
    writeJson(STORAGE_KEYS.PROMO, code);
    notify();
    return { ok: true, message: catalogPromo.label + ' applied!' };
  }

  function removePromoCode() {
    state.promoCode = null;
    writeJson(STORAGE_KEYS.PROMO, null);
    notify();
  }

  function getTotals() {
    let subtotal = 0;
    let itemCount = 0;

    state.cart.forEach(function (line) {
      const product = findProduct(line.productId);
      if (product) {
        subtotal += product.price * line.quantity;
        itemCount += line.quantity;
      }
    });

    const promoEntry = state.promoCode
      ? global.TaffyData.SITE_META.promoCodes[state.promoCode]
      : null;
    const discount = promoEntry
      ? Math.round((subtotal * promoEntry.discountPercent) / 100)
      : 0;
    const threshold = global.TaffyData.SITE_META.freeShippingThreshold;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 || afterDiscount >= threshold ? 0 : 79;

    return {
      itemCount: itemCount,
      subtotal: subtotal,
      discount: discount,
      shipping: shipping,
      total: afterDiscount + shipping,
      freeShippingRemaining: Math.max(0, threshold - afterDiscount),
      promoCode: state.promoCode
    };
  }

  function formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  global.TaffyStore = {
    getState: getState,
    subscribe: subscribe,
    findProduct: findProduct,
    addToCart: addToCart,
    updateQuantity: updateQuantity,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    toggleWishlist: toggleWishlist,
    isWishlisted: isWishlisted,
    applyPromoCode: applyPromoCode,
    removePromoCode: removePromoCode,
    getTotals: getTotals,
    formatINR: formatINR
  };
})(window);
