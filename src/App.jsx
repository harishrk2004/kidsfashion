import { Route, Routes } from 'react-router-dom';
import { useStore } from './context/StoreContext.jsx';
import AnnouncementBar from './components/AnnouncementBar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import SearchDrawer from './components/SearchDrawer.jsx';
import WishlistDrawer from './components/WishlistDrawer.jsx';
import QuickViewModal from './components/QuickViewModal.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import SizeGuideModal from './components/SizeGuideModal.jsx';
import ToastRegion from './components/ToastRegion.jsx';
import HomePage from './pages/HomePage.jsx';
import CollectionsPage from './pages/CollectionsPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export default function App() {
  const { activeDrawer, setActiveDrawer } = useStore();
  const drawerBackdropOpen =
    activeDrawer === 'cart' || activeDrawer === 'search' || activeDrawer === 'wishlist';

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />

      <div
        className={`drawer-backdrop${drawerBackdropOpen ? ' is-open' : ''}`}
        onClick={() => setActiveDrawer(null)}
      />
      <CartDrawer />
      <SearchDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <CheckoutModal />
      <SizeGuideModal />
      <ToastRegion />
    </>
  );
}
