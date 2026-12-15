import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductPage() {
  const { slug } = useParams();
  const { findProduct, addToCart, toggleWishlist, isWishlisted, setSizeGuideOpen } = useStore();

  const product = findProduct(slug) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedImage(product.images[0]);
    setSelectedSize(product.sizes[0]);
    setQty(1);
    document.title = `${product.name} | TAFFYKIDS`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const saveAmount = product.mrp - product.price;
  const relatedProducts = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span>
            <Link to={`/collections?gender=${encodeURIComponent(product.gender)}`}>{product.gender}</Link>{' '}
            <span>/</span>
            <span>{product.category}</span>
          </div>

          <div className="pdp-grid">
            <div className="pdp-gallery">
              <img className="pdp-main-img" src={selectedImage} alt={product.name} />
              <div className="pdp-thumbs">
                {product.images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb${selectedImage === src ? ' is-active' : ''}`}
                    onClick={() => setSelectedImage(src)}
                  >
                    <img src={src} alt={`${product.name} view ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="section-eyebrow">
                {product.trend} &middot; {product.occasion}
              </span>
              <h1 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', lineHeight: 1.2 }}>{product.name}</h1>

              <div className="product-price-row" style={{ marginTop: '0.85rem' }}>
                <span className="price-current" style={{ fontSize: '1.5rem' }}>
                  {formatINR(product.price)}
                </span>
                {saveAmount > 0 && (
                  <>
                    <span className="price-mrp" style={{ fontSize: '1rem' }}>
                      {formatINR(product.mrp)}
                    </span>
                    <span className="price-discount">
                      Inclusive of all taxes &bull; Save {formatINR(saveAmount)}
                    </span>
                  </>
                )}
              </div>

              <p style={{ marginTop: '1rem', color: 'var(--color-ink-muted)', fontSize: '0.95rem' }}>
                {product.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '1.35rem'
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}
                >
                  Select Age Size
                </span>
                <button
                  type="button"
                  className="link-arrow"
                  style={{ fontSize: '0.78rem' }}
                  onClick={() => setSizeGuideOpen(true)}
                >
                  Size Guide
                </button>
              </div>

              <div className="size-pills">
                {product.sizes.map((size) => (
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

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <div className="qty-stepper" style={{ height: '44px' }}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  >
                    &minus;
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((prev) => prev + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn--accent"
                  style={{ flex: 1, minWidth: '190px' }}
                  onClick={() => addToCart(product.id, selectedSize, qty)}
                >
                  Add to Bag
                </button>

                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => toggleWishlist(product.id)}
                >
                  {wishlisted ? 'Saved' : 'Wishlist'}
                </button>
              </div>

              <div className="pdp-details-accordion">
                <details open>
                  <summary>Fabric &amp; Color Details</summary>
                  <p>
                    <strong>Color:</strong> {product.color}
                    <br />
                    <strong>Material:</strong> {product.fabric}
                  </p>
                </details>
                <details>
                  <summary>Wash &amp; Care Instructions</summary>
                  <p>{product.care}</p>
                </details>
                <details>
                  <summary>Shipping &amp; 7-Day Returns</summary>
                  <p>
                    Dispatched within 24 hours from Mumbai. Delivery in 2-3 business days across India. Free shipping
                    above ₹999. Easy 7-day returns &amp; exchanges on unused tagged items.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Complete The Wardrobe</span>
              <h2 className="section-title">
                You May Also <em>Love</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              View All
            </Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
