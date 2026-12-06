import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { AIRPORTS_AND_CITIES, findAirportByIata } from '../data/airportsAndCities';
import {
  describeWmoCode,
  fetchLiveWeather,
  geocodeLocation,
  LiveWeatherResponse,
} from '../services/travelApis';
import { formatNumber } from '../utils/travelMath';
import { DataSourceNotice, FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function WeatherPlanningToolsEngine({ slug }: Props) {
  switch (slug) {
    // Category I: Weather & Travel Environment
    case 'destination-weather':
      return <LiveDestinationWeather mode="general" />;
    case 'rain-probability-checker':
      return <LiveDestinationWeather mode="rain" />;
    case 'travel-uv-index':
      return <LiveDestinationWeather mode="uv" />;
    case 'outdoor-weather-checker':
      return <LiveDestinationWeather mode="outdoor" />;
    case 'travel-weather-comparison':
      return <WeatherComparisonTool />;
    case 'best-travel-season':
    case 'destination-climate-explorer':
      return <ClimateSeasonExplorer showBar={slug === 'destination-climate-explorer'} />;
    case 'travel-temperature-converter':
      return <TemperatureConverterTool />;
    case 'trip-carbon-footprint':
      return <TripCarbonFootprintTool />;
    case 'travel-water-footprint':
      return <WaterFootprintTool />;

    // Category J: Travel Planning & Utilities
    case 'itinerary-planner':
      return <DayByDayItineraryPlanner />;
    case 'travel-checklist-generator':
      return <TimelineChecklistTool />;
    case 'travel-notes-organizer':
      return <TravelNotesOrganizer />;
    case 'group-trip-planner':
      return <GroupTripPlannerTool />;
    case 'trip-countdown-calculator':
      return <TripCountdownTool />;
    default:
      return <LiveDestinationWeather mode="general" />;
  }
}

function LiveDestinationWeather({ mode }: { mode: 'general' | 'rain' | 'uv' | 'outdoor' }) {
  const [query, setQuery] = useState('Santorini');
  const [wx, setWx] = useState<LiveWeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchCity = async (name: string) => {
    setLoading(true);
    setError('');
    try {
      const results = await geocodeLocation(name);
      if (results.length === 0) {
        setError(`Could not find "${name}". Try another international city.`);
      } else {
        const place = results[0];
        const forecast = await fetchLiveWeather(place.latitude, place.longitude, place.name, place.country);
        setWx(forecast);
      }
    } catch {
      setError('Unable to fetch live weather from Open-Meteo right now. Please retry.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchCity('Santorini');
  }, []);

  const chartData = useMemo(() => {
    if (!wx) return [];
    return wx.daily.dates.map((date, idx) => ({
      date: date.slice(5),
      max: wx.daily.tempMax[idx],
      min: wx.daily.tempMin[idx],
      rainProb: wx.daily.rainProbMax[idx],
      rainMm: wx.daily.precipitationSum[idx],
      uvMax: wx.daily.uvIndexMax[idx],
    }));
  }, [wx]);

  const uvLevel = (uv: number) =>
    uv < 3 ? 'Low (SPF 15+)' : uv < 6 ? 'Moderate (SPF 30+ & Hat)' : uv < 8 ? 'High (SPF 30–50, Seek Shade)' : uv < 11 ? 'Very High (SPF 50+ Required)' : 'Extreme (Avoid Midday Sun)';

  const outdoorScore = wx
    ? wx.current.precipitation > 1 || wx.current.windSpeed > 38
      ? 'Challenging (Rain or High Wind)'
      : wx.current.temperature >= 14 && wx.current.temperature <= 29
      ? 'Great for Hiking & Sightseeing'
      : 'Dress for Temperature Extremes'
    : '—';

  const summary = wx
    ? `Live Weather for ${wx.locationName}, ${wx.country}\nCurrent: ${wx.current.temperature}°C (${describeWmoCode(wx.current.weatherCode)}), Wind ${wx.current.windSpeed} km/h, Humidity ${wx.current.humidity}%, UV ${wx.current.uvIndex}\n7-Day Peak Rain Chance: ${Math.max(...wx.daily.rainProbMax)}% | Peak UV: ${Math.max(...wx.daily.uvIndexMax)}\nSource: ${wx.source}`
    : '';

  return (
    <div className="space-y-6">
      <form onSubmit={(e) => { e.preventDefault(); searchCity(query); }} className="flex flex-col sm:flex-row gap-3">
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search any destination city (e.g., Tokyo, Zurich, Bali, London)..." className={`${INPUT_CLASS} flex-1`} />
        <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold cursor-pointer whitespace-nowrap">
          <Search className="w-4 h-4" /> {loading ? 'Fetching...' : 'Get Live Forecast'}
        </button>
      </form>

      {error && <p className="text-sm text-[#DC742D]">{error}</p>}

      {wx && (
        <>
          <MetricGrid
            metrics={
              mode === 'rain'
                ? [
                    { label: `Today Rain Chance (${wx.locationName})`, value: `${wx.daily.rainProbMax[0] ?? 0}%`, sublabel: `Expected volume: ${wx.daily.precipitationSum[0] ?? 0} mm`, emphasis: true },
                    { label: '7-Day Peak Rain Probability', value: `${Math.max(...wx.daily.rainProbMax)}%`, sublabel: 'Maximum daily chance this week' },
                    { label: 'Current Humidity & Sky', value: `${wx.current.humidity}%`, sublabel: describeWmoCode(wx.current.weatherCode) },
                  ]
                : mode === 'uv'
                ? [
                    { label: `Peak UV Today (${wx.locationName})`, value: `${wx.daily.uvIndexMax[0] ?? 0}`, sublabel: uvLevel(wx.daily.uvIndexMax[0] ?? 0), emphasis: true },
                    { label: 'Current Live UV Index', value: `${wx.current.uvIndex}`, sublabel: 'WHO UV Index scale (0–11+)' },
                    { label: '7-Day Max UV', value: `${Math.max(...wx.daily.uvIndexMax)}`, sublabel: 'Pack sunglasses & broad-spectrum SPF' },
                  ]
                : mode === 'outdoor'
                ? [
                    { label: `Outdoor Readiness (${wx.locationName})`, value: outdoorScore, sublabel: `${wx.current.temperature}°C · ${describeWmoCode(wx.current.weatherCode)}`, emphasis: true },
                    { label: 'Wind Speed', value: `${wx.current.windSpeed} km/h`, sublabel: `Humidity ${wx.current.humidity}%` },
                    { label: 'Rain Risk & Peak UV', value: `${wx.daily.rainProbMax[0] ?? 0}% / UV ${wx.daily.uvIndexMax[0] ?? 0}` },
                  ]
                : [
                    { label: `Now in ${wx.locationName}, ${wx.country}`, value: `${wx.current.temperature}°C`, sublabel: `${describeWmoCode(wx.current.weatherCode)} · Feels like ${wx.current.apparentTemperature}°C`, emphasis: true },
                    { label: 'Wind & Humidity', value: `${wx.current.windSpeed} km/h`, sublabel: `Relative humidity ${wx.current.humidity}%` },
                    { label: 'Today Range & Rain', value: `${wx.daily.tempMin[0]}° / ${wx.daily.tempMax[0]}°C`, sublabel: `Rain chance ${wx.daily.rainProbMax[0]}%` },
                  ]
            }
          />

          <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              {mode === 'rain' ? (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#72828E' }} />
                  <YAxis unit="%" tick={{ fontSize: 11, fill: '#72828E' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="rainProb" name="Rain Probability (%)" fill="#0B7285" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : mode === 'uv' ? (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#72828E' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#72828E' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="uvMax" name="Peak UV Index" fill="#F28C45" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#72828E' }} />
                  <YAxis unit="°C" tick={{ fontSize: 11, fill: '#72828E' }} />
                  <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                  <Line type="monotone" dataKey="max" name="Daily High (°C)" stroke="#F28C45" strokeWidth={2.2} />
                  <Line type="monotone" dataKey="min" name="Daily Low (°C)" stroke="#0B7285" strokeWidth={2.2} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          <DataSourceNotice source={wx.source} sourceUrl={wx.sourceUrl} lastUpdated={wx.current.time} isLive={wx.isLive} />
          <ToolActionBar copyText={summary} downloadFilename={`weather-${wx.locationName}.txt`} downloadContent={summary} />
        </>
      )}
    </div>
  );
}

function WeatherComparisonTool() {
  const [c1, setC1] = useState('KIX');
  const [c2, setC2] = useState('DPS');
  const [wx1, setWx1] = useState<LiveWeatherResponse | null>(null);
  const [wx2, setWx2] = useState<LiveWeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const a = findAirportByIata(c1);
    const b = findAirportByIata(c2);
    if (!a || !b) return;
    let active = true;
    setLoading(true);
    Promise.all([
      fetchLiveWeather(a.lat, a.lng, a.city, a.country),
      fetchLiveWeather(b.lat, b.lng, b.city, b.country),
    ])
      .then(([r1, r2]) => {
        if (active) { setWx1(r1); setWx2(r2); }
      })
      .catch(() => {})
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [c1, c2]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Destination A</FieldLabel>
          <select value={c1} onChange={(e) => setC1(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Destination B</FieldLabel>
          <select value={c2} onChange={(e) => setC2(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
      </div>

      {loading && <p className="text-sm text-[#72828E]">Loading live Open-Meteo forecasts for both destinations...</p>}

      {wx1 && wx2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[wx1, wx2].map((w) => (
            <div key={w.locationName} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-5 space-y-2">
              <div className="text-sm font-semibold text-[#72828E]">{w.locationName}, {w.country}</div>
              <div className="font-num text-3xl font-bold text-[#0B7285] dark:text-[#5EEAD4]">{w.current.temperature}°C</div>
              <div className="text-sm text-[#172C3A] dark:text-white">{describeWmoCode(w.current.weatherCode)}</div>
              <div className="text-xs text-[#72828E] font-num">
                High {w.daily.tempMax[0]}°C · Low {w.daily.tempMin[0]}°C · Rain {w.daily.rainProbMax[0]}% · Wind {w.current.windSpeed} km/h
              </div>
            </div>
          ))}
        </div>
      )}

      {wx1 && <DataSourceNotice source={wx1.source} sourceUrl={wx1.sourceUrl} lastUpdated={wx1.current.time} isLive />}
    </div>
  );
}

function ClimateSeasonExplorer({ showBar }: { showBar: boolean }) {
  const [iata, setIata] = useState('KIX');
  const city = findAirportByIata(iata) ?? AIRPORTS_AND_CITIES[7];

  const data = MONTH_LABELS.map((m, i) => ({
    month: m,
    tempC: city.monthlyAvgTempC[i],
    rainDays: city.monthlyRainDays[i],
  }));

  const summary = `Seasonal Climate Guide: ${city.city}, ${city.country}\nClimate: ${city.climateType}\nRecommended Months: ${city.bestMonths.join(', ')}\nWarmest Avg: ${Math.max(...city.monthlyAvgTempC)}°C | Coolest Avg: ${Math.min(...city.monthlyAvgTempC)}°C`;

  return (
    <div className="space-y-6">
      <div>
        <FieldLabel>Select Destination</FieldLabel>
        <select value={iata} onChange={(e) => setIata(e.target.value)} className={INPUT_CLASS}>
          {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
        </select>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Best Travel Months', value: city.bestMonths.join(' · '), sublabel: city.climateType, emphasis: true },
          { label: 'Annual Temp Range', value: `${Math.min(...city.monthlyAvgTempC)}°C – ${Math.max(...city.monthlyAvgTempC)}°C`, sublabel: 'Monthly daily averages' },
          { label: 'Driest / Wettest Month', value: `${Math.min(...city.monthlyRainDays)} – ${Math.max(...city.monthlyRainDays)} rain days`, sublabel: 'Average days with precipitation' },
        ]}
      />

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          {showBar ? (
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#72828E' }} />
              <YAxis tick={{ fontSize: 11, fill: '#72828E' }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="tempC" name="Avg Temp (°C)" fill="#0B7285" radius={[5, 5, 0, 0]} />
              <Bar dataKey="rainDays" name="Rainy Days" fill="#14A3A8" radius={[5, 5, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E3EDF1" opacity={0.4} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#72828E' }} />
              <YAxis tick={{ fontSize: 11, fill: '#72828E' }} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Line type="monotone" dataKey="tempC" name="Avg Temp (°C)" stroke="#F28C45" strokeWidth={2.4} />
              <Line type="monotone" dataKey="rainDays" name="Rainy Days / Mo" stroke="#0B7285" strokeWidth={2} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <ToolActionBar copyText={summary} downloadFilename={`climate-${city.city}.txt`} downloadContent={summary} />
    </div>
  );
}

function TemperatureConverterTool() {
  const [val, setVal] = useState(22);
  const [unit, setUnit] = useState<'C' | 'F' | 'K'>('C');

  const c = unit === 'C' ? val : unit === 'F' ? ((val - 32) * 5) / 9 : val - 273.15;
  const f = (c * 9) / 5 + 32;
  const k = c + 273.15;
  const dress = c < 5 ? 'Heavy winter coat, thermal layers & gloves' : c < 15 ? 'Medium jacket or warm sweater' : c < 24 ? 'Comfortable light layers / shirt sleeves' : 'Breathable summer wear, sun hat & hydration';

  const summary = `Temperature Conversion: ${c.toFixed(1)}°C = ${f.toFixed(1)}°F = ${k.toFixed(2)} K\nPacking Cue: ${dress}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Temperature Value</FieldLabel><input type="number" step="0.5" value={val} onChange={(e) => setVal(Number(e.target.value))} className={`${INPUT_CLASS} font-num`} /></div>
        <div>
          <FieldLabel>Scale</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'C' | 'F' | 'K')} className={INPUT_CLASS}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
            <option value="K">Kelvin (K)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Celsius (°C)', value: `${c.toFixed(1)} °C`, emphasis: true },
          { label: 'Fahrenheit (°F)', value: `${f.toFixed(1)} °F` },
          { label: 'Kelvin (K)', value: `${k.toFixed(2)} K`, sublabel: dress },
        ]}
      />

      <ToolActionBar onReset={() => { setVal(22); setUnit('C'); }} copyText={summary} downloadFilename="temperature-conversion.txt" downloadContent={summary} />
    </div>
  );
}

function TripCarbonFootprintTool() {
  const [flightKm, setFlightKm] = useState(4000);
  const [carKm, setCarKm] = useState(300);
  const [railKm, setRailKm] = useState(450);
  const [hotelNights, setHotelNights] = useState(6);

  const flightCo2 = flightKm * 0.165;
  const carCo2 = carKm * 0.171;
  const railCo2 = railKm * 0.035;
  const hotelCo2 = hotelNights * 18.5;
  const totalKg = flightCo2 + carCo2 + railCo2 + hotelCo2;

  const summary = `Total Trip Carbon Footprint Estimate\nFlights (${flightKm} km): ${Math.round(flightCo2)} kg\nCar (${carKm} km): ${Math.round(carCo2)} kg\nRail (${railKm} km): ${Math.round(railCo2)} kg\nHotels (${hotelNights} nights): ${Math.round(hotelCo2)} kg\nTotal: ${Math.round(totalKg)} kg CO₂e (${(totalKg / 1000).toFixed(2)} tonnes)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Flight Distance (km)</FieldLabel><input type="number" min={0} value={flightKm} onChange={(e) => setFlightKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Car Driving (km)</FieldLabel><input type="number" min={0} value={carKm} onChange={(e) => setCarKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Train / Rail (km)</FieldLabel><input type="number" min={0} value={railKm} onChange={(e) => setRailKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Hotel Nights</FieldLabel><input type="number" min={0} value={hotelNights} onChange={(e) => setHotelNights(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Trip Footprint', value: `${formatNumber(totalKg, 0)} kg CO₂e`, sublabel: `${(totalKg / 1000).toFixed(2)} metric tonnes`, emphasis: true },
          { label: 'Transport Share', value: `${Math.round(((flightCo2 + carCo2 + railCo2) / Math.max(1, totalKg)) * 100)}%`, sublabel: `Rail uses ~80% less CO₂ than cars` },
          { label: 'Accommodation Share', value: `${Math.round(hotelCo2)} kg`, sublabel: `${hotelNights} hotel night(s)` },
        ]}
      />

      <DataSourceNotice source="DEFRA / IEA Passenger Transport & Hospitality Factors (Planning Estimate)" isLive={false} />
      <ToolActionBar onReset={() => { setFlightKm(4000); setCarKm(300); setRailKm(450); setHotelNights(6); }} copyText={summary} downloadFilename="trip-carbon-footprint.txt" downloadContent={summary} />
    </div>
  );
}

function WaterFootprintTool() {
  const [nights, setNights] = useState(5);
  const [guests, setGuests] = useState(2);
  const [lodgingType, setLodgingType] = useState<'hostel' | 'hotel' | 'resort'>('hotel');

  const litersPerGuestDay = lodgingType === 'hostel' ? 180 : lodgingType === 'hotel' ? 350 : 720;
  const totalLiters = nights * guests * litersPerGuestDay;

  const summary = `Travel Water Footprint Estimate\n${nights} nights × ${guests} guests (${lodgingType})\nEstimated Direct Water Use: ${formatNumber(totalLiters, 0)} Liters (~${litersPerGuestDay} L/guest/day)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Nights</FieldLabel><input type="number" min={1} value={nights} onChange={(e) => setNights(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Guests</FieldLabel><input type="number" min={1} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Accommodation Tier</FieldLabel>
          <select value={lodgingType} onChange={(e) => setLodgingType(e.target.value as 'hostel' | 'hotel' | 'resort')} className={INPUT_CLASS}>
            <option value="hostel">Eco-Hostel / Guesthouse (~180 L/day)</option>
            <option value="hotel">Standard 3–4 Star Hotel (~350 L/day)</option>
            <option value="resort">Pool / Luxury Resort (~720 L/day)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Direct Water Use', value: `${formatNumber(totalLiters, 0)} L`, sublabel: `${(totalLiters * 0.264172).toFixed(0)} US gallons`, emphasis: true },
          { label: 'Per Guest / Day', value: `${litersPerGuestDay} L`, sublabel: 'Includes showers, linens & facility share' },
          { label: 'Towel-Reuse Savings Est.', value: `~${formatNumber(nights * guests * 35, 0)} L`, sublabel: 'Declining daily linen swaps' },
        ]}
      />

      <ToolActionBar onReset={() => { setNights(5); setGuests(2); setLodgingType('hotel'); }} copyText={summary} downloadFilename="travel-water-footprint.txt" downloadContent={summary} />
    </div>
  );
}

// CATEGORY J: TRAVEL PLANNING & UTILITIES
interface ItinActivity {
  id: string;
  day: number;
  time: string;
  activity: string;
  cost: number;
}

function DayByDayItineraryPlanner() {
  const KEY = 'rtb-itinerary-v1';
  const [items, setItems] = useState<ItinActivity[]>(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: '1', day: 1, time: '09:30', activity: 'Arrive & hotel bag drop in historic center', cost: 25 },
      { id: '2', day: 1, time: '14:00', activity: 'Old town walking route & riverside lookout', cost: 18 },
      { id: '3', day: 2, time: '08:30', activity: 'Morning train to mountain viewpoint & lunch', cost: 55 },
    ];
  });
  const [day, setDay] = useState(2);
  const [time, setTime] = useState('15:00');
  const [activity, setActivity] = useState('');
  const [cost, setCost] = useState(20);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch {}
  }, [items]);

  const add = () => {
    if (!activity.trim()) return;
    setItems((p) => [...p, { id: String(Date.now()), day, time, activity: activity.trim(), cost }].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time)));
    setActivity('');
  };

  const totalCost = items.reduce((acc, i) => acc + i.cost, 0);
  const summary = [
    'RajTravelBox Day-by-Day Itinerary',
    ...items.map((i) => `Day ${i.day} · ${i.time} — ${i.activity} ($${i.cost})`),
    `Total Planned Activity Cost: $${totalCost}`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input type="number" min={1} max={30} value={day} onChange={(e) => setDay(Math.max(1, Number(e.target.value)))} placeholder="Day" className={`${INPUT_CLASS} sm:col-span-2`} />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={`${INPUT_CLASS} sm:col-span-2`} />
        <input type="text" value={activity} onChange={(e) => setActivity(e.target.value)} placeholder="Add activity, transfer, or reservation..." className={`${INPUT_CLASS} sm:col-span-4`} />
        <input type="number" min={0} value={cost} onChange={(e) => setCost(Math.max(0, Number(e.target.value)))} placeholder="$ Cost" className={`${INPUT_CLASS} sm:col-span-2`} />
        <button type="button" onClick={add} className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold py-2.5 cursor-pointer">
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>

      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924]">
            <div className="flex items-center gap-3">
              <span className="font-num text-xs font-bold text-[#0B7285] dark:text-[#5EEAD4] w-20 shrink-0">Day {it.day} · {it.time}</span>
              <span className="text-sm text-[#172C3A] dark:text-white">{it.activity}</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-num text-xs font-semibold text-[#72828E]">${it.cost}</span>
              <button type="button" onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))} className="text-[#72828E] hover:text-red-500 cursor-pointer" aria-label="Remove activity">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <ToolActionBar copyText={summary} downloadFilename="trip-itinerary.txt" downloadContent={summary} />
    </div>
  );
}

const TIMELINE_TASKS = [
  { phase: '4 Weeks Before', text: 'Verify passport validity, visa/eTA approvals & travel insurance' },
  { phase: '4 Weeks Before', text: 'Reserve high-demand trains, timed museums & airport transfers' },
  { phase: '1 Week Before', text: 'Notify bank / verify zero-FX travel cards & order eSIM' },
  { phase: '1 Week Before', text: 'Download offline Google/OSM maps & language translation packs' },
  { phase: '24 Hours Before', text: 'Complete online airline check-in & weigh cabin/checked luggage' },
  { phase: 'Departure Day', text: 'Lock home, unplug appliances, pack passport & power bank in carry-on' },
];

function TimelineChecklistTool() {
  const [checked, setChecked] = useState<Record<number, boolean>>({ 0: true });
  const done = Object.values(checked).filter(Boolean).length;
  const summary = TIMELINE_TASKS.map((t, i) => `[${checked[i] ? 'x' : ' '}] (${t.phase}) ${t.text}`).join('\n');

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-[#172C3A] dark:text-white">Pre-Departure Timeline</span>
        <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{done} / {TIMELINE_TASKS.length}</span>
      </div>
      <div className="space-y-2">
        {TIMELINE_TASKS.map((t, i) => (
          <label key={i} className="flex items-start gap-3 p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] cursor-pointer">
            <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked((p) => ({ ...p, [i]: !p[i] }))} className="mt-0.5 w-4 h-4 accent-[#0B7285]" />
            <div>
              <span className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] block">{t.phase}</span>
              <span className={`text-sm ${checked[i] ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-[#DCE8F0]'}`}>{t.text}</span>
            </div>
          </label>
        ))}
      </div>
      <ToolActionBar onReset={() => setChecked({})} copyText={summary} downloadFilename="travel-timeline-checklist.txt" downloadContent={summary} />
    </div>
  );
}

interface TravelNote {
  id: string;
  category: string;
  title: string;
  body: string;
}

function TravelNotesOrganizer() {
  const KEY = 'rtb-travel-notes-v1';
  const [notes, setNotes] = useState<TravelNote[]>(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: '1', category: 'Flights & Transit', title: 'Airport Express Train', body: 'Platform 4 every 15 minutes — tap contactless card directly at gate.' },
      { id: '2', category: 'Food & Cafes', title: 'Local Neighborhood Picks', body: 'Book Friday evening table 48 hours ahead; carry small cash for street markets.' },
    ];
  });
  const [category, setCategory] = useState('Flights & Transit');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(notes)); } catch {}
  }, [notes]);

  const add = () => {
    if (!title.trim()) return;
    setNotes((p) => [{ id: String(Date.now()), category, title: title.trim(), body: body.trim() }, ...p]);
    setTitle('');
    setBody('');
  };

  const summary = notes.map((n) => `[${n.category}] ${n.title}\n${n.body}`).join('\n\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={INPUT_CLASS}>
          {['Flights & Transit', 'Stays & Check-In', 'Food & Cafes', 'Emergency & Contacts'].map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Note title..." className={INPUT_CLASS} />
        <textarea rows={2} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Confirmation codes, addresses, tips..." className={`${INPUT_CLASS} sm:col-span-2`} />
      </div>
      <button type="button" onClick={add} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold cursor-pointer">
        <Plus className="w-4 h-4" /> Save Note Locally
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {notes.map((n) => (
          <div key={n.id} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{n.category}</span>
              <button type="button" onClick={() => setNotes((p) => p.filter((x) => x.id !== n.id))} className="text-[#72828E] hover:text-red-500 cursor-pointer" aria-label="Delete note">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="font-semibold text-sm text-[#172C3A] dark:text-white">{n.title}</div>
            <p className="text-xs text-[#72828E] whitespace-pre-wrap">{n.body}</p>
          </div>
        ))}
      </div>

      <ToolActionBar copyText={summary} downloadFilename="travel-notes.txt" downloadContent={summary} />
    </div>
  );
}

function GroupTripPlannerTool() {
  const [tasks, setTasks] = useState([
    { id: '1', owner: 'Aarav', role: 'Accommodation & Airport Van Booking', budget: 1400, done: true },
    { id: '2', owner: 'Maya', role: 'Intercity Rail Passes & Museum Tickets', budget: 480, done: false },
    { id: '3', owner: 'Liam', role: 'Shared Grocery & First-Night Dinner', budget: 220, done: false },
  ]);
  const [owner, setOwner] = useState('');
  const [role, setRole] = useState('');
  const [budget, setBudget] = useState(150);

  const add = () => {
    if (!owner.trim() || !role.trim()) return;
    setTasks((p) => [...p, { id: String(Date.now()), owner: owner.trim(), role: role.trim(), budget, done: false }]);
    setOwner('');
    setRole('');
  };

  const totalBudget = tasks.reduce((a, t) => a + t.budget, 0);
  const membersCount = Math.max(1, new Set(tasks.map((t) => t.owner)).size);
  const summary = [
    `Group Trip Coordination (${membersCount} members | Total: $${totalBudget})`,
    ...tasks.map((t) => `[${t.done ? 'x' : ' '}] ${t.owner}: ${t.role} ($${t.budget})`),
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input type="text" value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Member name" className={`${INPUT_CLASS} sm:col-span-3`} />
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Assigned responsibility..." className={`${INPUT_CLASS} sm:col-span-5`} />
        <input type="number" min={0} value={budget} onChange={(e) => setBudget(Math.max(0, Number(e.target.value)))} placeholder="$ Est." className={`${INPUT_CLASS} sm:col-span-2`} />
        <button type="button" onClick={add} className="sm:col-span-2 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold py-2.5 cursor-pointer">Assign</button>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Group Budget', value: `$${formatNumber(totalBudget, 0)}`, sublabel: `~$${formatNumber(totalBudget / membersCount, 0)} per member`, emphasis: true },
          { label: 'Active Members', value: String(membersCount) },
          { label: 'Tasks Completed', value: `${tasks.filter((t) => t.done).length} / ${tasks.length}` },
        ]}
      />

      <div className="space-y-2">
        {tasks.map((t) => (
          <div key={t.id} className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924]">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={t.done} onChange={() => setTasks((p) => p.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} className="w-4 h-4 accent-[#0B7285]" />
              <div className="text-sm">
                <strong className="text-[#0B7285] dark:text-[#5EEAD4]">{t.owner}</strong> —{' '}
                <span className={t.done ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-white'}>{t.role}</span>
              </div>
            </label>
            <span className="font-num text-xs font-semibold text-[#72828E]">${t.budget}</span>
          </div>
        ))}
      </div>

      <ToolActionBar copyText={summary} downloadFilename="group-trip-plan.txt" downloadContent={summary} />
    </div>
  );
}

function TripCountdownTool() {
  const [tripName, setTripName] = useState('Kyoto & Swiss Alps Expedition');
  const [target, setTarget] = useState('2027-04-15T09:00');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const targetMs = Date.parse(target);
  const diffSec = Math.max(0, Math.floor((targetMs - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;

  const summary = `Trip Countdown: ${tripName}\nDeparture: ${target.replace('T', ' ')}\nTime Remaining: ${days} days, ${hours} hours, ${mins} minutes, ${secs} seconds`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Trip / Destination Title</FieldLabel><input type="text" value={tripName} onChange={(e) => setTripName(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Departure Date & Time</FieldLabel><input type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} className={INPUT_CLASS} /></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Days', val: days },
          { label: 'Hours', val: hours },
          { label: 'Minutes', val: mins },
          { label: 'Seconds', val: secs },
        ].map((unit) => (
          <div key={unit.label} className="rounded-xl border border-[#14A3A8]/40 bg-gradient-to-br from-[#0B7285]/10 to-[#14A3A8]/5 dark:from-[#0B7285]/25 dark:to-[#132B39] p-4 text-center">
            <div className="font-num text-3xl sm:text-4xl font-extrabold text-[#0B7285] dark:text-[#5EEAD4]">
              {String(unit.val).padStart(2, '0')}
            </div>
            <div className="text-xs font-semibold text-[#72828E] mt-1">{unit.label}</div>
          </div>
        ))}
      </div>

      <ToolActionBar onReset={() => { setTripName('Kyoto & Swiss Alps Expedition'); setTarget('2027-04-15T09:00'); }} copyText={summary} downloadFilename="trip-countdown.txt" downloadContent={summary} />
    </div>
  );
}
