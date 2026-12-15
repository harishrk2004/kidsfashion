import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { SEARCH_SUGGESTIONS } from '../data/editorial.js';
import { filterAndSortProducts } from '../domain/catalogFilter.js';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { useUI } from '../context/UIContext.jsx';
import { formatINR } from '../utils/format.js';

export default function SearchDrawer() {
  const { activeDrawer, setActiveDrawer, setQuickViewProduct } = useUI();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 150);
  const inputRef = useRef(null);
  const isOpen = activeDrawer === 'search';

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 100);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  const matches = useMemo(() => {
    if (!debouncedQuery.trim()) return PRODUCTS.slice(0, 6);
    return filterAndSortProducts(PRODUCTS, { query: debouncedQuery }).slice(0, 8);
  }, [debouncedQuery]);

  return (
    <aside className={`side-drawer${isOpen ? ' is-open' : ''}`} aria-label="Search Products" aria-hidden={!isOpen}>
      <div className="drawer-header">
        <h2 className="drawer-title">Search Taffykids</h2>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close search"
          onClick={() => setActiveDrawer(null)}
        >
          &times;
        </button>
      </div>

      <div className="drawer-body">
        <div className="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search dresses, co-ord sets, Y2K, boys..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="search-tags" aria-label="Popular searches">
          {SEARCH_SUGGESTIONS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`search-tag-btn${query.toLowerCase() === tag.toLowerCase() ? ' is-active' : ''}`}
              onClick={() => setQuery(tag === 'Under 999' ? 'Modal' : tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="search-results-list">
          {matches.length === 0 ? (
            <p className="search-empty-note">
              No matching styles found. Try &ldquo;Dress&rdquo;, &ldquo;Resort&rdquo;, or &ldquo;Boys&rdquo;.
            </p>
          ) : (
            matches.map((product) => (
              <div key={product.id} className="search-result-item">
                <Link
                  to={`/product/${product.slug}`}
                  className="search-result-link"
                  onClick={() => setActiveDrawer(null)}
                >
                  <img src={product.images[0]} alt={product.name} />
                  <div>
                    <div className="search-result-title">{product.name}</div>
                    <div className="search-result-meta">
                      {product.gender} &middot; {formatINR(product.price)}
                    </div>
                  </div>
                </Link>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    setActiveDrawer(null);
                    setQuickViewProduct(product);
                  }}
                >
                  Quick
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
