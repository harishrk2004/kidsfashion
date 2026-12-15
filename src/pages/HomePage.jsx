import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AGE_GROUPS, CATEGORIES, PRODUCTS, TRENDS } from '../data/catalog.js';
import { SPOTLIGHT_STATS } from '../data/editorial.js';
import { useDocumentTitle } from '../hooks/useWindowEffects.js';
import ProductCard from '../components/ProductCard.jsx';
import KidFitBanner from '../components/KidFitBanner.jsx';
import HeroCarousel from '../components/home/HeroCarousel.jsx';
import TrustAndReviews from '../components/home/TrustAndReviews.jsx';

const BESTSELLER_TABS = ['All', 'Girls', 'Boys', 'Dresses', 'Sets & Suits'];

export default function HomePage() {
  useDocumentTitle('Trend-Forward Kidswear (2-12 Years)');
  const [activeTab, setActiveTab] = useState('All');

  const newArrivals = useMemo(
    () => PRODUCTS.filter((product) => product.isNew).slice(0, 4),
    []
  );

  const bestSellers = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (activeTab === 'All') return true;
      if (activeTab === 'Girls' || activeTab === 'Boys') return product.gender === activeTab;
      return product.category === activeTab;
    }).slice(0, 8);
  }, [activeTab]);

  return (
    <>
      <HeroCarousel />
      <KidFitBanner />

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Easy Fit Finder</span>
              <h2 className="section-title">
                Shop By <em>Age</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              View All Ages
            </Link>
          </div>
          <div className="age-strip">
            {AGE_GROUPS.map((group) => (
              <Link key={group.id} to={`/collections?age=${group.id}`} className="age-tile">
                <strong>{group.label}</strong>
                <span>{group.hint}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Curated Wardrobes</span>
              <h2 className="section-title">
                Shop By <em>Category</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              Browse Full Catalog
            </Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((category) => {
              const target =
                category.slug === 'Boys'
                  ? '/collections?gender=Boys'
                  : `/collections?category=${encodeURIComponent(category.slug)}`;

              return (
                <Link key={category.slug} to={target} className="category-card">
                  <img src={category.image} alt={category.title} loading="lazy" />
                  <div className="category-overlay">
                    <div>
                      <h3>{category.title}</h3>
                      <span>{category.subtitle}</span>
                    </div>
                    <span aria-hidden="true">&rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--surface-banded">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Just Landed</span>
              <h2 className="section-title">
                Fresh <em>New Drops</em>
              </h2>
              <p className="section-subtitle">
                Small-batch weekly launches engineered for comfort and standout personality.
              </p>
            </div>
            <Link to="/collections?filter=new" className="link-arrow">
              Shop All New Drops
            </Link>
          </div>
          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Vibe Check</span>
              <h2 className="section-title">
                Trending <em>Edits</em>
              </h2>
            </div>
          </div>
          <div className="trend-grid">
            {TRENDS.map((trend) => (
              <Link
                key={trend.slug}
                to={`/collections?trend=${encodeURIComponent(trend.slug)}`}
                className={`trend-card trend-card--${trend.tone}`}
              >
                <div>
                  <span className="trend-tag">Trend Edit</span>
                  <h3>{trend.title}</h3>
                  <p>{trend.tagline}</p>
                </div>
                <span className="link-arrow trend-cta">Explore</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Celebrations &amp; Getaways</span>
              <h2 className="section-title">
                Dress The <em>Occasion</em>
              </h2>
            </div>
          </div>
          <div className="occasion-grid">
            <Link to="/collections?occasion=Birthday" className="occasion-card">
              <div>
                <span className="section-eyebrow">Party Spotlight</span>
                <h3 className="occasion-heading">Birthday Looks</h3>
                <p className="occasion-copy">
                  Pleated rosette halters, shimmer flare co-ords, and organza tiers with 100% cotton lining.
                </p>
                <span className="link-arrow">Shop Birthday Edit</span>
              </div>
              <img src="/assets/images/prod-rose-dress.jpg" alt="Kids birthday party dress" loading="lazy" />
            </Link>

            <Link to="/collections?occasion=Holiday" className="occasion-card">
              <div>
                <span className="section-eyebrow">Resort &amp; Travel</span>
                <h3 className="occasion-heading">Holiday Wear</h3>
                <p className="occasion-copy">
                  Airy Cuban collar sets, pastel floral co-ords, and easy one-piece jumpsuits built for sunny trips.
                </p>
                <span className="link-arrow">Shop Holiday Edit</span>
              </div>
              <img src="/assets/images/prod-boys-resort.jpg" alt="Kids holiday resort wear" loading="lazy" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="story-spotlight">
            <div>
              <span className="section-eyebrow">As Seen On Shark Tank India S4</span>
              <h2 className="section-title">
                Why Kids Love Wearing <em>Taffykids</em>
              </h2>
              <p className="spotlight-copy">
                Founded in Mumbai by Niti Parekh, Sangita Rohira, and Pratik Nagariya, Taffykids bridges the gap
                between generic cartoon basics and stiff, pricey occasionwear — bringing trend-forward runway
                silhouettes in skin-safe cotton blends.
              </p>
              <div className="spotlight-actions">
                <Link to="/about" className="btn btn--primary">
                  Read Our Story
                </Link>
                <Link to="/collections" className="btn btn--outline">
                  Shop The Collection
                </Link>
              </div>
            </div>
            <div className="spotlight-stats">
              {SPOTLIGHT_STATS.map((stat) => (
                <div className="stat-box" key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface-banded">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Parent &amp; Kid Favorites</span>
              <h2 className="section-title">
                Our <em>Best Sellers</em>
              </h2>
            </div>
            <div className="filter-tabs" role="tablist" aria-label="Filter best sellers">
              {BESTSELLER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`filter-tab${activeTab === tab ? ' is-active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <TrustAndReviews />
    </>
  );
}
