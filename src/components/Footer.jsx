import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_META } from '../data/catalog.js';
import { useUI } from '../context/UIContext.jsx';

export default function Footer() {
  const { showToast } = useUI();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Subscribed! Code TAFFY10 unlocked.');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="brand-wordmark">
              TAFFY<span>KIDS</span>
            </span>
            <p>
              Outfits that Gen-Alpha kids actually want to wear. Trend-forward, soft-touch fashion for ages 2 to 12,
              designed in Mumbai.
            </p>
            <p className="footer-address">
              <strong>{SITE_META.legalName}</strong>
              <br />
              {SITE_META.address}
              <br />
              Care: {SITE_META.supportPhone} ({SITE_META.supportHours})
              <br />
              Email: {SITE_META.supportEmail}
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/taffykids_official"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                @taffykids_official
              </a>
              <Link to="/about" className="social-pill">
                Shark Tank S4 Story
              </Link>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Shop</h3>
            <ul className="footer-links">
              <li><Link to="/collections?filter=new">New Arrivals</Link></li>
              <li><Link to="/collections?gender=Girls">Girls Fashion</Link></li>
              <li><Link to="/collections?gender=Boys">Boys Fashion</Link></li>
              <li><Link to="/collections?category=Dresses">Party Dresses</Link></li>
              <li><Link to="/collections?category=Sets+%26+Suits">Co-ord Sets</Link></li>
              <li><Link to="/collections?category=Nightwear">Organic Nightwear</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Customer Care</h3>
            <ul className="footer-links">
              <li><Link to="/contact#shipping">Shipping Policy (2-3 Days)</Link></li>
              <li><Link to="/contact#returns">7-Day Returns &amp; Exchanges</Link></li>
              <li><Link to="/contact#privacy">Privacy Policy</Link></li>
              <li><Link to="/contact#terms">Terms &amp; Conditions</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Join The Taffy Club</h3>
            <p className="footer-club-copy">
              Get early access to weekly drops and 10% off your first order with code <strong>TAFFY10</strong>.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="newsletter-email"
                required
                placeholder="parent@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn--accent btn--sm">
                Join
              </button>
            </form>
            <p className={`newsletter-note${subscribed ? ' is-subscribed' : ''}`}>
              {subscribed
                ? 'Welcome to Taffy Club! Use code TAFFY10 at checkout.'
                : 'No spam. Just fresh drops for ages 2-12.'}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 {SITE_META.legalName} (TAFFYKIDS). All rights reserved.</span>
          <span>Made for Gen-Alpha in Mumbai, India</span>
        </div>
      </div>
    </footer>
  );
}
