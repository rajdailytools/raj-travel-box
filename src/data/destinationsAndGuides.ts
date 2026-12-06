export const HERO_IMAGES = {
  coastline: {
    src: '/src/assets/images/hero_tropical_coastline_1796550025810.jpg',
    alt: 'Aerial view of a sunlit tropical coastline with crystal clear turquoise ocean water and green coastal mountains',
    label: 'Coastal Routes',
    caption: 'Tropical Coastlines & Island Escapes',
  },
  europeanCity: {
    src: '/src/assets/images/hero_european_skyline_1796550024759.jpg',
    alt: 'Historic European riverside city skyline at golden hour with stone bridges, terracotta roofs, and travellers walking',
    label: 'World Exploration',
    caption: 'European Heritage & Cultural Capitals',
  },
  planningWorkspace: {
    src: '/src/assets/images/hero_travel_planning_1796550025069.jpg',
    alt: 'Organized travel planning workspace featuring an open carry-on suitcase, passport, boarding pass, camera, and folded world map',
    label: 'Smart Planning',
    caption: 'Precision Trip Calculators & Checklists',
  },
};

export interface FeaturedDestination {
  id: string;
  city: string;
  country: string;
  countryCode: string;
  continent: 'Asia' | 'Europe' | 'North America' | 'Oceania' | 'Africa' | 'South America';
  iata: string;
  lat: number;
  lng: number;
  image?: string;
  imageAlt: string;
  bestSeason: string;
  currency: string;
  language: string;
  timezone: string;
  dailyMidBudgetUsd: number;
  summary: string;
  highlights: string[];
  accentGradient: string;
}

export const FEATURED_DESTINATIONS: FeaturedDestination[] = [
  {
    id: 'kyoto-japan',
    city: 'Kyoto',
    country: 'Japan',
    countryCode: 'JP',
    continent: 'Asia',
    iata: 'KIX',
    lat: 35.0116,
    lng: 135.7681,
    image: '/src/assets/images/dest_kyoto_japan_1796550025521.jpg',
    imageAlt: 'Wooden pagoda framed by spring cherry blossoms along a traditional stone street in Kyoto, Japan',
    bestSeason: 'March – May & October – November',
    currency: 'JPY (¥)',
    language: 'Japanese',
    timezone: 'Asia/Tokyo (UTC+9)',
    dailyMidBudgetUsd: 170,
    summary: 'Historic wooden temples, cedar mountain trails, and rail links across Japan’s cultural heartland.',
    highlights: ['Higashiyama & Gion', 'Fushimi Inari', 'Arashiyama Bamboo Grove'],
    accentGradient: 'from-[#0B7285] to-[#14A3A8]',
  },
  {
    id: 'interlaken-switzerland',
    city: 'Swiss Alps & Lake Brienz',
    country: 'Switzerland',
    countryCode: 'CH',
    continent: 'Europe',
    iata: 'ZRH',
    lat: 46.6863,
    lng: 7.8632,
    image: '/src/assets/images/dest_swiss_alps_1796550026643.jpg',
    imageAlt: 'Turquoise glacial alpine lake reflecting snow-capped Swiss Alps peaks and timber chalets',
    bestSeason: 'June – September & December – February',
    currency: 'CHF',
    language: 'German, French, Italian',
    timezone: 'Europe/Zurich (UTC+1/+2)',
    dailyMidBudgetUsd: 295,
    summary: 'Scenic alpine railways, turquoise glacial lakes, and high-altitude passes across the Bernese Oberland.',
    highlights: ['Lake Brienz Cruise', 'Lauterbrunnen Valley', 'Jungfrau Rail Network'],
    accentGradient: 'from-[#0B7285] to-[#29C2C6]',
  },
  {
    id: 'santorini-greece',
    city: 'Santorini',
    country: 'Greece',
    countryCode: 'GR',
    continent: 'Europe',
    iata: 'JTR',
    lat: 36.3932,
    lng: 25.4615,
    image: '/src/assets/images/dest_santorini_greece_1796550026482.jpg',
    imageAlt: 'Whitewashed Cycladic cliffside buildings and cobalt blue domes overlooking the Aegean Sea in Santorini, Greece',
    bestSeason: 'May – June & September – October',
    currency: 'EUR (€)',
    language: 'Greek',
    timezone: 'Europe/Athens (UTC+2/+3)',
    dailyMidBudgetUsd: 225,
    summary: 'Volcanic caldera footpaths, Cycladic architecture, and Aegean ferry routes with mild shoulder-season skies.',
    highlights: ['Oia to Fira Trail', 'Akrotiri Ruins', 'Caldera Sailing'],
    accentGradient: 'from-[#0B7285] to-[#F28C45]',
  },
  {
    id: 'prague-czechia',
    city: 'Prague',
    country: 'Czechia',
    countryCode: 'CZ',
    continent: 'Europe',
    iata: 'PRG',
    lat: 50.0755,
    lng: 14.4378,
    image: '/src/assets/images/hero_european_skyline_1796550024759.jpg',
    imageAlt: 'Historic European riverside city skyline and stone bridge at golden hour',
    bestSeason: 'May – June & September – October',
    currency: 'CZK (Kč)',
    language: 'Czech',
    timezone: 'Europe/Prague (UTC+1/+2)',
    dailyMidBudgetUsd: 145,
    summary: 'Walkable Central European architecture, medieval bridges, and strong value compared with Western European capitals.',
    highlights: ['Charles Bridge', 'Old Town Square', 'Vltava Riverfront'],
    accentGradient: 'from-[#172C3A] to-[#0B7285]',
  },
  {
    id: 'bali-indonesia',
    city: 'Bali & Coastlines',
    country: 'Indonesia',
    countryCode: 'ID',
    continent: 'Asia',
    iata: 'DPS',
    lat: -8.4095,
    lng: 115.1889,
    image: '/src/assets/images/hero_tropical_coastline_1796550025810.jpg',
    imageAlt: 'Aerial coastline view with turquoise lagoon, white beach cove, and emerald mountains',
    bestSeason: 'May – September (Dry Season)',
    currency: 'IDR (Rp)',
    language: 'Indonesian',
    timezone: 'Asia/Makassar (UTC+8)',
    dailyMidBudgetUsd: 105,
    summary: 'Dry-season coastal reefs, volcanic highland rice terraces, and flexible stays for families and remote travellers.',
    highlights: ['Ubud Terraces', 'Uluwatu Cliffs', 'Nusa Islands'],
    accentGradient: 'from-[#14A3A8] to-[#0B7285]',
  },
  {
    id: 'singapore-city',
    city: 'Singapore',
    country: 'Singapore',
    countryCode: 'SG',
    continent: 'Asia',
    iata: 'SIN',
    lat: 1.3521,
    lng: 103.8198,
    imageAlt: 'Singapore city-state architectural transit hub graphic',
    bestSeason: 'February – April & July – August',
    currency: 'SGD (S$)',
    language: 'English, Malay, Mandarin, Tamil',
    timezone: 'Asia/Singapore (UTC+8)',
    dailyMidBudgetUsd: 175,
    summary: 'Major Asia-Pacific aviation hub combining tropical botanical gardens, hawker food culture, and efficient transit.',
    highlights: ['Gardens by the Bay', 'Hawker Centres', 'Changi Transit Hub'],
    accentGradient: 'from-[#0B7285] to-[#132B39]',
  },
];

export interface TravelGuide {
  slug: string;
  title: string;
  category: string;
  readMinutes: number;
  publishedDate: string;
  excerpt: string;
  relatedToolSlug: string;
  relatedToolName: string;
  sections: { heading: string; body: string }[];
}

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    slug: 'realistic-international-trip-budget-2026',
    title: 'How to Build a Realistic International Trip Budget Without Hidden Surprises',
    category: 'Budgeting',
    readMinutes: 6,
    publishedDate: 'November 2026',
    excerpt: 'Break down flights, lodging taxes, FX conversion spreads, local transit, and a 12% contingency buffer before booking.',
    relatedToolSlug: 'travel-budget-calculator',
    relatedToolName: 'Travel Budget Calculator',
    sections: [
      {
        heading: 'Start with Fixed vs. Daily Variable Costs',
        body: 'Separate upfront fixed bookings (return flights, visa fees, travel insurance, rail passes) from daily variable spending (lodging, meals, urban transit, museum entries). Multiplying daily averages by trip nights prevents underestimating longer itineraries.',
      },
      {
        heading: 'Account for Currency Spreads and Local Taxes',
        body: 'Many travellers budget using mid-market exchange rates but spend 2–5% more through airport kiosks or dynamic currency conversion (DCC). Always pay in local currency on card terminals and add city occupancy taxes (often €2–€8 per person per night in Europe).',
      },
      {
        heading: 'Maintain a 10–15% Contingency Buffer',
        body: 'Weather delays, baggage overages, or last-minute train changes happen on real trips. Setting aside a dedicated contingency line keeps your core itinerary comfortable without financial stress.',
      },
    ],
  },
  {
    slug: 'passport-validity-six-month-rule-explained',
    title: 'The Six-Month Passport Validity Rule and Schengen 90/180 Calculations Explained',
    category: 'Documents & Visas',
    readMinutes: 5,
    publishedDate: 'November 2026',
    excerpt: 'Understand why airlines deny boarding for passports expiring within 6 months and how rolling 180-day stay windows work.',
    relatedToolSlug: 'passport-validity-calculator',
    relatedToolName: 'Passport Validity Calculator',
    sections: [
      {
        heading: 'Why 6 Months Matters at Check-In',
        body: 'Most Asian, Middle Eastern, and several African and South American destinations require your passport to remain valid for at least 6 months beyond your arrival or planned departure date. Airlines enforce these rules automatically at check-in using TIMATIC databases.',
      },
      {
        heading: 'Schengen 3-Month and 10-Year Issue Rules',
        body: 'For the Schengen Area, non-EU passports must be valid for at least 3 months after your intended exit date AND have been issued within the past 10 years on the day you enter.',
      },
      {
        heading: 'Always Verify With Official Portals',
        body: 'Entry regulations change frequently with electronic travel authorizations (such as UK ETA, NZeTA, ESTA, and ETIAS). Always cross-check your nationality on the destination government’s official immigration website prior to departure.',
      },
    ],
  },
  {
    slug: 'minimize-jet-lag-across-time-zones',
    title: 'Science-Backed Strategies to Adjust Faster Across 6+ Time Zones',
    category: 'Health & Flights',
    readMinutes: 4,
    publishedDate: 'October 2026',
    excerpt: 'Use circadian light exposure timing, eastward vs. westward adjustment math, and hydration schedules to cut recovery time.',
    relatedToolSlug: 'jet-lag-calculator',
    relatedToolName: 'Jet Lag Calculator',
    sections: [
      {
        heading: 'Why Flying East Feels Harder Than Flying West',
        body: 'The human circadian rhythm naturally runs slightly longer than 24 hours. Delaying your sleep (westward travel) aligns more easily with your internal clock, averaging roughly 1 day of recovery per 1.5 time zones, whereas advancing your clock (eastward travel) typically takes about 1 day per time zone.',
      },
      {
        heading: 'Anchor With Morning Daylight and Meal Timing',
        body: 'Natural outdoor sunlight is the strongest circadian signal. Seek bright morning light after eastward flights and late-afternoon light after westward flights, and shift your meal schedule to destination local time as soon as you board.',
      },
    ],
  },
  {
    slug: 'carry-on-sizing-and-weight-limits-guide',
    title: 'International Cabin Baggage Dimensions, Linear Inches, and Weight Rules',
    category: 'Packing & Luggage',
    readMinutes: 5,
    publishedDate: 'October 2026',
    excerpt: 'Avoid gate-check fees by checking IATA 55 × 40 × 20 cm cabin geometry, linear dimensions, and strict 7 kg vs. 10 kg limits.',
    relatedToolSlug: 'suitcase-size-calculator',
    relatedToolName: 'Suitcase Size Calculator',
    sections: [
      {
        heading: 'Measure Wheels and Handles Together',
        body: 'Airlines measure total exterior dimensions including spinner wheels and recessed handles. Many European and Asian full-service carriers accept 55 × 40 × 23 cm (up to 115–118 linear cm), while regional low-cost carriers frequently restrict under-seat bags to 40 × 30 × 20 cm.',
      },
      {
        heading: 'Watch Weight Caps on Asia-Pacific & Middle East Routes',
        body: 'While North American carriers rarely weigh carry-on rollers, carriers in Asia, Australia, and the Middle East commonly enforce strict 7 kg (15.4 lb) cabin limits. Choosing a 2.1 kg polycarbonate shell instead of a 3.6 kg hard case gives you 1.5 kg more usable packing capacity.',
      },
    ],
  },
];
