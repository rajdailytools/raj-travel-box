// Scalable live API service layer for RajTravelBox
// Uses open, license-respecting endpoints with explicit attribution, caching, and graceful error handling.

export interface LiveRatesResponse {
  base: string;
  date: string;
  rates: Record<string, number>;
  source: string;
  sourceUrl: string;
  isLive: boolean;
  fetchedAt: string;
  notice?: string;
}

export interface HistoricalRatesPoint {
  date: string;
  rate: number;
}

export interface HistoricalRatesResponse {
  base: string;
  target: string;
  points: HistoricalRatesPoint[];
  source: string;
  sourceUrl: string;
  isLive: boolean;
  fetchedAt: string;
  notice?: string;
}

export interface GeocodedPlace {
  name: string;
  country: string;
  country_code?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface LiveWeatherResponse {
  locationName: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    weatherCode: number;
    uvIndex: number;
    time: string;
  };
  daily: {
    dates: string[];
    tempMax: number[];
    tempMin: number[];
    rainProbMax: number[];
    precipitationSum: number[];
    uvIndexMax: number[];
    sunrise: string[];
    sunset: string[];
    daylightDurationSec: number[];
    weatherCode: number[];
  };
  source: string;
  sourceUrl: string;
  isLive: boolean;
  fetchedAt: string;
}

export interface LiveCountryRecord {
  name: string;
  officialName: string;
  cca2: string;
  cca3: string;
  capital: string;
  region: string;
  subregion: string;
  continents: string[];
  population: number;
  area: number;
  callingCode: string;
  currencies: { code: string; name: string; symbol: string }[];
  languages: string[];
  timezones: string[];
  flagPng: string;
  flagSvg: string;
}

const memoryCache = new Map<string, { data: unknown; expiresAt: number }>();

function getCached<T>(key: string): T | null {
  const hit = memoryCache.get(key);
  if (hit && hit.expiresAt > Date.now()) {
    return hit.data as T;
  }
  return null;
}

function setCached(key: string, data: unknown, ttlMs: number) {
  memoryCache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

export const SUPPORTED_CURRENCIES: { code: string; name: string; symbol: string }[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$' },
  { code: 'THB', name: 'Thai Baht', symbol: '฿' },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM' },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp' },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'MX$' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr' },
  { code: 'PLN', name: 'Polish Zloty', symbol: 'zł' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč' },
  { code: 'ILS', name: 'Israeli Shekel', symbol: '₪' },
];

// Clearly labelled offline reference rates (USD base) used ONLY if live ECB/Frankfurter network request fails
const FALLBACK_USD_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84.5,
  JPY: 152.0,
  AUD: 1.53,
  CAD: 1.39,
  CHF: 0.88,
  SGD: 1.34,
  CNY: 7.24,
  HKD: 7.78,
  NZD: 1.68,
  THB: 34.4,
  MYR: 4.44,
  IDR: 15850,
  PHP: 58.2,
  KRW: 1390,
  MXN: 20.1,
  BRL: 5.8,
  ZAR: 18.1,
  TRY: 34.6,
  SEK: 10.8,
  NOK: 11.0,
  DKK: 6.86,
  PLN: 4.04,
  CZK: 23.3,
  ILS: 3.68,
};

export async function fetchLatestExchangeRates(base = 'USD'): Promise<LiveRatesResponse> {
  const safeBase = base.toUpperCase();
  const cacheKey = `fx-latest-${safeBase}`;
  const cached = getCached<LiveRatesResponse>(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(`https://api.frankfurter.app/latest?from=${encodeURIComponent(safeBase)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rates: Record<string, number> = { [safeBase]: 1, ...(data.rates ?? {}) };
    const result: LiveRatesResponse = {
      base: safeBase,
      date: data.date || new Date().toISOString().slice(0, 10),
      rates,
      source: 'Frankfurter API (European Central Bank Reference Rates)',
      sourceUrl: 'https://www.frankfurter.app/',
      isLive: true,
      fetchedAt: new Date().toISOString(),
    };
    setCached(cacheKey, result, 15 * 60 * 1000);
    return result;
  } catch {
    const baseInUsd = FALLBACK_USD_RATES[safeBase] ?? 1;
    const derived: Record<string, number> = {};
    for (const [code, usdRate] of Object.entries(FALLBACK_USD_RATES)) {
      derived[code] = Number((usdRate / baseInUsd).toFixed(6));
    }
    return {
      base: safeBase,
      date: 'Offline Reference',
      rates: derived,
      source: 'Offline Reference Table (Live Frankfurter API unreachable)',
      sourceUrl: 'https://www.frankfurter.app/',
      isLive: false,
      fetchedAt: new Date().toISOString(),
      notice:
        'Live exchange rate feed could not be reached from your network. Showing clearly labelled offline reference ratios for estimation only.',
    };
  }
}

export async function fetchHistoricalExchangeRates(
  base: string,
  target: string,
  days = 30
): Promise<HistoricalRatesResponse> {
  const safeBase = base.toUpperCase();
  const safeTarget = target.toUpperCase();
  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - days * 86400000);
  const startStr = startDate.toISOString().slice(0, 10);
  const endStr = endDate.toISOString().slice(0, 10);

  const cacheKey = `fx-hist-${safeBase}-${safeTarget}-${days}`;
  const cached = getCached<HistoricalRatesResponse>(cacheKey);
  if (cached) return cached;

  if (safeBase === safeTarget) {
    return {
      base: safeBase,
      target: safeTarget,
      points: [
        { date: startStr, rate: 1 },
        { date: endStr, rate: 1 },
      ],
      source: 'Identity Rate (1:1)',
      sourceUrl: 'https://www.frankfurter.app/',
      isLive: true,
      fetchedAt: new Date().toISOString(),
    };
  }

  try {
    const url = `https://api.frankfurter.app/${startStr}..${endStr}?from=${encodeURIComponent(
      safeBase
    )}&to=${encodeURIComponent(safeTarget)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const entries = Object.entries(data.rates || {}) as [string, Record<string, number>][];
    const points: HistoricalRatesPoint[] = entries
      .map(([date, obj]) => ({ date, rate: obj[safeTarget] }))
      .filter((p) => typeof p.rate === 'number')
      .sort((a, b) => a.date.localeCompare(b.date));

    const result: HistoricalRatesResponse = {
      base: safeBase,
      target: safeTarget,
      points,
      source: 'Frankfurter API (European Central Bank Historical Series)',
      sourceUrl: 'https://www.frankfurter.app/',
      isLive: true,
      fetchedAt: new Date().toISOString(),
    };
    setCached(cacheKey, result, 30 * 60 * 1000);
    return result;
  } catch {
    return {
      base: safeBase,
      target: safeTarget,
      points: [],
      source: 'Frankfurter API (Unavailable)',
      sourceUrl: 'https://www.frankfurter.app/',
      isLive: false,
      fetchedAt: new Date().toISOString(),
      notice:
        'Historical ECB rate data could not be loaded right now. Please check your connection and try again.',
    };
  }
}

export async function geocodeLocation(query: string): Promise<GeocodedPlace[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const cacheKey = `geo-${trimmed.toLowerCase()}`;
  const cached = getCached<GeocodedPlace[]>(cacheKey);
  if (cached) return cached;

  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=6&language=en&format=json`
  );
  if (!res.ok) throw new Error(`Geocoding failed (${res.status})`);
  const data = await res.json();
  const results: GeocodedPlace[] = (data.results ?? []).map((r: Record<string, unknown>) => ({
    name: String(r.name ?? ''),
    country: String(r.country ?? ''),
    country_code: r.country_code ? String(r.country_code) : undefined,
    admin1: r.admin1 ? String(r.admin1) : undefined,
    latitude: Number(r.latitude),
    longitude: Number(r.longitude),
    timezone: String(r.timezone ?? 'UTC'),
  }));
  setCached(cacheKey, results, 60 * 60 * 1000);
  return results;
}

export async function fetchLiveWeather(
  latitude: number,
  longitude: number,
  locationName: string,
  country: string
): Promise<LiveWeatherResponse> {
  const cacheKey = `wx-${latitude.toFixed(2)}-${longitude.toFixed(2)}`;
  const cached = getCached<LiveWeatherResponse>(cacheKey);
  if (cached) return cached;

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,uv_index` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,daylight_duration,uv_index_max,precipitation_sum,precipitation_probability_max` +
    `&timezone=auto&forecast_days=7`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
  const data = await res.json();

  const result: LiveWeatherResponse = {
    locationName,
    country,
    latitude,
    longitude,
    timezone: data.timezone || 'UTC',
    current: {
      temperature: data.current?.temperature_2m ?? 0,
      apparentTemperature: data.current?.apparent_temperature ?? 0,
      humidity: data.current?.relative_humidity_2m ?? 0,
      windSpeed: data.current?.wind_speed_10m ?? 0,
      precipitation: data.current?.precipitation ?? 0,
      weatherCode: data.current?.weather_code ?? 0,
      uvIndex: data.current?.uv_index ?? 0,
      time: data.current?.time ?? new Date().toISOString(),
    },
    daily: {
      dates: data.daily?.time ?? [],
      tempMax: data.daily?.temperature_2m_max ?? [],
      tempMin: data.daily?.temperature_2m_min ?? [],
      rainProbMax: data.daily?.precipitation_probability_max ?? [],
      precipitationSum: data.daily?.precipitation_sum ?? [],
      uvIndexMax: data.daily?.uv_index_max ?? [],
      sunrise: data.daily?.sunrise ?? [],
      sunset: data.daily?.sunset ?? [],
      daylightDurationSec: data.daily?.daylight_duration ?? [],
      weatherCode: data.daily?.weather_code ?? [],
    },
    source: 'Open-Meteo Forecast API (NOAA / DWD / ECMWF Open Weather Models)',
    sourceUrl: 'https://open-meteo.com/',
    isLive: true,
    fetchedAt: new Date().toISOString(),
  };

  setCached(cacheKey, result, 15 * 60 * 1000);
  return result;
}

export function describeWmoCode(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code <= 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Fog & mist';
  if (code >= 51 && code <= 57) return 'Light drizzle';
  if (code >= 61 && code <= 65) return 'Rain showers';
  if (code >= 66 && code <= 67) return 'Freezing rain';
  if (code >= 71 && code <= 77) return 'Snowfall';
  if (code >= 80 && code <= 82) return 'Heavy rain showers';
  if (code >= 85 && code <= 86) return 'Snow showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Variable sky';
}

export async function fetchLiveCountriesDirectory(): Promise<{
  countries: LiveCountryRecord[];
  isLive: boolean;
  source: string;
}> {
  const cacheKey = 'rest-countries-all';
  const cached = getCached<{ countries: LiveCountryRecord[]; isLive: boolean; source: string }>(cacheKey);
  if (cached) return cached;

  const res = await fetch(
    'https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,subregion,languages,currencies,idd,timezones,flags,population,area,continents'
  );
  if (!res.ok) throw new Error(`REST Countries HTTP ${res.status}`);
  const raw = await res.json();
  const countries: LiveCountryRecord[] = (Array.isArray(raw) ? raw : [])
    .map((c: Record<string, unknown>) => {
      const nameObj = (c.name as Record<string, string>) || {};
      const idd = (c.idd as { root?: string; suffixes?: string[] }) || {};
      const callingCode = idd.root
        ? `${idd.root}${idd.suffixes && idd.suffixes.length === 1 ? idd.suffixes[0] : ''}`
        : 'N/A';
      const currObj = (c.currencies as Record<string, { name?: string; symbol?: string }>) || {};
      const currencies = Object.entries(currObj).map(([code, val]) => ({
        code,
        name: val.name || code,
        symbol: val.symbol || code,
      }));
      const langObj = (c.languages as Record<string, string>) || {};
      const flagsObj = (c.flags as { png?: string; svg?: string }) || {};
      return {
        name: nameObj.common || 'Unknown',
        officialName: nameObj.official || nameObj.common || 'Unknown',
        cca2: String(c.cca2 || ''),
        cca3: String(c.cca3 || ''),
        capital: Array.isArray(c.capital) && c.capital.length > 0 ? String(c.capital[0]) : 'N/A',
        region: String(c.region || 'Other'),
        subregion: String(c.subregion || ''),
        continents: Array.isArray(c.continents) ? (c.continents as string[]) : [],
        population: Number(c.population || 0),
        area: Number(c.area || 0),
        callingCode,
        currencies,
        languages: Object.values(langObj),
        timezones: Array.isArray(c.timezones) ? (c.timezones as string[]) : [],
        flagPng: flagsObj.png || '',
        flagSvg: flagsObj.svg || '',
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const payload = {
    countries,
    isLive: true,
    source: 'REST Countries Open Dataset (restcountries.com)',
  };
  setCached(cacheKey, payload, 60 * 60 * 1000);
  return payload;
}
