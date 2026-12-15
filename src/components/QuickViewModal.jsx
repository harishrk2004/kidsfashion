import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Minus, Plus, Ruler, ShoppingBag, Star, X } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { useEscapeKey } from '../hooks/useBoutiqueHooks';

export default function QuickViewModal() {
  const navigate = useNavigate();
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setIsSizeGuideOpen,
  } = useCart();

  const [selectedAge, setSelectedAge] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEscapeKey(() => setQuickViewProduct(null), Boolean(quickViewProduct));

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const activeAge =
    selectedAge && product.ages.includes(selectedAge)
      ? selectedAge
      : product.ages[0];
  const activeSize =
    selectedSize && product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[0];
  const wishlisted = isWishlisted(product.id);

  const handleClose = () => {
    setSelectedAge(null);
    setSelectedSize(null);
    setQuantity(1);
    setQuickViewProduct(null);
  };

  const handleAdd = () => {
    addToCart(product, { age: activeAge, size: activeSize, quantity });
    handleClose();
  };

  const handleBuyNow = () => {
    addToCart(product, {
      age: activeAge,
      size: activeSize,
      quantity,
      openDrawer: false,
    });
    handleClose();
    navigate('/cart');
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={handleClose}
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
            padding: '24px',
          }}
        >
          <div
            style={{
              borderRadius: '14px',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-beige)',
              aspectRatio: '3 / 4',
            }}
          >
            <img
              src={product.images[0]}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div className="details-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                {product.collection}
              </span>
              <span className="product-rating" style={{ fontSize: '0.84rem' }}>
                <Star size={14} fill="#D8965A" color="#D8965A" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2 className="details-title" style={{ fontSize: '1.85rem' }}>
              {product.name}
            </h2>

            <div className="details-price-box">
              <span className="details-price">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="price-original">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="badge-discount">{product.discount}% OFF</span>
                </>
              )}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              {product.description}
            </p>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span className="selector-label" style={{ marginBottom: 0 }}>Age Group</span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', fontWeight: 600, color: 'var(--pink-deep)' }}
                >
                  <Ruler size={13} /> Size Guide
                </button>
              </div>
              <div className="option-pills">
                {product.ages.map((age) => (
                  <button
                    key={age}
                    type="button"
                    className={`option-pill ${activeAge === age ? 'active' : ''}`}
                    onClick={() => setSelectedAge(age)}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="selector-label">Fit / Size</span>
              <div className="option-pills">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`option-pill ${activeSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div className="qty-selector">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-soft"
                onClick={() => toggleWishlist(product.id)}
                style={{ padding: '10px 16px' }}
              >
                <Heart
                  size={16}
                  fill={wishlisted ? 'var(--pink-deep)' : 'none'}
                  color={wishlisted ? 'var(--pink-deep)' : 'currentColor'}
                />
                {wishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            <div className="details-cta-row">
              <button type="button" className="btn btn-primary" onClick={handleAdd}>
                <ShoppingBag size={16} />
                Add to Bag
              </button>
              <button type="button" className="btn btn-rose" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={handleClose}
              className="view-all-link"
              style={{ alignSelf: 'flex-start', marginTop: '4px' }}
            >
              View Full Product Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
