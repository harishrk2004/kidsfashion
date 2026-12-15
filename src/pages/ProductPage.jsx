import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { PARENT_REVIEWS } from '../data/editorial.js';
import { getPairedProducts } from '../domain/catalogFilter.js';
import { estimateDeliveryByPin } from '../domain/pricing.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { usePersistedState } from '../hooks/usePersistedState.js';
import { useDocumentTitle } from '../hooks/useWindowEffects.js';
import { formatINR } from '../utils/format.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductPage() {
  const { slug } = useParams();
  const { findProduct, addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { kidSize } = useKidProfile();
  const { setSizeGuideOpen, showToast } = useUI();

  const product = findProduct(slug) || PRODUCTS[0];
  useDocumentTitle(product.name);

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  const [pinInput, setPinInput] = useState('400072');
  const [deliveryEstimate, setDeliveryEstimate] = useState(() => estimateDeliveryByPin('400072'));

  const [customReviews, setCustomReviews] = usePersistedState('taffykids_pdp_reviews_v1', []);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewQuote, setReviewQuote] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    setActiveImage(product.images[0]);
    const preferred =
      kidSize && product.sizes.includes(kidSize) ? kidSize : product.sizes[0];
    setSelectedSize(preferred);
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, kidSize]);

  const pairedProducts = useMemo(
    () => getPairedProducts(product, PRODUCTS, 4),
    [product]
  );

  const productReviews = useMemo(() => {
    const seeded = PARENT_REVIEWS.filter((r) => r.productSlug === product.slug);
    const local = customReviews.filter((r) => r.productSlug === product.slug);
    return [...local, ...seeded];
  }, [customReviews, product.slug]);

  const wishlisted = isWishlisted(product.id);
  const saveAmount = Math.max(0, product.mrp - product.price);

  const handlePinCheck = (event) => {
    event.preventDefault();
    setDeliveryEstimate(estimateDeliveryByPin(pinInput));
  };

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    if (!reviewAuthor.trim() || !reviewQuote.trim()) return;

    const entry = {
      id: `local-${Date.now()}`,
      productSlug: product.slug,
      author: reviewAuthor.trim(),
      city: 'Verified Parent',
      ageBought: selectedSize,
      rating: reviewRating,
      quote: reviewQuote.trim()
    };

    setCustomReviews((prev) => [entry, ...prev]);
    setReviewAuthor('');
    setReviewQuote('');
    setReviewRating(5);
    showToast('Thanks! Your review has been added.');
  };

  return (
    <>
      <section className="section section--tight">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to={`/collections?category=${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>
            <span>/</span>
            <span>{product.name}</span>
          </div>

          <div className="pdp-grid">
            <div className="pdp-gallery">
              <img className="pdp-main-img" src={activeImage} alt={product.name} />
              <div className="pdp-thumbs">
                {product.images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    className={`pdp-thumb${activeImage === imgSrc ? ' is-active' : ''}`}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImage(imgSrc)}
                  >
                    <img src={imgSrc} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="pdp-eyebrow-row">
                <span className="section-eyebrow">
                  {product.gender} &bull; {product.trend} &bull; {product.occasion}
                </span>
                {product.isNew && <span className="badge badge--new">New Drop</span>}
              </div>

              <h1 className="pdp-title">{product.name}</h1>

              <div className="product-price-row pdp-price-row">
                <span className="price-current price-current--xl">
                  {formatINR(product.price)}
                </span>
                {saveAmount > 0 && (
                  <>
                    <span className="price-mrp price-mrp--lg">{formatINR(product.mrp)}</span>
                    <span className="price-discount">
                      Inclusive of all taxes &bull; Save {formatINR(saveAmount)}
                    </span>
                  </>
                )}
              </div>

              <p className="pdp-description">{product.description}</p>

              <div className="size-header-row pdp-size-header">
                <span className="size-heading-label">
                  Select Age Size
                  {kidSize && product.sizes.includes(kidSize) && (
                    <span className="pdp-fit-match"> &bull; Matches your {kidSize} fit</span>
                  )}
                </span>
                <button
                  type="button"
                  className="link-arrow link-arrow--sm"
                  onClick={() => setSizeGuideOpen(true)}
                >
                  Smart Size Finder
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

              <div className="pdp-buy-row">
                <div className="qty-stepper qty-stepper--tall">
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
                  className="btn btn--accent pdp-add-btn"
                  onClick={() => addToCart(product.id, selectedSize, qty)}
                >
                  Add {selectedSize} to Bag
                </button>

                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => toggleWishlist(product.id)}
                >
                  {wishlisted ? 'Saved' : 'Wishlist'}
                </button>
              </div>

              <div className="pin-checker-box">
                <form className="pin-checker-form" onSubmit={handlePinCheck}>
                  <label htmlFor="pin-check-input">Check Mumbai Dispatch &amp; COD</label>
                  <div className="pin-checker-row">
                    <input
                      id="pin-check-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="Enter 6-digit PIN"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                    />
                    <button type="submit" className="btn btn--outline btn--sm">
                      Check
                    </button>
                  </div>
                </form>
                <p className={`pin-checker-result${deliveryEstimate.valid ? ' is-valid' : ' is-error'}`}>
                  {deliveryEstimate.message}
                </p>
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

      <section className="section section--surface-banded">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Parent Feedback</span>
              <h2 className="section-title">
                Reviews For <em>This Look</em>
              </h2>
            </div>
          </div>

          <div className="pdp-reviews-layout">
            <div className="pdp-reviews-list">
              {productReviews.length === 0 ? (
                <div className="review-card">
                  <p>Be the first parent to share how your child loved wearing this outfit.</p>
                </div>
              ) : (
                productReviews.map((review) => (
                  <article className="review-card" key={review.id}>
                    <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}
                    </div>
                    <p>&ldquo;{review.quote}&rdquo;</p>
                    <div className="review-author">
                      {review.author} &bull; {review.city} &bull; Size {review.ageBought}
                    </div>
                  </article>
                ))
              )}
            </div>

            <form className="prose-card form-grid" onSubmit={handleReviewSubmit}>
              <h3 className="review-form-title">Share Your Fit Review</h3>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="rev-name">Parent Name</label>
                  <input
                    id="rev-name"
                    required
                    placeholder="e.g. Meera Kapoor"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="rev-rating">Rating</label>
                  <select
                    id="rev-rating"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    <option value={5}>5 Stars — Kids loved it</option>
                    <option value={4}>4 Stars — Great fit</option>
                    <option value={3}>3 Stars — Good</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="rev-quote">How was the fabric &amp; sizing ({selectedSize})?</label>
                <textarea
                  id="rev-quote"
                  rows="3"
                  required
                  placeholder="Share fabric softness, true-to-age fit, or occasion feedback..."
                  value={reviewQuote}
                  onChange={(e) => setReviewQuote(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn--primary btn--sm">
                Post Review
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Complete The Wardrobe</span>
              <h2 className="section-title">
                Pair It <em>With</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              View All
            </Link>
          </div>
          <div className="product-grid">
            {pairedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
