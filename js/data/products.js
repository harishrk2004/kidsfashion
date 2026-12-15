(function (global) {
  'use strict';

  const AGE_GROUPS = [
    { id: '2-3Y', label: '2-3 Yrs', hint: 'Height 92-98 cm' },
    { id: '3-4Y', label: '3-4 Yrs', hint: 'Height 98-104 cm' },
    { id: '5-6Y', label: '5-6 Yrs', hint: 'Height 110-116 cm' },
    { id: '7-8Y', label: '7-8 Yrs', hint: 'Height 122-128 cm' },
    { id: '9-10Y', label: '9-10 Yrs', hint: 'Height 134-140 cm' },
    { id: '11-12Y', label: '11-12 Yrs', hint: 'Height 146-152 cm' }
  ];

  const CATEGORIES = [
    {
      slug: 'Dresses',
      title: 'Dresses',
      subtitle: 'Party pleats & breezy florals',
      image: 'assets/images/prod-rose-dress.jpg'
    },
    {
      slug: 'Sets & Suits',
      title: 'Sets & Suits',
      subtitle: 'Co-ords built to stand out',
      image: 'assets/images/prod-glitter-set.jpg'
    },
    {
      slug: 'Tops',
      title: 'Tops & Tees',
      subtitle: 'Cut-outs, crops & graphic edits',
      image: 'assets/images/prod-y2k-top.jpg'
    },
    {
      slug: 'Jumpsuits',
      title: 'Jumpsuits',
      subtitle: 'One-and-done playdate staples',
      image: 'assets/images/prod-jumpsuit.jpg'
    },
    {
      slug: 'Boys',
      title: 'Boys Edit',
      subtitle: 'Resort shirts & street joggers',
      image: 'assets/images/prod-boys-resort.jpg'
    },
    {
      slug: 'Winterwear',
      title: 'Winterwear',
      subtitle: 'Corduroy layers & shimmer knits',
      image: 'assets/images/prod-winter-set.jpg'
    },
    {
      slug: 'Nightwear',
      title: 'Nightwear',
      subtitle: '100% cotton dream-soft sets',
      image: 'assets/images/prod-nightwear.jpg'
    },
    {
      slug: 'Bottoms',
      title: 'Bottoms',
      subtitle: 'Wide-leg pants, skorts & cargos',
      image: 'assets/images/prod-boys-street.jpg'
    }
  ];

  const TRENDS = [
    {
      slug: 'Floral Fantasy',
      title: 'Floral Fantasy',
      tagline: 'Botanical prints & soft cotton ruffles',
      tone: 'blush'
    },
    {
      slug: 'Sparkle n Shine',
      title: 'Sparkle n Shine',
      tagline: 'Party shimmer & fold-over flares',
      tone: 'lilac'
    },
    {
      slug: 'Y2K Retro',
      title: 'Y2K Retro',
      tagline: 'Asymmetric cuts & pleated skorts',
      tone: 'butter'
    },
    {
      slug: 'Resort Ready',
      title: 'Resort Ready',
      tagline: 'Breezy stripes & holiday co-ords',
      tone: 'mint'
    },
    {
      slug: 'Boss Girl',
      title: 'Boss Girl',
      tagline: 'Longline vests & tailored sets',
      tone: 'lilac'
    },
    {
      slug: 'Girly Pop',
      title: 'Girly Pop',
      tagline: 'Rosette halters & playful bows',
      tone: 'blush'
    },
    {
      slug: 'Elevated Essentials',
      title: 'Elevated Essentials',
      tagline: 'Soft-touch solids for daily wear',
      tone: 'mint'
    },
    {
      slug: 'Street Cool',
      title: 'Street Cool',
      tagline: 'Overshirts, cargos & relaxed fits',
      tone: 'butter'
    }
  ];

  const PRODUCTS = [
    {
      id: 'tk-01',
      slug: 'woven-pleated-rose-halter-dress',
      name: 'Woven Sleeveless Pleated Rose Detail Halter Neck Dress',
      gender: 'Girls',
      category: 'Dresses',
      occasion: 'Birthday',
      trend: 'Girly Pop',
      price: 1499,
      mrp: 1899,
      badge: 'Best Seller',
      isNew: false,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y'],
      color: 'Blush Pink',
      fabric: '100% Breathable Viscose Crepe with Soft Cotton Lining',
      care: 'Gentle cold hand wash, dry in shade, steam on low heat.',
      images: [
        'assets/images/prod-rose-dress.jpg',
        'assets/images/hero-party.jpg'
      ],
      description:
        'Designed for birthday spotlights and festive evenings, this blush pleated halter dress features a sculptural tonal rosette at the neckline and a twirl-friendly fluid drape.'
    },
    {
      id: 'tk-02',
      slug: 'solid-halter-glitter-flare-pant-set',
      name: 'Solid Halter Neck Crop Top & Glittered Fold-Over Pant Set',
      gender: 'Girls',
      category: 'Sets & Suits',
      occasion: 'Birthday',
      trend: 'Sparkle n Shine',
      price: 1399,
      mrp: 1799,
      badge: 'New Drop',
      isNew: true,
      sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Plum Berry',
      fabric: 'Soft-Touch Stretch Knit Blend with Lurex Shimmer',
      care: 'Machine wash inside out in cold water on gentle cycle.',
      images: [
        'assets/images/prod-glitter-set.jpg',
        'assets/images/prod-y2k-top.jpg'
      ],
      description:
        'A Gen-Alpha party favorite combining a clean halter crop top with comfortable fold-over waist flare pants woven with subtle skin-safe shimmer.'
    },
    {
      id: 'tk-03',
      slug: 'woven-floral-jacket-inner-pant-set',
      name: 'Woven Sleeveless Floral Printed Jacket with Inner & Pant Set',
      gender: 'Girls',
      category: 'Sets & Suits',
      occasion: 'Holiday',
      trend: 'Boss Girl',
      price: 1799,
      mrp: 2299,
      badge: 'Trending',
      isNew: true,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Ivory Botanical',
      fabric: 'Pure Cotton Twill Jacket & Pants with Ribbed Jersey Tee',
      care: 'Machine wash cold with similar colors.',
      images: [
        'assets/images/prod-floral-set.jpg',
        'assets/images/prod-floral-dress.jpg'
      ],
      description:
        'Three-piece power dressing scaled down for kids: a tailored floral longline vest layered over a crisp ribbed tee and relaxed wide-leg trousers.'
    },
    {
      id: 'tk-04',
      slug: 'boys-sage-striped-cuban-resort-set',
      name: 'Sage Striped Cuban Collar Resort Shirt & Drawstring Short Set',
      gender: 'Boys',
      category: 'Sets & Suits',
      occasion: 'Holiday',
      trend: 'Resort Ready',
      price: 1199,
      mrp: 1499,
      badge: 'New Drop',
      isNew: true,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Sage & Ivory',
      fabric: '100% Lightweight Slub Cotton Linen Blend',
      care: 'Gentle machine wash, warm iron if needed.',
      images: [
        'assets/images/prod-boys-resort.jpg',
        'assets/images/hero-party.jpg'
      ],
      description:
        'Vacation-ready two-piece co-ord crafted in airy slub cotton with a relaxed camp collar and elastic drawstring shorts for all-day movement.'
    },
    {
      id: 'tk-05',
      slug: 'cotton-floral-off-shoulder-aline-dress',
      name: '100% Cotton Floral Printed Half-Sleeve Off-Shoulder A-Line Dress',
      gender: 'Girls',
      category: 'Dresses',
      occasion: 'Playdate',
      trend: 'Floral Fantasy',
      price: 1099,
      mrp: 1399,
      badge: 'Best Seller',
      isNew: false,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y'],
      color: 'Meadow Pastel',
      fabric: '100% Combed Cotton Poplin',
      care: 'Machine wash cold, tumble dry low.',
      images: [
        'assets/images/prod-floral-dress.jpg',
        'assets/images/prod-floral-set.jpg'
      ],
      description:
        'Breezy summer charm in soft pastel florals with an elasticized off-shoulder ruffle neckline that stays comfortably in place during playtime.'
    },
    {
      id: 'tk-06',
      slug: 'y2k-asymmetric-ribbed-top-pleated-skort',
      name: 'Asymmetric Cut-Out Lilac Ribbed Top & Pleated Mini Skort Set',
      gender: 'Girls',
      category: 'Tops',
      occasion: 'Casual',
      trend: 'Y2K Retro',
      price: 1249,
      mrp: 1599,
      badge: 'New Drop',
      isNew: true,
      sizes: ['5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Soft Lilac',
      fabric: '95% Cotton, 5% Elastane Soft Ribbed Knit',
      care: 'Wash cold with like colors.',
      images: [
        'assets/images/prod-y2k-top.jpg',
        'assets/images/hero-street.jpg'
      ],
      description:
        'Inspired by 2000s pop style, featuring an asymmetric neckline top paired with a pleated mini skort that includes built-in cotton shorts.'
    },
    {
      id: 'tk-07',
      slug: 'butter-yellow-belted-utility-jumpsuit',
      name: 'Woven Butter-Yellow Puff Sleeve Belted Utility Jumpsuit',
      gender: 'Girls',
      category: 'Jumpsuits',
      occasion: 'Playdate',
      trend: 'Elevated Essentials',
      price: 1349,
      mrp: 1699,
      badge: 'Best Seller',
      isNew: false,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y'],
      color: 'Butter Lemon',
      fabric: '100% Enzyme-Washed Cotton Canvas',
      care: 'Machine wash cold, line dry.',
      images: [
        'assets/images/prod-jumpsuit.jpg',
        'assets/images/hero-street.jpg'
      ],
      description:
        'One-and-done effortless cool: tailored utility pockets, gentle puff sleeves, and an adjustable fabric waist tie for a custom fit.'
    },
    {
      id: 'tk-08',
      slug: 'corduroy-jacket-shimmer-inner-skirt-set',
      name: 'Knit Shimmer Detail Inner with Corduroy Jacket & Skirt Set',
      gender: 'Girls',
      category: 'Winterwear',
      occasion: 'Birthday',
      trend: 'Boss Girl',
      price: 2199,
      mrp: 2699,
      badge: 'Limited Edit',
      isNew: true,
      sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Warm Caramel',
      fabric: 'Fine-Wale Cotton Corduroy & Soft Knit Inner',
      care: 'Dry clean or gentle cold hand wash.',
      images: [
        'assets/images/prod-winter-set.jpg',
        'assets/images/prod-glitter-set.jpg'
      ],
      description:
        'Cozy winter layering made chic: a cropped corduroy jacket and matching A-line skirt layered over a sparkle-flecked knit top.'
    },
    {
      id: 'tk-09',
      slug: 'organic-cotton-star-print-nightwear-set',
      name: '100% Organic Cotton Mint Star-Print Lounge & Nightwear Set',
      gender: 'Girls',
      category: 'Nightwear',
      occasion: 'Casual',
      trend: 'Elevated Essentials',
      price: 899,
      mrp: 1149,
      badge: 'Soft Touch',
      isNew: false,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Pastel Mint',
      fabric: '100% GOTS-Certified Organic Cotton Jersey',
      care: 'Machine wash warm, gentle cycle.',
      images: [
        'assets/images/prod-nightwear.jpg',
        'assets/images/prod-boys-resort.jpg'
      ],
      description:
        'Cloud-soft breathable pajama set with tag-free neck seams, contrast piping, and an easy-pull elastic waistband.'
    },
    {
      id: 'tk-10',
      slug: 'boys-terracotta-overshirt-cargo-jogger-set',
      name: 'Terracotta Overshirt, Graphic Tee & Relaxed Cargo Jogger Set',
      gender: 'Boys',
      category: 'Bottoms',
      occasion: 'Casual',
      trend: 'Street Cool',
      price: 1599,
      mrp: 1999,
      badge: 'New Drop',
      isNew: true,
      sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Terracotta & Ivory',
      fabric: '100% Cotton Twill Overshirt & French Terry Joggers',
      care: 'Machine wash cold inside out.',
      images: [
        'assets/images/prod-boys-street.jpg',
        'assets/images/hero-street.jpg'
      ],
      description:
        'Street-inspired layered look for boys featuring a lightweight terracotta shacket, breathable graphic tee, and multi-pocket cargo joggers.'
    },
    {
      id: 'tk-11',
      slug: 'solid-cutout-ribbed-everyday-top',
      name: 'Solid Full Sleeves Asymmetric Cut-Out Detail Ribbed Top',
      gender: 'Girls',
      category: 'Tops',
      occasion: 'Casual',
      trend: 'Y2K Retro',
      price: 749,
      mrp: 999,
      badge: 'Under ₹999',
      isNew: false,
      sizes: ['5-6Y', '7-8Y', '9-10Y', '11-12Y'],
      color: 'Lavender Haze',
      fabric: '96% Modal Cotton, 4% Spandex',
      care: 'Cold machine wash.',
      images: [
        'assets/images/prod-y2k-top.jpg',
        'assets/images/prod-jumpsuit.jpg'
      ],
      description:
        'An elevated everyday staple crafted from ultra-soft modal rib with a neat shoulder cut-out detail that pairs effortlessly with denim or skorts.'
    },
    {
      id: 'tk-12',
      slug: 'coral-ruffle-tier-celebration-dress',
      name: 'Coral Ruffle Tier Organza & Cotton Celebration Dress',
      gender: 'Girls',
      category: 'Dresses',
      occasion: 'Birthday',
      trend: 'Sparkle n Shine',
      price: 1649,
      mrp: 2099,
      badge: 'Party Edit',
      isNew: true,
      sizes: ['2-3Y', '3-4Y', '5-6Y', '7-8Y', '9-10Y'],
      color: 'Coral Blush',
      fabric: 'Sheer Soft Organza Overlay with 100% Cotton Mulmul Lining',
      care: 'Gentle cold hand wash.',
      images: [
        'assets/images/hero-party.jpg',
        'assets/images/prod-rose-dress.jpg'
      ],
      description:
        'Made for cake-cutting moments, lined completely in breathable cotton mulmul so kids stay itch-free while shining bright.'
    }
  ];

  const SITE_META = {
    brand: 'TAFFYKIDS',
    legalName: 'Hundredclothes Private Limited',
    tagline: 'You Are Special',
    supportEmail: 'support@thetaffy.in',
    supportPhone: '+91 9324153848',
    supportHours: 'Mon - Sat, 10:00 AM - 7:00 PM IST',
    address: 'K-6, Ansa Industrial Estate, Saki Vihar Road, Saki Naka, Andheri East, Mumbai - 400072, India',
    freeShippingThreshold: 999,
    promoCodes: {
      TAFFY10: { discountPercent: 10, label: '10% Welcome Discount' },
      SHARKTANK: { discountPercent: 15, label: '15% Shark Tank Celebration' }
    }
  };

  global.TaffyData = {
    AGE_GROUPS: AGE_GROUPS,
    CATEGORIES: CATEGORIES,
    TRENDS: TRENDS,
    PRODUCTS: PRODUCTS,
    SITE_META: SITE_META
  };
})(window);
