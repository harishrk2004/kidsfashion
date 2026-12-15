export const PRICE_BANDS = [
  { id: 'under-999', label: 'Under ₹999', matches: (price) => price < 1000 },
  { id: '1000-1499', label: '₹1,000 - ₹1,499', matches: (price) => price >= 1000 && price <= 1499 },
  { id: '1500-plus', label: '₹1,500 & Above', matches: (price) => price >= 1500 }
];

function matchesPriceBand(price, bandId) {
  if (!bandId) return true;
  const band = PRICE_BANDS.find((item) => item.id === bandId);
  return band ? band.matches(price) : true;
}

function matchesSearchTerm(product, normalizedQuery) {
  if (!normalizedQuery) return true;
  const haystack = [
    product.name,
    product.category,
    product.trend,
    product.occasion,
    product.gender,
    product.color,
    product.fabric
  ]
    .join(' ')
    .toLowerCase();

  return normalizedQuery
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

/**
 * Pure catalog query engine supporting facets, price bands, keyword tokens, and sort modes.
 */
export function filterAndSortProducts(products, filters = {}) {
  const normalizedQuery = String(filters.query || '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.onlyNew && !product.isNew) return false;
    if (filters.gender && product.gender !== filters.gender) return false;
    if (filters.category && product.category !== filters.category) return false;
    if (filters.age && !product.sizes.includes(filters.age)) return false;
    if (filters.occasion && product.occasion !== filters.occasion) return false;
    if (filters.trend && product.trend !== filters.trend) return false;
    if (!matchesPriceBand(product.price, filters.priceBand)) return false;
    if (!matchesSearchTerm(product, normalizedQuery)) return false;
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    case 'discount':
      return sorted.sort(
        (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
      );
    default:
      return sorted;
  }
}

/**
 * Picks complementary items for "Complete the Look" by prioritizing shared gender
 * or occasion while offering a different category silhouette.
 */
export function getPairedProducts(product, allProducts, limit = 4) {
  if (!product) return [];

  const scored = allProducts
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.gender === product.gender) score += 3;
      if (candidate.occasion === product.occasion) score += 2;
      if (candidate.category !== product.category) score += 2;
      if (candidate.trend === product.trend) score += 1;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((entry) => entry.candidate);
}

/**
 * Suggests affordable add-ons not yet in the cart to help cross the free-shipping bar.
 */
export function getFreeShippingBoosters(cartLines, allProducts, remainingAmount, limit = 2) {
  if (remainingAmount <= 0) return [];
  const inCartIds = new Set(cartLines.map((line) => line.productId));

  return allProducts
    .filter((product) => !inCartIds.has(product.id))
    .sort((a, b) => {
      const aCovers = a.price >= remainingAmount ? 0 : 1;
      const bCovers = b.price >= remainingAmount ? 0 : 1;
      if (aCovers !== bCovers) return aCovers - bCovers;
      return a.price - b.price;
    })
    .slice(0, limit);
}
