import { Link } from 'react-router-dom';
import { ArrowRight, Tag } from 'lucide-react';

export default function OfferBanner() {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="offer-banner">
          <div className="offer-banner-content">
            <span className="offer-kicker">
              <Tag size={12} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              Up to 40% OFF
            </span>
            <h2 className="offer-title">Too Cool to Pay More</h2>
            <p className="offer-desc">
              Mix &amp; match any 2 outfits across dresses, linen sets, and winterwear to
              unlock up to <strong>40% OFF</strong> automatically in your shopping bag.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/shop?filter=offers" className="btn btn-rose">
                Claim Offer Now
                <ArrowRight size={17} />
              </Link>
              <Link to="/shop?filter=new" className="btn btn-outline">
                Browse New Styles
              </Link>
            </div>
          </div>

          <div className="offer-banner-media">
            <img
              src="/images/offer-banner.jpg"
              alt="Two stylish kids wearing Little Style pastel casual outfits"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
