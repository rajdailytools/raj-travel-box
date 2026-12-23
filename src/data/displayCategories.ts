import { ALL_TOOLS, ToolDefinition } from './toolsRegistry';
import { COUNTRIES_DATA, CountryProfile } from './countriesData';

export type CircleTone = 'blue' | 'lime' | 'cyan';

export interface DisplayCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  tone: CircleTone;
  toolSlugs: string[];
  purpose: 'Budgeting' | 'Flight' | 'Accommodation' | 'Planning' | 'Logistics' | 'Transport' | 'International';
}

export const DISPLAY_CATEGORIES: DisplayCategory[] = [
  {
    slug: 'flight-air-travel',
    name: 'Flight & Air Travel Tools',
    shortName: 'Flight Tools',
    description: 'Flight duration, time zones, layovers, airport codes, distance, carbon & baggage limits.',
    icon: 'Plane',
    tone: 'blue',
    purpose: 'Flight',
    toolSlugs: [
      'flight-duration-calculator',
      'flight-time-zone-calculator',
      'flight-layover-calculator',
      'flight-baggage-calculator',
      'flight-time-calculator',
      'flight-distance-calculator',
      'airport-code-finder',
      'airport-information',
      'flight-connection-calculator',
      'flight-carbon-calculator',
      'flight-date-difference',
    ],
  },
  {
    slug: 'hotel-accommodation',
    name: 'Hotel & Accommodation Tools',
    shortName: 'Hotel Tools',
    description: 'Hotel checkout totals, nightly rate checks, room sharing splits, and lodging budgets.',
    icon: 'Building2',
    tone: 'lime',
    purpose: 'Accommodation',
    toolSlugs: [
      'hotel-cost-calculator',
      'hotel-price-per-night-calculator',
      'room-sharing-cost-calculator',
      'hotel-stay-budget-calculator',
      'travel-tax-calculator',
      'per-person-trip-cost',
      'travel-tip-calculator',
    ],
  },
  {
    slug: 'trip-planning',
    name: 'Trip Planning Tools',
    shortName: 'Trip Planners',
    description: 'End-to-end itinerary builders, countdowns, checklists, notes, and planning utilities.',
    icon: 'Map',
    tone: 'cyan',
    purpose: 'Planning',
    toolSlugs: [
      'itinerary-planner',
      'travel-budget-calculator',
      'trip-cost-calculator',
      'travel-checklist-generator',
      'travel-notes-organizer',
      'trip-countdown-calculator',
      'vacation-days-calculator',
      'group-trip-planner',
      'travel-itinerary-generator',
    ],
  },
  {
    slug: 'travel-budget-cost',
    name: 'Travel Budget & Cost Tools',
    shortName: 'Cost Calculators',
    description: 'Trip budgets, daily expenses, savings targets, insurance estimates & expense tracking.',
    icon: 'Calculator',
    tone: 'lime',
    purpose: 'Budgeting',
    toolSlugs: [
      'travel-budget-calculator',
      'trip-cost-calculator',
      'daily-travel-expense-calculator',
      'travel-expense-tracker',
      'group-travel-cost-splitter',
      'per-person-trip-cost',
      'travel-savings-calculator',
      'travel-insurance-calculator',
      'travel-budget-splitter',
      'foreign-travel-budget',
      'travel-tax-calculator',
      'travel-tip-calculator',
    ],
  },
  {
    slug: 'currency-conversion',
    name: 'Currency Conversion Tools',
    shortName: 'Currency Tools',
    description: 'Live ECB currency converters, multi-currency tables, FX fees & historical rate charts.',
    icon: 'ArrowLeftRight',
    tone: 'blue',
    purpose: 'Budgeting',
    toolSlugs: [
      'currency-converter',
      'multi-currency-converter',
      'exchange-rate-calculator',
      'foreign-travel-budget',
      'currency-exchange-fee',
      'international-spending-calculator',
      'currency-comparison',
      'exchange-rate-history',
      'country-currency-finder',
      'travel-budget-splitter',
    ],
  },
  {
    slug: 'distance-route',
    name: 'Distance & Route Tools',
    shortName: 'Map & Distance',
    description: 'City-to-city distance, multi-stop air miles, driving routes, and ETA planners.',
    icon: 'MapPin',
    tone: 'cyan',
    purpose: 'Transport',
    toolSlugs: [
      'distance-between-cities',
      'trip-distance-calculator',
      'flight-distance-calculator',
      'driving-time-calculator',
      'route-cost-calculator',
      'road-trip-planner',
    ],
  },
  {
    slug: 'fuel-transport',
    name: 'Fuel & Transport Cost Tools',
    shortName: 'Transport Tools',
    description: 'Fuel cost, mileage efficiency, EV range, parking fees, and public transit budgets.',
    icon: 'Car',
    tone: 'blue',
    purpose: 'Transport',
    toolSlugs: [
      'fuel-cost-calculator',
      'public-transport-budget-calculator',
      'mileage-calculator',
      'fuel-consumption-calculator',
      'fuel-cost-per-km',
      'ev-trip-range-calculator',
      'parking-cost-calculator',
      'route-cost-calculator',
      'road-trip-cost-calculator',
    ],
  },
  {
    slug: 'packing-checklist',
    name: 'Packing Checklist Tools',
    shortName: 'Packing Tools',
    description: 'Smart packing lists, luggage weights, cabin dimensions, volume & wardrobe planners.',
    icon: 'Luggage',
    tone: 'lime',
    purpose: 'Logistics',
    toolSlugs: [
      'packing-list-generator',
      'baggage-weight-calculator',
      'luggage-weight-converter',
      'suitcase-size-calculator',
      'travel-essentials-checklist',
      'family-packing-list',
      'business-packing-list',
      'travel-clothing-planner',
      'luggage-volume-calculator',
      'trip-packing-planner',
    ],
  },
  {
    slug: 'travel-itinerary',
    name: 'Travel Itinerary Tools',
    shortName: 'Itineraries',
    description: 'Day-by-day trip schedules, destination finders, weather checks, and printable notes.',
    icon: 'ListChecks',
    tone: 'cyan',
    purpose: 'Planning',
    toolSlugs: [
      'itinerary-planner',
      'travel-itinerary-generator',
      'travel-notes-organizer',
      'travel-checklist-generator',
      'destination-comparison',
      'destination-finder',
      'destination-weather',
      'best-travel-season',
    ],
  },
  {
    slug: 'holiday-vacation',
    name: 'Holiday & Vacation Planning',
    shortName: 'Vacations',
    description: 'Leave day optimizers, climate guides, outdoor weather, and trip countdown clocks.',
    icon: 'CloudSun',
    tone: 'lime',
    purpose: 'Planning',
    toolSlugs: [
      'vacation-days-calculator',
      'trip-countdown-calculator',
      'best-travel-season',
      'destination-weather',
      'travel-weather-comparison',
      'rain-probability-checker',
      'travel-uv-index',
      'outdoor-weather-checker',
      'destination-climate-explorer',
      'travel-temperature-converter',
    ],
  },
  {
    slug: 'international-travel',
    name: 'International Travel Tools',
    shortName: 'International',
    description: 'Country facts, calling codes, capitals, flags, languages, plugs, and sustainability.',
    icon: 'Globe',
    tone: 'blue',
    purpose: 'International',
    toolSlugs: [
      'country-information',
      'country-comparison',
      'country-calling-code',
      'country-capital-finder',
      'country-flag-explorer',
      'country-currency-finder',
      'country-language-finder',
      'country-continent-finder',
      'trip-carbon-footprint',
      'travel-water-footprint',
    ],
  },
  {
    slug: 'visa-document-planning',
    name: 'Visa & Travel Document Planning',
    shortName: 'Visa & Docs',
    description: 'Passport validity dates, 90/180 stay rules, photo specs & official visa portal links.',
    icon: 'FileCheck2',
    tone: 'cyan',
    purpose: 'International',
    toolSlugs: [
      'passport-expiry-checker',
      'passport-validity-calculator',
      'travel-document-checklist',
      'visa-information-finder',
      'visa-stay-calculator',
      'passport-photo-size-guide',
      'travel-consent-checklist',
      'document-expiry-reminder',
      'travel-requirements',
    ],
  },
  {
    slug: 'group-travel',
    name: 'Group Travel Tools',
    shortName: 'Group Travel',
    description: 'Split costs fairly, organize group trips, share rooms, and plan global calls.',
    icon: 'Users',
    tone: 'lime',
    purpose: 'Planning',
    toolSlugs: [
      'group-travel-cost-splitter',
      'group-trip-planner',
      'room-sharing-cost-calculator',
      'per-person-trip-cost',
      'family-packing-list',
      'meeting-time-planner',
      'travel-expense-tracker',
    ],
  },
  {
    slug: 'road-trip',
    name: 'Road Trip Tools',
    shortName: 'Road Trips',
    description: 'Multi-day drives, fuel totals, highway tolls, parking fees, and car safety lists.',
    icon: 'Route',
    tone: 'blue',
    purpose: 'Transport',
    toolSlugs: [
      'road-trip-cost-calculator',
      'road-trip-planner',
      'road-trip-checklist',
      'fuel-cost-calculator',
      'mileage-calculator',
      'fuel-consumption-calculator',
      'fuel-cost-per-km',
      'driving-time-calculator',
      'ev-trip-range-calculator',
      'parking-cost-calculator',
    ],
  },
  {
    slug: 'travel-time-date',
    name: 'Travel Time & Date Tools',
    shortName: 'Time & Dates',
    description: 'World clocks, time zone converters, jet lag recovery, sunrise/sunset & date math.',
    icon: 'Clock',
    tone: 'cyan',
    purpose: 'Logistics',
    toolSlugs: [
      'world-clock',
      'time-zone-converter',
      'jet-lag-calculator',
      'date-difference-calculator',
      'travel-date-calculator',
      'international-date-calculator',
      'country-time-finder',
      'utc-converter',
      'meeting-time-planner',
      'sunrise-sunset-finder',
      'daylight-hours-calculator',
    ],
  },
];

export const TOP_NAV_PILLS = [
  { label: 'Travel Tools', to: '/all-tools', icon: 'Plane' },
  { label: 'Trip Planners', to: '/categories/trip-planning', icon: 'CalendarDays' },
  { label: 'Cost Calculators', to: '/categories/travel-budget-cost', icon: 'Calculator' },
  { label: 'Currency Tools', to: '/categories/currency-conversion', icon: 'ArrowLeftRight' },
  { label: 'Map & Distance', to: '/categories/distance-route', icon: 'MapPin' },
  { label: 'Booking Tools', to: '/categories/hotel-accommodation', icon: 'Building2' },
  { label: 'Packing Tools', to: '/categories/packing-checklist', icon: 'Luggage' },
  { label: 'Transport Tools', to: '/categories/fuel-transport', icon: 'Car' },
];

export const QUICK_CATEGORY_PILLS = [
  { label: 'Flight Tools', to: '/categories/flight-air-travel', icon: 'Plane', color: 'text-[#0284C7]' },
  { label: 'Hotel Tools', to: '/categories/hotel-accommodation', icon: 'Building2', color: 'text-[#0369A1]' },
  { label: 'Transport Tools', to: '/categories/fuel-transport', icon: 'Car', color: 'text-[#0284C7]' },
  { label: 'Trip Planner', to: '/categories/trip-planning', icon: 'CalendarCheck', color: 'text-[#65A30D]' },
  { label: 'Currency Tools', to: '/categories/currency-conversion', icon: 'ArrowLeftRight', color: 'text-[#65A30D]' },
  { label: 'Distance Tools', to: '/categories/distance-route', icon: 'MapPin', color: 'text-[#0284C7]' },
];

export function getDisplayCategoryBySlug(slug: string): DisplayCategory | undefined {
  return DISPLAY_CATEGORIES.find((c) => c.slug === slug);
}

export function getToolsForDisplayCategory(cat: DisplayCategory): ToolDefinition[] {
  const bySlug = new Map(ALL_TOOLS.map((t) => [t.slug, t]));
  return cat.toolSlugs
    .map((s) => bySlug.get(s))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export function getToolTone(tool: ToolDefinition): CircleTone {
  switch (tool.category) {
    case 'travel-calculators':
    case 'packing-luggage':
      return 'lime';
    case 'currency-money':
    case 'flight-airport':
    case 'road-trip-driving':
      return 'blue';
    default:
      return 'cyan';
  }
}

export function getToolType(tool: ToolDefinition): 'Calculator' | 'Planner & Checklist' | 'Converter' | 'Lookup & Explorer' {
  const text = `${tool.name} ${tool.slug}`.toLowerCase();
  if (text.includes('converter')) return 'Converter';
  if (text.includes('checklist') || text.includes('planner') || text.includes('list') || text.includes('generator') || text.includes('tracker')) {
    return 'Planner & Checklist';
  }
  if (text.includes('finder') || text.includes('explorer') || text.includes('clock') || text.includes('information') || text.includes('comparison') || text.includes('guide') || text.includes('history')) {
    return 'Lookup & Explorer';
  }
  return 'Calculator';
}

export interface FeaturedCountryConfig {
  slug: string;
  iso2: string;
  label: string;
  dateFormat: string;
  unitSystem: 'Metric (km, kg, °C)' | 'Imperial (mi, lb, °F)' | 'Mixed (mi, kg, °C)';
  tipCustom: string;
  recommendedSlugs: string[];
}

export const FEATURED_COUNTRIES: FeaturedCountryConfig[] = [
  {
    slug: 'india',
    iso2: 'IN',
    label: 'India',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: '5% – 10% in restaurants if no service charge is added.',
    recommendedSlugs: ['currency-converter', 'travel-budget-calculator', 'fuel-cost-calculator', 'public-transport-budget-calculator', 'world-clock', 'passport-expiry-checker', 'destination-weather', 'packing-list-generator'],
  },
  {
    slug: 'usa',
    iso2: 'US',
    label: 'USA',
    dateFormat: 'MM/DD/YYYY',
    unitSystem: 'Imperial (mi, lb, °F)',
    tipCustom: '15% – 20% at restaurants and 10% – 15% for taxis is customary.',
    recommendedSlugs: ['travel-tip-calculator', 'currency-converter', 'road-trip-cost-calculator', 'hotel-cost-calculator', 'time-zone-converter', 'flight-layover-calculator', 'luggage-weight-converter', 'travel-insurance-calculator'],
  },
  {
    slug: 'uk',
    iso2: 'GB',
    label: 'UK',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Mixed (mi, kg, °C)',
    tipCustom: '10% – 12.5% when service charge is not already included.',
    recommendedSlugs: ['currency-converter', 'public-transport-budget-calculator', 'hotel-price-per-night-calculator', 'flight-duration-calculator', 'destination-weather', 'suitcase-size-calculator', 'passport-validity-calculator', 'travel-tax-calculator'],
  },
  {
    slug: 'canada',
    iso2: 'CA',
    label: 'Canada',
    dateFormat: 'YYYY-MM-DD',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: '15% – 20% in restaurants and cafes.',
    recommendedSlugs: ['currency-converter', 'road-trip-planner', 'fuel-cost-calculator', 'travel-tip-calculator', 'ev-trip-range-calculator', 'packing-list-generator', 'destination-weather', 'travel-budget-calculator'],
  },
  {
    slug: 'australia',
    iso2: 'AU',
    label: 'Australia',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: 'Tipping is optional; rounding up or 10% for exceptional service.',
    recommendedSlugs: ['flight-distance-calculator', 'jet-lag-calculator', 'currency-converter', 'road-trip-cost-calculator', 'travel-uv-index', 'packing-list-generator', 'time-zone-converter', 'trip-countdown-calculator'],
  },
  {
    slug: 'germany',
    iso2: 'DE',
    label: 'Germany',
    dateFormat: 'DD.MM.YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: '5% – 10% or rounding up directly to the server.',
    recommendedSlugs: ['visa-stay-calculator', 'currency-converter', 'public-transport-budget-calculator', 'travel-tax-calculator', 'hotel-cost-calculator', 'fuel-cost-per-km', 'itinerary-planner', 'travel-document-checklist'],
  },
  {
    slug: 'france',
    iso2: 'FR',
    label: 'France',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: 'Service is included by law; small change or 5% for great service.',
    recommendedSlugs: ['visa-stay-calculator', 'travel-tax-calculator', 'currency-converter', 'hotel-stay-budget-calculator', 'itinerary-planner', 'public-transport-budget-calculator', 'destination-weather', 'suitcase-size-calculator'],
  },
  {
    slug: 'uae',
    iso2: 'AE',
    label: 'UAE',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: '10% – 15% in restaurants when service charge is omitted.',
    recommendedSlugs: ['currency-converter', 'flight-layover-calculator', 'hotel-cost-calculator', 'travel-budget-calculator', 'travel-uv-index', 'airport-information', 'world-clock', 'travel-document-checklist'],
  },
  {
    slug: 'singapore',
    iso2: 'SG',
    label: 'Singapore',
    dateFormat: 'DD/MM/YYYY',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: 'Tipping is not expected; most restaurants include a 10% service charge.',
    recommendedSlugs: ['public-transport-budget-calculator', 'currency-converter', 'flight-connection-calculator', 'hotel-price-per-night-calculator', 'rain-probability-checker', 'itinerary-planner', 'passport-expiry-checker', 'airport-information'],
  },
  {
    slug: 'japan',
    iso2: 'JP',
    label: 'Japan',
    dateFormat: 'YYYY/MM/DD',
    unitSystem: 'Metric (km, kg, °C)',
    tipCustom: 'Tipping is not customary in Japan and is generally politely declined.',
    recommendedSlugs: ['currency-converter', 'foreign-travel-budget', 'public-transport-budget-calculator', 'jet-lag-calculator', 'best-travel-season', 'itinerary-planner', 'travel-expense-tracker', 'baggage-weight-calculator'],
  },
];

export function getFeaturedCountryBySlug(slug: string): {
  config: FeaturedCountryConfig;
  profile: CountryProfile;
} | undefined {
  const clean = slug.toLowerCase().replace(/\/+$/, '');
  const config = FEATURED_COUNTRIES.find((c) => c.slug === clean);
  if (!config) return undefined;
  const profile = COUNTRIES_DATA.find((c) => c.code === config.iso2);
  if (!profile) return undefined;
  return { config, profile };
}

export function getCountrySlugByIso2(iso2: string): string | undefined {
  return FEATURED_COUNTRIES.find((c) => c.iso2 === iso2)?.slug;
}
