import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';

export default function SearchDrawer() {
  const { activeDrawer, setActiveDrawer } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const isOpen = activeDrawer === 'search';

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 100);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 8);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.trend.toLowerCase().includes(term) ||
        p.occasion.toLowerCase().includes(term) ||
        p.gender.toLowerCase().includes(term)
    ).slice(0, 8);
  }, [query]);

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

        <div className="search-results-list">
          {matches.length === 0 ? (
            <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
              No matching styles found. Try &ldquo;Dress&rdquo;, &ldquo;Co-ord&rdquo;, or &ldquo;Boys&rdquo;.
            </p>
          ) : (
            matches.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className="search-result-item"
                onClick={() => setActiveDrawer(null)}
              >
                <img src={product.images[0]} alt={product.name} />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.3 }}>{product.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-ink-muted)', marginTop: '0.2rem' }}>
                    {product.gender} &middot; {formatINR(product.price)}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </aside>
  );
}
