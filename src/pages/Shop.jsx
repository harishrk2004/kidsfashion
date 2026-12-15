import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { AGE_GROUPS, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const CATEGORY_OPTIONS = [
  'All',
  'Dresses',
  'Tops',
  'Bottoms',
  'Skirts',
  'Jumpsuits',
  'Shirts',
  'T-shirts',
  'Trousers',
  'Jackets',
  'Matching Sets',
  'Winterwear',
  'Party Wear',
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-1200', label: 'Under ₹1,200' },
  { id: '1200-1799', label: '₹1,200 – ₹1,799' },
  { id: '1800-plus', label: '₹1,800+' },
];

const COLOR_OPTIONS = [
  { name: 'All', hex: 'transparent' },
  { name: 'Pastel Pink', hex: '#F4C2C9' },
  { name: 'Cream', hex: '#F6F0E6' },
  { name: 'Oatmeal Beige', hex: '#DFCEB9' },
  { name: 'Sage', hex: '#C8D6C6' },
  { name: 'Dusty Blue', hex: '#B6C7D6' },
  { name: 'Butter Yellow', hex: '#F7E7B4' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedGender = searchParams.get('gender') || 'all';
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedCollection = searchParams.get('collection') || '';
  const selectedAge = searchParams.get('age') || 'All';
  const selectedPrice = searchParams.get('price') || 'all';
  const selectedColor = searchParams.get('color') || 'All';
  const filterMode = searchParams.get('filter') || '';
  const searchQuery = searchParams.get('search') || '';

  const updateParam = (key, value, defaultVal = '') => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultVal) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (filterMode === 'new') {
      list = list.filter((p) => p.isNewArrival);
    } else if (filterMode === 'offers') {
      list = list.filter((p) => p.isOffer);
    }

    if (selectedGender !== 'all') {
      list = list.filter((p) => p.gender === selectedGender);
    }

    if (selectedCategory !== 'All') {
      list = list.filter(
        (p) =>
          p.category === selectedCategory ||
          p.subCategories.includes(selectedCategory)
      );
    }

    if (selectedCollection) {
      list = list.filter((p) => p.collection === selectedCollection);
    }

    if (selectedAge !== 'All') {
      list = list.filter((p) => p.ages.includes(selectedAge));
    }

    if (selectedColor !== 'All') {
      list = list.filter((p) => p.color === selectedColor);
    }

    if (selectedPrice === 'under-1200') {
      list = list.filter((p) => p.price < 1200);
    } else if (selectedPrice === '1200-1799') {
      list = list.filter((p) => p.price >= 1200 && p.price <= 1799);
    } else if (selectedPrice === '1800-plus') {
      list = list.filter((p) => p.price >= 1800);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.color.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.subCategories.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => b.discount - a.discount);
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [
    filterMode,
    selectedGender,
    selectedCategory,
    selectedCollection,
    selectedAge,
    selectedColor,
    selectedPrice,
    searchQuery,
    sortBy,
  ]);

  const pageHeading = useMemo(() => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (selectedCollection) return selectedCollection;
    if (filterMode === 'new') return 'New Arrivals';
    if (filterMode === 'offers') return 'Special Offers — Up to 40% OFF';
    if (selectedCategory !== 'All') return selectedCategory;
    if (selectedGender === 'girls') return 'Girls Boutique Collection';
    if (selectedGender === 'boys') return 'Boys Boutique Collection';
    if (selectedAge !== 'All') return `Styles for ${selectedAge}`;
    return 'All Kids Fashion';
  }, [
    searchQuery,
    selectedCollection,
    filterMode,
    selectedCategory,
    selectedGender,
    selectedAge,
  ]);

  const activeFilterCount =
    (selectedGender !== 'all' ? 1 : 0) +
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedCollection ? 1 : 0) +
    (selectedAge !== 'All' ? 1 : 0) +
    (selectedPrice !== 'all' ? 1 : 0) +
    (selectedColor !== 'All' ? 1 : 0) +
    (filterMode ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <main>
      <section className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Little Style Collection</span>
          <h1 className="section-title">{pageHeading}</h1>
          <p className="section-subtitle">
            Browse curated kids clothing in pastel pinks, soft creams, and breathable
            natural weaves. Buy any 2 styles to enjoy up to 40% OFF.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="shop-layout">
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
            <div className="filters-header">
              <strong style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SlidersHorizontal size={16} />
                Filters
              </strong>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--pink-deep)',
                  }}
                >
                  Clear All ({activeFilterCount})
                </button>
              )}
            </div>

            <div className="filter-group">
              <div className="filter-title">Search</div>
              <input
                type="search"
                className="newsletter-input"
                style={{ width: '100%' }}
                placeholder="Search outfits..."
                value={searchQuery}
                onChange={(e) => updateParam('search', e.target.value, '')}
              />
            </div>

            <div className="filter-group">
              <div className="filter-title">Gender</div>
              <div className="filter-chips">
                {[
                  { value: 'all', label: 'All' },
                  { value: 'girls', label: 'Girls' },
                  { value: 'boys', label: 'Boys' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className={`filter-chip ${
                      selectedGender === opt.value ? 'active' : ''
                    }`}
                    onClick={() => updateParam('gender', opt.value, 'all')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-title">Category</div>
              <div className="filter-chips">
                {CATEGORY_OPTIONS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-chip ${
                      selectedCategory === cat ? 'active' : ''
                    }`}
                    onClick={() => updateParam('category', cat, 'All')}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-title">Age Group</div>
              <div className="filter-chips">
                <button
                  type="button"
                  className={`filter-chip ${selectedAge === 'All' ? 'active' : ''}`}
                  onClick={() => updateParam('age', 'All', 'All')}
                >
                  All Ages
                </button>
                {AGE_GROUPS.map((age) => (
                  <button
                    key={age}
                    type="button"
                    className={`filter-chip ${selectedAge === age ? 'active' : ''}`}
                    onClick={() => updateParam('age', age, 'All')}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-title">Price</div>
              <div className="filter-chips">
                {PRICE_RANGES.map((range) => (
                  <button
                    key={range.id}
                    type="button"
                    className={`filter-chip ${
                      selectedPrice === range.id ? 'active' : ''
                    }`}
                    onClick={() => updateParam('price', range.id, 'all')}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-title">Color</div>
              <div className="filter-chips">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`color-swatch-btn ${
                      selectedColor === c.name ? 'active' : ''
                    }`}
                    onClick={() => updateParam('color', c.name, 'All')}
                  >
                    {c.name !== 'All' && (
                      <span
                        className="color-dot"
                        style={{ backgroundColor: c.hex }}
                      />
                    )}
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="shop-toolbar">
              <div style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                Showing <strong>{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'style' : 'styles'}
                {selectedCollection && (
                  <button
                    type="button"
                    onClick={() => updateParam('collection', '', '')}
                    className="filter-chip active"
                    style={{ marginLeft: '10px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    {selectedCollection} <X size={12} />
                  </button>
                )}
              </div>

              <div className="shop-controls">
                <button
                  type="button"
                  className="btn btn-soft mobile-filter-btn"
                  style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                  onClick={() => setMobileFiltersOpen((o) => !o)}
                >
                  <SlidersHorizontal size={15} />
                  {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
                </button>

                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popularity">Sort by: Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <h2 className="section-title" style={{ fontSize: '1.8rem' }}>
                  No matching styles found
                </h2>
                <p style={{ color: 'var(--ink-secondary)', maxWidth: '420px' }}>
                  Try clearing one or two filters to explore more outfits from our pastel
                  kids collection.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={clearAllFilters}
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="shop-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
