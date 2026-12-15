import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AGE_GROUPS, CATEGORIES, PRODUCTS, TRENDS } from '../data/catalog.js';
import ProductCard from '../components/ProductCard.jsx';

const HERO_SLIDES = [
  {
    pill: 'New Arrivals • 2-12 Years',
    titlePrefix: 'Outfits That Kids ',
    titleEmphasis: 'Actually',
    titleSuffix: ' Want To Wear',
    description:
      'Playful, trend-led party dresses and breathable co-ord sets crafted in Mumbai for confident Gen-Alpha style.',
    image: '/assets/images/hero-party.jpg',
    imageAlt: 'Kids wearing pastel coral party dress and sage green linen co-ord set',
    className: '',
    actions: [
      { label: 'Shop New Arrivals', to: '/collections?filter=new', variant: 'btn--primary' },
      { label: 'Shop Girls', to: '/collections?gender=Girls', variant: 'btn--outline' },
      { label: 'Shop Boys', to: '/collections?gender=Boys', variant: 'btn--outline' }
    ]
  },
  {
    pill: 'Trend Edit • Y2K & Street Cool',
    titlePrefix: 'Make Them ',
    titleEmphasis: 'Stand Out',
    titleSuffix: ' Every Day',
    description:
      'Fresh drops weekly — from asymmetric tops and pleated skorts to relaxed resort shirts and cargo joggers.',
    image: '/assets/images/hero-street.jpg',
    imageAlt: 'Gen-Alpha kids in lavender bomber skort set and graphic street tee',
    className: 'hero-slide--street',
    actions: [
      { label: 'Explore Y2K Retro', to: '/collections?trend=Y2K+Retro', variant: 'btn--primary' },
      { label: 'Shop Co-ord Sets', to: '/collections?category=Sets+%26+Suits', variant: 'btn--outline' }
    ]
  }
];

const BESTSELLER_TABS = ['All', 'Girls', 'Boys', 'Dresses', 'Sets & Suits'];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  const bestSellers = PRODUCTS.filter((p) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Girls' || activeTab === 'Boys') return p.gender === activeTab;
    return p.category === activeTab;
  }).slice(0, 8);

  return (
    <>
      <section className="hero" aria-label="Featured seasonal campaigns">
        <div className="hero-slides">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.pill}
              className={`hero-slide ${slide.className}${index === activeSlide ? ' is-active' : ''}`}
            >
              <div className="hero-copy">
                <span className="hero-pill">{slide.pill}</span>
                <h1 className="hero-title">
                  {slide.titlePrefix}
                  <em>{slide.titleEmphasis}</em>
                  {slide.titleSuffix}
                </h1>
                <p className="hero-desc">{slide.description}</p>
                <div className="hero-actions">
                  {slide.actions.map((action) => (
                    <Link key={action.to} to={action.to} className={`btn ${action.variant}`}>
                      {action.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="hero-visual">
                <img src={slide.image} alt={slide.imageAlt} />
              </div>
            </div>
          ))}
        </div>

        <div className="hero-controls" aria-label="Hero slide selector">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.pill}
              type="button"
              className={`hero-dot${index === activeSlide ? ' is-active' : ''}`}
              aria-label={`Slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Perfect Fit</span>
              <h2 className="section-title">
                Shop By <em>Age</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              View All Sizes
            </Link>
          </div>
          <div className="age-strip">
            {AGE_GROUPS.map((age) => (
              <Link
                key={age.id}
                to={`/collections?age=${encodeURIComponent(age.id)}`}
                className="age-tile"
              >
                <strong>{age.label}</strong>
                <span>{age.hint}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Wardrobe Essentials</span>
              <h2 className="section-title">
                Shop By <em>Category</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              Explore Full Catalog
            </Link>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((cat) => {
              const target =
                cat.slug === 'Boys'
                  ? '/collections?gender=Boys'
                  : `/collections?category=${encodeURIComponent(cat.slug)}`;
              return (
                <Link key={cat.slug} to={target} className="category-card">
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                  <div className="category-overlay">
                    <div>
                      <h3>{cat.title}</h3>
                      <span>{cat.subtitle}</span>
                    </div>
                    <span>&rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ backgroundColor: 'var(--color-surface)', borderBlock: '1px solid var(--color-border)' }}
      >
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Just Landed</span>
              <h2 className="section-title">
                New <em>Arrivals</em>
              </h2>
              <p className="section-subtitle">
                Rapid small-batch drops so every birthday, holiday, and playdate feels fresh.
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
              <span className="section-eyebrow">Gen-Alpha Moodboard</span>
              <h2 className="section-title">
                Trending <em>Edits</em>
              </h2>
            </div>
            <Link to="/collections" className="link-arrow">
              See All Trends
            </Link>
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
                <span className="link-arrow" style={{ alignSelf: 'flex-start', marginTop: '1rem' }}>
                  Shop Edit
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Dress The Moment</span>
              <h2 className="section-title">
                Shop By <em>Occasion</em>
              </h2>
            </div>
          </div>
          <div className="occasion-grid">
            <Link to="/collections?occasion=Birthday" className="occasion-card">
              <div>
                <span className="section-eyebrow">Birthday &amp; Party</span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>Twirl-Ready Celebration Looks</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)', marginBottom: '1rem' }}>
                  Organza pleats, rosette halters, and shimmer co-ords lined in breathable cotton.
                </p>
                <span className="link-arrow">Shop Party Edit</span>
              </div>
              <img src="/assets/images/prod-rose-dress.jpg" alt="Birthday and party dresses" />
            </Link>

            <Link to="/collections?occasion=Holiday" className="occasion-card">
              <div>
                <span className="section-eyebrow">Holiday &amp; Resort</span>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>Pack Light, Stand Out Bright</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)', marginBottom: '1rem' }}>
                  Airy Cuban-collar shirts, botanical jacket sets, and effortless cotton co-ords.
                </p>
                <span className="link-arrow">Shop Holiday Edit</span>
              </div>
              <img src="/assets/images/prod-boys-resort.jpg" alt="Holiday resort outfits" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="story-spotlight">
            <div>
              <span className="section-eyebrow">As Seen On Shark Tank India Season 4</span>
              <h2 className="section-title">
                Bridging The <em>Gen-Alpha</em> Kidswear Gap
              </h2>
              <p style={{ marginTop: '0.85rem', color: 'var(--color-ink-muted)', fontSize: '0.95rem' }}>
                Founded in Mumbai in 2021 by Niti Parekh, Sangita Rohira, and Pratik Nagariya, Taffykids brings
                global runway silhouettes down to ultra-comfortable, soft-touch outfits for ages 2 to 12. Backed by
                Vineeta Singh &amp; Ritesh Agarwal on Shark Tank India S4.
              </p>
              <div style={{ marginTop: '1.35rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn--primary">
                  Read Our Story
                </Link>
                <Link to="/collections" className="btn btn--light">
                  Explore Collection
                </Link>
              </div>
            </div>
            <div className="spotlight-stats">
              <div className="stat-box">
                <strong>2-12 Yrs</strong>
                <span>Tailored age-accurate fits</span>
              </div>
              <div className="stat-box">
                <strong>₹649+</strong>
                <span>Accessible designer styles</span>
              </div>
              <div className="stat-box">
                <strong>2-3 Days</strong>
                <span>Fast Mumbai dispatch</span>
              </div>
              <div className="stat-box">
                <strong>7 Days</strong>
                <span>Easy returns &amp; exchanges</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}
      >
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

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Loved By Parents</span>
              <h2 className="section-title">
                Why Families <em>Pick Taffykids</em>
              </h2>
            </div>
          </div>

          <div className="reviews-grid" style={{ marginBottom: '2.25rem' }}>
            <article className="review-card">
              <div className="review-stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p>
                &ldquo;Finally a brand where my 8-year-old actually picks her own outfit happily! The glitter flare
                set is super soft inside &mdash; zero itch.&rdquo;
              </p>
              <div className="review-author">Rhea Mehta &bull; Mumbai</div>
            </article>
            <article className="review-card">
              <div className="review-stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p>
                &ldquo;Ordered the sage Cuban resort set for our Goa trip. Arrived in 2 days, breathable cotton
                fabric, and true to the 7-8Y size chart.&rdquo;
              </p>
              <div className="review-author">Karan Malhotra &bull; Bengaluru</div>
            </article>
            <article className="review-card">
              <div className="review-stars" aria-label="5 out of 5 stars">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p>
                &ldquo;Watched them on Shark Tank India and tried the rose halter dress for a birthday party. Looked
                straight out of a boutique!&rdquo;
              </p>
              <div className="review-author">Priya Nair &bull; Pune</div>
            </article>
          </div>

          <div className="trust-grid">
            <div className="trust-card">
              <strong>Free Shipping &gt; ₹999</strong>
              <h3>2-3 Day Pan-India Delivery</h3>
              <p>Dispatched quickly from our Andheri East, Mumbai studio.</p>
            </div>
            <div className="trust-card">
              <strong>Hassle-Free</strong>
              <h3>7-Day Returns &amp; Exchanges</h3>
              <p>Prepaid refunds to source or instant gift cards for COD.</p>
            </div>
            <div className="trust-card">
              <strong>Skin-Friendly</strong>
              <h3>100% Cotton Linings</h3>
              <p>Tag-free comfort and soft-touch fabrics built for active kids.</p>
            </div>
            <div className="trust-card">
              <strong>Flexible Pay</strong>
              <h3>UPI, Cards &amp; COD</h3>
              <p>Encrypted SSL checkout with Cash on Delivery support.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
