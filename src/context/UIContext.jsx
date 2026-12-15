import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useEscapeKey } from '../hooks/useWindowEffects.js';

const UIContext = createContext(null);

/**
 * Manages transient UI overlays (drawers, modals, toast messages) independently
 * from catalog/cart state so UI interactions don't trigger product re-renders.
 */
export function UIProvider({ children }) {
  const [activeDrawer, setActiveDrawer] = useState(null); // 'cart' | 'search' | 'wishlist' | 'mobileNav' | null
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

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

  useEscapeKey(anyOverlayOpen, closeAllOverlays);

  const showToast = useCallback((message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2800);
  }, []);

  const value = useMemo(
    () => ({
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
      showToast
    }),
    [
      activeDrawer,
      quickViewProduct,
      checkoutOpen,
      sizeGuideOpen,
      toasts,
      closeAllOverlays,
      showToast
    ]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used inside UIProvider');
  return ctx;
}
