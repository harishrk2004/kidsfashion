import test from 'node:test';
import assert from 'node:assert/strict';

import { PRODUCTS } from '../src/data/catalog.js';
import {
  GIFT_WRAP_FEE,
  STANDARD_SHIPPING_FEE,
  calculateCartTotals,
  estimateDeliveryByPin,
  validatePromoCode
} from '../src/domain/pricing.js';
import {
  filterAndSortProducts,
  getFreeShippingBoosters,
  getPairedProducts
} from '../src/domain/catalogFilter.js';
import { recommendKidSize } from '../src/domain/sizeRecommender.js';

const PRODUCTS_BY_ID = new Map(PRODUCTS.map((item) => [item.id, item]));

test('calculateCartTotals computes free shipping threshold, promo discount, and gift wrap', () => {
  const lines = [{ productId: 'tk-11', size: '7-8Y', quantity: 1 }]; // ₹749
  const underThreshold = calculateCartTotals(lines, PRODUCTS_BY_ID, {
    promoCode: 'TAFFY10',
    giftWrap: true
  });

  assert.equal(underThreshold.subtotal, 749);
  assert.equal(underThreshold.promoDiscount, 75);
  assert.equal(underThreshold.shipping, STANDARD_SHIPPING_FEE);
  assert.equal(underThreshold.giftWrapFee, GIFT_WRAP_FEE);
  assert.equal(underThreshold.total, 749 - 75 + GIFT_WRAP_FEE + STANDARD_SHIPPING_FEE);
  assert.equal(underThreshold.freeShippingRemaining, 999 - (749 - 75));

  const overThreshold = calculateCartTotals(
    [{ productId: 'tk-01', size: '5-6Y', quantity: 1 }], // ₹1499
    PRODUCTS_BY_ID,
    { promoCode: 'SHARKTANK', giftWrap: false }
  );
  assert.equal(overThreshold.promoDiscount, 225);
  assert.equal(overThreshold.shipping, 0);
  assert.equal(overThreshold.freeShippingRemaining, 0);
});

test('validatePromoCode enforces minimum subtotal thresholds', () => {
  const failShark = validatePromoCode('SHARKTANK', 1000);
  assert.equal(failShark.valid, false);
  assert.match(failShark.reason, /1,499/);

  const passShark = validatePromoCode('sharktank', 1499);
  assert.equal(passShark.valid, true);
  assert.equal(passShark.promo.code, 'SHARKTANK');
});

test('estimateDeliveryByPin distinguishes Mumbai, metro cities, pan-India, and invalid PINs', () => {
  assert.equal(estimateDeliveryByPin('000123').valid, false);
  const mumbai = estimateDeliveryByPin('400072');
  assert.equal(mumbai.valid, true);
  assert.equal(mumbai.window, '1-2 business days');

  const jaipur = estimateDeliveryByPin('302001');
  assert.equal(jaipur.valid, true);
  assert.equal(jaipur.window, '3-5 business days');
});

test('filterAndSortProducts filters by price band, query tokens, and sorts by price ascending', () => {
  const under999 = filterAndSortProducts(PRODUCTS, {
    priceBand: 'under-999',
    sort: 'price-asc'
  });
  assert.ok(under999.length >= 2);
  assert.ok(under999.every((p) => p.price < 1000));
  assert.ok(under999[0].price <= under999[1].price);

  const boysResort = filterAndSortProducts(PRODUCTS, {
    gender: 'Boys',
    query: 'cuban'
  });
  assert.equal(boysResort.length, 1);
  assert.equal(boysResort[0].id, 'tk-04');
});

test('getPairedProducts excludes source product and getFreeShippingBoosters returns missing items', () => {
  const roseDress = PRODUCTS_BY_ID.get('tk-01');
  const paired = getPairedProducts(roseDress, PRODUCTS, 4);
  assert.equal(paired.length, 4);
  assert.ok(paired.every((item) => item.id !== 'tk-01'));

  const boosters = getFreeShippingBoosters(
    [{ productId: 'tk-11', size: '7-8Y', quantity: 1 }],
    PRODUCTS,
    250,
    2
  );
  assert.equal(boosters.length, 2);
  assert.ok(boosters.every((item) => item.id !== 'tk-11'));
});

test('recommendKidSize maps height and relaxed fit preference accurately', () => {
  const trueFit = recommendKidSize({ heightCm: 124, ageYears: 7, fitPreference: 'true' });
  assert.equal(trueFit.size, '7-8Y');

  const relaxedFit = recommendKidSize({ heightCm: 124, ageYears: 7, fitPreference: 'relaxed' });
  assert.equal(relaxedFit.size, '9-10Y');
});
