import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AGE_GROUPS } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';

export default function Header() {
  const { totals } = useCart();
  const { wishlist } = useWishlist();
  const { kidSize } = useKidProfile();
  const { activeDrawer, setActiveDrawer, setSizeGuideOpen, closeAllOverlays } = useUI();

  const [megaOpen, setMegaOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const openMega = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleMegaClose = () => {
    closeTimerRef.current = window.setTimeout(() => setMegaOpen(false), 120);
  };

  const closeMegaAndNavigate = () => {
    setMegaOpen(false);
    closeAllOverlays();
  };

  const mobileOpen = activeDrawer === 'mobileNav';

  return (
    <>
      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => setActiveDrawer('mobileNav')}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            <nav className="primary-nav" aria-label="Primary navigation">
              <div
                className="nav-item"
                onMouseEnter={openMega}
                onMouseLeave={scheduleMegaClose}
              >
                <NavLink
                  to="/collections"
                  className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                  aria-expanded={megaOpen}
                  onClick={closeMegaAndNavigate}
                >
                  Shop By
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </NavLink>
              </div>
              <Link to="/collections?filter=new" className="nav-link">
                New Arrivals
              </Link>
              <Link to="/collections?gender=Girls" className="nav-link">
                Girls
              </Link>
              <Link to="/collections?gender=Boys" className="nav-link">
                Boys
              </Link>
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                Our Story
              </NavLink>
            </nav>
          </div>

          <Link to="/" className="brand-logo" aria-label="Taffykids home">
            <span className="brand-wordmark">
              TAFFY<span>KIDS</span>
            </span>
            <span className="brand-tagline">You Are Special</span>
          </Link>

          <div className="header-actions">
            <button
              type="button"
              className={`kid-fit-chip${kidSize ? ' is-set' : ''}`}
              onClick={() => setSizeGuideOpen(true)}
              title="Set your child's size for personalized recommendations"
            >
              {kidSize ? `Fit: ${kidSize}` : 'Size Finder'}
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Search products"
              onClick={() => setActiveDrawer('search')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Open wishlist"
              onClick={() => setActiveDrawer('wishlist')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {wishlist.length > 0 && <span className="icon-badge">{wishlist.length}</span>}
            </button>

            <button
              type="button"
              className="icon-btn"
              aria-label="Open shopping bag"
              onClick={() => setActiveDrawer('cart')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totals.itemCount > 0 && <span className="icon-badge">{totals.itemCount}</span>}
            </button>
          </div>
        </div>

        <div
          className={`mega-menu${megaOpen ? ' is-open' : ''}`}
          aria-hidden={!megaOpen}
          onMouseEnter={openMega}
          onMouseLeave={scheduleMegaClose}
        >
          <div className="container mega-grid">
            <div>
              <h4 className="mega-heading">Shop By Age</h4>
              <ul className="mega-links">
                {AGE_GROUPS.map((group) => (
                  <li key={group.id}>
                    <Link to={`/collections?age=${group.id}`} onClick={closeMegaAndNavigate}>
                      {group.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mega-heading">By Category</h4>
              <ul className="mega-links">
                <li><Link to="/collections?category=Dresses" onClick={closeMegaAndNavigate}>Dresses</Link></li>
                <li><Link to="/collections?category=Sets+%26+Suits" onClick={closeMegaAndNavigate}>Sets &amp; Suits</Link></li>
                <li><Link to="/collections?category=Tops" onClick={closeMegaAndNavigate}>Tops &amp; Tees</Link></li>
                <li><Link to="/collections?category=Jumpsuits" onClick={closeMegaAndNavigate}>Jumpsuits</Link></li>
                <li><Link to="/collections?category=Bottoms" onClick={closeMegaAndNavigate}>Bottoms &amp; Cargos</Link></li>
                <li><Link to="/collections?category=Winterwear" onClick={closeMegaAndNavigate}>Winterwear</Link></li>
                <li><Link to="/collections?category=Nightwear" onClick={closeMegaAndNavigate}>Nightwear</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mega-heading">By Occasion</h4>
              <ul className="mega-links">
                <li><Link to="/collections?occasion=Birthday" onClick={closeMegaAndNavigate}>Birthday Looks</Link></li>
                <li><Link to="/collections?occasion=Holiday" onClick={closeMegaAndNavigate}>Holiday &amp; Resort</Link></li>
                <li><Link to="/collections?occasion=Playdate" onClick={closeMegaAndNavigate}>Playdate Ready</Link></li>
                <li><Link to="/collections?occasion=Casual" onClick={closeMegaAndNavigate}>Everyday Cool</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mega-heading">Trending Edits</h4>
              <ul className="mega-links">
                <li><Link to="/collections?trend=Floral+Fantasy" onClick={closeMegaAndNavigate}>Floral Fantasy</Link></li>
                <li><Link to="/collections?trend=Sparkle+n+Shine" onClick={closeMegaAndNavigate}>Sparkle n Shine</Link></li>
                <li><Link to="/collections?trend=Y2K+Retro" onClick={closeMegaAndNavigate}>Y2K Retro</Link></li>
                <li><Link to="/collections?trend=Boss+Girl" onClick={closeMegaAndNavigate}>Boss Girl</Link></li>
                <li><Link to="/collections?trend=Resort+Ready" onClick={closeMegaAndNavigate}>Resort Ready</Link></li>
                <li><Link to="/collections?trend=Street+Cool" onClick={closeMegaAndNavigate}>Street Cool</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      <div className={`mobile-nav-drawer${mobileOpen ? ' is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div
          className={`drawer-backdrop${mobileOpen ? ' is-open' : ''}`}
          onClick={() => setActiveDrawer(null)}
        />
        <div className="mobile-nav-panel">
          <div className="mobile-nav-header">
            <span className="brand-wordmark">
              TAFFY<span>KIDS</span>
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => setActiveDrawer(null)}
            >
              &times;
            </button>
          </div>

          <div className="mobile-nav-links">
            <Link to="/collections?filter=new" className="mobile-nav-link" onClick={closeAllOverlays}>
              New Arrivals <span>&rarr;</span>
            </Link>
            <Link to="/collections?gender=Girls" className="mobile-nav-link" onClick={closeAllOverlays}>
              Girls Collection <span>&rarr;</span>
            </Link>
            <Link to="/collections?gender=Boys" className="mobile-nav-link" onClick={closeAllOverlays}>
              Boys Collection <span>&rarr;</span>
            </Link>
            <Link to="/collections" className="mobile-nav-link" onClick={closeAllOverlays}>
              Shop All Styles <span>&rarr;</span>
            </Link>
            <Link to="/about" className="mobile-nav-link" onClick={closeAllOverlays}>
              Our Story (Shark Tank S4) <span>&rarr;</span>
            </Link>
            <Link to="/contact" className="mobile-nav-link" onClick={closeAllOverlays}>
              Support &amp; Policies <span>&rarr;</span>
            </Link>
          </div>

          <div className="mobile-nav-group">
            <h4>Shop By Age</h4>
            <div className="mobile-nav-pills">
              {AGE_GROUPS.map((group) => (
                <Link
                  key={group.id}
                  to={`/collections?age=${group.id}`}
                  onClick={closeAllOverlays}
                >
                  {group.id}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
