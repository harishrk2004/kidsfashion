import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';

const CATEGORY_OPTIONS = ['Dresses', 'Sets & Suits', 'Tops', 'Jumpsuits', 'Bottoms', 'Winterwear', 'Nightwear'];
const AGE_OPTIONS = ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'];
const OCCASION_OPTIONS = ['Birthday', 'Holiday', 'Playdate', 'Casual'];

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    gender: searchParams.get('gender') || '',
    category: searchParams.get('category') || '',
    age: searchParams.get('age') || '',
    occasion: searchParams.get('occasion') || '',
    trend: searchParams.get('trend') || '',
    onlyNew: searchParams.get('filter') === 'new',
    sort: searchParams.get('sort') || 'featured'
  };

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setSearchParams({}, { replace: true });
  };

  const heading = useMemo(() => {
    if (filters.onlyNew) return 'New Arrivals';
    if (filters.trend) return `${filters.trend} Edit`;
    if (filters.category) return filters.category;
    if (filters.gender) return `${filters.gender} Collection`;
    if (filters.age) return `Ages ${filters.age}`;
    if (filters.occasion) return `${filters.occasion} Looks`;
    return 'All Kidswear';
  }, [filters]);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (filters.onlyNew && !p.isNew) return false;
      if (filters.gender && p.gender !== filters.gender) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.age && !p.sizes.includes(filters.age)) return false;
      if (filters.occasion && p.occasion !== filters.occasion) return false;
      if (filters.trend && p.trend !== filters.trend) return false;
      return true;
    });

    if (filters.sort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (filters.sort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (filters.sort === 'newest') {
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }
    return list;
  }, [filters]);

  const activeChips = [];
  if (filters.onlyNew) activeChips.push({ param: 'filter', label: 'New Arrivals' });
  if (filters.gender) activeChips.push({ param: 'gender', label: filters.gender });
  if (filters.category) activeChips.push({ param: 'category', label: filters.category });
  if (filters.age) activeChips.push({ param: 'age', label: filters.age });
  if (filters.occasion) activeChips.push({ param: 'occasion', label: filters.occasion });
  if (filters.trend) activeChips.push({ param: 'trend', label: filters.trend });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Collections</span>
          </div>
          <h1 className="section-title">{heading}</h1>
          <p className="section-subtitle">
            Trend-forward outfits for ages 2-12 years &mdash; designed for birthdays, holidays, playdates, and
            everyday confidence.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container catalog-layout">
          <aside className="filters-sidebar" aria-label="Filter products">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Filters</h2>
              <button type="button" className="remove-item-btn" onClick={clearAll}>
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <h3>Drop</h3>
              <div className="filter-options">
                <label className="filter-check">
                  <input
                    type="checkbox"
                    checked={filters.onlyNew}
                    onChange={(e) => updateParam('filter', e.target.checked ? 'new' : '')}
                  />
                  New Arrivals Only
                </label>
              </div>
            </div>

            <div className="filter-group">
              <h3>Gender</h3>
              <div className="filter-options">
                {['', 'Girls', 'Boys'].map((val) => (
                  <label className="filter-check" key={val || 'all'}>
                    <input
                      type="radio"
                      name="gender"
                      checked={filters.gender === val}
                      onChange={() => updateParam('gender', val)}
                    />
                    {val || 'All'}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Category</h3>
              <div className="filter-options">
                <label className="filter-check">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === ''}
                    onChange={() => updateParam('category', '')}
                  />
                  All Categories
                </label>
                {CATEGORY_OPTIONS.map((cat) => (
                  <label className="filter-check" key={cat}>
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat}
                      onChange={() => updateParam('category', cat)}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Age Group</h3>
              <div className="filter-options">
                <label className="filter-check">
                  <input
                    type="radio"
                    name="age"
                    checked={filters.age === ''}
                    onChange={() => updateParam('age', '')}
                  />
                  All Ages
                </label>
                {AGE_OPTIONS.map((age) => (
                  <label className="filter-check" key={age}>
                    <input
                      type="radio"
                      name="age"
                      checked={filters.age === age}
                      onChange={() => updateParam('age', age)}
                    />
                    {age}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Occasion</h3>
              <div className="filter-options">
                <label className="filter-check">
                  <input
                    type="radio"
                    name="occasion"
                    checked={filters.occasion === ''}
                    onChange={() => updateParam('occasion', '')}
                  />
                  Any Occasion
                </label>
                {OCCASION_OPTIONS.map((occ) => (
                  <label className="filter-check" key={occ}>
                    <input
                      type="radio"
                      name="occasion"
                      checked={filters.occasion === occ}
                      onChange={() => updateParam('occasion', occ)}
                    />
                    {occ}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="catalog-toolbar">
              <div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-ink-muted)' }}>
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'style' : 'styles'}
                </span>
                {activeChips.length > 0 && (
                  <div className="active-chips" style={{ marginTop: '0.5rem' }}>
                    {activeChips.map((chip) => (
                      <button
                        key={chip.param}
                        type="button"
                        className="filter-chip"
                        onClick={() => updateParam(chip.param, '')}
                      >
                        {chip.label} &times;
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="catalog-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="catalog-sort"
                  className="sort-select"
                  value={filters.sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: Newest First</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.length === 0 ? (
                <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                  <h3>No outfits match those filters</h3>
                  <p>Try clearing one of the filters to explore more Taffykids styles.</p>
                  <button type="button" className="btn btn--primary btn--sm" onClick={clearAll}>
                    Reset All Filters
                  </button>
                </div>
              ) : (
                filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
