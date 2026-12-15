import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { formatINR } from '../utils/format.js';

export default function QuickViewModal() {
  const { addToCart } = useCart();
  const { kidSize } = useKidProfile();
  const { quickViewProduct, setQuickViewProduct, setSizeGuideOpen } = useUI();
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (!quickViewProduct) return;
    const preferred =
      kidSize && quickViewProduct.sizes.includes(kidSize)
        ? kidSize
        : quickViewProduct.sizes[0];
    setSelectedSize(preferred);
  }, [quickViewProduct, kidSize]);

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
            <h2 className="quickview-title">{quickViewProduct.name}</h2>

            <div className="product-price-row quickview-price-row">
              <span className="price-current price-current--lg">
                {formatINR(quickViewProduct.price)}
              </span>
              {quickViewProduct.mrp > quickViewProduct.price && (
                <span className="price-mrp">{formatINR(quickViewProduct.mrp)}</span>
              )}
            </div>

            <p className="quickview-desc">{quickViewProduct.description}</p>

            <div className="size-header-row">
              <span className="size-heading-label">Select Age Size</span>
              <button
                type="button"
                className="link-arrow link-arrow--sm"
                onClick={() => {
                  setQuickViewProduct(null);
                  setSizeGuideOpen(true);
                }}
              >
                Size Finder
              </button>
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

            <div className="quickview-actions">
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
