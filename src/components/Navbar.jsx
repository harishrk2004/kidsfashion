import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import { AGE_GROUPS } from '../data/products';

export const NAV_ITEMS = [
  {
    label: 'New Arrivals',
    to: '/shop?filter=new',
    dropdown: [
      { label: 'All New Arrivals', to: '/shop?filter=new' },
      { label: 'Girls New In', to: '/shop?filter=new&gender=girls' },
      { label: 'Boys New In', to: '/shop?filter=new&gender=boys' },
      { label: 'Floral Collection', to: '/shop?collection=Floral%20Collection' },
    ],
  },
  {
    label: 'Girls',
    to: '/shop?gender=girls',
    dropdown: [
      { label: 'All Girls Wear', to: '/shop?gender=girls' },
      { label: 'Dresses', to: '/shop?gender=girls&category=Dresses' },
      { label: 'Tops', to: '/shop?gender=girls&category=Tops' },
      { label: 'Skirts', to: '/shop?gender=girls&category=Skirts' },
      { label: 'Jumpsuits', to: '/shop?gender=girls&category=Jumpsuits' },
      { label: 'Party Wear', to: '/shop?gender=girls&collection=Party%20Wear' },
    ],
  },
  {
    label: 'Boys',
    to: '/shop?gender=boys',
    dropdown: [
      { label: 'All Boys Wear', to: '/shop?gender=boys' },
      { label: 'Shirts', to: '/shop?gender=boys&category=Shirts' },
      { label: 'T-shirts', to: '/shop?gender=boys&category=T-shirts' },
      { label: 'Trousers', to: '/shop?gender=boys&category=Trousers' },
      { label: 'Jackets', to: '/shop?gender=boys&category=Jackets' },
      { label: 'Matching Sets', to: '/shop?gender=boys&category=Matching%20Sets' },
    ],
  },
  {
    label: 'Shop by Age',
    to: '/shop',
    dropdown: AGE_GROUPS.map((age) => ({
      label: age,
      to: `/shop?age=${encodeURIComponent(age)}`,
    })),
  },
  {
    label: 'Dresses',
    to: '/shop?category=Dresses',
    dropdown: [
      { label: 'Everyday Cotton Dresses', to: '/shop?category=Dresses&collection=Casual%20Wear' },
      { label: 'Floral Dresses', to: '/shop?category=Dresses&collection=Floral%20Collection' },
      { label: 'Party Tulle Dresses', to: '/shop?category=Dresses&collection=Party%20Wear' },
    ],
  },
  {
    label: 'Tops',
    to: '/shop?category=Tops',
    dropdown: [
      { label: 'Girls Tops & Blouses', to: '/shop?gender=girls&category=Tops' },
      { label: 'Boys Shirts', to: '/shop?gender=boys&category=Shirts' },
      { label: 'Boys T-shirts', to: '/shop?gender=boys&category=T-shirts' },
    ],
  },
  {
    label: 'Bottoms',
    to: '/shop?category=Bottoms',
    dropdown: [
      { label: 'All Bottoms', to: '/shop?category=Bottoms' },
      { label: 'Skirts', to: '/shop?category=Skirts' },
      { label: 'Trousers & Chinos', to: '/shop?category=Trousers' },
    ],
  },
  {
    label: 'Jumpsuits',
    to: '/shop?category=Jumpsuits',
  },
  {
    label: 'Winterwear',
    to: '/shop?category=Winterwear',
    dropdown: [
      { label: 'All Winterwear', to: '/shop?category=Winterwear' },
      { label: 'Cardigans & Knits', to: '/shop?collection=Winter%20Collection' },
      { label: 'Jackets & Puffers', to: '/shop?category=Jackets' },
    ],
  },
  {
    label: 'Offers',
    to: '/shop?filter=offers',
    isOffer: true,
    dropdown: [
      { label: 'Buy 2 Get 40% OFF', to: '/shop?filter=offers' },
      { label: 'Up to 40% OFF Deals', to: '/shop?filter=offers' },
    ],
  },
];

export default function Navbar({ mobileOpen, onCloseMobile }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedGroup, setExpandedGroup] = useState(null);
  const [mobileSearch, setMobileSearch] = useState('');

  const handleMobileSearch = (e) => {
    e.preventDefault();
    const trimmed = mobileSearch.trim();
    navigate(trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : '/shop');
    setMobileSearch('');
    onCloseMobile();
  };

  return (
    <>
      <nav className="desktop-nav" aria-label="Main Navigation">
        <div className="container">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname + location.search === item.to;
              return (
                <li key={item.label} className="nav-item">
                  <Link
                    to={item.to}
                    className={`nav-link ${isActive ? 'active' : ''} ${
                      item.isOffer ? 'nav-link-offer' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.dropdown && <ChevronDown size={14} />}
                  </Link>

                  {item.dropdown && (
                    <div className="nav-dropdown" role="menu">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="nav-dropdown-link"
                          role="menuitem"
                        >
                          <span>{sub.label}</span>
                          <ChevronRight size={13} />
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={onCloseMobile}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <div className="brand-logo" style={{ alignItems: 'flex-start' }}>
                <span className="brand-logo-wordmark" style={{ fontSize: '1.45rem' }}>
                  LITTLE STYLE
                </span>
                <span className="brand-logo-tag">Kids Boutique</span>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="icon-action-btn"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleMobileSearch}
              style={{ position: 'relative' }}
              role="search"
            >
              <input
                type="search"
                className="header-search-input"
                placeholder="Search outfits..."
                aria-label="Mobile search products"
                value={mobileSearch}
                onChange={(e) => setMobileSearch(e.target.value)}
              />
              <button
                type="submit"
                className="header-search-btn"
                aria-label="Submit mobile search"
              >
                <Search size={17} />
              </button>
            </form>

            <div>
              {NAV_ITEMS.map((item) => {
                const isExpanded = expandedGroup === item.label;
                return (
                  <div key={item.label} className="mobile-nav-group">
                    {item.dropdown ? (
                      <>
                        <button
                          type="button"
                          className="mobile-nav-trigger"
                          onClick={() =>
                            setExpandedGroup(isExpanded ? null : item.label)
                          }
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            size={16}
                            style={{
                              transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease',
                            }}
                          />
                        </button>
                        {isExpanded && (
                          <div className="mobile-nav-sublist">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                to={sub.to}
                                className="mobile-nav-sublink"
                                onClick={onCloseMobile}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.to}
                        className="mobile-nav-trigger"
                        onClick={onCloseMobile}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={16} />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
