import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_META } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';

export default function CartDrawer() {
  const {
    cart,
    totals,
    activeDrawer,
    setActiveDrawer,
    setCheckoutOpen,
    findProduct,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode
  } = useStore();

  const [promoInput, setPromoInput] = useState(totals.promoCode || '');
  const isOpen = activeDrawer === 'cart';

  useEffect(() => {
    setPromoInput(totals.promoCode || '');
  }, [totals.promoCode]);

  const threshold = SITE_META.freeShippingThreshold;
  const progress = Math.min(100, Math.round(((totals.subtotal - totals.discount) / threshold) * 100));

  const handlePromoSubmit = (event) => {
    event.preventDefault();
    applyPromoCode(promoInput);
  };

  return (
    <aside className={`side-drawer${isOpen ? ' is-open' : ''}`} aria-label="Shopping Bag" aria-hidden={!isOpen}>
      <div className="drawer-header">
        <h2 className="drawer-title">Your Bag ({totals.itemCount})</h2>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close bag"
          onClick={() => setActiveDrawer(null)}
        >
          &times;
        </button>
      </div>

      <div className="drawer-body">
        {cart.length === 0 ? (
          <div className="empty-state">
            <h3>Your bag is feeling light</h3>
            <p>Explore new drops, birthday dresses, and co-ord sets for ages 2-12.</p>
            <Link
              to="/collections"
              className="btn btn--primary btn--sm"
              onClick={() => setActiveDrawer(null)}
            >
              Explore New Arrivals
            </Link>
          </div>
        ) : (
          <>
            <div className="shipping-meter">
              <p>
                {totals.freeShippingRemaining > 0
                  ? `Add ${formatINR(totals.freeShippingRemaining)} more for FREE pan-India shipping`
                  : 'Awesome! You unlocked FREE pan-India shipping.'}
              </p>
              <div className="shipping-track">
                <div className="shipping-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="cart-items">
              {cart.map((line) => {
                const product = findProduct(line.productId);
                if (!product) return null;

                return (
                  <div className="cart-item" key={`${line.productId}-${line.size}`}>
                    <img className="cart-item-img" src={product.images[0]} alt={product.name} />
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="cart-item-title"
                        onClick={() => setActiveDrawer(null)}
                      >
                        {product.name}
                      </Link>
                      <div className="cart-item-meta">
                        Age: {line.size} &middot; {product.color}
                      </div>
                      <div className="cart-item-controls">
                        <div className="qty-stepper">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(product.id, line.size, -1)}
                          >
                            &minus;
                          </button>
                          <span>{line.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(product.id, line.size, 1)}
                          >
                            +
                          </button>
                        </div>
                        <strong>{formatINR(product.price * line.quantity)}</strong>
                      </div>
                      <button
                        type="button"
                        className="remove-item-btn"
                        onClick={() => removeFromCart(product.id, line.size)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="drawer-footer">
          <form className="promo-row" onSubmit={handlePromoSubmit}>
            <input
              type="text"
              placeholder="Promo code (TAFFY10)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            {totals.promoCode ? (
              <button type="button" className="btn btn--outline btn--sm" onClick={removePromoCode}>
                Clear
              </button>
            ) : (
              <button type="submit" className="btn btn--outline btn--sm">
                Apply
              </button>
            )}
          </form>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatINR(totals.subtotal)}</span>
          </div>

          {totals.discount > 0 && (
            <div className="cart-summary-row" style={{ color: 'var(--color-success)' }}>
              <span>Promo ({totals.promoCode})</span>
              <span>-{formatINR(totals.discount)}</span>
            </div>
          )}

          <div className="cart-summary-row">
            <span>Shipping</span>
            <span>{totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</span>
          </div>

          <div className="cart-summary-row cart-summary-row--total">
            <span>Total</span>
            <span>{formatINR(totals.total)}</span>
          </div>

          <button
            type="button"
            className="btn btn--accent btn--full"
            onClick={() => {
              setActiveDrawer(null);
              setCheckoutOpen(true);
            }}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </aside>
  );
}
