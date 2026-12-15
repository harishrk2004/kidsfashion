import { useState } from 'react';
import { LogOut, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEscapeKey } from '../hooks/useBoutiqueHooks';

export default function AccountModal() {
  const { user, setUser, isAccountModalOpen, setIsAccountModalOpen, showToast } =
    useCart();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEscapeKey(() => setIsAccountModalOpen(false), isAccountModalOpen);

  if (!isAccountModalOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setUser({ name: name.trim(), email: email.trim() });
    showToast(`Welcome back, ${name.trim()}!`);
    setName('');
    setEmail('');
    setIsAccountModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Signed out of your account');
    setIsAccountModalOpen(false);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => setIsAccountModalOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Customer Account"
    >
      <div
        className="modal-card"
        style={{ maxWidth: '440px', padding: '32px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={() => setIsAccountModalOpen(false)}
          aria-label="Close account modal"
        >
          <X size={18} />
        </button>

        {user ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="trust-icon-wrap" style={{ margin: 0 }}>
              <User size={24} />
            </div>
            <h2 className="section-title" style={{ fontSize: '1.8rem' }}>
              Hello, {user.name}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Signed in as <strong>{user.email}</strong>. Enjoy Buy 2 Get 40% OFF
              member perks automatically applied at checkout.
            </p>
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleLogin}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <span className="section-eyebrow">Little Style Club</span>
            <h2 className="section-title" style={{ fontSize: '1.9rem' }}>
              Sign In / Create Account
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              Save your child&apos;s age sizes, sync your wishlist, and track orders.
            </p>
            <div>
              <label className="selector-label" htmlFor="account-name">
                Full Name
              </label>
              <input
                id="account-name"
                type="text"
                required
                className="newsletter-input"
                style={{ width: '100%' }}
                placeholder="e.g. Ananya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="selector-label" htmlFor="account-email">
                Email Address
              </label>
              <input
                id="account-email"
                type="email"
                required
                className="newsletter-input"
                style={{ width: '100%' }}
                placeholder="ananya@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: '6px' }}>
              Continue to Boutique
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
