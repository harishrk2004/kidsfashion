import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_META } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

const POLICIES = [
  {
    id: 'shipping',
    label: 'Shipping',
    title: 'Shipping Policy',
    body: 'We ship across India from our Mumbai warehouse. Orders are processed promptly within 24 hours, with standard delivery taking 2-3 business days for major cities. Orders above ₹999 qualify for complimentary shipping; orders under ₹999 carry a flat ₹79 fee. For international inquiries, please email support@thetaffy.in.'
  },
  {
    id: 'returns',
    label: '7-Day Returns',
    title: '7-Day Returns & Exchanges',
    body: 'Returns and size exchanges are accepted within 7 days of delivery provided garments are unused, unwashed, and have all original tags and packaging intact. Prepaid orders are refunded to the original payment source within 5-7 working days post quality check. Cash on Delivery (COD) orders are refunded as a Taffykids Gift Card for future purchases.'
  },
  {
    id: 'privacy',
    label: 'Privacy',
    title: 'Privacy Policy',
    body: 'Customer contact and shipping details are collected solely to fulfill orders, process returns, and provide customer support. All transactions are protected with SSL encryption, and personal information is never sold or leased to unauthorized third parties.'
  },
  {
    id: 'terms',
    label: 'Terms',
    title: 'Terms & Conditions',
    body: 'All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Slight color variations may occur due to screen calibration. Hundredclothes Private Limited reserves the right to cancel orders in case of pricing discrepancies or stock unavailability.'
  }
];

export default function ContactPage() {
  const { hash } = useLocation();
  const { showToast } = useStore();
  const [activePolicy, setActivePolicy] = useState('shipping');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const target = hash.replace('#', '');
    if (POLICIES.some((p) => p.id === target)) {
      setActivePolicy(target);
    }
  }, [hash]);

  const handleSubmit = (event) => {
    event.preventDefault();
    event.target.reset();
    setSent(true);
    showToast('Support message received');
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>/</span> <span>Support &amp; Policies</span>
          </div>
          <h1 className="section-title">
            We Are Here To <em>Help</em>
          </h1>
          <p className="section-subtitle">
            Questions about sizing, exchanges, or bulk orders? Reach our Mumbai customer care desk Monday to Saturday,
            10 AM - 7 PM.
          </p>
        </div>
      </section>

      <section className="section">
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            alignItems: 'start'
          }}
        >
          <div className="prose-card">
            <span className="section-eyebrow">Message Us</span>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Contact Taffykids Support</h2>
            <form className="form-grid" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="sup-name">Your Name</label>
                <input id="sup-name" required placeholder="Parent or Guardian Name" />
              </div>
              <div className="field">
                <label htmlFor="sup-email">Email</label>
                <input id="sup-email" type="email" required placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="sup-order">Order ID (Optional)</label>
                <input id="sup-order" placeholder="e.g. TK104829" />
              </div>
              <div className="field">
                <label htmlFor="sup-msg">How can we help?</label>
                <textarea
                  id="sup-msg"
                  rows="4"
                  required
                  placeholder="Size exchange, delivery check, or product question..."
                />
              </div>
              <button type="submit" className="btn btn--primary">
                Send Message
              </button>
              {sent && (
                <p style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>
                  Thank you! Our Mumbai care team will reply within 24 working hours.
                </p>
              )}
            </form>

            <div
              style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--color-border)',
                fontSize: '0.875rem',
                color: 'var(--color-ink-muted)'
              }}
            >
              <strong>Phone:</strong> {SITE_META.supportPhone} ({SITE_META.supportHours})
              <br />
              <strong>Email:</strong> {SITE_META.supportEmail}
              <br />
              <strong>Studio:</strong> {SITE_META.legalName}, {SITE_META.address}
            </div>
          </div>

          <div className="prose-card">
            <span className="section-eyebrow">Store Policies</span>
            <div className="policy-tabs" role="tablist">
              {POLICIES.map((policy) => (
                <button
                  key={policy.id}
                  type="button"
                  className={`filter-tab${activePolicy === policy.id ? ' is-active' : ''}`}
                  onClick={() => setActivePolicy(policy.id)}
                >
                  {policy.label}
                </button>
              ))}
            </div>

            {POLICIES.map((policy) => (
              <div
                key={policy.id}
                id={policy.id}
                className={`policy-panel${activePolicy === policy.id ? ' is-active' : ''}`}
              >
                <h3>{policy.title}</h3>
                <p style={{ marginTop: '0.65rem', color: 'var(--color-ink-muted)', fontSize: '0.92rem' }}>
                  {policy.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
