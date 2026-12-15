import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, SITE_META } from '../data/catalog.js';

const STORAGE_KEYS = {
  CART: 'taffykids_cart_v1',
  WISHLIST: 'taffykids_wishlist_v1',
  PROMO: 'taffykids_promo_v1'
};

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota failures in private browsing
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []));
  const [promoCode, setPromoCode] = useState(() => readStorage(STORAGE_KEYS.PROMO, null));

  const [activeDrawer, setActiveDrawer] = useState(null); // 'cart' | 'search' | 'wishlist' | 'mobileNav' | null
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PROMO, promoCode);
  }, [promoCode]);

  const anyOverlayOpen = Boolean(activeDrawer || quickViewProduct || checkoutOpen || sizeGuideOpen);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', anyOverlayOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [anyOverlayOpen]);

  const closeAllOverlays = useCallback(() => {
    setActiveDrawer(null);
    setQuickViewProduct(null);
    setCheckoutOpen(false);
    setSizeGuideOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeAllOverlays();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllOverlays]);

  const showToast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const findProduct = useCallback((idOrSlug) => {
    return PRODUCTS.find((item) => item.id === idOrSlug || item.slug === idOrSlug) || null;
  }, []);

  const addToCart = useCallback(
    (productId, size, quantity = 1, openBag = true) => {
      const product = findProduct(productId);
      if (!product) return;

      const chosenSize = size || product.sizes[0];
      const qty = Math.max(1, Number(quantity) || 1);

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (line) => line.productId === product.id && line.size === chosenSize
        );
        if (existingIndex === -1) {
          return [...prev, { productId: product.id, size: chosenSize, quantity: qty }];
        }
        return prev.map((line, idx) =>
          idx === existingIndex ? { ...line, quantity: line.quantity + qty } : line
        );
      });

      showToast(`Added (${chosenSize}) to your bag`);
      if (openBag) {
        setQuickViewProduct(null);
        setActiveDrawer('cart');
      }
    },
    [findProduct, showToast]
  );

  const updateQuantity = useCallback((productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((line) =>
          line.productId === productId && line.size === size
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setCart((prev) =>
      prev.filter((line) => !(line.productId === productId && line.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId) => wishlist.includes(productId), [wishlist]);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      const entry = SITE_META.promoCodes[code];
      if (!entry) {
        showToast('Invalid code. Try TAFFY10 or SHARKTANK.');
        return false;
      }
      setPromoCode(code);
      showToast(`${entry.label} applied!`);
      return true;
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    showToast('Promo code removed');
  }, [showToast]);

  const totals = useMemo(() => {
    let subtotal = 0;
    let itemCount = 0;

    for (const line of cart) {
      const product = findProduct(line.productId);
      if (product) {
        subtotal += product.price * line.quantity;
        itemCount += line.quantity;
      }
    }

    const promoEntry = promoCode ? SITE_META.promoCodes[promoCode] : null;
    const discount = promoEntry ? Math.round((subtotal * promoEntry.discountPercent) / 100) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const threshold = SITE_META.freeShippingThreshold;
    const shipping = subtotal === 0 || afterDiscount >= threshold ? 0 : 79;

    return {
      itemCount,
      subtotal,
      discount,
      shipping,
      total: afterDiscount + shipping,
      freeShippingRemaining: Math.max(0, threshold - afterDiscount),
      promoCode
    };
  }, [cart, promoCode, findProduct]);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      totals,
      activeDrawer,
      quickViewProduct,
      checkoutOpen,
      sizeGuideOpen,
      toasts,
      setActiveDrawer,
      setQuickViewProduct,
      setCheckoutOpen,
      setSizeGuideOpen,
      closeAllOverlays,
      findProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyPromoCode,
      removePromoCode,
      showToast
    }),
    [
      cart,
      wishlist,
      totals,
      activeDrawer,
      quickViewProduct,
      checkoutOpen,
      sizeGuideOpen,
      toasts,
      closeAllOverlays,
      findProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      applyPromoCode,
      removePromoCode,
      showToast
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
