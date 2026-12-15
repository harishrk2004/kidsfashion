import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: "Spring / Summer Atelier '26",
    title: 'Little Looks. Big Personalities.',
    subtitle:
      'Discover the latest fashion for your little ones. Thoughtfully crafted in breathable organic cottons, soft pastels, and playful silhouettes.',
    ctaPrimary: { label: 'Shop Now', to: '/shop' },
    ctaSecondary: { label: 'Explore New Arrivals', to: '/shop?filter=new' },
    image: '/images/hero-banner.jpg',
    imagePosition: 'center 72%',
    featuredTitle: 'Oatmeal Knit & Overshirt Duo',
    featuredMeta: 'Up to 40% OFF on 2+ Styles',
    featuredLink: '/product/ls-12',
  },
  {
    id: 'slide-2',
    badge: 'Pastel Floral Capsule',
    title: 'Soft Blooms. Everyday Joy.',
    subtitle:
      'Airy ditsy floral dresses, ruffled muslin tops, and heirloom tulle gowns designed for birthdays, brunches, and sunny playdates.',
    ctaPrimary: { label: 'Shop Floral Edit', to: '/shop?collection=Floral%20Collection' },
    ctaSecondary: { label: 'Shop Girls Dresses', to: '/shop?gender=girls&category=Dresses' },
    image: '/images/girl-floral-dress.jpg',
    imagePosition: 'center 20%',
    featuredTitle: 'Blush Ditsy Floral Tiered Dress',
    featuredMeta: '₹1,399 · 30% OFF',
    featuredLink: '/product/ls-01',
  },
  {
    id: 'slide-3',
    badge: 'Cozy Layers & Denim',
    title: 'Playful Layers. Cloud-Soft Fits.',
    subtitle:
      'Structured corduroy overshirts, brushed flannel checks, and relaxed chinos built for effortless movement from age 2 to 12.',
    ctaPrimary: { label: 'Shop Winterwear', to: '/shop?category=Winterwear' },
    ctaSecondary: { label: 'Claim Buy 2 Get 40% OFF', to: '/shop?filter=offers' },
    image: '/images/offer-banner.jpg',
    imagePosition: 'center 25%',
    featuredTitle: 'Sage Corduroy Overshirt Set',
    featuredMeta: '₹1,799 · 36% OFF',
    featuredLink: '/product/ls-09',
  },
];

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      className="hero-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="hero-card">
          <div className="hero-content" key={current.id}>
            <span className="hero-badge">
              <Sparkles size={13} />
              {current.badge}
            </span>
            <h1 className="hero-title">{current.title}</h1>
            <p className="hero-subtitle">{current.subtitle}</p>
            <div className="hero-cta-group">
              <Link to={current.ctaPrimary.to} className="btn btn-primary">
                {current.ctaPrimary.label}
                <ArrowRight size={17} />
              </Link>
              <Link to={current.ctaSecondary.to} className="btn btn-outline">
                {current.ctaSecondary.label}
              </Link>
            </div>

            <div className="hero-controls-row">
              <div className="hero-dots" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                    className={`hero-dot ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>
              <div className="hero-arrows">
                <button
                  type="button"
                  className="hero-arrow-btn"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="hero-arrow-btn"
                  onClick={handleNext}
                  aria-label="Next slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">100%</div>
                <div className="hero-stat-label">Organic Cotton</div>
              </div>
              <div>
                <div className="hero-stat-num">2–12 Yrs</div>
                <div className="hero-stat-label">Tailored Ages</div>
              </div>
              <div>
                <div className="hero-stat-num">40% OFF</div>
                <div className="hero-stat-label">Buy 2 Bundle</div>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <img
              key={current.image}
              src={current.image}
              alt={current.title}
              className="hero-slide-img"
              style={{ objectPosition: current.imagePosition }}
            />
            <Link to={current.featuredLink} className="hero-floating-tag">
              <strong>{current.featuredTitle}</strong>
              <span>{current.featuredMeta} &rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>100% GOTS Organic Cotton</span>
          <span>&bull;</span>
          <span>Buy 2 Get 40% OFF</span>
          <span>&bull;</span>
          <span>Skin-Safe Gentle Dyes</span>
          <span>&bull;</span>
          <span>14-Day Free Exchanges</span>
          <span>&bull;</span>
          <span>Express 24h Dispatch</span>
          <span>&bull;</span>
          <span>100% GOTS Organic Cotton</span>
          <span>&bull;</span>
          <span>Buy 2 Get 40% OFF</span>
          <span>&bull;</span>
          <span>Skin-Safe Gentle Dyes</span>
          <span>&bull;</span>
          <span>14-Day Free Exchanges</span>
          <span>&bull;</span>
          <span>Express 24h Dispatch</span>
        </div>
      </div>
    </section>
  );
}
