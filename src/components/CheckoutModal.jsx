import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, totals, clearCart } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pin, setPin] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  if (!checkoutOpen) return null;

  const handleClose = () => {
    setCheckoutOpen(false);
    setConfirmedOrder(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const orderId = `TK${Math.floor(100000 + Math.random() * 900000)}`;
    const customerName = name.trim();
    clearCart();
    setConfirmedOrder({ orderId, customerName });
  };

  return (
    <div className="modal is-open" aria-hidden="false" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={handleClose} />
      <div className="modal-card modal-card--narrow">
        <button type="button" className="modal-close" aria-label="Close checkout" onClick={handleClose}>
          &times;
        </button>

        {confirmedOrder ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
            <span className="badge badge--new" style={{ marginBottom: '0.75rem' }}>
              Order Confirmed
            </span>
            <h2 style={{ fontSize: '1.55rem' }}>Thank you, {confirmedOrder.customerName}!</h2>
            <p style={{ marginTop: '0.65rem', fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>
              Order <strong>#{confirmedOrder.orderId}</strong> has been scheduled for dispatch from our Andheri,
              Mumbai studio (2-3 business days delivery).
            </p>
            <Link
              to="/collections"
              className="btn btn--primary"
              style={{ marginTop: '1.35rem' }}
              onClick={handleClose}
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <span className="section-eyebrow">Express D2C Checkout</span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.35rem' }}>Complete Your Order</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-ink-muted)', marginBottom: '1.15rem' }}>
              Order Total: <strong>{formatINR(totals.total)}</strong> ({totals.itemCount}{' '}
              {totals.itemCount === 1 ? 'item' : 'items'})
            </p>

            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="co-name">Parent Full Name</label>
                  <input
                    id="co-name"
                    required
                    placeholder="Ananya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="co-phone">Mobile Number</label>
                  <input
                    id="co-phone"
                    type="tel"
                    required
                    placeholder="+91 98200 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="co-address">Delivery Address</label>
                <input
                  id="co-address"
                  required
                  placeholder="Flat / Street / Landmark"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="co-city">City</label>
                  <input
                    id="co-city"
                    required
                    placeholder="Mumbai"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="co-pin">PIN Code</label>
                  <input
                    id="co-pin"
                    required
                    pattern="[0-9]{6}"
                    placeholder="400072"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="co-payment">Payment Mode</label>
                <select id="co-payment" value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}>
                  <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                  <option value="Card">Credit / Debit Card</option>
                  <option value="COD">Cash on Delivery (COD)</option>
                </select>
              </div>

              <button type="submit" className="btn btn--accent btn--full">
                Place Order &bull; {formatINR(totals.total)}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
