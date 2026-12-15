import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useLocalStorage } from '../hooks/useBoutiqueHooks';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'little_style_cart_v1';
const WISHLIST_STORAGE_KEY = 'little_style_wishlist_v1';
const USER_STORAGE_KEY = 'little_style_user_v1';
const RECENT_STORAGE_KEY = 'little_style_recent_v1';

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage(CART_STORAGE_KEY, []);
  const [wishlist, setWishlist] = useLocalStorage(WISHLIST_STORAGE_KEY, []);
  const [user, setUser] = useLocalStorage(USER_STORAGE_KEY, null);
  const [recentlyViewedIds, setRecentlyViewedIds] = useLocalStorage(RECENT_STORAGE_KEY, []);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    window.clearTimeout(window.__lsToastTimer);
    window.__lsToastTimer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const trackViewed = useCallback(
    (productId) => {
      setRecentlyViewedIds((prev) => {
        const filtered = prev.filter((id) => id !== productId);
        return [productId, ...filtered].slice(0, 6);
      });
    },
    [setRecentlyViewedIds]
  );

  const addToCart = useCallback(
    (product, options = {}) => {
      const selectedAge = options.age || product.ages[0];
      const selectedSize = options.size || product.sizes[0];
      const quantity = Math.max(1, Number(options.quantity) || 1);
      const key = `${product.id}__${selectedAge}__${selectedSize}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            discount: product.discount,
            image: product.images[0],
            color: product.color,
            age: selectedAge,
            size: selectedSize,
            quantity,
          },
        ];
      });
      showToast(`Added "${product.name}" to your bag`);
      if (options.openDrawer !== false) {
        setIsCartDrawerOpen(true);
      }
    },
    [setCart, showToast]
  );

  const removeFromCart = useCallback(
    (key) => {
      setCart((prev) => prev.filter((item) => item.key !== key));
    },
    [setCart]
  );

  const updateCartQuantity = useCallback(
    (key, delta) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    [setCart]
  );

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast(`Removed "${product.name}" from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast(`Saved "${product.name}" to wishlist`);
        return [...prev, productId];
      });
    },
    [setWishlist, showToast]
  );

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  );

  const recentlyViewedProducts = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean),
    [recentlyViewedIds]
  );

  const totals = useMemo(() => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const originalTotal = cart.reduce(
      (sum, item) => sum + item.originalPrice * item.quantity,
      0
    );
    const buyTwoTargetTotal = Math.round(originalTotal * 0.6);
    const bundleSavings =
      totalCount >= 2 && subtotal > buyTwoTargetTotal ? subtotal - buyTwoTargetTotal : 0;
    const finalTotal = subtotal - bundleSavings;
    const totalSavings = originalTotal - finalTotal;

    return {
      totalCount,
      subtotal,
      originalTotal,
      bundleSavings,
      finalTotal,
      totalSavings,
    };
  }, [cart]);

  const value = {
    cart,
    wishlist,
    user,
    setUser,
    recentlyViewedProducts,
    trackViewed,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isWishlisted,
    totals,
    quickViewProduct,
    setQuickViewProduct,
    isAccountModalOpen,
    setIsAccountModalOpen,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isSizeGuideOpen,
    setIsSizeGuideOpen,
    toastMessage,
    showToast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
