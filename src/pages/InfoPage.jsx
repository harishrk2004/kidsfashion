import { Link, useParams } from 'react-router-dom';

const INFO_CONTENT = {
  about: {
    eyebrow: 'Our Story',
    title: 'About LITTLE STYLE',
    paragraphs: [
      'Born from a love of gentle fabrics and timeless pastel palettes, LITTLE STYLE crafts clothing for children aged 2 to 12 that feels as wonderful as it looks.',
      'Every dress, linen shirt, jumpsuit, and knit sweater is stitched with flat interior seams, breathable organic cottons, and playful room to grow.',
    ],
  },
  contact: {
    eyebrow: 'Get in Touch',
    title: 'Contact Us',
    paragraphs: [
      'Have a question about sizing, gifting, or an active order? Our boutique stylists are available Monday to Saturday, 9:30 AM – 7:00 PM IST.',
      'Email: care@littlestyle.in | Phone: +91 98200 44110 | Studio: Bandra West, Mumbai 400050.',
    ],
  },
  support: {
    eyebrow: 'We Are Here to Help',
    title: 'Customer Support',
    paragraphs: [
      'Need quick help picking the right age size or exchanging an outfit? Reach out to care@littlestyle.in with your order number and we will resolve it within 4 business hours.',
      'All Buy 2 Get 40% OFF orders include priority dispatch and complimentary gift wrapping upon request.',
    ],
  },
  shipping: {
    eyebrow: 'Delivery Details',
    title: 'Shipping Policy',
    paragraphs: [
      'Orders placed before 2:00 PM IST ship the very same day from our Mumbai atelier. Express metro delivery takes 2–3 business days; rest of India takes 3–5 business days.',
      'Enjoy complimentary shipping on all orders above ₹1,499 (₹99 flat shipping for smaller orders).',
    ],
  },
  returns: {
    eyebrow: 'Worry-Free Shopping',
    title: 'Return & Exchange Policy',
    paragraphs: [
      'We offer a hassle-free 14-day return and instant size-exchange policy on all unworn garments with original tags intact.',
      'Our courier partner picks up exchanges directly from your doorstep at zero additional cost.',
    ],
  },
  privacy: {
    eyebrow: 'Your Trust Matters',
    title: 'Privacy Policy',
    paragraphs: [
      'LITTLE STYLE respects your family’s privacy. Your shopping cart and wishlist preferences are stored locally in your browser, and payment details are encrypted end-to-end.',
      'We never sell or share customer information with third-party marketers.',
    ],
  },
};

export default function InfoPage() {
  const { slug } = useParams();
  const content = INFO_CONTENT[slug] || INFO_CONTENT.about;

  return (
    <main>
      <section className="shop-banner">
        <div className="container">
          <span className="section-eyebrow">{content.eyebrow}</span>
          <h1 className="section-title">{content.title}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div
            style={{
              backgroundColor: 'var(--bg-ivory)',
              border: '1px solid var(--border-soft)',
              borderRadius: '18px',
              padding: '36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            {content.paragraphs.map((p, index) => (
              <p
                key={index}
                style={{ fontSize: '1rem', color: 'var(--ink-secondary)', lineHeight: 1.75 }}
              >
                {p}
              </p>
            ))}
            <div style={{ paddingTop: '10px' }}>
              <Link to="/shop" className="btn btn-primary">
                Explore Boutique Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
