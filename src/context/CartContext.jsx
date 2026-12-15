import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { PRODUCTS, SITE_META } from '../data/catalog.js';
import { calculateCartTotals, validatePromoCode } from '../domain/pricing.js';
import { useUI } from './UIContext.jsx';

const STORAGE_KEY = 'taffykids_bag_state_v2';

const PRODUCTS_BY_ID = new Map(PRODUCTS.map((item) => [item.id, item]));

const INITIAL_BAG_STATE = {
  items: [],
  promoCode: null,
  giftWrap: false,
  giftMessage: ''
};

function readInitialBag() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_BAG_STATE;
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      promoCode: parsed.promoCode || null,
      giftWrap: Boolean(parsed.giftWrap),
      giftMessage: typeof parsed.giftMessage === 'string' ? parsed.giftMessage : ''
    };
  } catch {
    return INITIAL_BAG_STATE;
  }
}

function bagReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { productId, size, quantity } = action.payload;
      const idx = state.items.findIndex(
        (line) => line.productId === productId && line.size === size
      );
      if (idx === -1) {
        return {
          ...state,
          items: [...state.items, { productId, size, quantity }]
        };
      }
      return {
        ...state,
        items: state.items.map((line, i) =>
          i === idx ? { ...line, quantity: line.quantity + quantity } : line
        )
      };
    }

    case 'UPDATE_QTY': {
      const { productId, size, delta } = action.payload;
      return {
        ...state,
        items: state.items
          .map((line) =>
            line.productId === productId && line.size === size
              ? { ...line, quantity: line.quantity + delta }
              : line
          )
          .filter((line) => line.quantity > 0)
      };
    }

    case 'REMOVE_ITEM': {
      const { productId, size } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (line) => !(line.productId === productId && line.size === size)
        )
      };
    }

    case 'SET_PROMO':
      return { ...state, promoCode: action.payload };

    case 'SET_GIFT_WRAP':
      return { ...state, giftWrap: action.payload };

    case 'SET_GIFT_MESSAGE':
      return { ...state, giftMessage: action.payload };

    case 'CLEAR_BAG':
      return INITIAL_BAG_STATE;

    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(bagReducer, undefined, readInitialBag);
  const { setActiveDrawer, setQuickViewProduct, showToast } = useUI();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota failures
    }
  }, [state]);

  const findProduct = useCallback((idOrSlug) => {
    return PRODUCTS.find((item) => item.id === idOrSlug || item.slug === idOrSlug) || null;
  }, []);

  const totals = useMemo(
    () =>
      calculateCartTotals(state.items, PRODUCTS_BY_ID, {
        promoCode: state.promoCode,
        giftWrap: state.giftWrap,
        freeShippingThreshold: SITE_META.freeShippingThreshold
      }),
    [state.items, state.promoCode, state.giftWrap]
  );

  const addToCart = useCallback(
    (productId, size, quantity = 1, openBag = true) => {
      const product = findProduct(productId);
      if (!product) return;

      const chosenSize = size && product.sizes.includes(size) ? size : product.sizes[0];
      const qty = Math.max(1, Number(quantity) || 1);

      dispatch({
        type: 'ADD_ITEM',
        payload: { productId: product.id, size: chosenSize, quantity: qty }
      });

      showToast(`Added ${product.category} (${chosenSize}) to bag`);
      if (openBag) {
        setQuickViewProduct(null);
        setActiveDrawer('cart');
      }
    },
    [findProduct, setActiveDrawer, setQuickViewProduct, showToast]
  );

  const updateQuantity = useCallback((productId, size, delta) => {
    dispatch({ type: 'UPDATE_QTY', payload: { productId, size, delta } });
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId, size } });
  }, []);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const result = validatePromoCode(rawCode, totals.subtotal);
      if (!result.valid) {
        showToast(result.reason);
        return false;
      }
      dispatch({ type: 'SET_PROMO', payload: result.promo.code });
      showToast(`${result.promo.label} applied!`);
      return true;
    },
    [totals.subtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    dispatch({ type: 'SET_PROMO', payload: null });
    showToast('Promo code removed');
  }, [showToast]);

  const setGiftWrap = useCallback((enabled) => {
    dispatch({ type: 'SET_GIFT_WRAP', payload: Boolean(enabled) });
  }, []);

  const setGiftMessage = useCallback((message) => {
    dispatch({ type: 'SET_GIFT_MESSAGE', payload: message.slice(0, 140) });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_BAG' });
  }, []);

  const value = useMemo(
    () => ({
      cart: state.items,
      promoCode: state.promoCode,
      giftWrap: state.giftWrap,
      giftMessage: state.giftMessage,
      totals,
      findProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      applyPromoCode,
      removePromoCode,
      setGiftWrap,
      setGiftMessage,
      clearCart
    }),
    [
      state.items,
      state.promoCode,
      state.giftWrap,
      state.giftMessage,
      totals,
      findProduct,
      addToCart,
      updateQuantity,
      removeFromCart,
      applyPromoCode,
      removePromoCode,
      setGiftWrap,
      setGiftMessage,
      clearCart
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
