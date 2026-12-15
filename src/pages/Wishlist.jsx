import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist } = useCart();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main>
      <section className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Saved Favorites</span>
          <h1 className="section-title">
            Your Wishlist ({savedProducts.length}{' '}
            {savedProducts.length === 1 ? 'style' : 'styles'})
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {savedProducts.length === 0 ? (
            <div className="empty-state">
              <Heart size={48} color="var(--pink-deep)" />
              <h2 className="section-title" style={{ fontSize: '1.9rem' }}>
                Your wishlist is waiting
              </h2>
              <p style={{ color: 'var(--ink-secondary)', maxWidth: '420px' }}>
                Tap the heart icon on any outfit you love to save it here for birthdays,
                festivals, and seasonal wardrobe planning.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Discover Styles
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
