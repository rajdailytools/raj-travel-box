import { CategoryId } from './categories';

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolDefinition {
  id: number;
  slug: string;
  name: string;
  shortDesc: string;
  intro: string;
  category: CategoryId;
  icon: string;
  keywords: string[];
  isPopular?: boolean;
  formula?: string;
  example?: string;
  howToUse: string[];
  howItWorks: string;
  faqs: ToolFaq[];
  dataSource?: string;
  relatedSlugs?: string[];
}

interface RawToolSeed {
  id: number;
  slug: string;
  name: string;
  category: CategoryId;
  icon: string;
  shortDesc: string;
  intro: string;
  keywords: string[];
  isPopular?: boolean;
  formula?: string;
  example?: string;
  dataSource?: string;
  faqs?: ToolFaq[];
}

const RAW_TOOLS: RawToolSeed[] = [
  // CATEGORY A – TRAVEL CALCULATORS (15)
  {
    id: 1, slug: 'travel-budget-calculator', name: 'Travel Budget Calculator', category: 'travel-calculators', icon: 'Wallet', isPopular: true,
    shortDesc: 'Plan complete trip budgets across flights, lodging, food, transit, activities, and contingency.',
    intro: 'Estimate your total international or domestic trip budget with itemized daily and fixed expense categories plus an automatic contingency reserve.',
    keywords: ['budget', 'trip cost', 'vacation budget', 'travel planner', 'expenses'],
    formula: 'Total Budget = Fixed Costs + (Daily Variable Costs × Days × Travellers) × (1 + Contingency %)',
    example: '7 days for 2 travellers with $1,200 flights, $160/night hotel, $65/day food & transit, and 10% buffer = $3,553 total.',
    faqs: [
      { q: 'What contingency percentage should I include in a travel budget?', a: 'A 10% to 15% buffer covers currency fluctuations, local city taxes, airport transfers, and unexpected itinerary changes.' },
      { q: 'Does this budget calculator support multiple currencies?', a: 'Yes, you can select your preferred display currency (USD, EUR, GBP, INR, JPY, AUD, CAD, and more) and export the summary.' },
      { q: 'Are these estimates real-time prices?', a: 'All figures are calculated directly from your inputs so you stay in full control of realistic travel numbers.' },
    ],
  },
  {
    id: 2, slug: 'trip-cost-calculator', name: 'Trip Cost Calculator', category: 'travel-calculators', icon: 'Receipt',
    shortDesc: 'Calculate itemized door-to-door trip costs including transport, stays, visas, and activities.',
    intro: 'Compare total trip outlays and per-day averages across transport, accommodation, meals, visas, insurance, and sightseeing.',
    keywords: ['trip cost', 'holiday cost', 'travel expenses', 'total cost'],
    formula: 'Trip Cost = Transport + Lodging + Meals + Activities + Visas & Insurance',
    example: 'Flights $850 + 5 nights hotel $750 + meals $300 + attractions $180 + insurance $60 = $2,140 ($428/day).',
  },
  {
    id: 3, slug: 'daily-travel-expense-calculator', name: 'Daily Travel Expense Calculator', category: 'travel-calculators', icon: 'CalendarDays',
    shortDesc: 'Compute your sustainable daily spending allowance from a total budget and trip length.',
    intro: 'Turn any total travel fund into a realistic daily allowance after deducting prepaid flights, hotels, and emergency reserves.',
    keywords: ['daily budget', 'per diem', 'allowance', 'spending limit'],
    formula: 'Daily Allowance = (Total Fund − Prepaid Bookings − Emergency Reserve) ÷ Trip Days',
    example: '$2,500 total fund minus $1,100 prepaid and $200 reserve over 10 days = $120/day spending allowance.',
  },
  {
    id: 4, slug: 'group-travel-cost-splitter', name: 'Group Travel Cost Splitter', category: 'travel-calculators', icon: 'Users', isPopular: true,
    shortDesc: 'Split shared group trip expenses fairly and compute exact who-owes-whom settlements.',
    intro: 'Track expenses paid by different friends or family members on a shared trip and generate minimal settlement transfers instantly.',
    keywords: ['split bill', 'group trip', 'shared expenses', 'friends travel', 'settlement'],
    formula: 'Net Balance = Amount Paid − (Total Group Spend ÷ Number of Participants)',
    example: '3 travellers spend $900 total ($300 each). If Alex paid $600 and Sam paid $300, Jordan transfers $300 to Alex.',
  },
  {
    id: 5, slug: 'fuel-cost-calculator', name: 'Fuel Cost Calculator', category: 'travel-calculators', icon: 'Fuel',
    shortDesc: 'Estimate exact fuel volume and cost for any driving distance in km/L, L/100km, or MPG.',
    intro: 'Calculate fuel needed and total petrol or diesel cost for one-way or round trips with metric and US imperial unit options.',
    keywords: ['gas cost', 'petrol', 'diesel', 'fuel calculator', 'mileage'],
    formula: 'Fuel Cost = (Distance ÷ Efficiency) × Price per Unit Volume',
    example: '600 km at 15 km/L and $1.60/L requires 40 L of fuel costing $64.00.',
  },
  {
    id: 6, slug: 'road-trip-cost-calculator', name: 'Road Trip Cost Calculator', category: 'travel-calculators', icon: 'Route',
    shortDesc: 'Combine fuel, highway tolls, roadside stays, meals, and parking into one road-trip total.',
    intro: 'Plan full driving holiday budgets by combining fuel economy math with tolls, overnight stays, food, and per-passenger splits.',
    keywords: ['road trip', 'driving budget', 'tolls', 'fuel', 'car trip'],
    formula: 'Total = Fuel Cost + Tolls + Parking + (Lodging Nights × Rate) + (Days × Food)',
    example: '1,200 km drive with $120 fuel, $35 tolls, 2 hotel nights ($240), and meals ($150) = $545 total ($272.50 each for 2).',
  },
  {
    id: 7, slug: 'flight-duration-calculator', name: 'Flight Duration Calculator', category: 'travel-calculators', icon: 'Clock',
    shortDesc: 'Calculate elapsed flight duration accurately across different departure and arrival time zones.',
    intro: 'Enter departure date/time, arrival date/time, and both airport UTC offsets or IANA time zones to find exact airborne time.',
    keywords: ['flight duration', 'elapsed time', 'time zone flight', 'travel time'],
    formula: 'Duration = (Arrival Local Time − Arrival UTC Offset) − (Departure Local Time − Departure UTC Offset)',
    example: 'Depart London 10:00 (UTC+0), arrive New York 13:15 (UTC−5) same day = 8h 15m elapsed duration.',
  },
  {
    id: 8, slug: 'travel-date-calculator', name: 'Travel Date Calculator', category: 'travel-calculators', icon: 'CalendarRange',
    shortDesc: 'Find your return date from a departure date and trip length, or count nights between dates.',
    intro: 'Compute exact return dates, total nights, total calendar days, and pre-trip booking milestones for flights and hotels.',
    keywords: ['return date', 'trip nights', 'calendar', 'departure date'],
    formula: 'Return Date = Departure Date + Trip Nights; Calendar Days = Nights + 1',
    example: 'Departing May 10 for 9 nights returns on May 19 (10 total travel days).',
  },
  {
    id: 9, slug: 'vacation-days-calculator', name: 'Vacation Days Calculator', category: 'travel-calculators', icon: 'Briefcase',
    shortDesc: 'Calculate how many paid leave (PTO) workdays a trip uses after excluding weekends and holidays.',
    intro: 'Maximize your annual leave by counting exact working weekdays consumed between departure and return dates minus public holidays.',
    keywords: ['PTO', 'leave calculator', 'workdays', 'annual leave', 'holiday planning'],
    formula: 'Leave Days Used = Weekdays in Range − Public Holidays Falling on Weekdays',
    example: 'A 9-day Saturday-to-Sunday trip with 1 public holiday consumes only 4 PTO days.',
  },
  {
    id: 10, slug: 'hotel-cost-calculator', name: 'Hotel Cost Calculator', category: 'travel-calculators', icon: 'Building2',
    shortDesc: 'Calculate total accommodation cost including room count, VAT/occupancy taxes, and resort fees.',
    intro: 'See the true checkout price of hotel or apartment stays once nightly tax rates, per-night city fees, and extra guest charges are added.',
    keywords: ['hotel price', 'resort fee', 'occupancy tax', 'lodging cost', 'nights'],
    formula: 'Total = (Nightly Rate × Nights × Rooms) × (1 + Tax %) + (Flat Fee × Nights × Rooms)',
    example: '4 nights × 1 room at $150 + 14% tax + $15/night city fee = $744.00 total ($186.00/night effective).',
  },
  {
    id: 11, slug: 'travel-insurance-calculator', name: 'Travel Insurance Cost Estimator', category: 'travel-calculators', icon: 'ShieldCheck',
    shortDesc: 'Estimate typical travel insurance premium ranges based on trip value, traveller age, and coverage tier.',
    intro: 'Get a transparent planning estimate for single-trip travel insurance based on standard industry 4%–10% trip-cost pricing benchmarks.',
    keywords: ['travel insurance', 'medical coverage', 'trip protection', 'policy estimate'],
    formula: 'Estimated Premium = Trip Value × Base Tier Rate × Age Factor × Duration Adjustment',
    example: 'A $3,000 10-day trip for a 34-year-old traveller on standard coverage typically estimates around $135–$195.',
    dataSource: 'Planning benchmark model (4%–10% of insured trip cost; obtain binding quotes from licensed insurers).',
  },
  {
    id: 12, slug: 'per-person-trip-cost', name: 'Per Person Trip Cost Calculator', category: 'travel-calculators', icon: 'UserCheck',
    shortDesc: 'Divide shared lodging and transport costs plus individual tickets into an exact per-person total.',
    intro: 'Separate shared group bookings (villas, rental cars, fuel) from per-traveller costs (airfare, visas, passes) for accurate budgeting.',
    keywords: ['per person cost', 'group budget', 'trip share', 'cost per traveller'],
    formula: 'Per Person Cost = (Shared Costs ÷ Travellers) + Individual Cost per Person',
    example: '$1,600 shared villa & car ÷ 4 travellers ($400) + $550 individual flight & food = $950 per person.',
  },
  {
    id: 13, slug: 'travel-savings-calculator', name: 'Travel Savings Calculator', category: 'travel-calculators', icon: 'PiggyBank',
    shortDesc: 'Calculate monthly and weekly savings targets needed to reach your dream trip fund on time.',
    intro: 'Enter your target travel budget, current savings, and departure timeline to generate a clear weekly and monthly saving plan.',
    keywords: ['save for travel', 'savings goal', 'vacation fund', 'monthly savings'],
    formula: 'Required Monthly Savings = (Target Budget − Current Savings) ÷ Months Until Departure',
    example: 'Target $4,200 with $600 saved and 12 months remaining requires $300/month ($69.23/week).',
  },
  {
    id: 14, slug: 'trip-distance-calculator', name: 'Trip Distance Calculator', category: 'travel-calculators', icon: 'Compass',
    shortDesc: 'Measure multi-stop great-circle distance in kilometers, miles, and nautical miles across world cities.',
    intro: 'Add multiple international cities in order to calculate leg-by-leg and cumulative trip distance using the Haversine spherical formula.',
    keywords: ['trip distance', 'multi-city distance', 'kilometers', 'miles', 'nautical miles'],
    formula: 'd = 2R · arcsin(√(sin²(Δφ/2) + cos φ₁ · cos φ₂ · sin²(Δλ/2))), R = 6,371 km',
    example: 'New Delhi → Dubai → London spans 2,205 km + 5,499 km = 7,704 km (4,787 mi).',
  },
  {
    id: 15, slug: 'travel-tip-calculator', name: 'Travel Tip Calculator', category: 'travel-calculators', icon: 'HandCoins',
    shortDesc: 'Calculate restaurant, taxi, and guide tips with country-specific tipping etiquette guidance.',
    intro: 'Compute exact tip amounts, split bills across diners, and check standard regional tipping conventions across major destinations.',
    keywords: ['tipping', 'gratuity', 'restaurant tip', 'bill splitter', 'travel etiquette'],
    formula: 'Tip = Bill Amount × (Tip % ÷ 100); Per Person = (Bill + Tip) ÷ Diners',
    example: 'A $120 dinner with 15% tip split among 3 diners = $18.00 tip, $46.00 per person.',
  },

  // CATEGORY B – CURRENCY AND MONEY TOOLS (10)
  {
    id: 16, slug: 'currency-converter', name: 'Currency Converter', category: 'currency-money', icon: 'ArrowLeftRight', isPopular: true,
    shortDesc: 'Convert between 27 major world currencies using live European Central Bank reference rates.',
    intro: 'Convert travel amounts instantly with live ECB rates via the Frankfurter API, inverse unit rates, and quick swap controls.',
    keywords: ['currency converter', 'forex', 'exchange rate', 'USD to EUR', 'USD to INR'],
    formula: 'Converted Amount = Input Amount × Live Mid-Market Exchange Rate',
    example: 'Converting $500 USD at an ECB rate of 0.9200 EUR/USD yields €460.00.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 17, slug: 'multi-currency-converter', name: 'Multi Currency Converter', category: 'currency-money', icon: 'Globe2',
    shortDesc: 'Compare one base amount across up to 8 travel currencies simultaneously with live ECB rates.',
    intro: 'Ideal for multi-country trips — enter one budget amount and inspect live equivalent values across your chosen currencies at once.',
    keywords: ['multi currency', 'currency table', 'compare currencies', 'travel money'],
    formula: 'Target Valueᵢ = Base Amount × Rate(Base → Targetᵢ)',
    example: '$1,000 USD displayed simultaneously in EUR, GBP, JPY, INR, SGD, and CHF.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 18, slug: 'exchange-rate-calculator', name: 'Exchange Rate Calculator', category: 'currency-money', icon: 'Scale',
    shortDesc: 'Calculate effective exchange rates and compare a bank or kiosk quote against live mid-market rates.',
    intro: 'Enter the rate offered by a currency booth or card issuer to see the hidden markup percentage and net amount received.',
    keywords: ['exchange rate', 'markup', 'spread', 'mid-market rate', 'kiosk rate'],
    formula: 'Markup % = ((Mid-Market Rate − Offered Rate) ÷ Mid-Market Rate) × 100',
    example: 'If mid-market is 0.92 EUR/USD and a kiosk offers 0.86, the hidden markup is 6.52%.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 19, slug: 'foreign-travel-budget', name: 'Foreign Travel Budget Calculator', category: 'currency-money', icon: 'Banknote',
    shortDesc: 'Build a trip budget in destination currency and see live equivalents in your home currency.',
    intro: 'Plan hotel, food, transit, and attraction costs in local destination currency while tracking total spend in your home currency.',
    keywords: ['foreign budget', 'abroad budget', 'local currency', 'home currency'],
    formula: 'Home Total = (Local Fixed + Local Daily × Days) × Live FX Rate × (1 + Card FX Fee %)',
    example: '¥150,000 Tokyo budget converted live into USD or INR including a 1.5% card fee.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 20, slug: 'currency-exchange-fee', name: 'Currency Exchange Fee Calculator', category: 'currency-money', icon: 'Percent',
    shortDesc: 'Calculate total foreign transaction fees, ATM surcharges, and FX spread costs on a trip.',
    intro: 'Compare no-FX-fee cards, standard bank cards (3% FX), and cash kiosks to see how much you lose in exchange charges.',
    keywords: ['FX fee', 'foreign transaction fee', 'ATM fee', 'currency spread'],
    formula: 'Total Fee = (Spend × (Spread % + Card Fee %) ÷ 100) + Fixed ATM Fees',
    example: '$2,000 abroad with 3% card FX fee and two $5 ATM fees costs $70.00 in charges.',
  },
  {
    id: 21, slug: 'travel-tax-calculator', name: 'Travel Tax Calculator', category: 'currency-money', icon: 'FileSpreadsheet',
    shortDesc: 'Calculate VAT, GST, tourist city taxes, and eligible VAT refund estimates for international shopping.',
    intro: 'Estimate total after-tax spending on hotels or shopping and calculate net VAT refund amounts after typical refund operator commissions.',
    keywords: ['VAT refund', 'tourist tax', 'GST', 'tax free shopping', 'city tax'],
    formula: 'VAT Included = Gross × (Rate ÷ (100 + Rate)); Net Refund = VAT × (1 − Operator Fee %)',
    example: 'A €600 purchase in France (20% VAT) contains €100 VAT; with an 18% operator fee, net refund is ~€82.',
  },
  {
    id: 22, slug: 'international-spending-calculator', name: 'International Spending Calculator', category: 'currency-money', icon: 'CreditCard',
    shortDesc: 'Log multi-currency purchases on the road and convert everything into a unified home-currency ledger.',
    intro: 'Add expenses made in different currencies during multi-country trips and automatically sum them in your home currency.',
    keywords: ['expense tracker', 'international spend', 'multi-country ledger', 'travel wallet'],
    formula: 'Home Total = Σ (Expenseᵢ × Live Rate(Currencyᵢ → Home))',
    example: 'Combine €120 in Paris, CHF 95 in Zurich, and £80 in London into a single USD or INR total.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 23, slug: 'currency-comparison', name: 'Currency Comparison Tool', category: 'currency-money', icon: 'ArrowUpDown',
    shortDesc: 'Compare purchasing power equivalents and unit conversion ladders between two world currencies.',
    intro: 'Generate a printable pocket conversion card (1, 5, 10, 20, 50, 100, 500, 1000 units) between any two live currencies.',
    keywords: ['currency comparison', 'conversion chart', 'cheat sheet', 'travel money card'],
    formula: 'Table Row(n) = n × Live Exchange Rate(Base → Quote)',
    example: 'Instant USD ↔ JPY cheat sheet for quick market, taxi, and cafe price checks.',
    dataSource: 'Frankfurter API (European Central Bank daily reference rates).',
  },
  {
    id: 24, slug: 'travel-budget-splitter', name: 'Travel Budget Splitter', category: 'currency-money', icon: 'PieChart',
    shortDesc: 'Allocate a total trip budget into smart percentage buckets for flights, stays, food, and activities.',
    intro: 'Adjust category percentages to match your travel style (backpacker, balanced, comfort, or business) and get exact currency targets.',
    keywords: ['budget allocation', 'budget breakdown', 'trip categories', 'percentage split'],
    formula: 'Category Allocation = Total Budget × (Category Share % ÷ 100)',
    example: '$3,000 budget split 30% flights ($900), 35% stays ($1,050), 20% food ($600), 15% activities ($450).',
  },
  {
    id: 25, slug: 'exchange-rate-history', name: 'Exchange Rate History Explorer', category: 'currency-money', icon: 'TrendingUp', isPopular: true,
    shortDesc: 'Explore real historical ECB exchange rate trends over 30, 90, or 180 days with interactive charts.',
    intro: 'Inspect actual historical exchange rate movements, period highs, lows, and averages via live Frankfurter ECB time series.',
    keywords: ['historical exchange rate', 'currency chart', 'FX trend', 'ECB history'],
    formula: 'Period Change % = ((Latest Rate − Starting Rate) ÷ Starting Rate) × 100',
    example: 'Track 90-day EUR/USD or USD/INR movement with interactive daily chart tooltips.',
    dataSource: 'Frankfurter API (European Central Bank historical series).',
  },

  // CATEGORY C – FLIGHT AND AIRPORT TOOLS (10)
  {
    id: 26, slug: 'flight-time-calculator', name: 'Flight Time Calculator', category: 'flight-airport', icon: 'Plane', isPopular: true,
    shortDesc: 'Estimate non-stop flight time and great-circle distance between 36 major world airports.',
    intro: 'Select departure and arrival airports to compute great-circle distance and realistic block flight time including climb and approach.',
    keywords: ['flight time', 'air travel time', 'airport to airport', 'nonstop duration'],
    formula: 'Estimated Flight Time = (Great-Circle Distance ÷ Cruise Speed) + 32 min taxi/climb buffer',
    example: 'New Delhi (DEL) to London Heathrow (LHR): ~6,729 km, estimated block time ~8h 33m.',
  },
  {
    id: 27, slug: 'flight-distance-calculator', name: 'Flight Distance Calculator', category: 'flight-airport', icon: 'Radar',
    shortDesc: 'Calculate exact great-circle air distance between airports in km, statute miles, and nautical miles.',
    intro: 'Compute precise geodesic air distance between international hubs for frequent-flyer mileage planning and route comparisons.',
    keywords: ['flight distance', 'air miles', 'nautical miles', 'great circle', 'IATA'],
    formula: 'Great-Circle Distance via Haversine formula; 1 NM = 1.852 km; 1 mi = 1.60934 km',
    example: 'JFK to HND measures ~10,874 km (6,757 statute miles / 5,872 nautical miles).',
  },
  {
    id: 28, slug: 'airport-code-finder', name: 'Airport Code Finder', category: 'flight-airport', icon: 'Search',
    shortDesc: 'Search major international airports by IATA 3-letter code, ICAO 4-letter code, city, or country.',
    intro: 'Instantly look up IATA codes, ICAO codes, time zones, coordinates, and terminal counts across global aviation hubs.',
    keywords: ['IATA code', 'ICAO code', 'airport lookup', '3 letter code'],
    example: 'Search "Tokyo" to locate HND (RJTT) and KIX (RJBB), or search "LHR" for London Heathrow.',
  },
  {
    id: 29, slug: 'airport-information', name: 'Airport Information Finder', category: 'flight-airport', icon: 'Building',
    shortDesc: 'View structured hub profiles including elevation, coordinates, terminals, and live local time.',
    intro: 'Inspect essential operational details for major international airports including current local clock, coordinates, and elevation.',
    keywords: ['airport info', 'terminals', 'airport elevation', 'local airport time'],
    example: 'Singapore Changi (SIN / WSSS): 4 terminals, elevation 7 m, timezone Asia/Singapore.',
  },
  {
    id: 30, slug: 'flight-layover-calculator', name: 'Flight Layover Calculator', category: 'flight-airport', icon: 'Timer',
    shortDesc: 'Calculate exact layover duration and assess whether your transfer window is safe or tight.',
    intro: 'Enter incoming arrival time and onward departure time to evaluate connection safety for domestic vs. international transfers.',
    keywords: ['layover', 'stopover', 'transfer time', 'airport layover'],
    formula: 'Layover = Next Flight Departure − Previous Flight Arrival',
    example: 'Arrive 14:20, depart 16:35 = 2h 15m layover (comfortable for most single-ticket international connections).',
  },
  {
    id: 31, slug: 'flight-time-zone-calculator', name: 'Flight Time Zone Calculator', category: 'flight-airport', icon: 'Clock4',
    shortDesc: 'Predict exact local arrival date and time given departure local time, flight duration, and zones.',
    intro: 'Avoid date-line confusion by calculating exact arrival day and local clock time across departure and destination time zones.',
    keywords: ['arrival time', 'time zone flight', 'date line', 'departure arrival'],
    formula: 'Arrival Local = Departure Local + Flight Duration + (Dest UTC Offset − Origin UTC Offset)',
    example: 'Depart Sydney 21:00 (UTC+10) for 14h flight to Los Angeles (UTC−8) → arrives same day 17:00 local.',
  },
  {
    id: 32, slug: 'flight-baggage-calculator', name: 'Flight Baggage Weight Calculator', category: 'flight-airport', icon: 'Briefcase',
    shortDesc: 'Check carry-on and checked bag weights against airline limits and estimate overweight fees.',
    intro: 'Add individual bags in kg or lbs, compare against your airline’s allowance, and calculate excess weight penalties.',
    keywords: ['baggage limit', 'excess baggage', 'airline weight', 'checked bag'],
    formula: 'Excess Weight = max(0, Total Weight − Allowance); Fee = Excess Weight × Fee per kg',
    example: '25.5 kg bag on a 23 kg allowance = 2.5 kg overweight.',
  },
  {
    id: 33, slug: 'flight-connection-calculator', name: 'Flight Connection Time Calculator', category: 'flight-airport', icon: 'GitBranch',
    shortDesc: 'Evaluate minimum connection time (MCT) risk based on immigration, terminal change, and self-transfer.',
    intro: 'Factor in baggage re-check, passport control, terminal shuttles, and ticket type to see if your connection buffer is realistic.',
    keywords: ['minimum connection time', 'MCT', 'self transfer', 'missed flight risk'],
    formula: 'Required Buffer = Base MCT + Terminal Change + Immigration + Bag Re-check Allowance',
    example: 'International-to-domestic self-transfer with checked bags typically needs at least 180–210 minutes.',
  },
  {
    id: 34, slug: 'flight-carbon-calculator', name: 'Air Travel Carbon Calculator', category: 'flight-airport', icon: 'Leaf',
    shortDesc: 'Estimate flight CO₂e emissions by airport route, cabin class, passengers, and round-trip option.',
    intro: 'Calculate passenger aviation emissions using DEFRA/ICAO distance-band emission factors with radiative forcing toggle.',
    keywords: ['flight carbon', 'CO2 emissions', 'aviation footprint', 'sustainable travel'],
    formula: 'CO₂e (kg) = Distance (km) × Emission Factor (kg/pkm) × Cabin Multiplier × Passengers × Legs',
    example: 'London to New York (~5,540 km) Economy round-trip ≈ 1,620 kg CO₂e per passenger (with radiative forcing).',
    dataSource: 'UK DESNZ / DEFRA Aviation Greenhouse Gas Conversion Factors (estimated model).',
  },
  {
    id: 35, slug: 'flight-date-difference', name: 'Flight Date Difference Calculator', category: 'flight-airport', icon: 'CalendarClock',
    shortDesc: 'Compute exact days and hours between outbound and return flights across departure/return calendars.',
    intro: 'Verify exact trip duration in nights, days, and hours for visa stay caps, travel insurance policies, and parking reservations.',
    keywords: ['flight dates', 'return duration', 'trip length', 'flight calendar'],
    formula: 'Trip Span = Return Departure Timestamp − Outbound Departure Timestamp',
    example: 'Outbound Oct 02 09:00 to Return Oct 16 15:00 = 14 days 6 hours.',
  },

  // CATEGORY D – ROAD TRIP AND DRIVING TOOLS (10)
  {
    id: 36, slug: 'road-trip-planner', name: 'Road Trip Planner', category: 'road-trip-driving', icon: 'Navigation',
    shortDesc: 'Plan multi-day driving schedules with daily mileage caps, fuel stops, rest breaks, and budgets.',
    intro: 'Divide long overland drives into comfortable daily legs with realistic average speeds, mandatory rest stops, and fuel cost projections.',
    keywords: ['road trip planner', 'driving itinerary', 'daily miles', 'rest stops'],
    formula: 'Driving Days = ceil(Total Distance ÷ Max Daily Distance); Daily Drive Time = Daily km ÷ Avg Speed + Breaks',
    example: '1,800 km road trip at 450 km/day takes 4 driving days (~6.5 hrs/day including breaks).',
  },
  {
    id: 37, slug: 'mileage-calculator', name: 'Mileage Calculator', category: 'road-trip-driving', icon: 'Gauge',
    shortDesc: 'Calculate actual vehicle fuel economy from odometer readings and fuel pumped in km/L, MPG, and L/100km.',
    intro: 'Measure real-world fuel efficiency between fill-ups and automatically convert across km/L, L/100km, US MPG, and UK MPG.',
    keywords: ['mileage', 'MPG', 'km per liter', 'fuel efficiency', 'odometer'],
    formula: 'km/L = Distance (km) ÷ Fuel (L); L/100km = 100 ÷ (km/L); US MPG = km/L × 2.35215',
    example: '540 km driven on 36 L of petrol equals 15.0 km/L, 6.67 L/100km, or 35.28 US MPG.',
  },
  {
    id: 38, slug: 'fuel-consumption-calculator', name: 'Fuel Consumption Calculator', category: 'road-trip-driving', icon: 'Droplets',
    shortDesc: 'Compute exact liters or gallons consumed for a route plus estimated tailpipe CO₂ emissions.',
    intro: 'Estimate fuel tank refills required and vehicle carbon output for petrol, diesel, or hybrid road journeys.',
    keywords: ['fuel consumption', 'liters needed', 'tank refills', 'car fuel'],
    formula: 'Fuel Required (L) = (Distance km × L/100km) ÷ 100',
    example: '850 km at 7.2 L/100km requires 61.2 L (~1.2 tanks on a 50 L tank).',
  },
  {
    id: 39, slug: 'fuel-cost-per-km', name: 'Fuel Cost Per Kilometer Calculator', category: 'road-trip-driving', icon: 'Coins',
    shortDesc: 'Find your exact driving fuel cost per kilometer and per mile for budgeting or expense claims.',
    intro: 'Compare petrol, diesel, and hybrid operating costs per km and per 100 km using your vehicle’s real fuel economy.',
    keywords: ['cost per km', 'cost per mile', 'driving cost', 'fuel rate'],
    formula: 'Cost per km = Fuel Price per Liter ÷ Efficiency (km/L)',
    example: 'At $1.65/L and 15 km/L, driving costs $0.11 per km ($11.00 per 100 km).',
  },
  {
    id: 40, slug: 'driving-time-calculator', name: 'Driving Time Calculator', category: 'road-trip-driving', icon: 'Clock',
    shortDesc: 'Estimate realistic arrival time for a road journey factoring average speed, traffic buffer, and stops.',
    intro: 'Calculate net wheel time, break allowances, and estimated clock arrival time before starting your drive.',
    keywords: ['driving time', 'ETA calculator', 'road travel time', 'speed distance'],
    formula: 'Total Time = (Distance ÷ Avg Speed) × (1 + Traffic Buffer %) + Rest Break Minutes',
    example: '420 km at 85 km/h with 10% traffic buffer and 30 min break = 5h 56m total.',
  },
  {
    id: 41, slug: 'distance-between-cities', name: 'Distance Between Cities', category: 'road-trip-driving', icon: 'MapPin',
    shortDesc: 'Measure straight-line and estimated overland road distance between 36 major international cities.',
    intro: 'Compare great-circle air distance against typical road-routing curvature estimates (~1.22× circuity factor) between world cities.',
    keywords: ['city distance', 'km between cities', 'miles between cities', 'road distance'],
    formula: 'Air Distance = Haversine(City A, City B); Estimated Road Distance ≈ Air Distance × 1.22 (same landmass)',
    example: 'Paris to Rome measures ~1,105 km straight-line and ~1,350–1,420 km by highway.',
  },
  {
    id: 42, slug: 'route-cost-calculator', name: 'Route Cost Calculator', category: 'road-trip-driving', icon: 'Signpost',
    shortDesc: 'Compare total driving cost across two alternative routes (toll expressway vs. scenic non-toll road).',
    intro: 'Decide whether paying expressway tolls saves enough fuel and driving time compared to a longer toll-free route.',
    keywords: ['route comparison', 'toll vs free', 'driving cost comparison', 'expressway'],
    formula: 'Route Total = Fuel Cost + Tolls + Parking + Time Value (optional)',
    example: 'Compare a 320 km $18 toll highway against a 375 km toll-free road to find the true cheapest option.',
  },
  {
    id: 43, slug: 'ev-trip-range-calculator', name: 'EV Trip Range Calculator', category: 'road-trip-driving', icon: 'Zap',
    shortDesc: 'Calculate electric vehicle road-trip charging stops, energy needed (kWh), and fast-charging cost.',
    intro: 'Factor battery capacity, real-world efficiency (Wh/km), safe arrival state-of-charge buffer, and DC fast-charger rates.',
    keywords: ['EV road trip', 'electric car range', 'charging stops', 'kWh cost'],
    formula: 'Energy Needed (kWh) = Distance (km) × (Wh/km ÷ 1000); Usable Leg = Battery × (Max% − Min%)',
    example: '650 km trip in a 75 kWh EV at 175 Wh/km needs 113.8 kWh and ~2 DC fast-charging stops.',
  },
  {
    id: 44, slug: 'parking-cost-calculator', name: 'Parking Cost Calculator', category: 'road-trip-driving', icon: 'ParkingSquare',
    shortDesc: 'Calculate airport or city garage parking charges with hourly rates, daily caps, and weekly discounts.',
    intro: 'Compare short-term terminal garages against long-term airport parking or rideshare round-trip costs before you leave.',
    keywords: ['airport parking', 'parking fee', 'daily cap', 'garage calculator'],
    formula: 'Total = Full Days × Daily Rate + min(Daily Cap, Remaining Hours × Hourly Rate)',
    example: '5 days 4 hours at $18/day or $4/hr (capped at $18/day) = $106 total.',
  },
  {
    id: 45, slug: 'road-trip-checklist', name: 'Road Trip Checklist Generator', category: 'road-trip-driving', icon: 'ListChecks',
    shortDesc: 'Generate a customized vehicle inspection, safety, document, and comfort road-trip checklist.',
    intro: 'Select season, trip duration, and passengers to build an interactive, downloadable road-trip readiness checklist.',
    keywords: ['road trip checklist', 'car safety', 'driving essentials', 'overland prep'],
    example: 'Interactive categorized checklist covering tire pressure, spare kit, documents, snacks, and emergency gear.',
  },

  // CATEGORY E – PACKING AND LUGGAGE TOOLS (10)
  {
    id: 46, slug: 'packing-list-generator', name: 'Smart Packing List Generator', category: 'packing-luggage', icon: 'Luggage', isPopular: true,
    shortDesc: 'Generate tailored, interactive packing checklists by trip length, climate, and travel style.',
    intro: 'Build a complete checkable packing list adjusted automatically for trip nights, weather profile, and trip activities, with export.',
    keywords: ['packing list', 'travel checklist', 'what to pack', 'smart packing'],
    example: '7-day temperate leisure trip automatically sizes shirts, underwear, socks, chargers, and travel documents.',
  },
  {
    id: 47, slug: 'luggage-weight-converter', name: 'Luggage Weight Converter', category: 'packing-luggage', icon: 'Weight',
    shortDesc: 'Convert suitcase weights instantly between kilograms (kg), pounds (lb), and ounces (oz).',
    intro: 'Check your luggage scale reading against international airline allowances (7 kg, 10 kg, 20 kg, 23 kg, 32 kg / 50 lb, 70 lb).',
    keywords: ['kg to lbs', 'luggage weight', '50 lbs in kg', '23 kg in lbs'],
    formula: '1 kg = 2.20462 lb; 1 lb = 0.453592 kg; 1 lb = 16 oz',
    example: '23 kg international economy checked bag allowance equals 50.71 lb.',
  },
  {
    id: 48, slug: 'baggage-weight-calculator', name: 'Baggage Weight Calculator', category: 'packing-luggage', icon: 'Scale',
    shortDesc: 'Add up the estimated weight of your suitcase shell plus packed clothing, shoes, and electronics.',
    intro: 'Estimate packed suitcase weight item-by-item before weighing so you stay safely under strict 7 kg or 23 kg airline thresholds.',
    keywords: ['suitcase weight', 'pack weight estimator', 'cabin weight', 'item weights'],
    formula: 'Total Bag Weight = Empty Suitcase Shell + Σ (Item Quantity × Average Item Weight)',
    example: '2.4 kg carry-on + laptop (1.4 kg) + 4 shirts + 2 jeans + shoes + toiletries ≈ 7.9 kg.',
  },
  {
    id: 49, slug: 'suitcase-size-calculator', name: 'Suitcase Size Calculator', category: 'packing-luggage', icon: 'Ruler',
    shortDesc: 'Check if your suitcase dimensions pass IATA carry-on, budget cabin, or 158 cm checked limits.',
    intro: 'Enter height, width, and depth in cm or inches to compute total linear size and test compliance against common airline brackets.',
    keywords: ['carry on size', 'linear inches', '55x40x20', '158 cm', 'airline dimensions'],
    formula: 'Linear Dimension = Height + Width + Depth (Standard checked limit = 158 cm / 62 in)',
    example: '55 × 38 × 22 cm equals 115 linear cm (45.3 linear in) — compliant with most full-service carry-on rules.',
  },
  {
    id: 50, slug: 'travel-essentials-checklist', name: 'Travel Essentials Checklist', category: 'packing-luggage', icon: 'CheckSquare',
    shortDesc: 'Interactive master checklist of non-negotiable documents, tech, health, and airport essentials.',
    intro: 'Verify critical departure items — passport, visas, cards, adapters, medications, and offline backups — with progress tracking.',
    keywords: ['travel essentials', 'pre-flight checklist', 'must-pack', 'international travel'],
    example: 'Track completion percentage across Documents, Health, Tech, and Carry-On essentials.',
  },
  {
    id: 51, slug: 'family-packing-list', name: 'Family Packing List Generator', category: 'packing-luggage', icon: 'Users',
    shortDesc: 'Create a coordinated family packing list scaled by adults, kids, infants, and trip nights.',
    intro: 'Automatically scale clothing quantities, kid-friendly transit items, infant gear, and shared family medicine kits.',
    keywords: ['family packing', 'kids travel list', 'baby travel gear', 'family vacation'],
    example: '2 adults + 2 kids + 1 infant for 6 nights in a warm climate with downloadable family checklist.',
  },
  {
    id: 52, slug: 'business-packing-list', name: 'Business Travel Packing List', category: 'packing-luggage', icon: 'Briefcase',
    shortDesc: 'Generate a streamlined carry-on packing checklist for conferences, client meetings, and work trips.',
    intro: 'Pack wrinkle-resistant business attire, presentation tech, universal power adapters, and backup cables scaled by meeting days.',
    keywords: ['business travel', 'work trip packing', 'corporate travel', 'carry on business'],
    example: '3-day conference trip with formal meetings generates tailored blazer, shirts, laptop, HDMI/USB-C adapters.',
  },
  {
    id: 53, slug: 'travel-clothing-planner', name: 'Travel Clothing Planner', category: 'packing-luggage', icon: 'Shirt',
    shortDesc: 'Calculate exact tops, bottoms, layers, underwear, and footwear counts with laundry intervals.',
    intro: 'Use capsule wardrobe math factoring trip length, mid-trip laundry access, and weather to avoid overpacking.',
    keywords: ['capsule wardrobe', 'how many clothes', 'outfit planner', 'laundry packing'],
    formula: 'Effective Packing Days = min(Trip Days, Laundry Cycle Days) + 1 Buffer Day',
    example: '14-day trip with 1 mid-trip laundry day only requires 7–8 days of clothing.',
  },
  {
    id: 54, slug: 'luggage-volume-calculator', name: 'Luggage Volume Calculator', category: 'packing-luggage', icon: 'Box',
    shortDesc: 'Calculate internal suitcase or backpack volume in liters and cubic inches from dimensions.',
    intro: 'Convert exterior or interior bag measurements into real usable liter capacity and see recommended trip length.',
    keywords: ['suitcase liters', 'backpack volume', 'cubic inches', 'bag capacity'],
    formula: 'Volume (Liters) = (H cm × W cm × D cm) ÷ 1,000 × Usable Factor (~0.90 for rollers)',
    example: '55 × 40 × 20 cm gross = 44.0 L (~39.6 L usable cabin packing volume).',
  },
  {
    id: 55, slug: 'trip-packing-planner', name: 'Trip Packing Planner', category: 'packing-luggage', icon: 'PackageCheck',
    shortDesc: 'Assign packed items across Personal Item, Carry-On, and Checked Bags with weight balances.',
    intro: 'Organize which items go in which bag, add custom items, check them off, and verify carry-on compliance.',
    keywords: ['bag organizer', 'carry-on vs checked', 'packing planner', 'luggage distribution'],
    example: 'Keep passport, lithium power banks, and medications strictly in Carry-On while heavy items go in Checked.',
  },

  // CATEGORY F – TIME AND WORLD CLOCK TOOLS (10)
  {
    id: 56, slug: 'world-clock', name: 'World Clock', category: 'time-world-clock', icon: 'Clock', isPopular: true,
    shortDesc: 'View live real-time clocks across major international travel hubs with UTC offsets and day indicators.',
    intro: 'Monitor accurate live local times across New York, London, Paris, Dubai, New Delhi, Singapore, Tokyo, Sydney, and custom cities.',
    keywords: ['world clock', 'international time', 'live time zones', 'global clocks'],
    dataSource: 'Browser Intl IANA Time Zone Database (live local system clock).',
  },
  {
    id: 57, slug: 'time-zone-converter', name: 'Time Zone Converter', category: 'time-world-clock', icon: 'ArrowLeftRight', isPopular: true,
    shortDesc: 'Convert any date and time accurately between global IANA time zones with daylight saving support.',
    intro: 'Instantly convert flight times, check-in deadlines, or calls across any pair of world time zones using standard IANA DST rules.',
    keywords: ['time zone converter', 'EST to IST', 'GMT to JST', 'convert time'],
    formula: 'Target Time = Source Instant formatted in Target IANA Time Zone (DST-aware)',
    example: '09:00 AM in London (Europe/London) equals 02:30 PM in New Delhi (Asia/Kolkata) during standard time.',
    dataSource: 'Browser Intl IANA Time Zone Database.',
  },
  {
    id: 58, slug: 'meeting-time-planner', name: 'International Meeting Time Planner', category: 'time-world-clock', icon: 'Users',
    shortDesc: 'Find overlapping working hours across 3 international cities to schedule remote travel calls.',
    intro: 'Inspect a 24-hour color-coded grid across up to 4 global time zones to pinpoint polite daytime overlap windows.',
    keywords: ['meeting planner', 'time zone overlap', 'global call', 'working hours'],
    example: 'Find the golden overlap slot between New York, London, and New Delhi without midnight calls.',
  },
  {
    id: 59, slug: 'jet-lag-calculator', name: 'Jet Lag Calculator', category: 'time-world-clock', icon: 'Moon',
    shortDesc: 'Estimate circadian recovery days and light-exposure schedule based on flight direction and zone shift.',
    intro: 'Calculate eastward vs. westward circadian adjustment timelines with practical pre-flight sleep shift and sunlight guidance.',
    keywords: ['jet lag', 'time zone recovery', 'sleep shift', 'circadian travel'],
    formula: 'Est. Recovery Days ≈ Zones Crossed ÷ 1.0 (Eastward) or Zones Crossed ÷ 1.5 (Westward)',
    example: 'Flying east across 6 time zones typically requires ~5–6 days for full circadian alignment.',
  },
  {
    id: 60, slug: 'country-time-finder', name: 'Country Time Finder', category: 'time-world-clock', icon: 'Globe',
    shortDesc: 'Check live current local time, date, and UTC offset for any major travel country.',
    intro: 'Search countries to immediately check current local time, UTC offset, and time difference relative to your own device clock.',
    keywords: ['country time', 'current time in Japan', 'time in India', 'local time'],
    dataSource: 'Browser Intl IANA Time Zone Database.',
  },
  {
    id: 61, slug: 'utc-converter', name: 'UTC Converter', category: 'time-world-clock', icon: 'Radio',
    shortDesc: 'Convert between Coordinated Universal Time (UTC / Zulu) and local travel time zones.',
    intro: 'Essential for aviation schedules, cruise itineraries, and international bookings listed in UTC / GMT.',
    keywords: ['UTC converter', 'GMT converter', 'Zulu time', 'ISO timestamp'],
    formula: 'Local Time = UTC + Zone Offset (including active Daylight Saving adjustment)',
    example: '14:00 UTC converts to 19:30 IST (Asia/Kolkata) and 23:00 JST (Asia/Tokyo).',
  },
  {
    id: 62, slug: 'date-difference-calculator', name: 'Date Difference Calculator', category: 'time-world-clock', icon: 'CalendarDays',
    shortDesc: 'Compute exact days, weeks, months, and hours between any two calendar dates.',
    intro: 'Calculate exact stay lengths, advance-booking windows, and calendar intervals with optional inclusive end-date toggle.',
    keywords: ['days between dates', 'date difference', 'weeks calculator', 'calendar math'],
    formula: 'Difference = (End Date − Start Date) ÷ 86,400,000 ms',
    example: 'March 15 to April 2 yields 18 nights (19 inclusive calendar days, 2 weeks + 4 days).',
  },
  {
    id: 63, slug: 'international-date-calculator', name: 'International Date Calculator', category: 'time-world-clock', icon: 'CalendarPlus',
    shortDesc: 'Add or subtract days/weeks from a departure date and check International Date Line shifts.',
    intro: 'Calculate exact dates N days before or after travel (e.g., 90-day visa windows, 60-day train booking openings).',
    keywords: ['add days to date', 'booking window', '90 days from date', 'date line'],
    formula: 'Result Date = Base Date ± N Calendar Days',
    example: '60 days before a July 10 departure falls on May 11.',
  },
  {
    id: 64, slug: 'sunrise-sunset-finder', name: 'Sunrise and Sunset Finder', category: 'time-world-clock', icon: 'Sunrise',
    shortDesc: 'Look up real live 7-day sunrise, sunset, and golden hour timings for any destination worldwide.',
    intro: 'Powered by Open-Meteo astronomical data — search any world city to plan sunrise viewpoints, photography, and hiking.',
    keywords: ['sunrise time', 'sunset time', 'golden hour', 'destination sunrise'],
    dataSource: 'Open-Meteo Forecast & Geocoding API (live astronomical sunrise/sunset times).',
  },
  {
    id: 65, slug: 'daylight-hours-calculator', name: 'Daylight Hours Calculator', category: 'time-world-clock', icon: 'Sun',
    shortDesc: 'Check exact daily daylight duration in hours and minutes for any travel destination.',
    intro: 'Compare how many sightseeing daylight hours you will have in high-latitude destinations like Reykjavik vs. tropical hubs.',
    keywords: ['daylight hours', 'day length', 'sightseeing hours', 'solar duration'],
    formula: 'Daylight Duration = Sunset Timestamp − Sunrise Timestamp',
    dataSource: 'Open-Meteo Forecast & Geocoding API.',
  },

  // CATEGORY G – COUNTRY AND DESTINATION TOOLS (10)
  {
    id: 66, slug: 'country-information', name: 'Country Information Explorer', category: 'country-destination', icon: 'BookOpen', isPopular: true,
    shortDesc: 'Explore verified travel profiles for countries worldwide: capital, currency, language, plugs, and entry links.',
    intro: 'Inspect comprehensive travel profiles blending curated travel essentials with live REST Countries directory data.',
    keywords: ['country info', 'country facts', 'travel profile', 'world countries'],
    dataSource: 'REST Countries Open Dataset + RajTravelBox Curated Travel Reference.',
  },
  {
    id: 67, slug: 'country-comparison', name: 'Country Comparison Tool', category: 'country-destination', icon: 'Columns3',
    shortDesc: 'Compare two countries side-by-side across currency, timezone, plugs, driving side, and visa portals.',
    intro: 'Deciding between two destinations? Compare key travel logistics, languages, currencies, and passport rules in one clean matrix.',
    keywords: ['compare countries', 'country vs country', 'travel comparison'],
    example: 'Compare Japan vs. Switzerland across timezone, voltage/plugs, driving side, and currency.',
  },
  {
    id: 68, slug: 'country-calling-code', name: 'Country Calling Code Finder', category: 'country-destination', icon: 'Phone',
    shortDesc: 'Find international dialing prefixes (IDD codes) and ISO codes for countries worldwide.',
    intro: 'Search by country name or dialing code (like +91, +44, +81) to verify international phone formats before calling hotels or airlines.',
    keywords: ['calling code', 'country code', 'dialing prefix', 'phone code'],
    dataSource: 'ITU-T E.164 International Dialing Plan / REST Countries.',
  },
  {
    id: 69, slug: 'country-capital-finder', name: 'Country Capital Finder', category: 'country-destination', icon: 'Landmark',
    shortDesc: 'Search world capitals by country or reverse-search which country belongs to any capital city.',
    intro: 'Fast, searchable lookup of world capitals, regions, populations, and official languages.',
    keywords: ['capital city', 'world capitals', 'country capital'],
    dataSource: 'REST Countries Open Dataset.',
  },
  {
    id: 70, slug: 'country-flag-explorer', name: 'Country Flag Explorer', category: 'country-destination', icon: 'Flag',
    shortDesc: 'Browse and filter national flags by continent with country names, ISO codes, and capitals.',
    intro: 'Visual flag reference for international travellers, geography learners, and trip planners.',
    keywords: ['world flags', 'country flags', 'flag explorer', 'ISO codes'],
    dataSource: 'REST Countries / ISO 3166 Standard.',
  },
  {
    id: 71, slug: 'country-currency-finder', name: 'Country Currency Finder', category: 'country-destination', icon: 'Coins',
    shortDesc: 'Look up official currency names, 3-letter ISO 4217 codes, and symbols by country.',
    intro: 'Verify the exact local currency accepted at your destination before exchanging cash or loading a multi-currency travel card.',
    keywords: ['country currency', 'ISO 4217', 'currency symbol', 'local money'],
    dataSource: 'ISO 4217 Currency Codes / REST Countries.',
  },
  {
    id: 72, slug: 'country-language-finder', name: 'Country Language Finder', category: 'country-destination', icon: 'Languages',
    shortDesc: 'Discover official and widely spoken languages across international travel destinations.',
    intro: 'Search by country or filter by language (e.g., Spanish, French, English, Arabic) to see where it is officially spoken.',
    keywords: ['country languages', 'official languages', 'where spoken'],
    dataSource: 'REST Countries Open Dataset.',
  },
  {
    id: 73, slug: 'country-continent-finder', name: 'Country Continent Finder', category: 'country-destination', icon: 'Globe2',
    shortDesc: 'Group and explore international travel countries by continent and geographic subregion.',
    intro: 'Browse countries organized across Asia, Europe, North America, South America, Africa, and Oceania.',
    keywords: ['continents', 'countries by continent', 'subregion', 'geography'],
    dataSource: 'UN Geoscheme / REST Countries.',
  },
  {
    id: 74, slug: 'destination-comparison', name: 'Destination Comparison Tool', category: 'country-destination', icon: 'ArrowLeftRight',
    shortDesc: 'Compare two travel cities across estimated daily budgets, best months, climate, and flight distance.',
    intro: 'Evaluate two cities side-by-side including direct flight distance between them, temperature curves, and typical daily travel budgets.',
    keywords: ['compare cities', 'destination vs destination', 'trip decision'],
    example: 'Compare Kyoto vs. Santorini across seasonal weather, daily budget ranges, and travel style.',
  },
  {
    id: 75, slug: 'destination-finder', name: 'Travel Destination Finder', category: 'country-destination', icon: 'Compass',
    shortDesc: 'Filter 36 global travel destinations by month, daily budget cap, continent, and travel style.',
    intro: 'Pick your travel month, maximum daily budget, and preferred vibe (Beach, Culture, Nature, Food, City) to discover matching cities.',
    keywords: ['where to travel', 'destination finder', 'best place by month', 'trip ideas'],
    example: 'Filter for "October", under $180/day, "Culture" to surface Kyoto, Lisbon, Prague, and Hanoi.',
  },

  // CATEGORY H – VISA AND TRAVEL DOCUMENT UTILITIES (10)
  {
    id: 76, slug: 'passport-expiry-checker', name: 'Passport Expiry Checker', category: 'visa-documents', icon: 'BookMarked', isPopular: true,
    shortDesc: 'Check whether your passport meets 3-month, 6-month, or duration-of-stay rules for your trip.',
    intro: 'Enter your passport expiry date, destination country, and return date to check validity headroom and access the official immigration portal.',
    keywords: ['passport expiry', '6 month rule', 'passport check', 'can I travel'],
    formula: 'Remaining Validity = Passport Expiry Date − Reference Date (Entry or Departure per country rule)',
    example: 'Passport expiring Nov 2027 checked against a March 2027 trip to Thailand (6-month rule) → Valid with 8 months headroom.',
    dataSource: 'Official government immigration portals (always verify directly with destination authority before booking).',
  },
  {
    id: 77, slug: 'passport-validity-calculator', name: 'Passport Validity Calculator', category: 'visa-documents', icon: 'CalendarCheck',
    shortDesc: 'Calculate the exact last safe travel date and recommended passport renewal date from expiry.',
    intro: 'Know exactly when your passport crosses the 6-month and 3-month international validity thresholds so you renew well in advance.',
    keywords: ['passport renewal date', 'last travel date', 'passport validity'],
    formula: 'Last Safe Date (6-mo rule) = Expiry Date − 6 Months; Renewal Reminder = Expiry Date − 9 Months',
    example: 'A passport expiring Dec 15, 2027 crosses the 6-month rule on June 15, 2027.',
    dataSource: 'General ICAO & national validity standards; verify exact rules on your destination government site.',
  },
  {
    id: 78, slug: 'visa-information-finder', name: 'Visa Information Finder', category: 'visa-documents', icon: 'FileSearch',
    shortDesc: 'Look up verified official government visa portals, stay summaries, and validity notes by destination.',
    intro: 'Access direct links to official ministries of foreign affairs and immigration agencies so you never rely on unverified third-party advice.',
    keywords: ['official visa portal', 'e-visa links', 'government visa info', 'entry rules'],
    dataSource: 'Direct Official Government Immigration & Foreign Affairs Portals (Last verified Nov 2026).',
  },
  {
    id: 79, slug: 'travel-document-checklist', name: 'Travel Document Checklist', category: 'visa-documents', icon: 'FileCheck2',
    shortDesc: 'Interactive checklist of passports, visas, boarding passes, insurance, and digital backups.',
    intro: 'Verify every physical and digital travel document required for international flights, hotel check-ins, and border crossings.',
    keywords: ['travel documents', 'border checklist', 'international paperwork'],
    dataSource: 'Standard international border-crossing best practices; verify destination-specific forms officially.',
  },
  {
    id: 80, slug: 'passport-photo-size-guide', name: 'Passport Photo Size Guide', category: 'visa-documents', icon: 'Camera',
    shortDesc: 'Check official passport and visa photograph dimensions in mm, inches, and background rules by country.',
    intro: 'Compare 2×2 inch (US/India), 35×45 mm (Schengen/UK/Australia), and country-specific visa photo dimensions.',
    keywords: ['passport photo size', 'visa photo dimensions', '35x45mm', '2x2 inch photo'],
    dataSource: 'ICAO Doc 9303 & National Passport Authority specifications (Last verified Nov 2026).',
  },
  {
    id: 81, slug: 'travel-consent-checklist', name: 'Travel Consent Checklist', category: 'visa-documents', icon: 'FileSignature',
    shortDesc: 'Prepare a child-travel consent documentation checklist when minors travel with one parent or guardian.',
    intro: 'Review standard border-control preparation items (notarized consent letter, birth certificate copy, parent IDs) for travelling with minors.',
    keywords: ['minor travel consent', 'child travel letter', 'solo parent travel'],
    dataSource: 'General border guidance (not legal advice; verify requirements with destination embassy and airline).',
  },
  {
    id: 82, slug: 'visa-stay-calculator', name: 'Visa Stay Duration Calculator', category: 'visa-documents', icon: 'CalendarClock',
    shortDesc: 'Calculate remaining days inside a 90/180-day Schengen rolling window or fixed 30/60/90-day stay limit.',
    intro: 'Log your past and planned stay intervals to verify compliance with 90-days-in-180-days rolling rules or fixed visa limits.',
    keywords: ['Schengen calculator', '90/180 rule', 'visa stay limit', 'overstay check'],
    formula: 'Days Used in Rolling 180-Day Window = Count of unique stay days within [Check Date − 179 days, Check Date]',
    example: 'A 30-day trip in May and a 25-day trip in July use 55 of 90 permitted Schengen days (35 remaining).',
    dataSource: 'EU Schengen Borders Code 90/180 rolling window formula (informational tool; confirm with border authorities).',
  },
  {
    id: 83, slug: 'document-expiry-reminder', name: 'Travel Document Expiry Reminder', category: 'visa-documents', icon: 'BellRing',
    shortDesc: 'Track passport, visa, global entry, and driving permit expiry dates locally in your browser.',
    intro: 'Store your travel document expiry milestones privately in browser localStorage with automatic renewal countdown alerts and `.ics` calendar export.',
    keywords: ['expiry tracker', 'passport reminder', 'visa renewal', 'ICS calendar'],
    dataSource: 'Stored locally in your browser only — never transmitted to any external server.',
  },
  {
    id: 84, slug: 'travel-requirements', name: 'International Travel Requirements Explorer', category: 'visa-documents', icon: 'ShieldAlert',
    shortDesc: 'Inspect passport validity, electrical plugs, driving side, arrival cards, and official government links.',
    intro: 'Quick pre-departure briefing combining verified country logistics with direct official government entry-requirement links.',
    keywords: ['entry requirements', 'arrival card', 'travel prep', 'official portals'],
    dataSource: 'Official National Immigration Portals (Last verified Nov 2026).',
  },
  {
    id: 85, slug: 'travel-itinerary-generator', name: 'Travel Itinerary Generator', category: 'visa-documents', icon: 'FileText',
    shortDesc: 'Generate a clean, structured travel itinerary summary formatted for trip planning and visa packets.',
    intro: 'Enter flights, hotel reservations, and daily sightseeing plans to produce a formatted, printable, downloadable itinerary document.',
    keywords: ['visa itinerary', 'trip summary', 'travel schedule', 'download itinerary'],
    example: 'Export a crisp day-by-day text itinerary including dates, cities, hotel names, and flight numbers.',
  },

  // CATEGORY I – WEATHER AND TRAVEL ENVIRONMENT (10)
  {
    id: 86, slug: 'destination-weather', name: 'Destination Weather Checker', category: 'weather-environment', icon: 'CloudSun', isPopular: true,
    shortDesc: 'Check live real-time weather, 7-day forecast, wind, humidity, and temperature charts for any city.',
    intro: 'Search any destination globally to view live Open-Meteo current conditions and a 7-day high/low temperature forecast.',
    keywords: ['destination weather', '7 day forecast', 'live weather', 'city temperature'],
    dataSource: 'Open-Meteo Forecast & Geocoding API (live weather models).',
  },
  {
    id: 87, slug: 'travel-weather-comparison', name: 'Travel Weather Comparison', category: 'weather-environment', icon: 'ThermometerSun',
    shortDesc: 'Compare live current weather and 7-day forecasts side-by-side for two international destinations.',
    intro: 'Deciding where to fly next week? Fetch real-time Open-Meteo conditions for two cities simultaneously and compare warmth, wind, and rain.',
    keywords: ['compare weather', 'city weather comparison', 'warmest destination'],
    dataSource: 'Open-Meteo Forecast API (live data).',
  },
  {
    id: 88, slug: 'best-travel-season', name: 'Best Travel Season Explorer', category: 'weather-environment', icon: 'CalendarHeart',
    shortDesc: 'Explore month-by-month temperature and rainfall patterns to pick the ideal season for 36 destinations.',
    intro: 'View 12-month climate curves (average temperature °C and rainy days) plus recommended peak and shoulder travel months.',
    keywords: ['best time to visit', 'travel season', 'monsoon check', 'monthly climate'],
    dataSource: 'Historical climatological monthly normals (planning guide).',
  },
  {
    id: 89, slug: 'travel-temperature-converter', name: 'Travel Temperature Converter', category: 'weather-environment', icon: 'Thermometer',
    shortDesc: 'Convert weather forecasts instantly between Celsius (°C), Fahrenheit (°F), and Kelvin (K) with clothing cues.',
    intro: 'Translate unfamiliar foreign weather forecasts into intuitive packing and layering recommendations.',
    keywords: ['C to F', 'F to C', 'temperature converter', 'weather conversion'],
    formula: '°F = (°C × 9/5) + 32; °C = (°F − 32) × 5/9; K = °C + 273.15',
    example: '22 °C equals 71.6 °F — ideal mild shirt-sleeve weather with a light evening layer.',
  },
  {
    id: 90, slug: 'rain-probability-checker', name: 'Rain Probability Checker', category: 'weather-environment', icon: 'CloudRain',
    shortDesc: 'Check live 7-day precipitation probability and expected rainfall volume (mm) for any city.',
    intro: 'Plan outdoor excursions and umbrella packing with real-time Open-Meteo daily rain percentages and millimeter totals.',
    keywords: ['rain forecast', 'precipitation chance', 'will it rain', 'umbrella check'],
    dataSource: 'Open-Meteo Forecast API (live precipitation models).',
  },
  {
    id: 91, slug: 'travel-uv-index', name: 'Travel UV Index Checker', category: 'weather-environment', icon: 'Sun',
    shortDesc: 'Check live current and 7-day peak UV index with WHO sun-protection guidance for any destination.',
    intro: 'See real-time UV radiation levels for beach, alpine, and desert destinations along with SPF and shade recommendations.',
    keywords: ['UV index', 'sun protection', 'SPF guide', 'beach UV'],
    dataSource: 'Open-Meteo Forecast API + WHO UV Index Scale.',
  },
  {
    id: 92, slug: 'trip-carbon-footprint', name: 'Trip Carbon Footprint Calculator', category: 'weather-environment', icon: 'Leaf',
    shortDesc: 'Calculate combined CO₂e emissions across flights, trains, cars, and hotel nights for an entire trip.',
    intro: 'Measure your holistic trip climate impact across transport modes and accommodation nights and compare low-carbon rail alternatives.',
    keywords: ['carbon footprint', 'trip CO2', 'eco travel', 'sustainable tourism'],
    formula: 'Total CO₂e = Flight CO₂e + Rail/Car CO₂e + (Hotel Nights × Lodging Factor)',
    dataSource: 'DEFRA / IEA Passenger Transport & Hospitality Emission Factors (estimated model).',
  },
  {
    id: 93, slug: 'travel-water-footprint', name: 'Travel Water Footprint Calculator', category: 'weather-environment', icon: 'Droplets',
    shortDesc: 'Estimate direct daily water consumption across hotel tier, showers, laundry, and pool/resort stays.',
    intro: 'Understand tourism water usage in water-stressed islands and coastal regions based on hospitality water-audit benchmarks.',
    keywords: ['water footprint', 'sustainable travel', 'hotel water use', 'eco tourism'],
    formula: 'Total Liters = Nights × Guests × (Accommodation Base L/day + Shower & Laundry Adjustments)',
    dataSource: 'Tourism hospitality water-use benchmarks (Gössling et al. / UNWTO estimates).',
  },
  {
    id: 94, slug: 'outdoor-weather-checker', name: 'Outdoor Activity Weather Checker', category: 'weather-environment', icon: 'Mountain',
    shortDesc: 'Evaluate live Open-Meteo conditions for hiking, beaches, cycling, or city walking at any destination.',
    intro: 'Combines live temperature, wind speed, rain chance, and UV index to give clear, practical activity readiness guidance.',
    keywords: ['hiking weather', 'beach weather', 'cycling forecast', 'outdoor travel'],
    dataSource: 'Open-Meteo Forecast API (live conditions).',
  },
  {
    id: 95, slug: 'destination-climate-explorer', name: 'Destination Climate Explorer', category: 'weather-environment', icon: 'BarChart3',
    shortDesc: 'Visualize 12-month temperature and rainy-day charts for 36 major international travel hubs.',
    intro: 'Interactive Recharts monthly climate explorer helping you avoid extreme heatwaves or peak monsoon months.',
    keywords: ['climate chart', 'monthly temperature', 'annual rainfall', 'destination climate'],
    dataSource: 'Climatological monthly averages (estimated seasonal guide).',
  },

  // CATEGORY J – TRAVEL PLANNING AND UTILITIES (5)
  {
    id: 96, slug: 'itinerary-planner', name: 'Trip Itinerary Planner', category: 'travel-planning', icon: 'Map', isPopular: true,
    shortDesc: 'Build, edit, save, and download a day-by-day travel schedule with times, places, and costs.',
    intro: 'Organize morning, afternoon, and evening activities across multiple trip days with automatic browser saving and text/JSON export.',
    keywords: ['itinerary planner', 'day by day trip', 'travel schedule', 'trip builder'],
    example: 'Create a 3-day Kyoto or Paris itinerary with time slots, locations, and estimated costs saved in your browser.',
  },
  {
    id: 97, slug: 'travel-checklist-generator', name: 'Travel Checklist Generator', category: 'travel-planning', icon: 'ClipboardCheck',
    shortDesc: 'Generate a pre-departure timeline checklist (4 weeks, 1 week, 24 hours before flight) with progress.',
    intro: 'Stay organized from booking day through boarding with interactive milestone checkboxes covering banking, roaming, home prep, and airport steps.',
    keywords: ['pre-departure checklist', 'trip countdown tasks', 'travel prep'],
    example: 'Track tasks across 30 days before, 7 days before, and departure day with instant download.',
  },
  {
    id: 98, slug: 'travel-notes-organizer', name: 'Travel Notes Organizer', category: 'travel-planning', icon: 'NotebookPen',
    shortDesc: 'Save categorized booking confirmations, restaurant picks, and transit tips privately in your browser.',
    intro: 'Keep trip notes organized by category (Flights, Stays, Food, Local Tips) with search, local persistence, and one-click export.',
    keywords: ['travel notes', 'trip journal', 'booking notes', 'offline notes'],
    dataSource: 'Saved privately in your browser localStorage.',
  },
  {
    id: 99, slug: 'group-trip-planner', name: 'Group Trip Planner', category: 'travel-planning', icon: 'Users',
    shortDesc: 'Coordinate travellers, assign tasks, track shared budgets, and export a group briefing sheet.',
    intro: 'Manage group member rosters, shared responsibilities (bookings, transfers, gear), and per-person budget estimates in one workspace.',
    keywords: ['group trip', 'friends vacation planner', 'shared itinerary', 'trip roles'],
    example: 'Coordinate 4–10 travellers with clear task owners and shared cost totals.',
  },
  {
    id: 100, slug: 'trip-countdown-calculator', name: 'Trip Countdown Calculator', category: 'travel-planning', icon: 'Hourglass', isPopular: true,
    shortDesc: 'Live second-by-second countdown timer to your departure date with smart preparation milestones.',
    intro: 'Enter your destination and departure date/time to watch a live countdown in days, hours, minutes, and seconds plus booking milestones.',
    keywords: ['trip countdown', 'vacation timer', 'days until travel', 'departure countdown'],
    formula: 'Remaining = Target Departure Timestamp − Current Local Timestamp',
    example: 'Live ticking countdown to your next international flight with automatic passport and check-in milestones.',
  },
  // Additional Specialized Hotel, Transport & Expense Tools (101–105)
  {
    id: 101, slug: 'hotel-price-per-night-calculator', name: 'Hotel Price Per Night Calculator', category: 'travel-calculators', icon: 'Building2',
    shortDesc: 'Compute the true all-in price per night from a total hotel bill including taxes and fees.',
    intro: 'Divide a lump-sum hotel or vacation rental quote across nights, rooms, and guests to compare nightly value accurately.',
    keywords: ['hotel price per night', 'nightly rate', 'accommodation rate', 'hotel comparison'],
    formula: 'All-In Nightly Rate = (Total Checkout Bill + Extra Fees) ÷ (Nights × Rooms)',
    example: '$940 total for 5 nights (plus $60 cleaning fee) = $200.00/night effective.',
  },
  {
    id: 102, slug: 'room-sharing-cost-calculator', name: 'Room Sharing Cost Calculator', category: 'travel-calculators', icon: 'Users',
    shortDesc: 'Split hotel, villa, or suite bookings fairly across guests with custom night stays.',
    intro: 'Divide shared accommodation bills equally or proportionally by the number of nights each guest actually stays.',
    keywords: ['room sharing', 'split hotel cost', 'hotel roommate', 'villa split'],
    formula: 'Guest Share = Total Room Cost × (Guest Nights ÷ Sum of All Guest Nights)',
    example: 'A $1,200 4-night suite shared by Guest A (4 nights) and Guest B (2 nights): A pays $800, B pays $400.',
  },
  {
    id: 103, slug: 'hotel-stay-budget-calculator', name: 'Hotel Stay Budget Calculator', category: 'travel-calculators', icon: 'Wallet',
    shortDesc: 'Find the maximum nightly room rate you can afford from your total lodging budget.',
    intro: 'Work backwards from your total accommodation cap, tax rate, and nightly fees to see your real searchable nightly rate ceiling.',
    keywords: ['hotel budget', 'max nightly rate', 'accommodation planner', 'lodging budget'],
    formula: 'Max Base Rate = ((Total Lodging Budget ÷ (Nights × Rooms)) − Nightly Fees) ÷ (1 + Tax %)',
    example: '$1,000 budget for 5 nights with 12% tax and $10/night city fee allows up to $169.64/night base rate.',
  },
  {
    id: 104, slug: 'public-transport-budget-calculator', name: 'Public Transport Budget Calculator', category: 'travel-calculators', icon: 'Navigation',
    shortDesc: 'Compare pay-per-ride metro/bus fares against unlimited day or weekly transit passes.',
    intro: 'Enter expected daily rides, single-ticket price, airport transfers, and pass costs to pick the cheapest city transit option.',
    keywords: ['public transport', 'metro pass', 'bus budget', 'transit calculator', 'train pass'],
    formula: 'Pay-Per-Ride Total = (Daily Rides × Days × Fare) + Airport Transfers',
    example: '4 rides/day for 5 days at $2.80 ($56) vs. a $38 5-day pass saves $18 on city transit.',
  },
  {
    id: 105, slug: 'travel-expense-tracker', name: 'Travel Expense Tracker', category: 'travel-calculators', icon: 'Receipt', isPopular: true,
    shortDesc: 'Log trip expenses locally by category, track budget remaining, and export your ledger.',
    intro: 'Record flights, hotels, meals, local transit, and shopping directly in your browser (saved to localStorage) with live totals and text export.',
    keywords: ['expense tracker', 'travel log', 'trip spending', 'budget tracker', 'ledger'],
    formula: 'Remaining Budget = Trip Budget Target − Σ (Recorded Expense Items)',
    example: 'Log daily meals, transit, and tickets locally to monitor exact spend vs. your trip budget target.',
  },
];

function buildHowToUse(seed: RawToolSeed): string[] {
  if (seed.category === 'currency-money') {
    return [
      'Choose your base and target currencies from the dropdown menus.',
      'Enter your travel amount or fee parameters (all inputs validate automatically).',
      'Review the live ECB-backed calculation, copy the summary, or download it for your trip folder.',
    ];
  }
  if (seed.category === 'weather-environment') {
    return [
      'Search for a destination city or choose from popular global travel hubs.',
      'Inspect the live Open-Meteo forecast metrics, charts, or environmental footprint breakdown.',
      'Switch units or compare destinations, then copy or export your weather briefing.',
    ];
  }
  if (seed.category === 'visa-documents') {
    return [
      'Select your destination country and enter your passport or travel dates.',
      'Review the validity check, stay calculation, or checklist results immediately.',
      'Click the linked official government immigration portal to confirm current entry rules before departure.',
    ];
  }
  return [
    `Enter your trip details and preferred units inside the ${seed.name} workspace.`,
    'Click Calculate or Generate (or adjust inputs live) to inspect the itemized breakdown.',
    'Use Copy Result or Download Summary to save your figures, or click Reset to start a fresh plan.',
  ];
}

function buildHowItWorks(seed: RawToolSeed): string {
  const formulaNote = seed.formula ? ` Core calculation model: ${seed.formula}.` : '';
  const sourceNote = seed.dataSource ? ` Data reference: ${seed.dataSource}` : ' All calculations execute locally in your browser with zero latency and full privacy.';
  return `${seed.name} processes your inputs using standardized international travel formulas and validated numeric rules to deliver instant, transparent planning outputs.${formulaNote}${sourceNote}`;
}

function buildDefaultFaqs(seed: RawToolSeed): ToolFaq[] {
  if (seed.faqs && seed.faqs.length > 0) return seed.faqs;
  return [
    {
      q: `How accurate is the ${seed.name}?`,
      a: `It uses standard mathematical formulas${seed.dataSource ? ` and reliable open datasets (${seed.dataSource})` : ' calculated directly in your browser'}. Always treat planning estimates as guidance and verify final prices or rules with official providers.`,
    },
    {
      q: `Is my data saved or sent to external servers when using ${seed.name}?`,
      a: 'Personal trip inputs stay strictly in your browser. Tools that fetch live exchange rates, weather, or country facts only transmit the selected currency code or city query to the public open API.',
    },
    {
      q: `Can I export or share results from the ${seed.name}?`,
      a: 'Yes. Every tool page includes one-click Copy Result and Download Summary buttons so you can paste totals into your itinerary or share them with travel companions.',
    },
  ];
}

export const ALL_TOOLS: ToolDefinition[] = RAW_TOOLS.map((seed) => ({
  id: seed.id,
  slug: seed.slug,
  name: seed.name,
  shortDesc: seed.shortDesc,
  intro: seed.intro,
  category: seed.category,
  icon: seed.icon,
  keywords: seed.keywords,
  isPopular: seed.isPopular,
  formula: seed.formula,
  example: seed.example,
  dataSource: seed.dataSource,
  howToUse: buildHowToUse(seed),
  howItWorks: buildHowItWorks(seed),
  faqs: buildDefaultFaqs(seed),
}));

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: CategoryId): ToolDefinition[] {
  return ALL_TOOLS.filter((t) => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return ALL_TOOLS.filter((t) => t.isPopular);
}

export function getRelatedTools(tool: ToolDefinition, limit = 4): ToolDefinition[] {
  const sameCategory = ALL_TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug);
  return sameCategory.slice(0, limit);
}

export function searchTools(query: string, category?: CategoryId | 'all'): ToolDefinition[] {
  const q = query.trim().toLowerCase();
  return ALL_TOOLS.filter((tool) => {
    if (category && category !== 'all' && tool.category !== category) return false;
    if (!q) return true;
    return (
      tool.name.toLowerCase().includes(q) ||
      tool.shortDesc.toLowerCase().includes(q) ||
      tool.slug.toLowerCase().includes(q) ||
      tool.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });
}
