import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/catalog.js';
import { GIFT_WRAP_FEE } from '../domain/pricing.js';
import { getFreeShippingBoosters } from '../domain/catalogFilter.js';
import { useCart } from '../context/CartContext.jsx';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { formatINR } from '../utils/format.js';

export default function CartDrawer() {
  const {
    cart,
    totals,
    giftWrap,
    giftMessage,
    findProduct,
    addToCart,
    updateQuantity,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
    setGiftWrap,
    setGiftMessage
  } = useCart();
  const { kidSize } = useKidProfile();
  const { activeDrawer, setActiveDrawer, setCheckoutOpen } = useUI();

  const [promoInput, setPromoInput] = useState(totals.appliedPromo?.code || '');
  const isOpen = activeDrawer === 'cart';

  useEffect(() => {
    setPromoInput(totals.appliedPromo?.code || '');
  }, [totals.appliedPromo]);

  const boosters = useMemo(
    () => getFreeShippingBoosters(cart, PRODUCTS, totals.freeShippingRemaining, 2),
    [cart, totals.freeShippingRemaining]
  );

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
                <div className="shipping-fill" style={{ width: `${totals.freeShippingProgress}%` }} />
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

            {boosters.length > 0 && (
              <div className="cart-boosters">
                <span className="cart-boosters-title">Quick Add To Unlock Free Shipping</span>
                <div className="cart-boosters-list">
                  {boosters.map((item) => {
                    const preferred = kidSize && item.sizes.includes(kidSize) ? kidSize : item.sizes[0];
                    return (
                      <div className="cart-booster-card" key={item.id}>
                        <img src={item.images[0]} alt={item.name} />
                        <div className="cart-booster-info">
                          <Link to={`/product/${item.slug}`} onClick={() => setActiveDrawer(null)}>
                            {item.name}
                          </Link>
                          <span>{formatINR(item.price)} &middot; {preferred}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() => addToCart(item.id, preferred, 1, false)}
                        >
                          + Add
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="gift-box">
              <label className="filter-check">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                <span>
                  Add Birthday Gift Wrap &amp; Taffy Card (+{formatINR(GIFT_WRAP_FEE)})
                </span>
              </label>
              {giftWrap && (
                <textarea
                  className="gift-note-input"
                  rows="2"
                  maxLength={140}
                  placeholder="Write a birthday or gift note (printed on pastel card)..."
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                />
              )}
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="drawer-footer">
          <form className="promo-row" onSubmit={handlePromoSubmit}>
            <input
              type="text"
              placeholder="Code: TAFFY10 or SHARKTANK"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button type="submit" className="btn btn--outline btn--sm">
              Apply
            </button>
            {totals.appliedPromo && (
              <button type="button" className="remove-item-btn" onClick={removePromoCode}>
                Clear
              </button>
            )}
          </form>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatINR(totals.subtotal)}</span>
          </div>
          {totals.promoDiscount > 0 && (
            <div className="cart-summary-row cart-summary-row--savings">
              <span>Promo ({totals.appliedPromo?.code})</span>
              <span>&minus;{formatINR(totals.promoDiscount)}</span>
            </div>
          )}
          {totals.giftWrapFee > 0 && (
            <div className="cart-summary-row">
              <span>Birthday Gift Wrap</span>
              <span>{formatINR(totals.giftWrapFee)}</span>
            </div>
          )}
          <div className="cart-summary-row">
            <span>Shipping</span>
            <span>{totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</span>
          </div>
          {totals.totalSavings > 0 && (
            <div className="cart-summary-row cart-summary-row--savings">
              <span>Total Savings (incl. MRP)</span>
              <span>{formatINR(totals.totalSavings)}</span>
            </div>
          )}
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
