import React, { useMemo, useState } from 'react';
import { AIRPORTS_AND_CITIES, findAirportByIata } from '../data/airportsAndCities';
import {
  estimateFlightDurationMinutes,
  formatDateInZone,
  formatMinutesToHm,
  formatMoney,
  formatNumber,
  formatTimeInZone,
  getTimezoneOffsetHours,
  haversineDistanceKm,
} from '../utils/travelMath';
import { DataSourceNotice, FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

export function FlightRoadToolsEngine({ slug }: Props) {
  switch (slug) {
    // Category C: Flight & Airport
    case 'flight-time-calculator':
    case 'flight-distance-calculator':
      return <FlightRouteTool focus={slug === 'flight-distance-calculator' ? 'distance' : 'time'} />;
    case 'airport-code-finder':
      return <AirportCodeFinderTool />;
    case 'airport-information':
      return <AirportInfoTool />;
    case 'flight-layover-calculator':
      return <LayoverTool />;
    case 'flight-time-zone-calculator':
      return <FlightArrivalZoneTool />;
    case 'flight-baggage-calculator':
      return <FlightBaggageTool />;
    case 'flight-connection-calculator':
      return <ConnectionRiskTool />;
    case 'flight-carbon-calculator':
      return <FlightCarbonTool />;
    case 'flight-date-difference':
      return <FlightDateDiffTool />;

    // Category D: Road Trip & Driving
    case 'road-trip-planner':
      return <RoadTripPlannerTool />;
    case 'mileage-calculator':
      return <MileageCalculatorTool />;
    case 'fuel-consumption-calculator':
      return <FuelConsumptionTool />;
    case 'fuel-cost-per-km':
      return <FuelCostPerKmTool />;
    case 'driving-time-calculator':
      return <DrivingTimeTool />;
    case 'distance-between-cities':
      return <CityDistanceTool />;
    case 'route-cost-calculator':
      return <RouteCompareTool />;
    case 'ev-trip-range-calculator':
      return <EvTripRangeTool />;
    case 'parking-cost-calculator':
      return <ParkingCostTool />;
    case 'road-trip-checklist':
      return <RoadTripChecklistTool />;
    default:
      return <FlightRouteTool focus="time" />;
  }
}

function FlightRouteTool({ focus }: { focus: 'time' | 'distance' }) {
  const [from, setFrom] = useState('DEL');
  const [to, setTo] = useState('LHR');
  const [speed, setSpeed] = useState(840);

  const a = findAirportByIata(from) ?? AIRPORTS_AND_CITIES[0];
  const b = findAirportByIata(to) ?? AIRPORTS_AND_CITIES[2];
  const km = haversineDistanceKm(a.lat, a.lng, b.lat, b.lng);
  const miles = km * 0.621371;
  const nm = km / 1.852;
  const mins = estimateFlightDurationMinutes(km, speed);

  const summary = `Flight Route: ${a.city} (${a.iata}) → ${b.city} (${b.iata})\nGreat-Circle Distance: ${Math.round(km)} km | ${Math.round(miles)} mi | ${Math.round(nm)} NM\nEstimated Non-Stop Block Time: ${formatMinutesToHm(mins)} (at ${speed} km/h cruise + 32 min climb/taxi)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Departure Airport</FieldLabel>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.iata} – {c.city}, {c.country}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Arrival Airport</FieldLabel>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.iata} – {c.city}, {c.country}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Average Cruise Speed (km/h)</FieldLabel>
          <input type="number" min={450} max={1000} value={speed} onChange={(e) => setSpeed(Math.max(450, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
      </div>

      <MetricGrid
        metrics={
          focus === 'time'
            ? [
                { label: 'Estimated Flight Time', value: formatMinutesToHm(mins), sublabel: `${a.iata} → ${b.iata} non-stop estimate`, emphasis: true },
                { label: 'Great-Circle Distance', value: `${formatNumber(km, 0)} km`, sublabel: `${formatNumber(miles, 0)} statute miles` },
                { label: 'Nautical Distance', value: `${formatNumber(nm, 0)} NM`, sublabel: `Cruise ${speed} km/h` },
              ]
            : [
                { label: 'Great-Circle Distance (km)', value: `${formatNumber(km, 0)} km`, sublabel: `${a.iata} → ${b.iata}`, emphasis: true },
                { label: 'Statute Miles', value: `${formatNumber(miles, 0)} mi`, sublabel: 'Frequent flyer distance' },
                { label: 'Nautical Miles & Time', value: `${formatNumber(nm, 0)} NM`, sublabel: `Est. ${formatMinutesToHm(mins)}` },
              ]
        }
      />

      <ToolActionBar onReset={() => { setFrom('DEL'); setTo('LHR'); setSpeed(840); }} copyText={summary} downloadFilename={`flight-${from}-${to}.txt`} downloadContent={summary} />
    </div>
  );
}

function AirportCodeFinderTool() {
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AIRPORTS_AND_CITIES.filter((a) => {
      if (continent !== 'All' && a.continent !== continent) return false;
      if (!q) return true;
      return (
        a.iata.toLowerCase().includes(q) ||
        a.icao.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.country.toLowerCase().includes(q) ||
        a.airportName.toLowerCase().includes(q)
      );
    });
  }, [query, continent]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <FieldLabel>Search IATA, ICAO, City, or Airport Name</FieldLabel>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g., LHR, Tokyo, Singapore, JFK..." className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Continent</FieldLabel>
          <select value={continent} onChange={(e) => setContinent(e.target.value)} className={INPUT_CLASS}>
            {['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
        <table className="w-full text-sm">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">IATA</th>
              <th className="text-left px-4 py-3 font-semibold">ICAO</th>
              <th className="text-left px-4 py-3 font-semibold">Airport</th>
              <th className="text-left px-4 py-3 font-semibold">City & Country</th>
              <th className="text-left px-4 py-3 font-semibold">Time Zone</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
            {filtered.map((a) => (
              <tr key={a.iata} className="hover:bg-[#F5FAFC]/60 dark:hover:bg-[#0B1924]/40">
                <td className="px-4 py-2.5 font-num font-bold text-[#0B7285] dark:text-[#5EEAD4]">{a.iata}</td>
                <td className="px-4 py-2.5 font-num text-[#72828E]">{a.icao}</td>
                <td className="px-4 py-2.5 text-[#172C3A] dark:text-white font-medium">{a.airportName}</td>
                <td className="px-4 py-2.5 text-[#72828E]">{a.city}, {a.country}</td>
                <td className="px-4 py-2.5 font-num text-xs text-[#72828E]">{a.timezone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 && <p className="text-sm text-[#72828E]">No matching airports found in directory.</p>}
    </div>
  );
}

function AirportInfoTool() {
  const [iata, setIata] = useState('SIN');
  const airport = findAirportByIata(iata) ?? AIRPORTS_AND_CITIES[0];
  const localTime = formatTimeInZone(airport.timezone);
  const localDate = formatDateInZone(airport.timezone);

  const summary = `Airport Profile: ${airport.airportName} (${airport.iata} / ${airport.icao})\nLocation: ${airport.city}, ${airport.country} (${airport.continent})\nCoordinates: ${airport.lat.toFixed(4)}, ${airport.lng.toFixed(4)} | Elevation: ${airport.elevationM} m | Terminals: ${airport.terminals}\nTime Zone: ${airport.timezone} (Local: ${localTime})`;

  return (
    <div className="space-y-6">
      <div>
        <FieldLabel>Select International Airport</FieldLabel>
        <select value={iata} onChange={(e) => setIata(e.target.value)} className={INPUT_CLASS}>
          {AIRPORTS_AND_CITIES.map((a) => <option key={a.iata} value={a.iata}>{a.iata} – {a.airportName} ({a.city})</option>)}
        </select>
      </div>

      <MetricGrid
        metrics={[
          { label: 'IATA / ICAO Code', value: `${airport.iata} / ${airport.icao}`, sublabel: airport.airportName, emphasis: true },
          { label: 'Current Local Time', value: localTime, sublabel: `${localDate} · ${airport.timezone}` },
          { label: 'Terminals & Elevation', value: `${airport.terminals} Terminal(s)`, sublabel: `Elevation ${airport.elevationM} m · ${airport.lat.toFixed(2)}°, ${airport.lng.toFixed(2)}°` },
        ]}
      />

      <ToolActionBar onReset={() => setIata('SIN')} copyText={summary} downloadFilename={`airport-${airport.iata}.txt`} downloadContent={summary} />
    </div>
  );
}

function LayoverTool() {
  const [arrival, setArrival] = useState('2026-12-18T14:20');
  const [departure, setDeparture] = useState('2026-12-18T16:45');
  const [transferType, setTransferType] = useState<'domestic' | 'international' | 'self'>('international');

  const diffMin = Math.round((Date.parse(departure) - Date.parse(arrival)) / 60000);
  const minSafe = transferType === 'domestic' ? 60 : transferType === 'international' ? 120 : 210;
  const status = diffMin <= 0 ? 'Invalid (departure before arrival)' : diffMin < minSafe ? 'Tight Connection Risk' : diffMin < minSafe + 90 ? 'Comfortable Transfer' : 'Long Layover (Lounge / Rest)';

  const summary = `Flight Layover Check\nArrival: ${arrival} -> Departure: ${departure}\nLayover Duration: ${diffMin > 0 ? formatMinutesToHm(diffMin) : 'Invalid'}\nAssessment (${transferType}): ${status}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div><FieldLabel>Incoming Flight Arrival</FieldLabel><input type="datetime-local" value={arrival} onChange={(e) => setArrival(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Onward Flight Departure</FieldLabel><input type="datetime-local" value={departure} onChange={(e) => setDeparture(e.target.value)} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Transfer Category</FieldLabel>
          <select value={transferType} onChange={(e) => setTransferType(e.target.value as 'domestic' | 'international' | 'self')} className={INPUT_CLASS}>
            <option value="domestic">Domestic Single Ticket (≥60m)</option>
            <option value="international">International Single Ticket (≥120m)</option>
            <option value="self">Separate Tickets / Self-Transfer (≥210m)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Layover Duration', value: diffMin > 0 ? formatMinutesToHm(diffMin) : '—', sublabel: `${Math.max(0, diffMin)} minutes`, emphasis: true },
          { label: 'Connection Assessment', value: status, sublabel: `Recommended minimum: ${formatMinutesToHm(minSafe)}` },
          { label: 'Safety Margin', value: `${diffMin - minSafe >= 0 ? '+' : ''}${diffMin - minSafe} min`, sublabel: 'Relative to recommended buffer' },
        ]}
      />

      <ToolActionBar onReset={() => { setArrival('2026-12-18T14:20'); setDeparture('2026-12-18T16:45'); setTransferType('international'); }} copyText={summary} downloadFilename="layover-check.txt" downloadContent={summary} />
    </div>
  );
}

function FlightArrivalZoneTool() {
  const [originIata, setOriginIata] = useState('SYD');
  const [destIata, setDestIata] = useState('LAX');
  const [depLocal, setDepLocal] = useState('2026-12-20T21:00');
  const [flightHours, setFlightHours] = useState(14);
  const [flightMins, setFlightMins] = useState(10);

  const origin = findAirportByIata(originIata) ?? AIRPORTS_AND_CITIES[0];
  const dest = findAirportByIata(destIata) ?? AIRPORTS_AND_CITIES[4];

  const originOff = getTimezoneOffsetHours(origin.timezone);
  const destOff = getTimezoneOffsetHours(dest.timezone);
  const depUtc = Date.parse(depLocal + 'Z') - originOff * 3600000;
  const arrUtc = depUtc + (flightHours * 60 + flightMins) * 60000;
  const arrLocalDate = new Date(arrUtc + destOff * 3600000);
  const arrStr = Number.isNaN(arrLocalDate.getTime()) ? '—' : arrLocalDate.toISOString().slice(0, 16).replace('T', ' ');

  const summary = `Flight Arrival Time Zone Calculation\nFrom: ${origin.city} (${origin.timezone}) at ${depLocal.replace('T', ' ')}\nFlight Time: ${flightHours}h ${flightMins}m\nEstimated Arrival in ${dest.city} (${dest.timezone}): ${arrStr}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Origin City</FieldLabel>
          <select value={originIata} onChange={(e) => setOriginIata(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((a) => <option key={a.iata} value={a.iata}>{a.city} ({a.iata})</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Destination City</FieldLabel>
          <select value={destIata} onChange={(e) => setDestIata(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((a) => <option key={a.iata} value={a.iata}>{a.city} ({a.iata})</option>)}
          </select>
        </div>
        <div><FieldLabel>Departure Local Time</FieldLabel><input type="datetime-local" value={depLocal} onChange={(e) => setDepLocal(e.target.value)} className={INPUT_CLASS} /></div>
        <div className="grid grid-cols-2 gap-2">
          <div><FieldLabel>Hrs</FieldLabel><input type="number" min={0} max={24} value={flightHours} onChange={(e) => setFlightHours(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
          <div><FieldLabel>Min</FieldLabel><input type="number" min={0} max={59} value={flightMins} onChange={(e) => setFlightMins(Math.max(0, Math.min(59, Number(e.target.value))))} className={INPUT_CLASS} /></div>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: `Local Arrival in ${dest.city}`, value: arrStr, sublabel: dest.timezone, emphasis: true },
          { label: 'Time Zone Difference', value: `${destOff - originOff >= 0 ? '+' : ''}${(destOff - originOff).toFixed(1)} hrs`, sublabel: `Origin UTC${originOff >= 0 ? '+' : ''}${originOff} → Dest UTC${destOff >= 0 ? '+' : ''}${destOff}` },
          { label: 'Total Airborne Time', value: `${flightHours}h ${flightMins}m` },
        ]}
      />

      <ToolActionBar onReset={() => { setOriginIata('SYD'); setDestIata('LAX'); setDepLocal('2026-12-20T21:00'); setFlightHours(14); setFlightMins(10); }} copyText={summary} downloadFilename="flight-arrival-timezone.txt" downloadContent={summary} />
    </div>
  );
}

function FlightBaggageTool() {
  const [unit, setUnit] = useState<'kg' | 'lb'>('kg');
  const [allowance, setAllowance] = useState(23);
  const [bagWeight, setBagWeight] = useState(25.4);
  const [feePerUnit, setFeePerUnit] = useState(18);

  const excess = Math.max(0, bagWeight - allowance);
  const fee = excess * feePerUnit;
  const converted = unit === 'kg' ? `${(bagWeight * 2.20462).toFixed(1)} lb` : `${(bagWeight * 0.453592).toFixed(1)} kg`;

  const summary = `Flight Baggage Check\nBag Weight: ${bagWeight} ${unit} (${converted}) | Limit: ${allowance} ${unit}\nExcess: ${excess.toFixed(2)} ${unit} | Estimated Fee: ${formatMoney(fee)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Weight Unit</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'kg' | 'lb')} className={INPUT_CLASS}>
            <option value="kg">Kilograms (kg)</option>
            <option value="lb">Pounds (lb)</option>
          </select>
        </div>
        <div><FieldLabel>Airline Limit ({unit})</FieldLabel><input type="number" min={1} step="0.5" value={allowance} onChange={(e) => setAllowance(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Your Bag Weight ({unit})</FieldLabel><input type="number" min={0} step="0.1" value={bagWeight} onChange={(e) => setBagWeight(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Excess Fee ($ / {unit})</FieldLabel><input type="number" min={0} value={feePerUnit} onChange={(e) => setFeePerUnit(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Baggage Status', value: excess > 0 ? `Over by ${excess.toFixed(1)} ${unit}` : `Under by ${(allowance - bagWeight).toFixed(1)} ${unit}`, sublabel: `Equivalent weight: ${converted}`, emphasis: true },
          { label: 'Estimated Excess Charge', value: formatMoney(fee), sublabel: `At $${feePerUnit}/${unit}` },
          { label: 'Allowance Utilization', value: `${Math.round((bagWeight / Math.max(1, allowance)) * 100)}%`, sublabel: `Target ≤ 100%` },
        ]}
      />

      <ToolActionBar onReset={() => { setUnit('kg'); setAllowance(23); setBagWeight(25.4); setFeePerUnit(18); }} copyText={summary} downloadFilename="flight-baggage.txt" downloadContent={summary} />
    </div>
  );
}

function ConnectionRiskTool() {
  const [layoverMin, setLayoverMin] = useState(145);
  const [immigration, setImmigration] = useState(true);
  const [terminalChange, setTerminalChange] = useState(true);
  const [recheckBags, setRecheckBags] = useState(false);

  const required = 45 + (immigration ? 45 : 0) + (terminalChange ? 30 : 0) + (recheckBags ? 50 : 0);
  const buffer = layoverMin - required;
  const verdict = buffer >= 40 ? 'Low Risk (Comfortable)' : buffer >= 0 ? 'Moderate Risk (Move Briskly)' : 'High Missed-Connection Risk';

  const summary = `Flight Connection Risk\nScheduled Layover: ${layoverMin} min | Minimum Recommended: ${required} min\nNet Buffer: ${buffer >= 0 ? '+' : ''}${buffer} min | Verdict: ${verdict}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Scheduled Layover (Minutes)</FieldLabel><input type="number" min={10} value={layoverMin} onChange={(e) => setLayoverMin(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div className="flex flex-col justify-center gap-2 pt-2 text-sm text-[#172C3A] dark:text-[#DCE8F0]">
          <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={immigration} onChange={(e) => setImmigration(e.target.checked)} className="accent-[#0B7285]" /> Pass through Passport Control / Customs (+45m)</label>
          <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={terminalChange} onChange={(e) => setTerminalChange(e.target.checked)} className="accent-[#0B7285]" /> Change Airport Terminals (+30m)</label>
          <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={recheckBags} onChange={(e) => setRecheckBags(e.target.checked)} className="accent-[#0B7285]" /> Separate Ticket / Re-check Luggage (+50m)</label>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Connection Risk Verdict', value: verdict, sublabel: `Buffer: ${buffer >= 0 ? '+' : ''}${buffer} minutes`, emphasis: true },
          { label: 'Estimated Time Needed', value: formatMinutesToHm(required), sublabel: 'Base 45m + selected transfers' },
          { label: 'Your Scheduled Layover', value: formatMinutesToHm(layoverMin), sublabel: `${layoverMin} minutes total` },
        ]}
      />

      <ToolActionBar onReset={() => { setLayoverMin(145); setImmigration(true); setTerminalChange(true); setRecheckBags(false); }} copyText={summary} downloadFilename="flight-connection-risk.txt" downloadContent={summary} />
    </div>
  );
}

function FlightCarbonTool() {
  const [from, setFrom] = useState('LHR');
  const [to, setTo] = useState('JFK');
  const [cabin, setCabin] = useState<'economy' | 'premium' | 'business' | 'first'>('economy');
  const [passengers, setPassengers] = useState(1);
  const [roundTrip, setRoundTrip] = useState(true);
  const [includeRf, setIncludeRf] = useState(true);

  const a = findAirportByIata(from) ?? AIRPORTS_AND_CITIES[2];
  const b = findAirportByIata(to) ?? AIRPORTS_AND_CITIES[4];
  const km = haversineDistanceKm(a.lat, a.lng, b.lat, b.lng);
  const baseFactor = km < 1500 ? 0.155 : km < 4000 ? 0.115 : 0.095; // kg CO2 / pkm without RF
  const cabinMult = cabin === 'economy' ? 1 : cabin === 'premium' ? 1.5 : cabin === 'business' ? 2.6 : 3.8;
  const rfMult = includeRf ? 1.7 : 1.0;
  const legs = roundTrip ? 2 : 1;
  const totalKg = km * baseFactor * cabinMult * rfMult * passengers * legs;

  const summary = `Air Travel Carbon Estimate\nRoute: ${a.iata} → ${b.iata} (${Math.round(km)} km, ${roundTrip ? 'Round-Trip' : 'One-Way'})\nCabin: ${cabin} | Passengers: ${passengers} | Radiative Forcing: ${includeRf ? 'Included (1.7×)' : 'CO₂ only'}\nEstimated Footprint: ${Math.round(totalKg)} kg CO₂e (${(totalKg / 1000).toFixed(2)} tonnes)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Origin</FieldLabel>
          <select value={from} onChange={(e) => setFrom(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.iata} – {c.city}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Destination</FieldLabel>
          <select value={to} onChange={(e) => setTo(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.iata} – {c.city}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Cabin Class</FieldLabel>
          <select value={cabin} onChange={(e) => setCabin(e.target.value as 'economy' | 'premium' | 'business' | 'first')} className={INPUT_CLASS}>
            <option value="economy">Economy (1.0×)</option>
            <option value="premium">Premium Economy (1.5×)</option>
            <option value="business">Business Class (2.6×)</option>
            <option value="first">First Class (3.8×)</option>
          </select>
        </div>
        <div><FieldLabel>Passengers</FieldLabel><input type="number" min={1} max={20} value={passengers} onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <div className="flex flex-wrap gap-5 text-sm text-[#172C3A] dark:text-[#DCE8F0]">
        <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} className="accent-[#0B7285]" /> Round-Trip Flight</label>
        <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={includeRf} onChange={(e) => setIncludeRf(e.target.checked)} className="accent-[#0B7285]" /> Include High-Altitude Radiative Forcing (DEFRA standard)</label>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Aviation Emissions', value: `${formatNumber(totalKg, 0)} kg CO₂e`, sublabel: `${(totalKg / 1000).toFixed(2)} metric tonnes`, emphasis: true },
          { label: 'Per Passenger', value: `${formatNumber(totalKg / Math.max(1, passengers), 0)} kg`, sublabel: `${formatNumber(km * legs, 0)} total km flown` },
          { label: 'Equivalent Car Driving', value: `${formatNumber(totalKg / 0.17, 0)} km`, sublabel: 'Average petrol sedan (~170 g/km)' },
        ]}
      />

      <DataSourceNotice source="DEFRA / ICAO Distance-Band Aviation Emission Model (Estimate)" isLive={false} />
      <ToolActionBar onReset={() => { setFrom('LHR'); setTo('JFK'); setCabin('economy'); setPassengers(1); setRoundTrip(true); setIncludeRf(true); }} copyText={summary} downloadFilename="flight-carbon.txt" downloadContent={summary} />
    </div>
  );
}

function FlightDateDiffTool() {
  const [outbound, setOutbound] = useState('2027-02-05T09:00');
  const [inbound, setInbound] = useState('2027-02-19T15:30');

  const diffMs = Math.max(0, Date.parse(inbound) - Date.parse(outbound));
  const totalHours = Math.round(diffMs / 3600000);
  const days = Math.floor(totalHours / 24);
  const remHours = totalHours % 24;

  const summary = `Flight Date Span\nOutbound: ${outbound} | Return: ${inbound}\nTotal Duration: ${days} days, ${remHours} hours (${totalHours} hours total)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Outbound Departure</FieldLabel><input type="datetime-local" value={outbound} onChange={(e) => setOutbound(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Return Departure</FieldLabel><input type="datetime-local" value={inbound} onChange={(e) => setInbound(e.target.value)} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Exact Trip Duration', value: `${days}d ${remHours}h`, sublabel: `${days} hotel nights approx.`, emphasis: true },
          { label: 'Total Hours Away', value: `${formatNumber(totalHours, 0)} hrs`, sublabel: 'Useful for airport parking caps' },
          { label: 'Calendar Days Spanned', value: `${days + 1} days`, sublabel: 'Inclusive of departure & return' },
        ]}
      />

      <ToolActionBar onReset={() => { setOutbound('2027-02-05T09:00'); setInbound('2027-02-19T15:30'); }} copyText={summary} downloadFilename="flight-date-span.txt" downloadContent={summary} />
    </div>
  );
}

// CATEGORY D TOOLS
function RoadTripPlannerTool() {
  const [totalKm, setTotalKm] = useState(1800);
  const [maxDailyKm, setMaxDailyKm] = useState(450);
  const [avgSpeed, setAvgSpeed] = useState(80);
  const [breakMinPerDay, setBreakMinPerDay] = useState(60);

  const drivingDays = Math.max(1, Math.ceil(totalKm / Math.max(50, maxDailyKm)));
  const avgDailyKm = totalKm / drivingDays;
  const dailyTotalMin = Math.round((avgDailyKm / Math.max(20, avgSpeed)) * 60 + breakMinPerDay);

  const summary = `Road Trip Schedule\nTotal Distance: ${totalKm} km over ${drivingDays} driving day(s)\nAverage Daily Leg: ${Math.round(avgDailyKm)} km (~${formatMinutesToHm(dailyTotalMin)}/day incl. ${breakMinPerDay}m breaks)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Total Route Distance (km)</FieldLabel><input type="number" min={10} value={totalKm} onChange={(e) => setTotalKm(Math.max(10, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Max Comfortable Drive / Day (km)</FieldLabel><input type="number" min={50} value={maxDailyKm} onChange={(e) => setMaxDailyKm(Math.max(50, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Average Highway Speed (km/h)</FieldLabel><input type="number" min={20} max={140} value={avgSpeed} onChange={(e) => setAvgSpeed(Math.max(20, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rest & Fuel Breaks / Day (min)</FieldLabel><input type="number" min={0} value={breakMinPerDay} onChange={(e) => setBreakMinPerDay(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Recommended Driving Days', value: `${drivingDays} days`, sublabel: `${drivingDays - 1} overnight stop(s)`, emphasis: true },
          { label: 'Balanced Daily Leg', value: `${formatNumber(avgDailyKm, 0)} km/day`, sublabel: `≤ ${maxDailyKm} km daily target` },
          { label: 'Daily Road Time (With Breaks)', value: formatMinutesToHm(dailyTotalMin), sublabel: `Includes ${breakMinPerDay} min rest` },
        ]}
      />

      <ToolActionBar onReset={() => { setTotalKm(1800); setMaxDailyKm(450); setAvgSpeed(80); setBreakMinPerDay(60); }} copyText={summary} downloadFilename="road-trip-plan.txt" downloadContent={summary} />
    </div>
  );
}

function MileageCalculatorTool() {
  const [distKm, setDistKm] = useState(540);
  const [fuelLiters, setFuelLiters] = useState(36);

  const kmPerL = fuelLiters > 0 ? distKm / fuelLiters : 0;
  const lPer100 = kmPerL > 0 ? 100 / kmPerL : 0;
  const usMpg = kmPerL * 2.35215;

  const summary = `Vehicle Mileage Result\nDistance: ${distKm} km | Fuel Used: ${fuelLiters} L\nEfficiency: ${kmPerL.toFixed(2)} km/L | ${lPer100.toFixed(2)} L/100km | ${usMpg.toFixed(2)} US MPG`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Distance Driven Since Last Fill-Up (km)</FieldLabel><input type="number" min={1} value={distKm} onChange={(e) => setDistKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fuel Pumped (Liters)</FieldLabel><input type="number" min={0.1} step="0.5" value={fuelLiters} onChange={(e) => setFuelLiters(Math.max(0.1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Fuel Economy (km/L)', value: `${kmPerL.toFixed(2)} km/L`, emphasis: true },
          { label: 'Consumption (L/100km)', value: `${lPer100.toFixed(2)} L/100km`, sublabel: 'European standard' },
          { label: 'US MPG Equivalent', value: `${usMpg.toFixed(1)} MPG`, sublabel: `${(kmPerL * 2.82481).toFixed(1)} UK MPG` },
        ]}
      />

      <ToolActionBar onReset={() => { setDistKm(540); setFuelLiters(36); }} copyText={summary} downloadFilename="mileage-result.txt" downloadContent={summary} />
    </div>
  );
}

function FuelConsumptionTool() {
  const [distanceKm, setDistanceKm] = useState(850);
  const [lPer100, setLPer100] = useState(7.2);
  const [tankSize, setTankSize] = useState(50);
  const [fuelType, setFuelType] = useState<'petrol' | 'diesel'>('petrol');

  const liters = (distanceKm * lPer100) / 100;
  const tanks = liters / Math.max(10, tankSize);
  const co2Kg = liters * (fuelType === 'petrol' ? 2.31 : 2.68);

  const summary = `Fuel Consumption Estimate\nRoute: ${distanceKm} km at ${lPer100} L/100km (${fuelType})\nFuel Needed: ${liters.toFixed(1)} L (${tanks.toFixed(2)} tanks of ${tankSize} L)\nTailpipe CO₂: ${co2Kg.toFixed(1)} kg`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Route Distance (km)</FieldLabel><input type="number" min={1} value={distanceKm} onChange={(e) => setDistanceKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Consumption (L/100km)</FieldLabel><input type="number" min={1} step="0.2" value={lPer100} onChange={(e) => setLPer100(Math.max(0.5, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fuel Tank Size (Liters)</FieldLabel><input type="number" min={10} value={tankSize} onChange={(e) => setTankSize(Math.max(10, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div>
          <FieldLabel>Fuel Type</FieldLabel>
          <select value={fuelType} onChange={(e) => setFuelType(e.target.value as 'petrol' | 'diesel')} className={INPUT_CLASS}>
            <option value="petrol">Petrol / Gasoline (2.31 kg CO₂/L)</option>
            <option value="diesel">Diesel (2.68 kg CO₂/L)</option>
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Fuel Needed', value: `${liters.toFixed(1)} L`, sublabel: `${(liters * 0.264172).toFixed(1)} US gal`, emphasis: true },
          { label: 'Tank Refills Needed', value: `${tanks.toFixed(2)} tanks`, sublabel: `Based on ${tankSize} L tank` },
          { label: 'Estimated Tailpipe CO₂', value: `${co2Kg.toFixed(1)} kg`, sublabel: fuelType === 'petrol' ? 'Petrol combustion factor' : 'Diesel combustion factor' },
        ]}
      />

      <ToolActionBar onReset={() => { setDistanceKm(850); setLPer100(7.2); setTankSize(50); }} copyText={summary} downloadFilename="fuel-consumption.txt" downloadContent={summary} />
    </div>
  );
}

function FuelCostPerKmTool() {
  const [pricePerL, setPricePerL] = useState(1.65);
  const [kmPerL, setKmPerL] = useState(15);

  const costPerKm = kmPerL > 0 ? pricePerL / kmPerL : 0;
  const costPer100Km = costPerKm * 100;
  const costPerMile = costPerKm * 1.60934;

  const summary = `Fuel Cost Per Distance\nPrice: $${pricePerL.toFixed(2)}/L | Mileage: ${kmPerL} km/L\nCost per km: $${costPerKm.toFixed(3)} | Per 100 km: $${costPer100Km.toFixed(2)} | Per mile: $${costPerMile.toFixed(3)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Fuel Price per Liter ($)</FieldLabel><input type="number" min={0} step="0.05" value={pricePerL} onChange={(e) => setPricePerL(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Vehicle Economy (km/L)</FieldLabel><input type="number" min={1} step="0.5" value={kmPerL} onChange={(e) => setKmPerL(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Cost Per Kilometer', value: `$${costPerKm.toFixed(3)}`, sublabel: 'Fuel only', emphasis: true },
          { label: 'Cost Per 100 km', value: formatMoney(costPer100Km) },
          { label: 'Cost Per Mile', value: `$${costPerMile.toFixed(3)}` },
        ]}
      />

      <ToolActionBar onReset={() => { setPricePerL(1.65); setKmPerL(15); }} copyText={summary} downloadFilename="fuel-cost-per-km.txt" downloadContent={summary} />
    </div>
  );
}

function DrivingTimeTool() {
  const [distanceKm, setDistanceKm] = useState(420);
  const [speedKmh, setSpeedKmh] = useState(85);
  const [trafficPct, setTrafficPct] = useState(10);
  const [breakMin, setBreakMin] = useState(30);

  const pureMin = (distanceKm / Math.max(10, speedKmh)) * 60;
  const totalMin = Math.round(pureMin * (1 + trafficPct / 100) + breakMin);

  const summary = `Driving Time Estimate\nDistance: ${distanceKm} km at ${speedKmh} km/h (+${trafficPct}% traffic, +${breakMin}m break)\nTotal Travel Time: ${formatMinutesToHm(totalMin)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Distance (km)</FieldLabel><input type="number" min={1} value={distanceKm} onChange={(e) => setDistanceKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Average Speed (km/h)</FieldLabel><input type="number" min={10} max={150} value={speedKmh} onChange={(e) => setSpeedKmh(Math.max(10, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Traffic / Weather Buffer (%)</FieldLabel><input type="number" min={0} max={100} value={trafficPct} onChange={(e) => setTrafficPct(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Rest Stops (Minutes)</FieldLabel><input type="number" min={0} value={breakMin} onChange={(e) => setBreakMin(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Door-to-Door Time', value: formatMinutesToHm(totalMin), sublabel: 'Including traffic buffer & stops', emphasis: true },
          { label: 'Pure Wheel Time', value: formatMinutesToHm(pureMin), sublabel: `At ${speedKmh} km/h steady` },
          { label: 'Effective Average Speed', value: `${(distanceKm / Math.max(0.1, totalMin / 60)).toFixed(1)} km/h` },
        ]}
      />

      <ToolActionBar onReset={() => { setDistanceKm(420); setSpeedKmh(85); setTrafficPct(10); setBreakMin(30); }} copyText={summary} downloadFilename="driving-time.txt" downloadContent={summary} />
    </div>
  );
}

function CityDistanceTool() {
  const [cityA, setCityA] = useState('CDG');
  const [cityB, setCityB] = useState('FCO');

  const a = findAirportByIata(cityA) ?? AIRPORTS_AND_CITIES[3];
  const b = findAirportByIata(cityB) ?? AIRPORTS_AND_CITIES[14];
  const airKm = haversineDistanceKm(a.lat, a.lng, b.lat, b.lng);
  const sameContinent = a.continent === b.continent;
  const estRoadKm = airKm * 1.22;

  const summary = `Distance Between ${a.city} and ${b.city}\nStraight-Line Distance: ${Math.round(airKm)} km (${Math.round(airKm * 0.621371)} mi)\n${sameContinent ? `Estimated Overland Road Distance (~1.22× circuity): ~${Math.round(estRoadKm)} km` : 'Intercontinental route (air/sea transit required)'}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>City A</FieldLabel>
          <select value={cityA} onChange={(e) => setCityA(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>City B</FieldLabel>
          <select value={cityB} onChange={(e) => setCityB(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Straight-Line Distance', value: `${formatNumber(airKm, 0)} km`, sublabel: `${formatNumber(airKm * 0.621371, 0)} miles`, emphasis: true },
          { label: 'Estimated Highway Distance', value: sameContinent ? `~${formatNumber(estRoadKm, 0)} km` : 'Intercontinental', sublabel: sameContinent ? 'Using 1.22× road curvature estimate' : 'Requires flight or ferry' },
          { label: 'Est. Non-Stop Flight', value: formatMinutesToHm(estimateFlightDurationMinutes(airKm)) },
        ]}
      />

      <ToolActionBar onReset={() => { setCityA('CDG'); setCityB('FCO'); }} copyText={summary} downloadFilename="city-distance.txt" downloadContent={summary} />
    </div>
  );
}

function RouteCompareTool() {
  const [kmPerL, setKmPerL] = useState(14);
  const [fuelPrice, setFuelPrice] = useState(1.65);
  const [routeADist, setRouteADist] = useState(320);
  const [routeAToll, setRouteAToll] = useState(18);
  const [routeBDist, setRouteBDist] = useState(385);
  const [routeBToll, setRouteBToll] = useState(0);

  const costA = (routeADist / Math.max(1, kmPerL)) * fuelPrice + routeAToll;
  const costB = (routeBDist / Math.max(1, kmPerL)) * fuelPrice + routeBToll;
  const cheaper = costA < costB ? 'Route A (Expressway)' : costB < costA ? 'Route B (Toll-Free)' : 'Tie';
  const savings = Math.abs(costA - costB);

  const summary = `Route Cost Comparison\nRoute A: ${routeADist} km + $${routeAToll} tolls = ${formatMoney(costA)}\nRoute B: ${routeBDist} km + $${routeBToll} tolls = ${formatMoney(costB)}\nCheaper Option: ${cheaper} (Saves ${formatMoney(savings)})`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><FieldLabel>Vehicle Economy (km/L)</FieldLabel><input type="number" min={1} value={kmPerL} onChange={(e) => setKmPerL(Math.max(1, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Fuel Price ($/L)</FieldLabel><input type="number" min={0} step="0.05" value={fuelPrice} onChange={(e) => setFuelPrice(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div className="hidden lg:block" />
        <div><FieldLabel>Route A Distance (km)</FieldLabel><input type="number" min={1} value={routeADist} onChange={(e) => setRouteADist(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Route A Tolls ($)</FieldLabel><input type="number" min={0} value={routeAToll} onChange={(e) => setRouteAToll(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div className="hidden lg:block" />
        <div><FieldLabel>Route B Distance (km)</FieldLabel><input type="number" min={1} value={routeBDist} onChange={(e) => setRouteBDist(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Route B Tolls ($)</FieldLabel><input type="number" min={0} value={routeBToll} onChange={(e) => setRouteBToll(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Cheaper Route', value: cheaper, sublabel: `Saves ${formatMoney(savings)}`, emphasis: true },
          { label: 'Route A Total', value: formatMoney(costA), sublabel: `${routeADist} km + $${routeAToll} tolls` },
          { label: 'Route B Total', value: formatMoney(costB), sublabel: `${routeBDist} km + $${routeBToll} tolls` },
        ]}
      />

      <ToolActionBar onReset={() => { setKmPerL(14); setFuelPrice(1.65); setRouteADist(320); setRouteAToll(18); setRouteBDist(385); setRouteBToll(0); }} copyText={summary} downloadFilename="route-comparison.txt" downloadContent={summary} />
    </div>
  );
}

function EvTripRangeTool() {
  const [tripKm, setTripKm] = useState(650);
  const [batteryKwh, setBatteryKwh] = useState(75);
  const [whPerKm, setWhPerKm] = useState(175);
  const [chargeRateUsd, setChargeRateUsd] = useState(0.42);

  const energyNeeded = (tripKm * whPerKm) / 1000;
  const usableLegKwh = batteryKwh * 0.7; // 10% to 80% fast-charge sweet spot
  const usableLegKm = (usableLegKwh * 1000) / Math.max(80, whPerKm);
  const stops = Math.max(0, Math.ceil((tripKm - batteryKwh * 0.85 * (1000 / Math.max(80, whPerKm))) / Math.max(50, usableLegKm)));
  const totalCost = energyNeeded * chargeRateUsd;

  const summary = `EV Road Trip Estimate\nTrip: ${tripKm} km | Battery: ${batteryKwh} kWh | Efficiency: ${whPerKm} Wh/km\nEnergy Required: ${energyNeeded.toFixed(1)} kWh | Est. DC Fast-Charging Stops: ${stops}\nEstimated Charging Cost: ${formatMoney(totalCost)} (at $${chargeRateUsd}/kWh)`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Trip Distance (km)</FieldLabel><input type="number" min={10} value={tripKm} onChange={(e) => setTripKm(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Usable Battery (kWh)</FieldLabel><input type="number" min={15} value={batteryKwh} onChange={(e) => setBatteryKwh(Math.max(15, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Highway Consumption (Wh/km)</FieldLabel><input type="number" min={90} max={350} value={whPerKm} onChange={(e) => setWhPerKm(Math.max(90, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>DC Fast-Charge Price ($/kWh)</FieldLabel><input type="number" min={0} step="0.02" value={chargeRateUsd} onChange={(e) => setChargeRateUsd(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Estimated Fast-Charge Stops', value: `${stops} stop(s)`, sublabel: `~${Math.round(usableLegKm)} km per 10–80% leg`, emphasis: true },
          { label: 'Total Energy Needed', value: `${energyNeeded.toFixed(1)} kWh`, sublabel: `At ${whPerKm} Wh/km` },
          { label: 'Estimated Charging Cost', value: formatMoney(totalCost), sublabel: `$${(totalCost / Math.max(1, tripKm)).toFixed(3)} / km` },
        ]}
      />

      <ToolActionBar onReset={() => { setTripKm(650); setBatteryKwh(75); setWhPerKm(175); setChargeRateUsd(0.42); }} copyText={summary} downloadFilename="ev-trip-range.txt" downloadContent={summary} />
    </div>
  );
}

function ParkingCostTool() {
  const [days, setDays] = useState(5);
  const [extraHours, setExtraHours] = useState(4);
  const [hourlyRate, setHourlyRate] = useState(4.5);
  const [dailyCap, setDailyCap] = useState(18);

  const extraCharge = Math.min(dailyCap, extraHours * hourlyRate);
  const total = days * dailyCap + extraCharge;

  const summary = `Airport / Garage Parking Cost\nDuration: ${days} days, ${extraHours} hours\nDaily Cap: $${dailyCap} | Hourly Rate: $${hourlyRate}\nTotal Parking Fee: ${formatMoney(total)}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div><FieldLabel>Full Days Parked</FieldLabel><input type="number" min={0} value={days} onChange={(e) => setDays(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Additional Hours</FieldLabel><input type="number" min={0} max={23} value={extraHours} onChange={(e) => setExtraHours(Math.max(0, Math.min(23, Number(e.target.value))))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Hourly Rate ($)</FieldLabel><input type="number" min={0} step="0.5" value={hourlyRate} onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Daily Maximum Cap ($)</FieldLabel><input type="number" min={0} value={dailyCap} onChange={(e) => setDailyCap(Math.max(0, Number(e.target.value)))} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Parking Charge', value: formatMoney(total), sublabel: `${days}d ${extraHours}h parked`, emphasis: true },
          { label: 'Full Days Portion', value: formatMoney(days * dailyCap) },
          { label: 'Extra Hours Portion', value: formatMoney(extraCharge), sublabel: extraHours * hourlyRate > dailyCap ? 'Daily cap applied' : 'Hourly billed' },
        ]}
      />

      <ToolActionBar onReset={() => { setDays(5); setExtraHours(4); setHourlyRate(4.5); setDailyCap(18); }} copyText={summary} downloadFilename="parking-cost.txt" downloadContent={summary} />
    </div>
  );
}

const ROAD_CHECKLIST_ITEMS = [
  'Check tire pressure (including spare tire) and tread depth',
  'Verify engine oil, coolant, brake fluid, and windshield washer fluid',
  'Driver’s license, vehicle registration, and active insurance documents',
  'Highway toll transponder / local vignette & emergency cash',
  'First-aid kit, reflective warning triangle, and high-visibility vest',
  'Jumper cables / portable battery booster and flashlight',
  'Car phone mount, dual USB-C charger, and offline downloaded maps',
  'Reusable water bottles, travel snacks, and wet wipes',
  'Sunglasses, neck pillow, and rain jacket',
  'Roadside assistance contact number saved offline',
];

function RoadTripChecklistTool() {
  const [checked, setChecked] = useState<Record<number, boolean>>({ 0: true, 2: true });
  const doneCount = Object.values(checked).filter(Boolean).length;

  const summary = [
    `Road Trip Readiness Checklist (${doneCount}/${ROAD_CHECKLIST_ITEMS.length} complete)`,
    ...ROAD_CHECKLIST_ITEMS.map((item, i) => `[${checked[i] ? 'x' : ' '}] ${item}`),
  ].join('\n');

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-[#172C3A] dark:text-white">Pre-Drive Inspection & Cabin Gear</span>
        <span className="font-num text-[#0B7285] dark:text-[#5EEAD4] font-semibold">{doneCount} / {ROAD_CHECKLIST_ITEMS.length} ready</span>
      </div>

      <div className="space-y-2">
        {ROAD_CHECKLIST_ITEMS.map((item, idx) => (
          <label key={idx} className="flex items-center gap-3 p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] cursor-pointer hover:border-[#14A3A8] transition-colors">
            <input
              type="checkbox"
              checked={!!checked[idx]}
              onChange={() => setChecked((p) => ({ ...p, [idx]: !p[idx] }))}
              className="w-4 h-4 accent-[#0B7285]"
            />
            <span className={`text-sm ${checked[idx] ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-[#DCE8F0]'}`}>{item}</span>
          </label>
        ))}
      </div>

      <ToolActionBar onReset={() => setChecked({})} copyText={summary} downloadFilename="road-trip-checklist.txt" downloadContent={summary} />
    </div>
  );
}
