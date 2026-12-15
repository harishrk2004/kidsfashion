import { RefreshCw, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/products';

const TRUST_FEATURES = [
  {
    icon: Sparkles,
    title: 'Quality Products',
    desc: 'Breathable organic cottons & gentle skin-safe dyes tested for everyday play.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    desc: '256-bit encrypted checkout supporting UPI, cards, netbanking & COD.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Dispatched within 24 hours with express 2–4 day doorstep delivery.',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    desc: 'Hassle-free 14-day size exchanges and instant doorstep pickups.',
  },
];

export default function Testimonials() {
  return (
    <>
      <section className="section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Parent Love</span>
            <h2 className="section-title">Customer Reviews</h2>
            <p className="section-subtitle">
              Trusted by over 18,000 families across India for heirloom softness and modern fits.
            </p>
          </div>

          <div className="reviews-grid">
            {CUSTOMER_REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <div className="stars-row" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="#D8965A" color="#D8965A" />
                  ))}
                </div>
                <p className="review-text">&ldquo;{review.text}&rdquo;</p>
                <div className="review-author">
                  <strong>{review.name}</strong>
                  <span>
                    {review.location} &middot; {review.product}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">The Little Style Promise</span>
            <h2 className="section-title">Why Choose Us</h2>
          </div>

          <div className="trust-grid">
            {TRUST_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="trust-card">
                  <div className="trust-icon-wrap">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
