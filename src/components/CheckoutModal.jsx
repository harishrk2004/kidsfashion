import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { formatINR } from '../utils/format.js';

export default function CheckoutModal() {
  const { totals, giftWrap, giftMessage, clearCart } = useCart();
  const { checkoutOpen, setCheckoutOpen, showToast } = useUI();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pin, setPin] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  if (!checkoutOpen) return null;

  const closeModal = () => {
    setCheckoutOpen(false);
    setOrderConfirmation(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const orderNumber = `TK${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      orderNumber,
      name: fullName.trim() || 'Parent',
      city: city.trim() || 'Mumbai',
      paymentMode,
      totalPaid: totals.total,
      hasGiftWrap: giftWrap,
      giftMessage: giftMessage.trim()
    });
    clearCart();
    setFullName('');
    setPhone('');
    setAddress('');
    setCity('');
    setPin('');
    showToast(`Order ${orderNumber} placed!`);
  };

  return (
    <div className="modal is-open" aria-hidden="false" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={closeModal} />
      <div className="modal-card modal-card--narrow">
        <button
          type="button"
          className="modal-close"
          aria-label="Close checkout"
          onClick={closeModal}
        >
          &times;
        </button>

        {orderConfirmation ? (
          <div className="empty-state">
            <span className="section-eyebrow">Order Confirmed</span>
            <h3>Thank you, {orderConfirmation.name}!</h3>
            <p>
              Order <strong>#{orderConfirmation.orderNumber}</strong> ({formatINR(orderConfirmation.totalPaid)} via{' '}
              {orderConfirmation.paymentMode}) will dispatch from our Mumbai studio to{' '}
              <strong>{orderConfirmation.city}</strong> within 24 hours.
            </p>
            {orderConfirmation.hasGiftWrap && (
              <p className="checkout-gift-confirm">
                Included: Birthday Gift Wrap{orderConfirmation.giftMessage ? ` — "${orderConfirmation.giftMessage}"` : ''}.
              </p>
            )}
            <button type="button" className="btn btn--primary btn--sm" onClick={closeModal}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <span className="section-eyebrow">Fast Express Checkout</span>
            <h2 className="modal-heading">Delivery &amp; Payment</h2>

            <form className="form-grid checkout-form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="co-name">Parent / Recipient Name</label>
                <input
                  id="co-name"
                  required
                  placeholder="Aarav Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="co-phone">WhatsApp / Mobile Number</label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  placeholder="+91 98XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="co-address">Street Address</label>
                <input
                  id="co-address"
                  required
                  placeholder="Flat, Building, Area"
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
                    pattern="[1-9][0-9]{5}"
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
