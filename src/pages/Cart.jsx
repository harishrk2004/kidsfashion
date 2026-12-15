import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    totals,
    showToast,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setOrderPlaced(true);
    showToast('Order placed! Thank you for shopping with LITTLE STYLE.');
  };

  if (orderPlaced) {
    return (
      <main className="section">
        <div className="container">
          <div className="empty-state">
            <CheckCircle2 size={54} color="var(--pink-deep)" />
            <h1 className="section-title">Thank You for Your Order!</h1>
            <p style={{ maxWidth: '460px', color: 'var(--ink-secondary)' }}>
              Your LITTLE STYLE parcel is being wrapped with care and will be
              dispatched within 24 hours.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">Your Shopping Bag</span>
          <h1 className="section-title">
            Shopping Cart ({totals.totalCount}{' '}
            {totals.totalCount === 1 ? 'item' : 'items'})
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cart.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={48} color="var(--pink-deep)" />
              <h2 className="section-title" style={{ fontSize: '1.9rem' }}>
                Your shopping bag is empty
              </h2>
              <p style={{ color: 'var(--ink-secondary)', maxWidth: '420px' }}>
                Explore our newest floral dresses, linen sets, and winter knits — add 2
                styles to unlock up to 40% OFF.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Explore Collection
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-list">
                {totals.totalCount === 1 && (
                  <div
                    style={{
                      backgroundColor: 'var(--bg-blush)',
                      border: '1px solid var(--pink-pastel)',
                      borderRadius: '12px',
                      padding: '12px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                      <Sparkles
                        size={15}
                        color="var(--pink-deep)"
                        style={{ marginRight: 6, verticalAlign: 'middle' }}
                      />
                      Add 1 more outfit to unlock the <strong>Buy 2 Get 40% OFF</strong>{' '}
                      bundle deal!
                    </span>
                    <Link
                      to="/shop?filter=offers"
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: 'var(--pink-deep)',
                      }}
                    >
                      Add Another &rarr;
                    </Link>
                  </div>
                )}

                {cart.map((item) => (
                  <article key={item.key} className="cart-item">
                    <Link to={`/product/${item.productId}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-img"
                      />
                    </Link>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <Link
                        to={`/product/${item.productId}`}
                        className="product-title"
                        style={{ fontSize: '1.05rem' }}
                      >
                        {item.name}
                      </Link>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                        Age: <strong>{item.age}</strong> &middot; Fit:{' '}
                        <strong>{item.size}</strong> &middot; Color: {item.color}
                      </div>
                      <div className="product-price-row" style={{ paddingTop: 0 }}>
                        <span className="price-current">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <span className="price-original">
                          {formatPrice(item.originalPrice * item.quantity)}
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '14px',
                          marginTop: '6px',
                        }}
                      >
                        <div className="qty-selector">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateCartQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateCartQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '0.82rem',
                            color: 'var(--ink-muted)',
                          }}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="summary-card">
                <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
                  Order Summary
                </h2>
                <div className="summary-row">
                  <span>Total MRP</span>
                  <span>{formatPrice(totals.originalTotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Catalog Discount</span>
                  <span style={{ color: 'var(--pink-deep)', fontWeight: 600 }}>
                    -{formatPrice(totals.originalTotal - totals.subtotal)}
                  </span>
                </div>
                {totals.bundleSavings > 0 && (
                  <div className="summary-row">
                    <span>Buy 2 Get 40% OFF Bonus</span>
                    <span style={{ color: 'var(--pink-deep)', fontWeight: 600 }}>
                      -{formatPrice(totals.bundleSavings)}
                    </span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>
                    {totals.finalTotal >= 1499 ? (
                      <strong style={{ color: 'var(--pink-deep)' }}>FREE</strong>
                    ) : (
                      formatPrice(99)
                    )}
                  </span>
                </div>
                <div className="summary-row total">
                  <span>Total Payable</span>
                  <span>
                    {formatPrice(
                      totals.finalTotal + (totals.finalTotal >= 1499 ? 0 : 99)
                    )}
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: 'var(--bg-blush)',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--pink-hover)',
                  }}
                >
                  You are saving {formatPrice(totals.totalSavings)} on this order!
                </div>
                <button
                  type="button"
                  className="btn btn-rose"
                  style={{ width: '100%' }}
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                  <ArrowRight size={17} />
                </button>
                <Link
                  to="/shop"
                  className="btn btn-outline"
                  style={{ width: '100%' }}
                >
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
