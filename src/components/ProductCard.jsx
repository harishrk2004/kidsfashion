import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR, getDiscountPercent } from '../utils/format.js';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const discountPct = getDiscountPercent(product.price, product.mrp);

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.slug}`}>
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        </Link>

        <div className="product-badges">
          {product.badge && (
            <span className={`badge ${product.isNew ? 'badge--new' : 'badge--best'}`}>
              {product.badge}
            </span>
          )}
          {discountPct > 0 && <span className="badge badge--sale">{discountPct}% OFF</span>}
        </div>

        <button
          type="button"
          className={`wishlist-btn${wishlisted ? ' is-active' : ''}`}
          aria-label="Save to wishlist"
          onClick={() => toggleWishlist(product.id)}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <div className="quick-size-bar">
          <span className="quick-size-label">Quick Add Age</span>
          <div className="quick-size-list">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className="quick-size-btn"
                onClick={() => addToCart(product.id, size, 1)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="product-info">
        <div className="product-meta-row">
          <span>
            {product.gender} &middot; {product.category}
          </span>
          <span>{product.trend}</span>
        </div>

        <h3 className="product-title">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="product-price-row">
          <span className="price-current">{formatINR(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="price-mrp">{formatINR(product.mrp)}</span>
              <span className="price-discount">Save {formatINR(product.mrp - product.price)}</span>
            </>
          )}
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => setQuickViewProduct(product)}
          >
            Quick View
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => addToCart(product.id, product.sizes[0], 1)}
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
