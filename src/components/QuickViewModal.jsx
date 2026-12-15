import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0]);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <div className="modal is-open" aria-hidden="false" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={() => setQuickViewProduct(null)} />
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Close quick view"
          onClick={() => setQuickViewProduct(null)}
        >
          &times;
        </button>

        <div className="quickview-layout">
          <img className="quickview-img" src={quickViewProduct.images[0]} alt={quickViewProduct.name} />

          <div>
            <span className="section-eyebrow">
              {quickViewProduct.gender} &middot; {quickViewProduct.trend}
            </span>
            <h2 style={{ fontSize: '1.35rem', lineHeight: 1.25 }}>{quickViewProduct.name}</h2>

            <div className="product-price-row" style={{ marginTop: '0.75rem' }}>
              <span className="price-current" style={{ fontSize: '1.25rem' }}>
                {formatINR(quickViewProduct.price)}
              </span>
              {quickViewProduct.mrp > quickViewProduct.price && (
                <span className="price-mrp">{formatINR(quickViewProduct.mrp)}</span>
              )}
            </div>

            <p style={{ marginTop: '0.85rem', fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>
              {quickViewProduct.description}
            </p>

            <div
              style={{
                marginTop: '1.15rem',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}
            >
              Select Age Size
            </div>

            <div className="size-pills">
              {quickViewProduct.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-pill${selectedSize === size ? ' is-selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn--accent"
                onClick={() => addToCart(quickViewProduct.id, selectedSize, 1)}
              >
                Add to Bag
              </button>
              <Link
                to={`/product/${quickViewProduct.slug}`}
                className="btn btn--outline"
                onClick={() => setQuickViewProduct(null)}
              >
                Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
