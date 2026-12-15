export const ANNOUNCEMENTS = [
  {
    id: 'free-ship',
    text: 'FREE PAN-INDIA SHIPPING ABOVE ₹999',
    ctaLabel: 'Shop Drops',
    to: '/collections?filter=new'
  },
  {
    id: 'shark-tank',
    text: 'AS SEEN ON SHARK TANK INDIA SEASON 4 — USE CODE SHARKTANK FOR 15% OFF ₹1,499+',
    ctaLabel: 'Our Story',
    to: '/about'
  },
  {
    id: 'welcome-code',
    text: 'WELCOME OFFER: USE CODE TAFFY10 FOR 10% OFF YOUR FIRST ORDER',
    ctaLabel: 'Explore All',
    to: '/collections'
  },
  {
    id: 'returns',
    text: '7-DAY HASSLE-FREE EXCHANGES & 100% COTTON LININGS (2-12 YRS)',
    ctaLabel: 'Policies',
    to: '/contact#returns'
  }
];

export const HERO_SLIDES = [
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

export const SPOTLIGHT_STATS = [
  { value: '2-12 Yrs', label: 'Tailored age-accurate fits' },
  { value: '₹749+', label: 'Accessible designer styles' },
  { value: '2-3 Days', label: 'Fast Mumbai dispatch' },
  { value: '7 Days', label: 'Easy returns & exchanges' }
];

export const PARENT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Rhea Mehta',
    city: 'Mumbai',
    ageBought: '7-8Y',
    productSlug: 'solid-halter-glitter-flare-pant-set',
    rating: 5,
    quote:
      'Finally a brand where my 8-year-old actually picks her own outfit happily! The glitter flare set is super soft inside — zero itch.'
  },
  {
    id: 'rev-2',
    author: 'Karan Malhotra',
    city: 'Bengaluru',
    ageBought: '7-8Y',
    productSlug: 'boys-sage-striped-cuban-resort-set',
    rating: 5,
    quote:
      'Ordered the sage Cuban resort set for our Goa trip. Arrived in 2 days, breathable cotton fabric, and true to the 7-8Y size chart.'
  },
  {
    id: 'rev-3',
    author: 'Priya Nair',
    city: 'Pune',
    ageBought: '5-6Y',
    productSlug: 'woven-pleated-rose-halter-dress',
    rating: 5,
    quote:
      'Watched them on Shark Tank India and tried the rose halter dress for a birthday party. Looked straight out of a boutique!'
  }
];

export const TRUST_PILLARS = [
  {
    eyebrow: 'Free Shipping > ₹999',
    title: '2-3 Day Pan-India Delivery',
    description: 'Dispatched quickly from our Andheri East, Mumbai studio.'
  },
  {
    eyebrow: 'Hassle-Free',
    title: '7-Day Returns & Exchanges',
    description: 'Prepaid refunds to source or instant gift cards for COD.'
  },
  {
    eyebrow: 'Skin-Friendly',
    title: '100% Cotton Linings',
    description: 'Tag-free comfort and soft-touch fabrics built for active kids.'
  },
  {
    eyebrow: 'Flexible Pay',
    title: 'UPI, Cards & COD',
    description: 'Encrypted SSL checkout with Cash on Delivery support.'
  }
];

export const SEARCH_SUGGESTIONS = ['Birthday', 'Y2K', 'Boys', 'Co-ord', 'Cotton', 'Under 999'];
