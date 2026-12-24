export type GuideGroup =
  | 'Trip Planning & Itineraries'
  | 'Budgets & Expenses'
  | 'Currency & Insurance'
  | 'Documents & Airport Logistics'
  | 'Packing & Luggage'
  | 'Group, Family & Multi-City';

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
  table?: GuideTable;
}

export interface EducationalGuide {
  slug: string;
  number: number;
  title: string;
  group: GuideGroup;
  readMinutes: number;
  updatedDate: string;
  excerpt: string;
  note: string;
  relatedToolSlugs: string[];
  sections: GuideSection[];
}

export const GUIDE_GROUPS: GuideGroup[] = [
  'Trip Planning & Itineraries',
  'Budgets & Expenses',
  'Currency & Insurance',
  'Documents & Airport Logistics',
  'Packing & Luggage',
  'Group, Family & Multi-City',
];

export const EDUCATIONAL_GUIDES: EducationalGuide[] = [
  {
    slug: 'complete-international-travel-planning-guide',
    number: 1,
    title: 'Complete International Travel Planning Guide',
    group: 'Trip Planning & Itineraries',
    readMinutes: 8,
    updatedDate: 'December 2026',
    excerpt:
      'A step-by-step international trip planning timeline covering passport checks, budgets, bookings, health, packing, and day-before departures.',
    note: 'Timeline milestones are general planning guidance. Always verify entry requirements, airline rules, and prices with official providers.',
    relatedToolSlugs: ['itinerary-planner', 'travel-budget-calculator', 'travel-document-checklist', 'trip-countdown-calculator'],
    sections: [
      {
        heading: 'Plan Backward From Your Departure Date',
        paragraphs: [
          'Successful international trips separate long-lead administrative tasks from short-lead packing details. Starting 8–12 weeks ahead gives enough time to renew expiring passports, confirm electronic travel authorizations, and compare realistic total trip costs before prices move.',
          'Rather than booking activities immediately, lock in the core spine first: entry eligibility, round-trip transport dates, base neighborhoods, and a conservative budget ceiling.',
        ],
        table: {
          caption: 'Recommended International Planning Timeline',
          headers: ['Window', 'Primary Focus', 'Key Check'],
          rows: [
            ['8–12 weeks before', 'Passport & entry rules', 'Confirm 6-month validity rule and visa portal steps'],
            ['6–8 weeks before', 'Budget & core transport', 'Compare flight total, baggage fee, and lodging taxes'],
            ['3–4 weeks before', 'Insurance & daily itinerary', 'Map realistic travel times between sights and airports'],
            ['1 week before', 'Money & connectivity', 'Notify bank, review FX fees, save offline copies'],
            ['24–48 hours before', 'Check-in & packing', 'Weigh carry-on and checked bags against airline caps'],
          ],
        },
      },
      {
        heading: 'Essential Pre-Departure Verification',
        paragraphs: [
          'Before heading to the airport, store both digital and printed copies of critical confirmations. Offline access matters when landing without mobile data or facing long immigration lines.',
        ],
        checklist: [
          'Passport valid for your destination requirement (often 6 months beyond exit)',
          'Visa or eTA/ESTA approval printed and saved offline',
          'Return or onward ticket confirmation accessible without Wi-Fi',
          'First-night accommodation address and check-in hours noted',
          'Travel insurance policy number and 24-hour assistance contact',
          'Backup payment card stored separately from primary wallet',
        ],
      },
    ],
  },
  {
    slug: 'how-to-create-a-travel-itinerary',
    number: 2,
    title: 'How to Create a Travel Itinerary',
    group: 'Trip Planning & Itineraries',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Build balanced day-by-day travel schedules with geographic clustering, realistic transit buffers, and breathing room for spontaneous discovery.',
    note: 'Transit times vary with traffic, weather, and public transport schedules; leave buffer time between timed tickets.',
    relatedToolSlugs: ['itinerary-planner', 'travel-itinerary-generator', 'distance-between-cities', 'driving-time-calculator'],
    sections: [
      {
        heading: 'Cluster Activities by Neighborhood',
        paragraphs: [
          'The most common itinerary mistake is zigzagging across a city to hit famous spots in random order. Group nearby attractions onto the same day so you spend less time in transit and more time experiencing each area.',
          'Assign one anchor experience per morning and one optional activity per afternoon. Evening blocks work best when kept flexible for meals, sunsets, or rest after heavy walking days.',
        ],
      },
      {
        heading: 'Include Realistic Buffer Time',
        paragraphs: [
          'Add 20–30% padding on top of map travel-time estimates to cover ticket lines, station transfers, bathroom breaks, and delayed buses. On arrival and departure days, avoid booking non-refundable afternoon tours.',
        ],
        checklist: [
          'Limit major timed attractions to 2–3 per day',
          'Check weekly closing days for museums and historic sites',
          'Group arrival-day logistics separately from sightseeing',
          'Save each hotel and station pin for offline navigation',
          'Keep one flexible open half-day per week of travel',
        ],
      },
    ],
  },
  {
    slug: 'how-to-calculate-your-trip-budget',
    number: 3,
    title: 'How to Calculate Your Trip Budget',
    group: 'Budgets & Expenses',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Break any domestic or international trip into fixed bookings, daily variable costs, taxes, currency fees, and a contingency reserve.',
    note: 'All budget categories represent user-estimated planning amounts, not guaranteed market prices.',
    relatedToolSlugs: ['travel-budget-calculator', 'trip-cost-calculator', 'per-person-trip-cost', 'travel-tax-calculator'],
    sections: [
      {
        heading: 'Separate Fixed Costs from Daily Costs',
        paragraphs: [
          'Divide every expense into two buckets. Fixed costs happen once per trip regardless of small schedule tweaks: return flights, visa fees, travel insurance, and regional passes. Variable costs scale with every night or day: accommodation, meals, local transit, entrance tickets, and incidentals.',
          'The clean baseline formula is: Total Estimated Budget = Fixed Costs + (Daily Variable Cost × Trip Days) + Contingency Reserve.',
        ],
        table: {
          caption: 'Typical Trip Budget Structure',
          headers: ['Bucket', 'Examples', 'How to Estimate'],
          rows: [
            ['Fixed Transport', 'Flights, intercity trains, airport shuttle', 'Quote exact routes including luggage'],
            ['Accommodation', 'Hotels, guesthouses, short-term rentals', 'Nightly rate × nights + local city taxes'],
            ['Daily Living', 'Meals, water, local metro/bus, coffee', 'Realistic low/mid/comfort daily rate'],
            ['Activities', 'Museums, tours, parks, SIM/eSIM data', 'List paid highlights individually'],
            ['Contingency', 'Unexpected delays, tips, minor supplies', '10%–15% of subtotal'],
          ],
        },
      },
      {
        heading: 'Watch for Commonly Forgotten Expenses',
        paragraphs: [
          'Resort fees, municipal tourist taxes, baggage upgrades, foreign-transaction fees, and airport rail transfers regularly add 10–18% above headline ticket and hotel prices. Tracking these lines explicitly prevents mid-trip budget surprises.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-a-budget-friendly-international-trip',
    number: 4,
    title: 'How to Plan a Budget-Friendly International Trip',
    group: 'Budgets & Expenses',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Reduce international travel spending strategically through shoulder-season timing, transit-friendly bases, transparent fee comparisons, and smart meal habits.',
    note: 'Actual savings vary by route, travel season, exchange rates, and booking availability.',
    relatedToolSlugs: ['travel-savings-calculator', 'hotel-price-per-night-calculator', 'foreign-travel-budget', 'currency-exchange-fee'],
    sections: [
      {
        heading: 'Optimize the Big Three First',
        paragraphs: [
          'Transport, accommodation, and daily food typically account for the bulk of travel spending. Saving 15% on flights and lodging frees far more money than agonizing over small daily purchases.',
          'Traveling during shoulder seasons (the weeks just before or after peak holiday months) often balances milder weather, lighter crowds, and lower nightly lodging estimates.',
        ],
      },
      {
        heading: 'Compare Total Checkout Cost, Not Headline Price',
        paragraphs: [
          'A slightly cheaper flight with no cabin bag or a far-out hotel requiring expensive daily taxis can end up costing more than a central option. Always compare total door-to-door cost.',
        ],
        checklist: [
          'Compare carry-on and checked-bag add-ons before choosing a carrier',
          'Calculate daily transit cost from suburban vs. central hotels',
          'Check breakfast inclusion and kitchen access for longer stays',
          'Use public rail/metro airport links instead of surge-priced taxis',
          'Set a dedicated monthly savings target before booking',
        ],
      },
    ],
  },
  {
    slug: 'how-to-calculate-road-trip-fuel-costs',
    number: 5,
    title: 'How to Calculate Road Trip Fuel Costs',
    group: 'Budgets & Expenses',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Estimate petrol, diesel, or EV charging budgets accurately using vehicle efficiency, distance, fuel prices, tolls, and parking.',
    note: 'Fuel economy depends on speed, terrain, cargo weight, air conditioning, and stop-start traffic.',
    relatedToolSlugs: ['fuel-cost-calculator', 'fuel-cost-per-km', 'road-trip-cost-calculator', 'ev-trip-range-calculator'],
    sections: [
      {
        heading: 'The Core Fuel Cost Formula',
        paragraphs: [
          'In metric units: Fuel Needed (L) = Distance (km) ÷ Fuel Economy (km/L), and Fuel Cost = Fuel Needed × Price per Liter. If your car reports L/100 km, use Fuel Needed = (Distance ÷ 100) × (L/100 km).',
          'In imperial units: Fuel Needed (gal) = Distance (mi) ÷ MPG, then multiply by the local price per gallon. Always round up by 10–15% to account for detours, city traffic, and elevation climbs.',
        ],
        table: {
          caption: 'Quick Fuel Calculation Examples (Illustrative)',
          headers: ['Distance', 'Efficiency', 'Fuel Required', 'At $1.50/L (or $4.00/gal)'],
          rows: [
            ['500 km', '14 km/L', '35.7 L', '$53.57 estimate'],
            ['500 km', '8 L/100 km', '40.0 L', '$60.00 estimate'],
            ['300 mi', '30 MPG', '10.0 gal', '$40.00 estimate'],
            ['600 mi', '25 MPG', '24.0 gal', '$96.00 estimate'],
          ],
        },
      },
      {
        heading: 'Remember Tolls, Parking, and Electric Vehicles',
        paragraphs: [
          'Fuel alone rarely tells the full driving story. Include highway tolls, bridge charges, and overnight city parking. For EV road trips, replace fuel economy with kWh per 100 km and factor in public DC fast-charger rates, which differ from home electricity tariffs.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-prepare-for-your-first-international-trip',
    number: 6,
    title: 'How to Prepare for Your First International Trip',
    group: 'Trip Planning & Itineraries',
    readMinutes: 7,
    updatedDate: 'December 2026',
    excerpt:
      'A calm, practical beginner checklist covering airports, immigration questions, power plugs, mobile data, tipping customs, and jet lag.',
    note: 'Requirements and airport procedures vary by country and carrier; verify official instructions before departure.',
    relatedToolSlugs: ['travel-essentials-checklist', 'passport-expiry-checker', 'jet-lag-calculator', 'time-zone-converter'],
    sections: [
      {
        heading: 'Demystify Airports and Immigration',
        paragraphs: [
          'Arrive 3 hours early for your first international departure so check-in, security screening, and passport control feel unhurried. Keep your boarding pass, passport, and accommodation address handy for arrival immigration officers.',
          'Take a moment to verify whether your destination uses the same electrical outlet shape and voltage as home, and whether your mobile plan supports international roaming or an eSIM.',
        ],
      },
      {
        heading: 'First-Timer Preparation Checklist',
        paragraphs: [
          'Completing these simple tasks 48 hours prior prevents the most common first-trip hiccups.',
        ],
        checklist: [
          'Check passport expiry date and blank visa pages',
          'Pack a universal travel adapter if plug types differ',
          'Download offline maps and translation packs on your phone',
          'Store emergency embassy contact and hotel address offline',
          'Keep 1–2 days of essentials and medications in your carry-on',
          'Check local tipping norms and transit ticket validation rules',
        ],
      },
    ],
  },
  {
    slug: 'understanding-currency-exchange-rates',
    number: 7,
    title: 'Understanding Currency Exchange Rates',
    group: 'Currency & Insurance',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Learn the difference between mid-market reference rates, retail spreads, foreign-transaction fees, and dynamic currency conversion traps.',
    note: 'Live rates in RajTravelBox use European Central Bank daily reference rates via Frankfurter API. Actual card and cash rates include provider markups.',
    relatedToolSlugs: ['currency-converter', 'exchange-rate-calculator', 'currency-exchange-fee', 'exchange-rate-history'],
    sections: [
      {
        heading: 'Mid-Market Rate vs. What You Actually Pay',
        paragraphs: [
          'The mid-market rate is the midpoint between global buy and sell prices reported by central banks and reference feeds. Retail banks, card networks, and airport exchange counters rarely offer that exact figure; they add a spread (often 0.5% to 8% depending on provider) or a fixed commission.',
          'Always check the timestamp on any rate you see. Rates move daily on markets and remain static over weekends and holidays for ECB reference feeds.',
        ],
      },
      {
        heading: 'Avoid Dynamic Currency Conversion (DCC)',
        paragraphs: [
          'When paying by card or withdrawing cash abroad, terminals sometimes ask whether you want to be billed in your home currency or the local currency. Choosing your home currency triggers DCC, which typically applies a much worse exchange rate than your card network.',
        ],
        checklist: [
          'Always select "pay in local currency" at foreign terminals and ATMs',
          'Compare your bank’s foreign-transaction fee before departing',
          'Keep a modest amount of local cash for transit or small vendors',
          'Check both the buy/sell spread and flat fees at exchange kiosks',
        ],
      },
    ],
  },
  {
    slug: 'how-to-manage-foreign-travel-expenses',
    number: 8,
    title: 'How to Manage Foreign Travel Expenses',
    group: 'Currency & Insurance',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Track local-currency spending accurately, compare converted home-currency totals, and avoid overspending across multi-currency trips.',
    note: 'Logged expenses are stored locally in your browser when using RajTravelBox trackers; confirm actual card statements separately.',
    relatedToolSlugs: ['travel-expense-tracker', 'foreign-travel-budget', 'daily-travel-expense-calculator', 'multi-currency-converter'],
    sections: [
      {
        heading: 'Record Both Local and Home Currency',
        paragraphs: [
          'When visiting countries with larger or smaller nominal numbers (like JPY, KRW, IDR, or GBP), mental math quickly drifts. Log every purchase in the exact local currency and periodically convert the running total back into your home currency to preserve accurate budget awareness.',
        ],
      },
      {
        heading: 'Do a 2-Minute Daily Check-In',
        paragraphs: [
          'Reconciling receipts each evening takes less than two minutes and immediately highlights whether food, rideshares, or activities are pacing above plan while you still have days left to adjust.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-travel-insurance',
    number: 9,
    title: 'How to Choose Travel Insurance',
    group: 'Currency & Insurance',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Understand core policy protections — medical care, evacuation, cancellation, baggage, and deductibles — without paying for unnecessary overlap.',
    note: 'RajTravelBox is not an insurance broker or advisor. Always read full policy wording, exclusions, and limits before purchasing.',
    relatedToolSlugs: ['travel-insurance-calculator', 'travel-budget-calculator', 'travel-document-checklist'],
    sections: [
      {
        heading: 'Key Coverage Areas to Compare',
        paragraphs: [
          'Travel insurance policies vary dramatically across countries and insurers. Focus first on high-severity events that could create major out-of-pocket costs abroad: emergency medical treatment, hospitalization, and emergency medical evacuation.',
        ],
        table: {
          caption: 'Core Policy Elements to Review',
          headers: ['Coverage Area', 'What It Addresses', 'What to Check in Wording'],
          rows: [
            ['Emergency Medical', 'Illness or injury while traveling', 'Overall limit, hospital direct billing, deductibles'],
            ['Medical Evacuation', 'Transport to appropriate care or home', 'Trigger conditions and authorization rules'],
            ['Trip Cancellation', 'Non-refundable bookings cut short', 'Covered reasons (medical, weather, etc.)'],
            ['Baggage & Delay', 'Lost, stolen, or delayed luggage', 'Per-item caps and police-report deadlines'],
            ['Activities', 'Hiking, skiing, scuba, motorbikes', 'Explicit exclusions and altitude/engine caps'],
          ],
        },
      },
      {
        heading: 'Read Exclusions Before You Buy',
        paragraphs: [
          'Pre-existing medical conditions, unattended valuables, riding scooters without the required license, and alcohol-related incidents are commonly excluded unless specifically endorsed. Keep your insurer’s emergency contact number accessible offline.',
        ],
      },
    ],
  },
  {
    slug: 'international-travel-documents-checklist',
    number: 10,
    title: 'International Travel Documents Checklist',
    group: 'Documents & Airport Logistics',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Organize passports, visas, travel authorizations, proof of funds, bookings, prescriptions, and backup copies cleanly before departure.',
    note: 'Always verify exact document rules directly on the destination government’s official immigration portal.',
    relatedToolSlugs: ['travel-document-checklist', 'passport-validity-calculator', 'visa-information-finder', 'document-expiry-reminder'],
    sections: [
      {
        heading: 'Primary Travel Credentials',
        paragraphs: [
          'Carry originals in a secure, accessible pouch inside your personal item (never inside checked luggage). Keep encrypted digital copies in your phone or cloud storage, plus one printed backup set in a separate bag.',
        ],
        checklist: [
          'Passport (check issue date, expiry date, and blank pages)',
          'Printed visa / eVisa / eTA / ESTA confirmation',
          'Government ID / driver’s license + International Driving Permit if renting',
          'Flight itinerary & return/onward ticket confirmation',
          'Accommodation bookings with full street addresses',
          'Travel insurance certificate & emergency contact card',
          'Original prescriptions for essential medications',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-airport-transfers',
    number: 11,
    title: 'How to Plan Airport Transfers',
    group: 'Documents & Airport Logistics',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Compare airport rail, metro, shuttle bus, taxi, and rideshare options by total travel time, luggage friendliness, late-night safety, and price.',
    note: 'Transfer schedules and fares change; verify official airport transit pages for current operating hours.',
    relatedToolSlugs: ['public-transport-budget-calculator', 'flight-connection-calculator', 'airport-information', 'flight-layover-calculator'],
    sections: [
      {
        heading: 'Check Arrival Time Against Public Transit Hours',
        paragraphs: [
          'Express trains and metros are frequently the fastest and most predictable airport transfers during daytime hours, avoiding city traffic jams. However, red-eye landings past midnight may fall outside rail service windows, leaving official taxis, night buses, or pre-arranged shuttles as safer choices.',
        ],
      },
      {
        heading: 'Door-to-Door Transfer Comparison',
        paragraphs: [
          'Factor in terminal walk times, elevator access for heavy luggage, and exact drop-off distance from your hotel.',
        ],
        table: {
          caption: 'Airport Transfer Options at a Glance',
          headers: ['Mode', 'Best For', 'Watch Out For'],
          rows: [
            ['Airport Rail / Metro', 'Solo & light packers in daytime', 'Stairs, rush-hour crowding, overnight closures'],
            ['Express Bus / Shuttle', 'Budget travelers with 1–2 bags', 'Highway traffic and multiple hotel stops'],
            ['Official Taxi Queue', 'Late arrivals, families, heavy bags', 'Use official marked queues; confirm meter/flat zone'],
            ['Pre-Booked Transfer', 'Groups, tight schedules, unfamiliar hubs', 'Verify cancellation policy for delayed flights'],
          ],
        },
      },
    ],
  },
  {
    slug: 'how-to-pack-for-international-travel',
    number: 12,
    title: 'How to Pack for International Travel',
    group: 'Packing & Luggage',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Pack lighter and smarter using modular layers, capsule color matching, essential carry-on redundancy, and pre-trip weather checks.',
    note: 'Always double-check restricted items and liquids regulations with your departure airport security authority.',
    relatedToolSlugs: ['packing-list-generator', 'travel-clothing-planner', 'destination-weather', 'luggage-weight-converter'],
    sections: [
      {
        heading: 'Build Around Weather Layers, Not Single Outfits',
        paragraphs: [
          'Check 7–14 day forecasts and seasonal averages before packing. Instead of bulky single-purpose garments, choose versatile breathable base layers, one mid-layer, and a compact rain/wind shell that work across changing temperatures.',
        ],
      },
      {
        heading: 'Pack a Protected Personal-Item Kit',
        paragraphs: [
          'Assume checked bags could be delayed overnight. Anything irreplaceable or essential for your first 24 hours belongs inside your carry-on or personal backpack.',
        ],
        checklist: [
          'Passports, wallet, keys, and printed confirmations',
          'Medications in original labeled packaging',
          'Phone, laptop, power bank (must be in carry-on on flights)',
          'One spare change of clothes and basic toiletries',
          'Universal power adapter and charging cables',
        ],
      },
    ],
  },
  {
    slug: 'carry-on-vs-checked-baggage-explained',
    number: 13,
    title: 'Carry-On vs Checked Baggage Explained',
    group: 'Packing & Luggage',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Compare cabin linear dimensions, strict 7 kg vs 10 kg caps, liquid restrictions, lithium battery rules, and gate-check fee risks.',
    note: 'Baggage allowances vary significantly by airline, fare class, and route. Always check your specific ticket allowance.',
    relatedToolSlugs: ['suitcase-size-calculator', 'flight-baggage-calculator', 'baggage-weight-calculator', 'luggage-volume-calculator'],
    sections: [
      {
        heading: 'Measure Total Exterior Dimensions',
        paragraphs: [
          'Airlines count wheels, feet, handles, and bulging outer pockets when sizing bags in airport sizers. Common full-service cabin dimensions hover around 55 × 40 × 20–23 cm (up to 115–118 linear cm), while low-cost carriers often restrict personal items much more tightly.',
        ],
        table: {
          caption: 'Carry-On vs. Checked Bag Comparison',
          headers: ['Factor', 'Carry-On Cabin Bag', 'Checked Hold Bag'],
          rows: [
            ['Typical Weight Cap', '7–10 kg (varies heavily by carrier)', '20–32 kg depending on fare class'],
            ['Airport Speed', 'Skip bag drop & carousel wait', 'Extra check-in & claim time'],
            ['Liquids Rule', 'Strict small-container limits (e.g., 100 ml)', 'Full-size toiletries generally permitted'],
            ['Batteries & Valuables', 'Required in cabin (power banks, laptops)', 'Not permitted / discouraged in hold'],
          ],
        },
      },
      {
        heading: 'Account for Empty Suitcase Weight',
        paragraphs: [
          'A heavy 3.8 kg hard-shell roller consumes more than half of a strict 7 kg cabin allowance before you pack a single shirt. Weigh your packed bag at home with a luggage scale before leaving.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-a-family-vacation',
    number: 14,
    title: 'How to Plan a Family Vacation',
    group: 'Group, Family & Multi-City',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Balance pace, accommodation space, kid-friendly schedules, medical prep, and shared luggage packing for stress-free family travel.',
    note: 'Check airline child/infant baggage rules, stroller policies, and entry consent documents for minors when traveling internationally.',
    relatedToolSlugs: ['family-packing-list', 'travel-consent-checklist', 'room-sharing-cost-calculator', 'hotel-stay-budget-calculator'],
    sections: [
      {
        heading: 'Prioritize Fewer Base Moves and Central Space',
        paragraphs: [
          'Packing up a family every two nights quickly drains energy. Favor fewer hotel changes, laundry access, and nearby parks or casual dining. One main morning outing followed by pool/rest time keeps everyone happier than marathon sightseeing.',
        ],
      },
      {
        heading: 'Special Documents When Traveling With Minors',
        paragraphs: [
          'When traveling internationally with children — especially if only one parent or a relative is accompanying — immigration officers may request birth certificates or notarized travel consent letters depending on the destination.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-plan-a-group-trip',
    number: 15,
    title: 'How to Plan a Group Trip',
    group: 'Group, Family & Multi-City',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Align budgets early, streamline room sharing math, split shared expenses fairly, and avoid friction on friend or family group trips.',
    note: 'Confirm cancellation policies individually before putting large shared group bookings on a single card.',
    relatedToolSlugs: ['group-trip-planner', 'group-travel-cost-splitter', 'room-sharing-cost-calculator', 'travel-budget-splitter'],
    sections: [
      {
        heading: 'Agree on Budget Ranges Before Picking Dates',
        paragraphs: [
          'Before voting on destinations, gather each traveler’s comfortable total budget and preferred accommodation style. Clear expectations upfront prevent awkwardness over dining choices, rides, and hotel upgrades later.',
        ],
        checklist: [
          'Confirm a single shared budget ceiling and travel dates',
          'Decide how shared rooms, villas, and transport will be split',
          'Separate optional splurge activities from core group plans',
          'Track shared receipts daily so end-of-trip settlement stays simple',
          'Allow solo or small-pair downtime during multi-day trips',
        ],
      },
    ],
  },
  {
    slug: 'how-to-organize-a-multi-city-trip',
    number: 16,
    title: 'How to Organize a Multi-City Trip',
    group: 'Group, Family & Multi-City',
    readMinutes: 6,
    updatedDate: 'December 2026',
    excerpt:
      'Sequence cities in a logical loop, evaluate open-jaw flights vs backtracking, manage luggage transfers, and budget realistic transit days.',
    note: 'Always treat a city-change day as half a sightseeing day at best once checkout, transit, and check-in are counted.',
    relatedToolSlugs: ['distance-between-cities', 'flight-distance-calculator', 'route-cost-calculator', 'itinerary-planner'],
    sections: [
      {
        heading: 'Compare Open-Jaw Flights Against Backtracking',
        paragraphs: [
          'Flying into City A and departing from City B (an open-jaw ticket) often saves both money and a wasted return day compared with doubling back to your starting airport purely to catch a round-trip flight.',
        ],
      },
      {
        heading: 'Count True Transfer Time Door-to-Door',
        paragraphs: [
          'A 75-minute short-haul flight actually consumes 4–5 hours door-to-door once you include airport travel, security, boarding, and baggage claim. On corridors under 500–600 km, intercity rail frequently matches or beats flying in total time and comfort.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-compare-travel-transportation-costs',
    number: 17,
    title: 'How to Compare Travel Transportation Costs',
    group: 'Budgets & Expenses',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Compare flying, rail, intercity bus, and driving fairly using true door-to-door totals, luggage add-ons, parking, and group occupancy.',
    note: 'Exact fares vary by date and booking window; enter current quotes into calculators for accurate comparisons.',
    relatedToolSlugs: ['public-transport-budget-calculator', 'route-cost-calculator', 'fuel-cost-calculator', 'flight-carbon-calculator'],
    sections: [
      {
        heading: 'Use Total Door-to-Door Cost Per Traveler',
        paragraphs: [
          'For solo travelers, rail or discount flights often win. For families or groups of 3–4, a single car divides fuel, tolls, and parking across everyone — changing the math substantially. Compare both financial cost and total transit time.',
        ],
        table: {
          caption: 'Door-to-Door Transport Factors',
          headers: ['Transport Mode', 'Hidden Extras to Add', 'Best Strength'],
          rows: [
            ['Flight', 'Airport transfers, seat/bag fees, parking', 'Long distances (700+ km)'],
            ['Rail / Train', 'Station transit, peak reservation fees', 'City-center to city-center speed'],
            ['Rental / Own Car', 'Fuel, tolls, parking, insurance', 'Groups & rural scenic flexibility'],
            ['Intercity Bus', 'Station transfers, extra bag charges', 'Low upfront cost on direct routes'],
          ],
        },
      },
    ],
  },
  {
    slug: 'how-to-build-a-daily-travel-budget',
    number: 18,
    title: 'How to Build a Daily Travel Budget',
    group: 'Budgets & Expenses',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Allocate daily spending envelopes across lodging, breakfast/lunch/dinner, local transport, attractions, and flexible buffer cash.',
    note: 'Daily envelopes depend strongly on destination cost level and travel style (budget, mid-range, or comfort).',
    relatedToolSlugs: ['daily-travel-expense-calculator', 'travel-expense-tracker', 'travel-tip-calculator', 'hotel-cost-calculator'],
    sections: [
      {
        heading: 'Break Your Day Into 5 Clear Envelopes',
        paragraphs: [
          'A daily allowance feels concrete when split into lodging, food, local transit, activities, and miscellaneous buffer. If you spend less on a relaxed park day, roll the unspent difference forward into a special dinner or guided excursion.',
        ],
        checklist: [
          'Lodging share (include local taxes and resort fees)',
          'Meals & hydration (coffee, snacks, groceries, sit-down dining)',
          'Local transport (metro passes, trams, occasional taxis)',
          'Paid entries (museums, observatories, guided walks)',
          'Small daily buffer (tips, restrooms, laundry, souvenirs)',
        ],
      },
    ],
  },
  {
    slug: 'understanding-travel-seasons-and-weather',
    number: 19,
    title: 'Understanding Travel Seasons and Weather',
    group: 'Trip Planning & Itineraries',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Plan smarter around peak, shoulder, and off-season travel, monsoon windows, UV exposure, daylight hours, and climate averages.',
    note: 'Historical seasonal averages never guarantee exact weather. Check live forecasts shortly before departure via Open-Meteo or national meteorological agencies.',
    relatedToolSlugs: ['best-travel-season', 'destination-weather', 'rain-probability-checker', 'daylight-hours-calculator'],
    sections: [
      {
        heading: 'Peak vs. Shoulder vs. Off-Season',
        paragraphs: [
          'Peak season brings marquee weather and full event schedules alongside crowds and higher lodging estimates. Shoulder season offers a popular balance of moderate weather and calmer sights. Off-season can unlock quieter exploration if you stay flexible with indoor backups.',
        ],
      },
      {
        heading: 'Watch Daylight Length and UV',
        paragraphs: [
          'High-latitude winter trips may offer only 6–7 hours of daylight, compressing outdoor sightseeing windows. Meanwhile, tropical and alpine destinations experience high UV levels even on breezy, overcast days.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-prepare-a-complete-travel-checklist',
    number: 20,
    title: 'How to Prepare a Complete Travel Checklist',
    group: 'Packing & Luggage',
    readMinutes: 5,
    updatedDate: 'December 2026',
    excerpt:
      'Use one repeatable master checklist covering documents, tech, clothing, health essentials, and home security before locking your front door.',
    note: 'Save custom trip reminders in browser storage or print a physical copy for your suitcase.',
    relatedToolSlugs: ['travel-checklist-generator', 'packing-list-generator', 'travel-essentials-checklist', 'travel-notes-organizer'],
    sections: [
      {
        heading: 'Organize by Functional Zone',
        paragraphs: [
          'Grouping checklists by zone — Documents, Money & Cards, Clothing, Toiletries & Health, Electronics, and Home Before Leaving — prevents missing small critical items when packing quickly.',
        ],
        checklist: [
          'Documents: Passport, visa/eTA, ID, insurance, confirmations',
          'Money: Primary + backup card, local starter cash, PIN check',
          'Health: Prescriptions, basic first aid, sunscreen, water bottle',
          'Tech: Phone, chargers, power bank (carry-on), plug adapter',
          'Home: Lock windows, empty perishables, turn off appliances, water plants',
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): EducationalGuide | undefined {
  const clean = slug.toLowerCase().replace(/\/+$/, '');
  return EDUCATIONAL_GUIDES.find((g) => g.slug === clean);
}

export function getRelatedGuides(guide: EducationalGuide, count = 3): EducationalGuide[] {
  const sameGroup = EDUCATIONAL_GUIDES.filter(
    (g) => g.group === guide.group && g.slug !== guide.slug,
  );
  const others = EDUCATIONAL_GUIDES.filter(
    (g) => g.group !== guide.group && g.slug !== guide.slug,
  );
  return [...sameGroup, ...others].slice(0, count);
}

export function getGuidesForTool(toolSlug: string, count = 3): EducationalGuide[] {
  return EDUCATIONAL_GUIDES.filter((g) => g.relatedToolSlugs.includes(toolSlug)).slice(0, count);
}
