import { UIProvider } from './UIContext.jsx';
import { KidProfileProvider } from './KidProfileContext.jsx';
import { WishlistProvider } from './WishlistContext.jsx';
import { CartProvider } from './CartContext.jsx';

/**
 * Composes domain-isolated contexts in dependency order so UI overlays,
 * kid fit preferences, wishlist, and bag state remain cleanly separated.
 */
export function AppProviders({ children }) {
  return (
    <UIProvider>
      <KidProfileProvider>
        <WishlistProvider>
          <CartProvider>{children}</CartProvider>
        </WishlistProvider>
      </KidProfileProvider>
    </UIProvider>
  );
}
