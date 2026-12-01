/**
 * Divine Coffee Emporium — Central Content Configuration
 * -------------------------------------------------------------------
 * All client-editable text, contact details, hours, menu items,
 * coffee beans, and image paths live in this single file.
 *
 * Lines marked "// SAMPLE - replace" contain tasteful placeholder
 * data until the client provides final copy, pricing, or photography.
 */

export const SITE_CONFIG = {
  // VERIFIED BUSINESS FACTS (do not alter)
  name: 'Divine Coffee Emporium',
  shortName: 'Divine',
  address: '2nd Floor, Dt Mega Mall, 232, DLF Phase 1, Gurugram, Haryana 122002, India',
  addressShort: '2nd Floor, Dt Mega Mall, 232, DLF Phase 1, Gurugram, Haryana 122002',
  locality: 'DLF Phase 1, Gurugram',
  businessTypes: ['Coffee Store', 'Roastery', 'Café', 'Wholesale'],
  coordinates: {
    lat: 28.4754,
    lng: 77.0933,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Divine+Coffee+Emporium+2nd+Floor+Dt+Mega+Mall+232+DLF+Phase+1+Gurugram+Haryana+122002+India',

  // CLIENT-PROVIDED PLACEHOLDERS
  contact: {
    phone: '', // [CLIENT TO PROVIDE] e.g. "+91 98100 00000"
    phoneDisplay: '[CLIENT TO PROVIDE]', // Replace with formatted phone once provided
    whatsappNumber: '', // [CLIENT TO PROVIDE] digits with country code, e.g. "919810000000"
    email: '', // [CLIENT TO PROVIDE] e.g. "hello@divinecoffeeemporium.com"
    emailDisplay: '[CLIENT TO PROVIDE]',
    wholesaleEndpoint: '', // [CLIENT TO PROVIDE] optional POST webhook URL; falls back to WhatsApp / local confirmation
  },

  // Opening hours: set `configured: true` and fill 24h times once client provides hours
  // When configured is false, the Open Now / Closed badge stays hidden automatically.
  hours: {
    configured: false, // [CLIENT TO PROVIDE] change to true once real hours are entered
    displayLabel: '[CLIENT TO PROVIDE]', // e.g. "Daily, 9:00 AM – 10:00 PM"
    timezone: 'Asia/Kolkata',
    // 0 = Sunday ... 6 = Saturday. Format: { open: "09:00", close: "22:00" } or null if closed
    schedule: {
      0: null,
      1: null,
      2: null,
      3: null,
      4: null,
      5: null,
      6: null,
    },
  },

  socials: {
    instagram: '', // [CLIENT TO PROVIDE] full URL
    facebook: '', // [CLIENT TO PROVIDE] full URL
  },

  // Logo: leave null to render the bespoke serif wordmark
  logoUrl: null, // [CLIENT TO PROVIDE]

  // Optional real stats — leave array empty [] to keep counters hidden (no invented numbers)
  stats: [], // [CLIENT TO PROVIDE] e.g. [{ value: 12, suffix: '+', label: 'Single-Origin Lots' }]

  // Optional real testimonials — leave array empty [] to skip section completely (no fake reviews)
  testimonials: [], // [CLIENT TO PROVIDE]
};

export const IMAGES = {
  // SAMPLE - replace with client shop & roastery photography
  hero: {
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1920&q=82&fm=webp',
    alt: 'Freshly pulled espresso with rich crema in warm café lighting',
  },
  emporiumPrimary: {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80&fm=webp',
    alt: 'Warm sunlit interior of an artisanal coffee house',
  },
  emporiumSecondary: {
    src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80&fm=webp',
    alt: 'Close-up of freshly roasted whole coffee beans',
  },
  fourWays: {
    cafe: {
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Sit-in coffee shop counter with warm brass and timber accents',
    },
    store: {
      src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Whole roasted coffee beans and artisanal brewing equipment on display',
    },
    roastery: {
      src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Small-batch coffee roasting and freshly roasted beans',
    },
    wholesale: {
      src: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Burlap coffee sacks and bulk roasted beans prepared for wholesale',
    },
  },
  beanToCup: {
    source: {
      src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Carefully sourced specialty coffee beans and harvest selection',
    },
    roast: {
      src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Freshly roasted whole coffee beans developing caramelized oils',
    },
    grind: {
      src: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Precision-ground coffee prepared for extraction',
    },
    brew: {
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80&fm=webp',
      alt: 'Handcrafted pour-over and espresso service at the brew bar',
    },
  },
  gallery: [
    {
      id: 'gal-1',
      src: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Rich espresso extraction pouring into a warmed ceramic cup',
      caption: 'Morning Extraction',
      aspect: 'tall',
    },
    {
      id: 'gal-2',
      src: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Silky microfoam rosetta latte art served in stoneware',
      caption: 'Microfoam Craft',
      aspect: 'square',
    },
    {
      id: 'gal-3',
      src: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Barista hands preparing a hand-poured specialty brew',
      caption: 'At the Brew Bar',
      aspect: 'wide',
    },
    {
      id: 'gal-4',
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Handcrafted specialty coffee served in ceramic stoneware',
      caption: 'Single-Origin Pour',
      aspect: 'tall',
    },
    {
      id: 'gal-5',
      src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Warm golden light across wooden tables in the café',
      caption: 'The Emporium Room',
      aspect: 'wide',
    },
    {
      id: 'gal-6',
      src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Freshly roasted whole coffee beans cooling in small batches',
      caption: 'Freshly Roasted Lots',
      aspect: 'square',
    },
    {
      id: 'gal-7',
      src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Chilled cold brew over crystal ice with cream swirl',
      caption: 'Slow-Steeped Cold Brew',
      aspect: 'tall',
    },
    {
      id: 'gal-8',
      src: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Roastery cupping and tasting preparation',
      caption: 'Roastery Table',
      aspect: 'square',
    },
    {
      id: 'gal-9',
      src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80&fm=webp',
      alt: 'Artisanal baked pastries paired with morning espresso',
      caption: 'Café Pairings',
      aspect: 'wide',
    },
  ],
};

export const HERO_CONTENT = {
  // SAMPLE - replace with client tagline if they have one
  eyebrow: 'DLF Phase 1 · Gurugram',
  headlineLines: ['Roasted with devotion.', 'Served with soul.'],
  subtext: 'Coffee store, roastery and café in the heart of DLF Phase 1, Gurugram.',
  primaryCta: { label: 'Explore Menu', href: '#menu' },
  secondaryCta: { label: 'Visit the Emporium', href: '#visit' },
};

export const EMPORIUM_STORY = {
  sectionNumber: '01',
  kicker: 'The Emporium',
  // SAMPLE - replace with client story
  statement:
    'An old-world sanctuary for unhurried coffee — where green beans are roasted in small batches, poured with quiet precision, and shared by the cup or by the kilo.',
  // SAMPLE - replace with client story paragraph
  paragraph:
    'Tucked on the second floor of Dt Mega Mall in DLF Phase 1, Divine Coffee Emporium brings together four crafts under one roof: a working roastery, a sunlit neighbourhood café, a curated bean and brewing store, and a dedicated wholesale partner for kitchens and offices across NCR. Every roast is profiled for clarity and warmth, honouring the slow ritual of great coffee.',
  scriptNote: 'Small-batch roastery & coffee house',
};

export const MARQUEE_ITEMS = [
  'Freshly roasted',
  'Specialty coffee',
  'Wholesale supply',
  'DLF Phase 1, Gurugram',
];

export const FOUR_WAYS = [
  {
    number: '01',
    key: 'cafe',
    title: 'Coffee Shop',
    subtitle: 'Sit-In Café',
    // SAMPLE - replace
    description:
      'Settle into warm timber seating for dialled-in espresso, velvety flat whites, slow pour-overs, and unhurried conversation in the heart of DLF Phase 1.',
    ctaLabel: 'See the Café Menu',
    ctaHref: '#menu',
    image: IMAGES.fourWays.cafe,
  },
  {
    number: '02',
    key: 'store',
    title: 'Coffee Store',
    subtitle: 'Beans & Brewing Gear',
    // SAMPLE - replace
    description:
      'Take the emporium home. Browse freshly bagged whole beans, custom-ground packs for your home brewer, and thoughtfully chosen manual brewing tools.',
    ctaLabel: 'Browse Our Roasts',
    ctaHref: '#shop-beans',
    image: IMAGES.fourWays.store,
  },
  {
    number: '03',
    key: 'roastery',
    title: 'Roastery',
    subtitle: 'Roasted In-House',
    // SAMPLE - replace
    description:
      'Every lot is roasted in disciplined small batches to bring out natural sweetness, clean aromatics, and balanced body—never scorched, never stale.',
    ctaLabel: 'From Bean to Cup',
    ctaHref: '#roastery',
    image: IMAGES.fourWays.roastery,
  },
  {
    number: '04',
    key: 'wholesale',
    title: 'Wholesale',
    subtitle: 'Cafés, Offices & Hospitality',
    // SAMPLE - replace
    description:
      'Consistent, freshly roasted house blends and single origins supplied on schedule to restaurants, boutique cafés, studios, and corporate lounges.',
    ctaLabel: 'Wholesale Enquiry',
    ctaHref: '#wholesale',
    image: IMAGES.fourWays.wholesale,
  },
];

// SAMPLE - replace all menu items and prices with client's actual café menu
export const MENU_DATA = {
  sectionNumber: '03',
  kicker: 'The Café Ledger',
  heading: 'Poured to order, never rushed.',
  note: 'Sample menu shown — final offerings & pricing to be updated with the Emporium’s seasonal ledger.',
  categories: [
    {
      id: 'hot-coffee',
      label: 'Hot Coffee',
      items: [
        {
          name: 'House Espresso', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace with actual price e.g. "₹180"
          note: 'Double ristretto pulled from our signature house roast.',
          image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Cortado', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Equal parts rich espresso and silky warm milk in fluted glass.',
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Artisan Cappuccino', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Velvety microfoam folded over a sweet, chocolate-forward shot.',
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Flat White', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Fine textured milk with a bold, lingering espresso finish.',
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Emporium Spiced Mocha', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Single-origin dark cocoa melted into fresh espresso and steamed milk.',
          image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Cinnamon Honey Latte', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Wildflower honey and warm Ceylon cinnamon infused with house espresso.',
          image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
      ],
    },
    {
      id: 'cold-coffee',
      label: 'Cold Coffee',
      items: [
        {
          name: '18-Hour Cold Brew', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Slow-steeped coarse grounds served crisp over clear ice.',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Iced Americano', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Bright double espresso poured over chilled spring water and ice.',
          image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Espresso Tonic', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Botanical tonic water crowned with freshly pulled espresso and orange zest.',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Iced Caramel Latte', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'House-simmered burnt caramel swirled with chilled milk and espresso.',
          image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Vietnamese Style Iced Coffee', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Bold dark roast dripped slowly over sweet condensed milk and ice.',
          image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Classic Emporium Frappé', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Chilled espresso blended smooth to a light velvety froth.',
          image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
      ],
    },
    {
      id: 'brews',
      label: 'Brews',
      items: [
        {
          name: 'V60 Pour-Over', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Hand-poured seasonal single origin highlighting floral and fruit clarity.',
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Chemex Carafe (For Two)', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Paper-filtered, tea-like sweetness designed for slow table sharing.',
          image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'French Press', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Full-immersion brew with rich natural oils and rounded body.',
          image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'AeroPress Signature', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Clean, concentrated extraction tailored to your chosen roast.',
          image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
      ],
    },
    {
      id: 'bites',
      label: 'Bites',
      items: [
        {
          name: 'Butter Croissant', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Flaky, laminated pastry warmed gently to pair with morning espresso.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Almond Biscotti', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Twice-baked crisp toasted almond cookies made for dipping.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Dark Chocolate Espresso Brownie', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Fudgy dark couverture chocolate finished with flaky sea salt.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
        {
          name: 'Sourdough Toast & Herbed Butter', // SAMPLE - replace
          price: 'Ask at bar', // SAMPLE - replace
          note: 'Thick-cut country sourdough toasted golden on the griddle.',
          image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=75&fm=webp',
        },
      ],
    },
  ],
};

export const BEAN_TO_CUP_STEPS = [
  {
    number: '01',
    title: 'Source',
    subtitle: 'Estate Selection',
    // SAMPLE - replace
    description:
      'We begin with thoughtfully harvested Arabica and fine Robusta lots, cupped for clean sweetness, elevation character, and traceability from estate to roastery.',
    detail: 'Green bean grading & moisture calibration',
    image: IMAGES.beanToCup.source,
  },
  {
    number: '02',
    title: 'Roast',
    subtitle: 'Small-Batch Drum Craft',
    // SAMPLE - replace
    description:
      'Each batch is roasted with controlled airflow and heat curves—coaxing caramelised sugars and delicate aromatics while preserving origin integrity.',
    detail: 'Profiled in small batches for peak freshness',
    image: IMAGES.beanToCup.roast,
  },
  {
    number: '03',
    title: 'Grind',
    subtitle: 'Dialled to the Method',
    // SAMPLE - replace
    description:
      'Uniform particle size is the quiet secret behind sweetness. Whether espresso-fine or coarse for cold steep, every dose is ground moments before brewing.',
    detail: 'Precision burr calibration on demand',
    image: IMAGES.beanToCup.grind,
  },
  {
    number: '04',
    title: 'Brew',
    subtitle: 'Water, Time & Intuition',
    // SAMPLE - replace
    description:
      'Balanced mineral water, measured ratios, and attentive barista craft come together to pour a cup that is warm, aromatic, and memorable to the last sip.',
    detail: 'Served fresh at our DLF Phase 1 bar',
    image: IMAGES.beanToCup.brew,
  },
];

// SAMPLE - replace products with client's actual bean catalogue
export const BEANS_CATALOG = [
  {
    id: 'house-emporium-blend',
    code: 'LOT 01',
    name: 'Emporium House Blend', // SAMPLE - replace
    origin: 'Indian Highland Blend', // SAMPLE - replace
    roastLevel: 'Medium', // Light | Medium | Dark
    roastScore: 55, // 0..100 for drawn dial
    tastingNotes: ['Roasted Hazelnut', 'Milk Chocolate', 'Brown Sugar'],
    recommendedFor: 'Espresso, Cappuccino & Moka Pot',
    packSizes: '250g · 500g · 1kg',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80&fm=webp',
  },
  {
    id: 'morning-estate-light',
    code: 'LOT 02',
    name: 'Highland Mist Single Origin', // SAMPLE - replace
    origin: 'Washed Arabica', // SAMPLE - replace
    roastLevel: 'Light',
    roastScore: 24,
    tastingNotes: ['Orange Blossom', 'Honeyed Apricot', 'Crisp Tea Finish'],
    recommendedFor: 'V60 Pour-Over, Chemex & AeroPress',
    packSizes: '250g · 500g',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80&fm=webp',
  },
  {
    id: 'velvet-nocturne-dark',
    code: 'LOT 03',
    name: 'Velvet Nocturne Roast', // SAMPLE - replace
    origin: 'Estate Dark Roast', // SAMPLE - replace
    roastLevel: 'Dark',
    roastScore: 84,
    tastingNotes: ['Bittersweet Cocoa', 'Toasted Cedar', 'Molasses'],
    recommendedFor: 'French Press, Milk Coffee & Cold Brew',
    packSizes: '250g · 500g · 1kg',
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=900&q=80&fm=webp',
  },
  {
    id: 'monsoon-reserve',
    code: 'LOT 04',
    name: 'Spiced Estate Reserve', // SAMPLE - replace
    origin: 'Natural Process Lot', // SAMPLE - replace
    roastLevel: 'Medium',
    roastScore: 62,
    tastingNotes: ['Warm Cardamom', 'Dark Berry', 'Caramelized Fig'],
    recommendedFor: 'Espresso, AeroPress & Filter',
    packSizes: '250g · 500g',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80&fm=webp',
  },
];

export const WHOLESALE_CONTENT = {
  sectionNumber: '06',
  kicker: 'Wholesale & B2B Supply',
  heading: 'Coffee for your café, office or restaurant.',
  // SAMPLE - replace
  description:
    'Partner directly with our Gurugram roastery for freshly roasted beans, tailored flavour profiles, and dependable recurring deliveries across Delhi NCR.',
  benefits: [
    {
      key: 'fresh',
      title: 'Fresh Roasted Batches',
      text: 'Roasted to order in small batches so your bar always pours at peak aroma and crema.',
    },
    {
      key: 'custom',
      title: 'Custom Blends',
      text: 'Collaborate with our roasters to dial in a signature house profile for your menu.',
    },
    {
      key: 'pricing',
      title: 'Bulk Pricing',
      text: 'Transparent wholesale tiers built for independent cafés, offices, and hospitality groups.',
    },
    {
      key: 'supply',
      title: 'Reliable Supply',
      text: 'Scheduled dispatches from our DLF Phase 1 roastery so you never run short during service.',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Roastery', href: '#roastery' },
  { label: 'Wholesale', href: '#wholesale' },
  { label: 'Visit', href: '#visit' },
];
