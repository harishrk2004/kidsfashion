const PROMO_ITEMS = [
  'FREE SHIPPING ACROSS INDIA ABOVE ₹999',
  'AS SEEN ON SHARK TANK INDIA SEASON 4',
  'USE CODE TAFFY10 FOR 10% OFF YOUR FIRST ORDER',
  '7-DAY EASY RETURNS & EXCHANGES',
  'SOFT-TOUCH KID-FRIENDLY FABRICS (2-12 YEARS)'
];

export default function AnnouncementBar() {
  const repeated = [...PROMO_ITEMS, ...PROMO_ITEMS];

  return (
    <div className="announcement-bar" role="region" aria-label="Store promotions">
      <div className="announcement-track">
        {repeated.map((text, index) => (
          <span className="announcement-item" key={`${text}-${index}`}>
            <span className="announcement-dot" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
