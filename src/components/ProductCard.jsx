import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useCart();
  const wishlisted = isWishlisted(product.id);
  const hasSecondaryImage = product.images.length > 1;

  return (
    <article className="product-card">
      <div className={`product-media ${hasSecondaryImage ? 'has-alt' : ''}`}>
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="product-img-primary"
          />
          {hasSecondaryImage && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="product-img-alt"
            />
          )}
        </Link>

        <div className="product-badges">
          {product.discount > 0 && (
            <span className="badge-discount">{product.discount}% OFF</span>
          )}
          {product.isNewArrival && <span className="badge-new">New</span>}
        </div>

        <button
          type="button"
          className={`wishlist-float-btn ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="product-hover-actions">
          <button
            type="button"
            className="quick-action-btn"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={14} />
            Quick View
          </button>
          <button
            type="button"
            className="quick-action-btn primary"
            onClick={() => addToCart(product)}
          >
            <ShoppingBag size={14} />
            Add
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <span
              className="color-dot"
              style={{
                width: '9px',
                height: '9px',
                backgroundColor: product.colorHex,
              }}
            />
            {product.gender === 'girls' ? 'Girls' : 'Boys'} &middot; {product.category}
          </span>
          <span className="product-rating">
            <Star size={12} fill="#D8965A" color="#D8965A" />
            {product.rating}
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title">
          {product.name}
        </Link>

        <div className="product-ages-mini">
          {product.ages.slice(0, 3).map((age) => (
            <span key={age}>{age.replace(' Years', 'Y')}</span>
          ))}
          {product.ages.length > 3 && (
            <span>+{product.ages.length - 3}</span>
          )}
        </div>

        <div className="product-price-row">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <>
              <span className="price-original">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="price-off">({product.discount}% OFF)</span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
