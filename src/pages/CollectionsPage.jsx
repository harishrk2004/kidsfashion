import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AGE_GROUPS, PRODUCTS, TRENDS } from '../data/catalog.js';
import { PRICE_BANDS, filterAndSortProducts } from '../domain/catalogFilter.js';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { useDocumentTitle } from '../hooks/useWindowEffects.js';
import ProductCard from '../components/ProductCard.jsx';
import KidFitBanner from '../components/KidFitBanner.jsx';

const CATEGORY_OPTIONS = ['Dresses', 'Sets & Suits', 'Tops', 'Jumpsuits', 'Bottoms', 'Winterwear', 'Nightwear'];
const OCCASION_OPTIONS = ['Birthday', 'Holiday', 'Playdate', 'Casual'];

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { kidSize } = useKidProfile();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters = useMemo(
    () => ({
      gender: searchParams.get('gender') || '',
      category: searchParams.get('category') || '',
      age: searchParams.get('age') || '',
      occasion: searchParams.get('occasion') || '',
      trend: searchParams.get('trend') || '',
      priceBand: searchParams.get('price') || '',
      query: searchParams.get('q') || '',
      onlyNew: searchParams.get('filter') === 'new',
      sort: searchParams.get('sort') || 'featured'
    }),
    [searchParams]
  );

  const debouncedQuery = useDebouncedValue(filters.query, 150);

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

  useDocumentTitle(heading);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(PRODUCTS, { ...filters, query: debouncedQuery }),
    [filters, debouncedQuery]
  );

  const activeChips = [];
  if (filters.onlyNew) activeChips.push({ param: 'filter', label: 'New Arrivals' });
  if (filters.gender) activeChips.push({ param: 'gender', label: filters.gender });
  if (filters.category) activeChips.push({ param: 'category', label: filters.category });
  if (filters.age) activeChips.push({ param: 'age', label: `Age ${filters.age}` });
  if (filters.occasion) activeChips.push({ param: 'occasion', label: filters.occasion });
  if (filters.trend) activeChips.push({ param: 'trend', label: filters.trend });
  if (filters.priceBand) {
    const label = PRICE_BANDS.find((b) => b.id === filters.priceBand)?.label || filters.priceBand;
    activeChips.push({ param: 'price', label });
  }
  if (filters.query) activeChips.push({ param: 'q', label: `"${filters.query}"` });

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

      <KidFitBanner />

      <section className="section">
        <div className="container catalog-layout">
          <aside
            className={`filters-sidebar${mobileFiltersOpen ? ' is-mobile-open' : ''}`}
            aria-label="Filter products"
          >
            <div className="filters-header">
              <h2>Filters</h2>
              <div className="filters-header-actions">
                <button type="button" className="remove-item-btn" onClick={clearAll}>
                  Clear All
                </button>
                <button
                  type="button"
                  className="mobile-filter-close"
                  aria-label="Close filters"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  &times;
                </button>
              </div>
            </div>

            <div className="filter-group">
              <h3>Search Styles</h3>
              <input
                type="search"
                className="filter-search-input"
                placeholder="Filter by keyword or fabric..."
                value={filters.query}
                onChange={(e) => updateParam('q', e.target.value)}
              />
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
              <h3>Price</h3>
              <div className="filter-options">
                <label className="filter-check">
                  <input
                    type="radio"
                    name="price"
                    checked={filters.priceBand === ''}
                    onChange={() => updateParam('price', '')}
                  />
                  All Prices
                </label>
                {PRICE_BANDS.map((band) => (
                  <label className="filter-check" key={band.id}>
                    <input
                      type="radio"
                      name="price"
                      checked={filters.priceBand === band.id}
                      onChange={() => updateParam('price', band.id)}
                    />
                    {band.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Category</h3>
              <div className="filter-options">
                {CATEGORY_OPTIONS.map((cat) => (
                  <label className="filter-check" key={cat}>
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat}
                      onChange={() => updateParam('category', filters.category === cat ? '' : cat)}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Age Size</h3>
              <div className="filter-options">
                {AGE_GROUPS.map((group) => (
                  <label className="filter-check" key={group.id}>
                    <input
                      type="radio"
                      name="age"
                      checked={filters.age === group.id}
                      onChange={() => updateParam('age', filters.age === group.id ? '' : group.id)}
                    />
                    {group.label}
                    {kidSize === group.id && <span className="saved-fit-dot">Saved</span>}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Occasion</h3>
              <div className="filter-options">
                {OCCASION_OPTIONS.map((occ) => (
                  <label className="filter-check" key={occ}>
                    <input
                      type="radio"
                      name="occasion"
                      checked={filters.occasion === occ}
                      onChange={() => updateParam('occasion', filters.occasion === occ ? '' : occ)}
                    />
                    {occ}
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Trend Edit</h3>
              <div className="filter-options">
                {TRENDS.map((trend) => (
                  <label className="filter-check" key={trend.slug}>
                    <input
                      type="radio"
                      name="trend"
                      checked={filters.trend === trend.slug}
                      onChange={() => updateParam('trend', filters.trend === trend.slug ? '' : trend.slug)}
                    />
                    {trend.title}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="catalog-toolbar">
              <div className="catalog-toolbar-left">
                <button
                  type="button"
                  className="btn btn--outline btn--sm mobile-filter-btn"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  Filters{activeChips.length > 0 ? ` (${activeChips.length})` : ''}
                </button>
                <div className="active-chips">
                  <span className="results-count">
                    {filteredProducts.length} style{filteredProducts.length === 1 ? '' : 's'}
                  </span>
                  {kidSize && filters.age !== kidSize && (
                    <button
                      type="button"
                      className="filter-chip filter-chip--suggest"
                      onClick={() => updateParam('age', kidSize)}
                    >
                      Filter my {kidSize} fit +
                    </button>
                  )}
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
              </div>

              <div>
                <label htmlFor="sort-select" className="sr-only">
                  Sort products
                </label>
                <select
                  id="sort-select"
                  className="sort-select"
                  value={filters.sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: Newest Drops</option>
                  <option value="discount">Sort: Biggest Savings</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="empty-state">
                <h3>No outfits match that filter combination</h3>
                <p>Try removing one of the active filters to view more styles.</p>
                <button type="button" className="btn btn--primary btn--sm" onClick={clearAll}>
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
