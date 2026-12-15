import { Link } from 'react-router-dom';
import { PARENT_REVIEWS, TRUST_PILLARS } from '../../data/editorial.js';

export default function TrustAndReviews() {
  return (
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

        <div className="reviews-grid reviews-grid--spaced">
          {PARENT_REVIEWS.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </div>
              <p>&ldquo;{review.quote}&rdquo;</p>
              <div className="review-meta-footer">
                <span className="review-author">
                  {review.author} &bull; {review.city}
                </span>
                <Link to={`/product/${review.productSlug}`} className="review-product-link">
                  Bought {review.ageBought} &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="trust-grid">
          {TRUST_PILLARS.map((pillar) => (
            <div className="trust-card" key={pillar.title}>
              <strong>{pillar.eyebrow}</strong>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
