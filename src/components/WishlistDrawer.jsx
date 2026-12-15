import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { formatINR } from '../utils/format.js';

export default function WishlistDrawer() {
  const { wishlist, activeDrawer, setActiveDrawer, findProduct, addToCart, toggleWishlist } = useStore();
  const isOpen = activeDrawer === 'wishlist';

  return (
    <aside className={`side-drawer${isOpen ? ' is-open' : ''}`} aria-label="Wishlist" aria-hidden={!isOpen}>
      <div className="drawer-header">
        <h2 className="drawer-title">Saved Styles</h2>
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
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.65rem' }}>
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => {
                          addToCart(product.id, product.sizes[0], 1, true);
                          toggleWishlist(product.id);
                        }}
                      >
                        Move to Bag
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
