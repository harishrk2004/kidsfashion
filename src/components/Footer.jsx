import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Send, Youtube } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setSubscribedMsg('Please enter a valid email address.');
      return;
    }
    setSubscribedMsg('Welcome to LITTLE STYLE! Check your inbox for 15% off your first order.');
    setEmail('');
  };

  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ alignItems: 'flex-start' }}>
              <span className="brand-logo-wordmark">LITTLE STYLE</span>
              <span className="brand-logo-tag">Curated Kids Atelier</span>
            </Link>
            <p className="footer-brand-desc">
              Thoughtfully crafted kids apparel inspired by playful wonder, soft pastel
              palettes, and ultra-gentle natural fabrics for ages 2 to 12.
            </p>
            <div className="social-links" aria-label="Social Media">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Our Boutique</h3>
            <ul className="footer-links">
              <li>
                <Link to="/info/about">About Us</Link>
              </li>
              <li>
                <Link to="/info/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/info/support">Customer Support</Link>
              </li>
              <li>
                <Link to="/shop?filter=new">New Arrivals</Link>
              </li>
              <li>
                <Link to="/shop?filter=offers">Buy 2 Get 40% OFF</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Policies</h3>
            <ul className="footer-links">
              <li>
                <Link to="/info/shipping">Shipping Policy</Link>
              </li>
              <li>
                <Link to="/info/returns">Return Policy</Link>
              </li>
              <li>
                <Link to="/info/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/wishlist">Saved Wishlist</Link>
              </li>
              <li>
                <Link to="/cart">Shopping Bag</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Join the Little Style Club</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Subscribe for early access to new seasonal drops, styling notes, and
              members-only offers.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email"
                aria-label="Newsletter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '10px 18px' }}>
                <Send size={15} />
              </button>
            </form>
            {subscribedMsg && <p className="newsletter-msg">{subscribedMsg}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} LITTLE STYLE Kids Fashion. All rights reserved.</span>
          <span>Made with care for little wardrobes &middot; Support: care@littlestyle.in</span>
        </div>
      </div>
    </footer>
  );
}
