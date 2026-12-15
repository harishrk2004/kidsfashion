import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import OfferBanner from '../components/OfferBanner';
import CategorySection from '../components/CategorySection';
import Testimonials from '../components/Testimonials';
import { PRODUCTS } from '../data/products';

export default function Home() {
  const newArrivals = PRODUCTS.filter((product) => product.isNewArrival).slice(0, 10);

  return (
    <main>
      <Hero />
      <ProductSection
        eyebrow="Just Landed"
        title="New Arrivals"
        subtitle="Freshly tailored pastel dresses, organic cotton sets, and playful layers."
        products={newArrivals}
        viewAllTo="/shop?filter=new"
        viewAllLabel="Shop All New Arrivals"
      />
      <OfferBanner />
      <CategorySection />
      <Testimonials />
    </main>
  );
}
