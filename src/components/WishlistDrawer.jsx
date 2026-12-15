import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { useKidProfile } from '../context/KidProfileContext.jsx';
import { useUI } from '../context/UIContext.jsx';
import { formatINR } from '../utils/format.js';

export default function WishlistDrawer() {
  const { findProduct, addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { kidSize } = useKidProfile();
  const { activeDrawer, setActiveDrawer } = useUI();

  const isOpen = activeDrawer === 'wishlist';

  return (
    <aside className={`side-drawer${isOpen ? ' is-open' : ''}`} aria-label="Wishlist" aria-hidden={!isOpen}>
      <div className="drawer-header">
        <h2 className="drawer-title">Saved Styles ({wishlist.length})</h2>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close wishlist"
          onClick={() => setActiveDrawer(null)}
        >
          &times;
        </button>
      </div>

      <div className="drawer-body">
        {wishlist.length === 0 ? (
          <div className="empty-state">
            <h3>No saved styles yet</h3>
            <p>Tap the heart icon on any outfit to save it for later.</p>
            <Link
              to="/collections"
              className="btn btn--outline btn--sm"
              onClick={() => setActiveDrawer(null)}
            >
              Browse Styles
            </Link>
          </div>
        ) : (
          <div className="cart-items">
            {wishlist.map((id) => {
              const product = findProduct(id);
              if (!product) return null;
              const preferredSize =
                kidSize && product.sizes.includes(kidSize) ? kidSize : product.sizes[0];

              return (
                <div className="cart-item" key={product.id}>
                  <img className="cart-item-img" src={product.images[0]} alt={product.name} />
                  <div>
                    <Link
                      to={`/product/${product.slug}`}
                      className="cart-item-title"
                      onClick={() => setActiveDrawer(null)}
                    >
                      {product.name}
                    </Link>
                    <div className="cart-item-meta">
                      {formatINR(product.price)} &middot; {product.category}
                    </div>
                    <div className="wishlist-item-actions">
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => {
                          addToCart(product.id, preferredSize, 1, true);
                          toggleWishlist(product.id);
                        }}
                      >
                        Move ({preferredSize})
                      </button>
                      <button
                        type="button"
                        className="remove-item-btn"
                        onClick={() => toggleWishlist(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
