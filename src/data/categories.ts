export type CategoryId =
  | 'travel-calculators'
  | 'currency-money'
  | 'flight-airport'
  | 'road-trip-driving'
  | 'packing-luggage'
  | 'time-world-clock'
  | 'country-destination'
  | 'visa-documents'
  | 'weather-environment'
  | 'travel-planning';

export interface ToolCategory {
  id: CategoryId;
  code: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accentHex: string;
  toolCount: number;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'travel-calculators',
    code: 'A',
    name: 'Travel Calculators',
    shortName: 'Calculators',
    description: 'Trip budgets, daily expenses, hotel math, group cost splits, savings targets, and tipping.',
    icon: 'Calculator',
    accentHex: '#0B7285',
    toolCount: 15,
  },
  {
    id: 'currency-money',
    code: 'B',
    name: 'Currency & Money Tools',
    shortName: 'Currency',
    description: 'Live ECB exchange rates, multi-currency tables, FX fee impact, taxes, and historical charts.',
    icon: 'Coins',
    accentHex: '#14A3A8',
    toolCount: 10,
  },
  {
    id: 'flight-airport',
    code: 'C',
    name: 'Flight & Airport Tools',
    shortName: 'Flights',
    description: 'Great-circle distances, flight duration, IATA/ICAO airport directory, layovers, and baggage.',
    icon: 'Plane',
    accentHex: '#0B7285',
    toolCount: 10,
  },
  {
    id: 'road-trip-driving',
    code: 'D',
    name: 'Road Trip & Driving Tools',
    shortName: 'Road Trips',
    description: 'Fuel economy, cost per km, EV range stops, route totals, parking fees, and driving checklists.',
    icon: 'Car',
    accentHex: '#F28C45',
    toolCount: 10,
  },
  {
    id: 'packing-luggage',
    code: 'E',
    name: 'Packing & Luggage Tools',
    shortName: 'Packing',
    description: 'Smart packing lists, cabin size checks, luggage volume, weight converters, and wardrobe planning.',
    icon: 'Luggage',
    accentHex: '#14A3A8',
    toolCount: 10,
  },
  {
    id: 'time-world-clock',
    code: 'F',
    name: 'Time & World Clock Tools',
    shortName: 'World Clock',
    description: 'Live global clocks, time zone converters, jet lag recovery schedules, UTC, and daylight hours.',
    icon: 'Clock',
    accentHex: '#0B7285',
    toolCount: 10,
  },
  {
    id: 'country-destination',
    code: 'G',
    name: 'Country & Destination Tools',
    shortName: 'Countries',
    description: 'Country profiles, side-by-side comparisons, calling codes, capitals, flags, languages, and finders.',
    icon: 'Globe',
    accentHex: '#14A3A8',
    toolCount: 10,
  },
  {
    id: 'visa-documents',
    code: 'H',
    name: 'Visa & Travel Document Utilities',
    shortName: 'Visa & Docs',
    description: 'Passport validity checks, 90/180 stay rules, official visa portals, photo specs, and checklists.',
    icon: 'FileCheck2',
    accentHex: '#F28C45',
    toolCount: 10,
  },
  {
    id: 'weather-environment',
    code: 'I',
    name: 'Weather & Travel Environment',
    shortName: 'Weather',
    description: 'Live Open-Meteo forecasts, rain probability, UV index, seasonal guides, carbon, and water footprints.',
    icon: 'CloudSun',
    accentHex: '#14A3A8',
    toolCount: 10,
  },
  {
    id: 'travel-planning',
    code: 'J',
    name: 'Travel Planning & Utilities',
    shortName: 'Planning',
    description: 'Day-by-day itinerary builders, trip countdowns, persistent travel notes, and group coordination.',
    icon: 'Map',
    accentHex: '#0B7285',
    toolCount: 5,
  },
];

export function getCategoryById(id: CategoryId): ToolCategory {
  return TOOL_CATEGORIES.find((c) => c.id === id) ?? TOOL_CATEGORIES[0];
}
