import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { useEscapeKey } from '../hooks/useBoutiqueHooks';

const FREE_SHIPPING_THRESHOLD = 1499;

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    cart,
    totals,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useCart();

  useEscapeKey(() => setIsCartDrawerOpen(false), isCartDrawerOpen);

  if (!isCartDrawerOpen) return null;

  const shippingProgress = Math.min(
    100,
    Math.round((totals.finalTotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const amountRemainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - totals.finalTotal
  );

  const handleGoTo = (path) => {
    setIsCartDrawerOpen(false);
    navigate(path);
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={() => setIsCartDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag Drawer"
    >
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="var(--pink-deep)" />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.55rem' }}>
              Your Bag ({totals.totalCount})
            </h2>
          </div>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close bag drawer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-progress-banner">
          <div className="drawer-progress-row">
            <Truck size={15} color="var(--pink-deep)" />
            {amountRemainingForFreeShipping === 0 ? (
              <span>
                You&apos;ve unlocked <strong>FREE Express Delivery!</strong>
              </span>
            ) : (
              <span>
                Add <strong>{formatPrice(amountRemainingForFreeShipping)}</strong> more for{' '}
                <strong>FREE Delivery</strong>
              </span>
            )}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>

          <div
            className="drawer-progress-row"
            style={{ marginTop: '10px', color: 'var(--pink-hover)' }}
          >
            <Sparkles size={15} />
            {totals.totalCount >= 2 ? (
              <span>
                <strong>Buy 2 Get 40% OFF</strong> bundle savings active!
              </span>
            ) : (
              <span>
                Add <strong>{2 - totals.totalCount}</strong> more style for{' '}
                <strong>up to 40% OFF</strong>!
              </span>
            )}
          </div>
        </div>

        <div className="cart-drawer-body">
          {cart.length === 0 ? (
            <div className="empty-state" style={{ border: 'none', padding: '42px 16px' }}>
              <ShoppingBag size={42} color="var(--pink-deep)" />
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                Your little wardrobe bag is currently empty.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleGoTo('/shop')}
              >
                Start Exploring
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {cart.map((item) => (
                <div key={item.key} className="drawer-item">
                  <Link
                    to={`/product/${item.productId}`}
                    onClick={() => setIsCartDrawerOpen(false)}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="drawer-item-img"
                    />
                  </Link>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link
                      to={`/product/${item.productId}`}
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="product-title"
                      style={{ fontSize: '0.9rem', display: 'block' }}
                    >
                      {item.name}
                    </Link>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                      {item.age} &middot; {item.size}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '8px',
                      }}
                    >
                      <div className="qty-selector" style={{ transform: 'scale(0.88)', transformOrigin: 'left' }}>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateCartQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateCartQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '0.92rem' }}>
                          {formatPrice(item.price * item.quantity)}
                        </strong>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="summary-row">
              <span>You Save</span>
              <span style={{ color: 'var(--pink-deep)', fontWeight: 700 }}>
                -{formatPrice(totals.totalSavings)}
              </span>
            </div>
            <div className="summary-row total" style={{ paddingTop: '8px' }}>
              <span>Subtotal</span>
              <span>{formatPrice(totals.finalTotal)}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
              <button
                type="button"
                className="btn btn-outline"
                style={{ flex: 1, padding: '11px 14px' }}
                onClick={() => handleGoTo('/cart')}
              >
                View Bag
              </button>
              <button
                type="button"
                className="btn btn-rose"
                style={{ flex: 1.3, padding: '11px 14px' }}
                onClick={() => handleGoTo('/cart')}
              >
                Checkout
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
