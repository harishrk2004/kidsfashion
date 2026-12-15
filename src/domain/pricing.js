export const GIFT_WRAP_FEE = 49;
export const STANDARD_SHIPPING_FEE = 79;

export const PROMO_CODES = {
  TAFFY10: {
    code: 'TAFFY10',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    label: '10% Welcome Discount'
  },
  SHARKTANK: {
    code: 'SHARKTANK',
    type: 'percent',
    value: 15,
    minSubtotal: 1499,
    label: '15% Shark Tank Celebration (Orders ₹1,499+)'
  },
  PARTY250: {
    code: 'PARTY250',
    type: 'flat',
    value: 250,
    minSubtotal: 1999,
    label: '₹250 Off Party Edit (Orders ₹1,999+)'
  }
};

/**
 * Validates a promo code against the current merchandise subtotal.
 * Returns { valid, promo, reason } so callers can render specific feedback.
 */
export function validatePromoCode(rawCode, subtotal, promoTable = PROMO_CODES) {
  const normalized = String(rawCode || '').trim().toUpperCase();
  if (!normalized) {
    return { valid: false, promo: null, reason: 'Enter a promo code first.' };
  }

  const entry = promoTable[normalized];
  if (!entry) {
    return {
      valid: false,
      promo: null,
      reason: 'Unknown code. Try TAFFY10, SHARKTANK, or PARTY250.'
    };
  }

  if (subtotal < entry.minSubtotal) {
    return {
      valid: false,
      promo: null,
      reason: `${entry.code} unlocks at ₹${entry.minSubtotal.toLocaleString('en-IN')}.`
    };
  }

  return { valid: true, promo: entry, reason: '' };
}

/**
 * Computes all bag totals, discounts, shipping progress, and savings in one pure pass.
 */
export function calculateCartTotals(
  cartLines,
  productsById,
  { promoCode = null, giftWrap = false, freeShippingThreshold = 999 } = {}
) {
  let itemCount = 0;
  let subtotal = 0;
  let mrpTotal = 0;

  for (const line of cartLines) {
    const product = productsById.get(line.productId);
    if (!product) continue;
    const qty = Math.max(1, Number(line.quantity) || 1);
    itemCount += qty;
    subtotal += product.price * qty;
    mrpTotal += Math.max(product.mrp || product.price, product.price) * qty;
  }

  let promoDiscount = 0;
  let appliedPromo = null;
  if (promoCode && subtotal > 0) {
    const check = validatePromoCode(promoCode, subtotal);
    if (check.valid) {
      appliedPromo = check.promo;
      promoDiscount =
        check.promo.type === 'flat'
          ? Math.min(subtotal, check.promo.value)
          : Math.round((subtotal * check.promo.value) / 100);
    }
  }

  const afterPromo = Math.max(0, subtotal - promoDiscount);
  const giftWrapFee = cartLines.length > 0 && giftWrap ? GIFT_WRAP_FEE : 0;
  const shipping =
    subtotal === 0 || afterPromo >= freeShippingThreshold ? 0 : STANDARD_SHIPPING_FEE;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - afterPromo);
  const freeShippingProgress =
    subtotal === 0
      ? 0
      : Math.min(100, Math.round((afterPromo / freeShippingThreshold) * 100));

  return {
    itemCount,
    subtotal,
    mrpTotal,
    catalogSavings: Math.max(0, mrpTotal - subtotal),
    promoDiscount,
    totalSavings: Math.max(0, mrpTotal - subtotal) + promoDiscount,
    giftWrapFee,
    shipping,
    total: afterPromo + giftWrapFee + shipping,
    freeShippingRemaining,
    freeShippingProgress,
    appliedPromo
  };
}

const METRO_PREFIXES = new Map([
  ['400', { city: 'Mumbai & MMR', window: '1-2 business days', cod: true }],
  ['411', { city: 'Pune', window: '1-2 business days', cod: true }],
  ['110', { city: 'Delhi NCR', window: '2-3 business days', cod: true }],
  ['560', { city: 'Bengaluru', window: '2-3 business days', cod: true }],
  ['500', { city: 'Hyderabad', window: '2-3 business days', cod: true }],
  ['600', { city: 'Chennai', window: '2-3 business days', cod: true }],
  ['700', { city: 'Kolkata', window: '2-3 business days', cod: true }],
  ['380', { city: 'Ahmedabad', window: '2-3 business days', cod: true }]
]);

/**
 * Estimates dispatch and delivery window from our Andheri East, Mumbai studio.
 */
export function estimateDeliveryByPin(rawPin) {
  const pin = String(rawPin || '').replace(/\s+/g, '');
  if (!/^[1-9][0-9]{5}$/.test(pin)) {
    return {
      valid: false,
      message: 'Please enter a valid 6-digit Indian PIN code (e.g. 400072).'
    };
  }

  const prefix = pin.slice(0, 3);
  const metro = METRO_PREFIXES.get(prefix);
  if (metro) {
    return {
      valid: true,
      zone: metro.city,
      window: metro.window,
      codAvailable: metro.cod,
      message: `Express dispatch to ${metro.city} (${pin}): arrives in ${metro.window}. COD & UPI available.`
    };
  }

  return {
    valid: true,
    zone: 'Pan-India Standard',
    window: '3-5 business days',
    codAvailable: true,
    message: `Ships from Mumbai to PIN ${pin}: arrives in 3-5 business days. COD & UPI available.`
  };
}
