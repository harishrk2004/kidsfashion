import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, Sparkles, User } from 'lucide-react';
import { formatPrice, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useDebounce, useEscapeKey } from '../hooks/useBoutiqueHooks';
import Navbar from './Navbar';

export default function Header() {
  const navigate = useNavigate();
  const {
    wishlist,
    totals,
    user,
    setIsAccountModalOpen,
    setIsCartDrawerOpen,
  } = useCart();

  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapRef = useRef(null);

  const debouncedQuery = useDebounce(searchTerm, 180);

  useEscapeKey(() => setSearchFocused(false), searchFocused);

  const suggestions = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [debouncedQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setSearchFocused(false);
    if (trimmed) {
      navigate(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <Sparkles size={14} />
        <span className="announcement-pill">LIMITED OFFER</span>
        <span>Buy 2 Get 40% OFF — Free Express Delivery Over ₹1,499</span>
      </div>

      <div className="container">
        <div className="header-main">
          <div className="header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>

            <div
              className="header-search-wrap"
              ref={searchWrapRef}
              onBlur={(e) => {
                if (!searchWrapRef.current?.contains(e.relatedTarget)) {
                  setSearchFocused(false);
                }
              }}
            >
              <form className="header-search-form" onSubmit={handleSearch} role="search">
                <input
                  type="search"
                  className="header-search-input"
                  placeholder="Search dresses, shirts, winterwear..."
                  aria-label="Search products"
                  value={searchTerm}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setSearchFocused(true);
                  }}
                />
                <button
                  type="submit"
                  className="header-search-btn"
                  aria-label="Submit search"
                >
                  <Search size={17} />
                </button>
              </form>

              {searchFocused && debouncedQuery.trim().length > 0 && (
                <div className="search-suggestions" role="listbox">
                  {suggestions.length === 0 ? (
                    <div className="search-suggestion-empty">
                      No styles matching &ldquo;{debouncedQuery}&rdquo;
                    </div>
                  ) : (
                    <>
                      {suggestions.map((item) => (
                        <Link
                          key={item.id}
                          to={`/product/${item.id}`}
                          className="search-suggestion-item"
                          onClick={() => setSearchFocused(false)}
                        >
                          <img src={item.images[0]} alt={item.name} />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="search-suggestion-title">{item.name}</div>
                            <div className="search-suggestion-meta">
                              {item.category} &middot; {formatPrice(item.price)}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <button
                        type="button"
                        className="search-suggestion-all"
                        onClick={handleSearch}
                      >
                        View all results for &ldquo;{debouncedQuery}&rdquo; &rarr;
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <Link to="/" className="brand-logo" aria-label="LITTLE STYLE Home">
            <span className="brand-logo-wordmark">LITTLE STYLE</span>
            <span className="brand-logo-tag">Curated Kids Atelier</span>
          </Link>

          <div className="header-actions">
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setIsAccountModalOpen(true)}
              aria-label="Login or Account"
            >
              <User size={20} />
              <span className="icon-action-label">
                {user ? user.name.split(' ')[0] : 'Account'}
              </span>
            </button>

            <Link to="/wishlist" className="icon-action-btn" aria-label="Wishlist">
              <Heart size={20} />
              <span className="icon-action-label">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="action-badge">{wishlist.length}</span>
              )}
            </Link>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setIsCartDrawerOpen(true)}
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag size={20} />
              <span className="icon-action-label">Bag</span>
              {totals.totalCount > 0 && (
                <span className="action-badge">{totals.totalCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      <Navbar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}
