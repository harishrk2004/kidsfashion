import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { formatPrice, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductSection from '../components/ProductSection';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    trackViewed,
    recentlyViewedProducts,
    setIsSizeGuideOpen,
  } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedAge, setSelectedAge] = useState(product.ages[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setSelectedAge(product.ages[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    trackViewed(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, trackViewed]);

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        (p.gender === product.gender || p.collection === product.collection)
    ).slice(0, 4);
  }, [product]);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, { age: selectedAge, size: selectedSize, quantity });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      age: selectedAge,
      size: selectedSize,
      quantity,
      openDrawer: false,
    });
    navigate('/cart');
  };

  return (
    <main>
      <div className="container" style={{ paddingTop: '28px', paddingBottom: '20px' }}>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to={`/shop?gender=${product.gender}`}>
            {product.gender === 'girls' ? 'Girls' : 'Boys'}
          </Link>
          <ChevronRight size={14} />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{product.name}</span>
        </nav>

        <div className="details-layout">
          <div>
            <div className="gallery-main">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
              />
            </div>

            {product.images.length > 1 && (
              <div className="gallery-thumbs">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    className={`gallery-thumb ${activeImage === idx ? 'active' : ''}`}
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="details-info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                {product.collection}
              </span>
              <span className="product-rating" style={{ fontSize: '0.88rem' }}>
                <Star size={15} fill="#D8965A" color="#D8965A" />
                <strong>{product.rating}</strong> ({product.reviewCount} parent reviews)
              </span>
            </div>

            <h1 className="details-title">{product.name}</h1>

            <div className="details-price-box">
              <span className="details-price">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="price-original" style={{ fontSize: '1.05rem' }}>
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="badge-discount">{product.discount}% OFF</span>
                </>
              )}
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg-blush)',
                border: '1px solid var(--pink-pastel)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: 'var(--pink-hover)',
              }}
            >
              Special Offer: Buy any 2 styles &amp; get up to 40% OFF automatically in bag!
            </div>

            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
              {product.description}
            </p>

            <div>
              <span className="selector-label">
                Color: <span style={{ fontWeight: 500 }}>{product.color}</span>
              </span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <span
                  className="color-dot"
                  style={{
                    width: '22px',
                    height: '22px',
                    backgroundColor: product.colorHex,
                  }}
                />
                <span style={{ fontSize: '0.88rem' }}>{product.color}</span>
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '10px',
                }}
              >
                <span className="selector-label" style={{ marginBottom: 0 }}>
                  Select Age
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: 'var(--pink-deep)',
                  }}
                >
                  <Ruler size={14} />
                  Size &amp; Age Guide
                </button>
              </div>
              <div className="option-pills">
                {product.ages.map((age) => (
                  <button
                    key={age}
                    type="button"
                    className={`option-pill ${selectedAge === age ? 'active' : ''}`}
                    onClick={() => setSelectedAge(age)}
                  >
                    {age}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="selector-label">Select Size / Fit</span>
              <div className="option-pills">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`option-pill ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
              <div>
                <span className="selector-label">Quantity</span>
                <div className="qty-selector">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            </div>

            <div className="details-cta-row">
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1, minWidth: '170px' }}
                onClick={handleAddToCart}
              >
                <ShoppingBag size={17} />
                Add to Cart
              </button>
              <button
                type="button"
                className="btn btn-rose"
                style={{ flex: 1, minWidth: '170px' }}
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
              >
                <Heart
                  size={18}
                  fill={wishlisted ? 'var(--pink-deep)' : 'none'}
                  color={wishlisted ? 'var(--pink-deep)' : 'currentColor'}
                />
              </button>
            </div>

            <div className="details-meta-card">
              <div>
                <strong>Fabric:</strong> {product.fabric}
              </div>
              <div>
                <strong>Care:</strong> {product.care}
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingTop: '6px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Truck size={15} color="var(--pink-deep)" /> Free shipping over ₹1,499
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <RefreshCw size={15} color="var(--pink-deep)" /> 14-day easy returns
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <ShieldCheck size={15} color="var(--pink-deep)" /> Skin-safe certified
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Check size={15} color="var(--pink-deep)" /> Ready to ship
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductSection
        eyebrow="Complete the Look"
        title="Related Products"
        subtitle="Thoughtfully matched pieces from our pastel boutique."
        products={relatedProducts}
        viewAllTo="/shop"
        viewAllLabel="Browse More"
      />

      {recentlyViewedProducts.filter((p) => p.id !== product.id).length > 0 && (
        <ProductSection
          eyebrow="Picked Earlier"
          title="Recently Viewed"
          subtitle="Quickly revisit styles you explored."
          products={recentlyViewedProducts
            .filter((p) => p.id !== product.id)
            .slice(0, 4)}
          viewAllTo="/shop"
          viewAllLabel="Shop All"
        />
      )}
    </main>
  );
}
