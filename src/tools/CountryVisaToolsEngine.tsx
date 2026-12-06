import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Plus, Trash2 } from 'lucide-react';
import { AIRPORTS_AND_CITIES, findAirportByIata } from '../data/airportsAndCities';
import { COUNTRIES_DATA, findCountryByCode } from '../data/countriesData';
import { fetchLiveCountriesDirectory, LiveCountryRecord } from '../services/travelApis';
import { daysBetweenDates, formatNumber, haversineDistanceKm } from '../utils/travelMath';
import { DataSourceNotice, FieldLabel, INPUT_CLASS, MetricGrid, ToolActionBar } from './ToolUiPrimitives';

interface Props {
  slug: string;
}

export function CountryVisaToolsEngine({ slug }: Props) {
  switch (slug) {
    // Category G: Country & Destination
    case 'country-information':
      return <CountryInfoExplorer />;
    case 'country-comparison':
      return <CountryComparisonTool />;
    case 'country-calling-code':
      return <CountryDirectoryFilter mode="calling" />;
    case 'country-capital-finder':
      return <CountryDirectoryFilter mode="capital" />;
    case 'country-flag-explorer':
      return <CountryDirectoryFilter mode="flag" />;
    case 'country-currency-finder':
      return <CountryDirectoryFilter mode="currency" />;
    case 'country-language-finder':
      return <CountryDirectoryFilter mode="language" />;
    case 'country-continent-finder':
      return <CountryDirectoryFilter mode="continent" />;
    case 'destination-comparison':
      return <DestinationCompareTool />;
    case 'destination-finder':
      return <DestinationFinderTool />;

    // Category H: Visa & Travel Documents
    case 'passport-expiry-checker':
    case 'passport-validity-calculator':
      return <PassportValidityTool mode={slug === 'passport-validity-calculator' ? 'renewal' : 'check'} />;
    case 'visa-information-finder':
    case 'travel-requirements':
      return <OfficialVisaExplorer showLogistics={slug === 'travel-requirements'} />;
    case 'travel-document-checklist':
    case 'travel-consent-checklist':
      return <DocumentChecklistTool isConsent={slug === 'travel-consent-checklist'} />;
    case 'passport-photo-size-guide':
      return <PassportPhotoGuideTool />;
    case 'visa-stay-calculator':
      return <VisaStayCalculatorTool />;
    case 'document-expiry-reminder':
      return <DocumentReminderTool />;
    case 'travel-itinerary-generator':
      return <VisaItineraryGeneratorTool />;
    default:
      return <CountryInfoExplorer />;
  }
}

function CountryInfoExplorer() {
  const [selected, setSelected] = useState('JP');
  const [liveExtra, setLiveExtra] = useState<LiveCountryRecord | null>(null);
  const country = findCountryByCode(selected) ?? COUNTRIES_DATA[0];

  useEffect(() => {
    let active = true;
    fetchLiveCountriesDirectory()
      .then((res) => {
        if (!active) return;
        const found = res.countries.find((c) => c.cca2 === country.code);
        setLiveExtra(found ?? null);
      })
      .catch(() => setLiveExtra(null));
    return () => { active = false; };
  }, [country.code]);

  const summary = `Country Profile: ${country.name} (${country.code})\nCapital: ${country.capital} | Continent: ${country.continent}\nCurrency: ${country.currencyName} (${country.currencyCode})\nCalling Code: ${country.callingCode} | Languages: ${country.languages.join(', ')}\nPlugs: ${country.plugTypes} | Driving Side: ${country.drivingSide}\nOfficial Entry Portal: ${country.officialPortalUrl}`;

  return (
    <div className="space-y-6">
      <div>
        <FieldLabel>Select Country</FieldLabel>
        <select value={selected} onChange={(e) => setSelected(e.target.value)} className={INPUT_CLASS}>
          {COUNTRIES_DATA.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name} ({c.continent})</option>)}
        </select>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Capital & Subregion', value: `${country.flag} ${country.capital}`, sublabel: `${country.subregion} (${country.continent})`, emphasis: true },
          { label: 'Official Currency', value: `${country.currencyCode} (${country.currencySymbol})`, sublabel: country.currencyName },
          { label: 'Calling Code & Timezone', value: country.callingCode, sublabel: country.timezone },
          { label: 'Languages', value: country.languages.slice(0, 2).join(', '), sublabel: country.languages.length > 2 ? `+${country.languages.length - 2} more` : 'Official' },
          { label: 'Power Plugs & Driving', value: country.plugTypes, sublabel: `Drives on the ${country.drivingSide}` },
          {
            label: 'Population & Land Area',
            value: liveExtra ? `${(liveExtra.population / 1e6).toFixed(1)}M` : `${country.populationMillions}M`,
            sublabel: `${formatNumber(liveExtra?.area ?? country.areaKm2, 0)} km²`,
          },
        ]}
      />

      <DataSourceNotice
        source={liveExtra ? 'REST Countries Open Dataset + Verified National Portal' : 'RajTravelBox Curated Country Reference + Official Government Portals'}
        sourceUrl={country.officialPortalUrl}
        lastUpdated={country.lastVerified}
        isLive={Boolean(liveExtra)}
      />

      <ToolActionBar onReset={() => setSelected('JP')} copyText={summary} downloadFilename={`country-${country.code}.txt`} downloadContent={summary} />
    </div>
  );
}

function CountryComparisonTool() {
  const [c1, setC1] = useState('JP');
  const [c2, setC2] = useState('CH');
  const a = findCountryByCode(c1) ?? COUNTRIES_DATA[4];
  const b = findCountryByCode(c2) ?? COUNTRIES_DATA[5];

  const rows = [
    ['Capital City', a.capital, b.capital],
    ['Continent / Region', a.subregion, b.subregion],
    ['Currency', `${a.currencyName} (${a.currencyCode})`, `${b.currencyName} (${b.currencyCode})`],
    ['Dialing Code', a.callingCode, b.callingCode],
    ['Languages', a.languages.join(', '), b.languages.join(', ')],
    ['Primary Time Zone', a.timezone, b.timezone],
    ['Driving Side', a.drivingSide, b.drivingSide],
    ['Electrical Plugs', a.plugTypes, b.plugTypes],
    ['Passport Validity Rule', a.passportValidityMonths ? `${a.passportValidityMonths} months` : 'Duration of stay', b.passportValidityMonths ? `${b.passportValidityMonths} months` : 'Duration of stay'],
  ];

  const summary = `Country Comparison: ${a.name} vs ${b.name}\n` + rows.map((r) => `${r[0]}: ${r[1]} | ${r[2]}`).join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Country A</FieldLabel>
          <select value={c1} onChange={(e) => setC1(e.target.value)} className={INPUT_CLASS}>
            {COUNTRIES_DATA.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Country B</FieldLabel>
          <select value={c2} onChange={(e) => setC2(e.target.value)} className={INPUT_CLASS}>
            {COUNTRIES_DATA.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
        <table className="w-full text-sm">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Attribute</th>
              <th className="text-left px-4 py-3 font-semibold">{a.flag} {a.name}</th>
              <th className="text-left px-4 py-3 font-semibold">{b.flag} {b.name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
            {rows.map(([label, v1, v2]) => (
              <tr key={label}>
                <td className="px-4 py-2.5 font-medium text-[#72828E]">{label}</td>
                <td className="px-4 py-2.5 text-[#172C3A] dark:text-white">{v1}</td>
                <td className="px-4 py-2.5 text-[#172C3A] dark:text-white">{v2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToolActionBar onReset={() => { setC1('JP'); setC2('CH'); }} copyText={summary} downloadFilename={`compare-${a.code}-${b.code}.txt`} downloadContent={summary} />
    </div>
  );
}

function CountryDirectoryFilter({ mode }: { mode: 'calling' | 'capital' | 'flag' | 'currency' | 'language' | 'continent' }) {
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES_DATA.filter((c) => {
      if (continent !== 'All' && c.continent !== continent) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.callingCode.includes(q) ||
        c.currencyCode.toLowerCase().includes(q) ||
        c.currencyName.toLowerCase().includes(q) ||
        c.languages.some((l) => l.toLowerCase().includes(q)) ||
        c.code.toLowerCase() === q
      );
    });
  }, [query, continent]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <FieldLabel>Search Countries</FieldLabel>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mode === 'calling' ? 'Search country or code (+91, +44)...' :
              mode === 'capital' ? 'Search country or capital city...' :
              mode === 'currency' ? 'Search currency (JPY, EUR, Rupee)...' :
              mode === 'language' ? 'Search language (French, Spanish, Japanese)...' :
              'Search country name or ISO code...'
            }
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <FieldLabel>Filter by Continent</FieldLabel>
          <select value={continent} onChange={(e) => setContinent(e.target.value)} className={INPUT_CLASS}>
            {['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {mode === 'flag' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filtered.map((c) => (
            <div key={c.code} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 text-center">
              <div className="text-4xl leading-none">{c.flag}</div>
              <div className="mt-2.5 text-sm font-semibold text-[#172C3A] dark:text-white">{c.name}</div>
              <div className="text-xs text-[#72828E] mt-0.5 font-num">{c.code} · {c.capital}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
          <table className="w-full text-sm">
            <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
              <tr>
                <th className="text-left px-4 py-3">Country</th>
                <th className="text-left px-4 py-3">
                  {mode === 'calling' ? 'Calling Code' : mode === 'capital' ? 'Capital' : mode === 'currency' ? 'Currency' : mode === 'language' ? 'Official Languages' : 'Continent & Subregion'}
                </th>
                <th className="text-left px-4 py-3">ISO</th>
                <th className="text-left px-4 py-3">Secondary Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
              {filtered.map((c) => (
                <tr key={c.code} className="hover:bg-[#F5FAFC]/60 dark:hover:bg-[#0B1924]/40">
                  <td className="px-4 py-2.5 font-medium text-[#172C3A] dark:text-white">{c.flag} {c.name}</td>
                  <td className="px-4 py-2.5 font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">
                    {mode === 'calling' && c.callingCode}
                    {mode === 'capital' && c.capital}
                    {mode === 'currency' && `${c.currencyCode} (${c.currencySymbol}) – ${c.currencyName}`}
                    {mode === 'language' && c.languages.join(', ')}
                    {mode === 'continent' && `${c.continent} · ${c.subregion}`}
                  </td>
                  <td className="px-4 py-2.5 font-num text-xs text-[#72828E]">{c.code} / {c.code3}</td>
                  <td className="px-4 py-2.5 text-xs text-[#72828E]">{c.capital} · {c.timezone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function DestinationCompareTool() {
  const [aCode, setACode] = useState('KIX');
  const [bCode, setBCode] = useState('JTR');
  const a = findAirportByIata(aCode) ?? AIRPORTS_AND_CITIES[7];
  const b = findAirportByIata(bCode) ?? AIRPORTS_AND_CITIES[13];
  const distKm = haversineDistanceKm(a.lat, a.lng, b.lat, b.lng);

  const summary = `Destination Comparison: ${a.city} vs ${b.city}\nDistance Between Them: ${Math.round(distKm)} km\nDaily Mid Budget: $${a.dailyBudgetUsd.mid} vs $${b.dailyBudgetUsd.mid}\nBest Months: ${a.bestMonths.join(', ')} vs ${b.bestMonths.join(', ')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Destination 1</FieldLabel>
          <select value={aCode} onChange={(e) => setACode(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Destination 2</FieldLabel>
          <select value={bCode} onChange={(e) => setBCode(e.target.value)} className={INPUT_CLASS}>
            {AIRPORTS_AND_CITIES.map((c) => <option key={c.iata} value={c.iata}>{c.city}, {c.country}</option>)}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
        <table className="w-full text-sm">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
            <tr>
              <th className="text-left px-4 py-3">Planning Metric</th>
              <th className="text-left px-4 py-3">{a.city}, {a.country}</th>
              <th className="text-left px-4 py-3">{b.city}, {b.country}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
            <tr><td className="px-4 py-2.5 text-[#72828E]">Est. Daily Budget (Budget / Mid / Comfort)</td><td className="px-4 py-2.5 font-num">${a.dailyBudgetUsd.budget} / ${a.dailyBudgetUsd.mid} / ${a.dailyBudgetUsd.comfort}</td><td className="px-4 py-2.5 font-num">${b.dailyBudgetUsd.budget} / ${b.dailyBudgetUsd.mid} / ${b.dailyBudgetUsd.comfort}</td></tr>
            <tr><td className="px-4 py-2.5 text-[#72828E]">Best Months to Visit</td><td className="px-4 py-2.5">{a.bestMonths.join(', ')}</td><td className="px-4 py-2.5">{b.bestMonths.join(', ')}</td></tr>
            <tr><td className="px-4 py-2.5 text-[#72828E]">Climate Profile</td><td className="px-4 py-2.5">{a.climateType}</td><td className="px-4 py-2.5">{b.climateType}</td></tr>
            <tr><td className="px-4 py-2.5 text-[#72828E]">Travel Styles</td><td className="px-4 py-2.5">{a.popularStyles.join(' · ')}</td><td className="px-4 py-2.5">{b.popularStyles.join(' · ')}</td></tr>
            <tr><td className="px-4 py-2.5 text-[#72828E]">Time Zone & Hub</td><td className="px-4 py-2.5 font-num">{a.iata} · {a.timezone}</td><td className="px-4 py-2.5 font-num">{b.iata} · {b.timezone}</td></tr>
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[#72828E]">Direct great-circle distance between {a.city} and {b.city}: <strong className="font-num text-[#0B7285] dark:text-[#5EEAD4]">{formatNumber(distKm, 0)} km</strong>. Daily budgets are planning estimates only.</p>
      <ToolActionBar onReset={() => { setACode('KIX'); setBCode('JTR'); }} copyText={summary} downloadFilename="destination-comparison.txt" downloadContent={summary} />
    </div>
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function DestinationFinderTool() {
  const [month, setMonth] = useState('Oct');
  const [maxDaily, setMaxDaily] = useState(200);
  const [style, setStyle] = useState('All');

  const matches = useMemo(
    () =>
      AIRPORTS_AND_CITIES.filter((c) => {
        if (!c.bestMonths.includes(month)) return false;
        if (c.dailyBudgetUsd.mid > maxDaily) return false;
        if (style !== 'All' && !c.popularStyles.includes(style as 'Beach' | 'Culture' | 'Nature' | 'City' | 'Food' | 'Adventure')) return false;
        return true;
      }),
    [month, maxDaily, style]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Planned Travel Month</FieldLabel>
          <select value={month} onChange={(e) => setMonth(e.target.value)} className={INPUT_CLASS}>
            {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Max Mid-Range Daily Budget (USD)</FieldLabel>
          <input type="number" min={40} max={800} step={10} value={maxDaily} onChange={(e) => setMaxDaily(Math.max(40, Number(e.target.value)))} className={INPUT_CLASS} />
        </div>
        <div>
          <FieldLabel>Preferred Travel Style</FieldLabel>
          <select value={style} onChange={(e) => setStyle(e.target.value)} className={INPUT_CLASS}>
            {['All', 'Beach', 'Culture', 'Nature', 'City', 'Food', 'Adventure'].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {matches.map((c) => (
          <div key={c.iata} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <strong className="text-sm text-[#172C3A] dark:text-white">{c.city}, {c.country}</strong>
              <span className="font-num text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4]">~${c.dailyBudgetUsd.mid}/day</span>
            </div>
            <p className="text-xs text-[#72828E]">{c.climateType} · {c.popularStyles.join(' · ')}</p>
            <p className="text-xs text-[#72828E]">Peak months: {c.bestMonths.join(', ')}</p>
          </div>
        ))}
      </div>
      {matches.length === 0 && <p className="text-sm text-[#72828E]">No destinations match those exact constraints — try raising the daily budget cap or selecting “All” styles.</p>}
    </div>
  );
}

// CATEGORY H: VISA & TRAVEL DOCUMENTS
function PassportValidityTool({ mode }: { mode: 'check' | 'renewal' }) {
  const [countryCode, setCountryCode] = useState('TH');
  const [expiryDate, setExpiryDate] = useState('2027-08-15');
  const [returnDate, setReturnDate] = useState('2027-03-01');

  const country = findCountryByCode(countryCode) ?? COUNTRIES_DATA[0];
  const reqMonths = country.passportValidityMonths;
  const reqDays = reqMonths * 30;
  const remainingDays = daysBetweenDates(returnDate, expiryDate);
  const meetsRule = remainingDays >= reqDays;

  const lastSafeDate = useMemo(() => {
    const d = new Date(expiryDate + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return '—';
    d.setUTCMonth(d.getUTCMonth() - Math.max(6, reqMonths));
    return d.toISOString().slice(0, 10);
  }, [expiryDate, reqMonths]);

  const renewByDate = useMemo(() => {
    const d = new Date(expiryDate + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return '—';
    d.setUTCMonth(d.getUTCMonth() - 9);
    return d.toISOString().slice(0, 10);
  }, [expiryDate]);

  const summary = `Passport Validity Check (${country.name})\nExpiry: ${expiryDate} | Planned Return: ${returnDate}\nTypical Destination Rule: ${reqMonths > 0 ? `${reqMonths} months validity` : 'Valid for duration of stay'}\nRemaining Days Beyond Return: ${remainingDays} days (${meetsRule ? 'Meets standard rule' : 'Action Required — Renew Passport'})\nOfficial Authority: ${country.officialPortalUrl}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Destination Country</FieldLabel>
          <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className={INPUT_CLASS}>
            {COUNTRIES_DATA.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
          </select>
        </div>
        <div><FieldLabel>Passport Expiry Date</FieldLabel><input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>{mode === 'check' ? 'Planned Return Date' : 'Reference Travel Date'}</FieldLabel><input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className={INPUT_CLASS} /></div>
      </div>

      <MetricGrid
        metrics={[
          { label: 'Validity Assessment', value: meetsRule ? 'Meets Standard Rule' : 'Renewal Recommended', sublabel: `${remainingDays} days validity after ${returnDate}`, emphasis: true },
          { label: 'Last Safe Travel (6-Mo Rule)', value: lastSafeDate, sublabel: `Country rule: ${reqMonths > 0 ? `${reqMonths} months` : 'Duration of stay'}` },
          { label: 'Recommended Renewal Start', value: renewByDate, sublabel: '9 months before passport expiry' },
        ]}
      />

      <DataSourceNotice
        source={country.officialPortalName}
        sourceUrl={country.officialPortalUrl}
        lastUpdated={country.lastVerified}
        warning="Passport and entry rules depend on your nationality and transit airports. Always confirm directly via the official government portal above."
      />

      <ToolActionBar onReset={() => { setCountryCode('TH'); setExpiryDate('2027-08-15'); setReturnDate('2027-03-01'); }} copyText={summary} downloadFilename="passport-validity-check.txt" downloadContent={summary} />
    </div>
  );
}

function OfficialVisaExplorer({ showLogistics }: { showLogistics: boolean }) {
  const [selected, setSelected] = useState('FR');
  const country = findCountryByCode(selected) ?? COUNTRIES_DATA[3];

  const summary = `Official Travel & Visa Reference: ${country.name}\nStay Summary: ${country.stayRuleSummary}\nPassport Rule: ${country.passportValidityMonths ? `${country.passportValidityMonths} months` : 'Duration of stay'}\nOfficial Portal: ${country.officialPortalName} (${country.officialPortalUrl})\nLast Verified: ${country.lastVerified}`;

  return (
    <div className="space-y-6">
      <div>
        <FieldLabel>Select Destination Country</FieldLabel>
        <select value={selected} onChange={(e) => setSelected(e.target.value)} className={INPUT_CLASS}>
          {COUNTRIES_DATA.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.name}</option>)}
        </select>
      </div>

      <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-[#172C3A] dark:text-white">{country.flag} {country.name} — Official Entry Reference</h3>
          <span className="font-num text-xs text-[#72828E]">Verified {country.lastVerified}</span>
        </div>
        <p className="text-sm text-[#172C3A] dark:text-[#DCE8F0] leading-relaxed">{country.stayRuleSummary}</p>
        {showLogistics && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E3EDF1] dark:border-[#1E3E50] text-xs">
            <div><span className="text-[#72828E] block">Passport Validity</span><strong className="text-[#172C3A] dark:text-white">{country.passportValidityMonths ? `${country.passportValidityMonths} months` : 'Valid for stay'}</strong></div>
            <div><span className="text-[#72828E] block">Power Plugs</span><strong className="text-[#172C3A] dark:text-white">{country.plugTypes}</strong></div>
            <div><span className="text-[#72828E] block">Currency & Dialing</span><strong className="text-[#172C3A] dark:text-white">{country.currencyCode} · {country.callingCode}</strong></div>
          </div>
        )}
        <div className="pt-2">
          <a
            href={country.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-xs font-semibold transition-colors"
          >
            Open Official Portal: {country.officialPortalName} <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <DataSourceNotice
        source={country.officialPortalName}
        sourceUrl={country.officialPortalUrl}
        lastUpdated={country.lastVerified}
        warning="RajTravelBox links directly to official government authorities and does not provide legal immigration advice. Always verify nationality-specific rules on the official site."
      />

      <ToolActionBar copyText={summary} downloadFilename={`visa-info-${country.code}.txt`} downloadContent={summary} />
    </div>
  );
}

function DocumentChecklistTool({ isConsent }: { isConsent: boolean }) {
  const list = isConsent
    ? [
        'Signed Child Travel Consent Letter specifying travel dates, destinations, and accompanying adult',
        'Notarization or legal witness signature (recommended by many border agencies)',
        'Copy of the child’s birth certificate listing both parents’ full names',
        'Photocopies of non-travelling parent(s)’ passport bio-pages / government ID',
        'Emergency contact numbers and medical authorization letter for the minor',
        'Airline minor-travel policy confirmation and destination embassy guidance check',
      ]
    : [
        'Valid Passport (verify 6-month / 3-month rule & 2+ blank pages)',
        'Approved Visa / eTA / ESTA / Digital Arrival Card printed & saved offline',
        'Return or onward flight booking confirmation',
        'Accommodation confirmation with full street address & phone number',
        'International Travel Medical Insurance policy certificate',
        'International Driving Permit (IDP) + home driver’s license (if renting a car)',
        'Encrypted cloud copy + printed backup of passport photo page',
      ];

  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const done = Object.values(checked).filter(Boolean).length;
  const summary = list.map((item, i) => `[${checked[i] ? 'x' : ' '}] ${item}`).join('\n');

  return (
    <div className="space-y-5">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-[#172C3A] dark:text-white">{isConsent ? 'Minor / Child Travel Consent Preparation' : 'International Border Document Verification'}</span>
        <span className="font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{done} / {list.length}</span>
      </div>
      <div className="space-y-2">
        {list.map((item, i) => (
          <label key={i} className="flex items-start gap-3 p-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] cursor-pointer">
            <input type="checkbox" checked={!!checked[i]} onChange={() => setChecked((p) => ({ ...p, [i]: !p[i] }))} className="mt-0.5 w-4 h-4 accent-[#0B7285]" />
            <span className={`text-sm ${checked[i] ? 'line-through text-[#72828E]' : 'text-[#172C3A] dark:text-[#DCE8F0]'}`}>{item}</span>
          </label>
        ))}
      </div>
      <ToolActionBar onReset={() => setChecked({})} copyText={summary} downloadFilename={isConsent ? 'travel-consent-checklist.txt' : 'travel-document-checklist.txt'} downloadContent={summary} />
    </div>
  );
}

function PassportPhotoGuideTool() {
  const [query, setQuery] = useState('');
  const filtered = COUNTRIES_DATA.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="space-y-5">
      <div><FieldLabel>Filter by Country</FieldLabel><input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g., United States, India, France, UK..." className={INPUT_CLASS} /></div>
      <div className="overflow-x-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50]">
        <table className="w-full text-sm">
          <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
            <tr>
              <th className="text-left px-4 py-3">Country</th>
              <th className="text-left px-4 py-3">Required Dimensions</th>
              <th className="text-left px-4 py-3">Background & Biometric Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
            {filtered.map((c) => (
              <tr key={c.code}>
                <td className="px-4 py-2.5 font-medium text-[#172C3A] dark:text-white">{c.flag} {c.name}</td>
                <td className="px-4 py-2.5 font-num font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{c.photoSpecMm}</td>
                <td className="px-4 py-2.5 text-xs text-[#72828E]">{c.photoSpecNotes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <DataSourceNotice source="ICAO Doc 9303 & National Immigration Photo Guidelines" lastUpdated="2026-11-01" />
    </div>
  );
}

function VisaStayCalculatorTool() {
  const [maxAllowed, setMaxAllowed] = useState(90);
  const [stays, setStays] = useState<{ id: string; entry: string; exit: string }[]>([
    { id: '1', entry: '2026-10-05', exit: '2026-10-28' },
    { id: '2', entry: '2026-11-20', exit: '2026-12-10' },
  ]);

  const totalUsed = stays.reduce((acc, s) => {
    const d = daysBetweenDates(s.entry, s.exit);
    return acc + (d >= 0 ? d + 1 : 0);
  }, 0);
  const remaining = maxAllowed - totalUsed;

  const summary = [
    `Visa Stay Duration Calculation (Limit: ${maxAllowed} days)`,
    ...stays.map((s, i) => `Trip ${i + 1}: ${s.entry} to ${s.exit} (${Math.max(0, daysBetweenDates(s.entry, s.exit) + 1)} inclusive days)`),
    `Total Days Used: ${totalUsed} | Remaining Allowance: ${remaining} days`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-64">
          <FieldLabel>Permitted Stay Allowance (Days)</FieldLabel>
          <select value={maxAllowed} onChange={(e) => setMaxAllowed(Number(e.target.value))} className={INPUT_CLASS}>
            <option value={90}>90 Days (Schengen 90/180 or Standard)</option>
            <option value={60}>60 Days Tourist Stay</option>
            <option value={30}>30 Days Visa / e-VOA</option>
            <option value={180}>180 Days Extended Visitor</option>
          </select>
        </div>
        <button
          type="button"
          onClick={() => setStays((p) => [...p, { id: String(Date.now()), entry: '2027-01-10', exit: '2027-01-20' }])}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Stay Period
        </button>
      </div>

      <div className="space-y-2.5">
        {stays.map((s) => (
          <div key={s.id} className="grid grid-cols-12 gap-3 items-center">
            <input type="date" value={s.entry} onChange={(e) => setStays((p) => p.map((x) => (x.id === s.id ? { ...x, entry: e.target.value } : x)))} className={`${INPUT_CLASS} col-span-5`} />
            <input type="date" value={s.exit} onChange={(e) => setStays((p) => p.map((x) => (x.id === s.id ? { ...x, exit: e.target.value } : x)))} className={`${INPUT_CLASS} col-span-5`} />
            <button type="button" onClick={() => setStays((p) => (p.length > 1 ? p.filter((x) => x.id !== s.id) : p))} className="col-span-2 h-10 flex items-center justify-center rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] text-[#72828E] hover:text-red-500 cursor-pointer" aria-label="Delete stay">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <MetricGrid
        metrics={[
          { label: 'Total Inclusive Stay Days', value: `${totalUsed} days`, sublabel: 'Both entry & exit dates count as full days', emphasis: true },
          { label: 'Remaining Allowance', value: remaining >= 0 ? `${remaining} days left` : `Over by ${Math.abs(remaining)} days`, sublabel: `Out of ${maxAllowed}-day limit` },
          { label: 'Compliance Status', value: remaining >= 0 ? 'Within Limit' : 'Overstay Warning' },
        ]}
      />

      <DataSourceNotice source="EU Schengen Borders Code Day-Counting Method (Informational Tool)" warning="Always confirm rolling 180-day compliance directly with official immigration authorities." />
      <ToolActionBar copyText={summary} downloadFilename="visa-stay-calculation.txt" downloadContent={summary} />
    </div>
  );
}

interface DocReminder {
  id: string;
  title: string;
  expiry: string;
}

function DocumentReminderTool() {
  const KEY = 'rtb-doc-reminders';
  const [docs, setDocs] = useState<DocReminder[]>(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: '1', title: 'Primary Passport', expiry: '2028-06-20' },
      { id: '2', title: 'International Driving Permit', expiry: '2027-04-10' },
    ];
  });
  const [title, setTitle] = useState('');
  const [expiry, setExpiry] = useState('2028-01-01');

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(docs)); } catch {}
  }, [docs]);

  const todayIso = new Date().toISOString().slice(0, 10);
  const add = () => {
    if (!title.trim()) return;
    setDocs((p) => [...p, { id: String(Date.now()), title: title.trim(), expiry }]);
    setTitle('');
  };

  const summary = docs.map((d) => `${d.title} — Expires ${d.expiry} (${daysBetweenDates(todayIso, d.expiry)} days remaining)`).join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Document name (e.g., Schengen Visa, Passport)..." className={`${INPUT_CLASS} sm:col-span-6`} />
        <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)} className={`${INPUT_CLASS} sm:col-span-4`} />
        <button type="button" onClick={add} className="sm:col-span-2 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold py-2.5 cursor-pointer">Save</button>
      </div>

      <div className="space-y-2.5">
        {docs.map((d) => {
          const daysLeft = daysBetweenDates(todayIso, d.expiry);
          const urgent = daysLeft < 180;
          return (
            <div key={d.id} className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924]">
              <div>
                <div className="font-semibold text-sm text-[#172C3A] dark:text-white">{d.title}</div>
                <div className="font-num text-xs text-[#72828E]">Expires: {d.expiry}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-num text-sm font-bold ${urgent ? 'text-[#DC742D]' : 'text-[#0B7285] dark:text-[#5EEAD4]'}`}>
                  {daysLeft >= 0 ? `${daysLeft} days left` : 'Expired'}
                </span>
                <button type="button" onClick={() => setDocs((p) => p.filter((x) => x.id !== d.id))} className="text-[#72828E] hover:text-red-500 cursor-pointer" aria-label="Remove">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <DataSourceNotice source="Local Browser Storage Only (Private — Never Uploaded)" />
      <ToolActionBar copyText={summary} downloadFilename="document-expiry-reminders.txt" downloadContent={summary} />
    </div>
  );
}

function VisaItineraryGeneratorTool() {
  const [traveller, setTraveller] = useState('Alex Rivera');
  const [destination, setDestination] = useState('Japan (Tokyo & Kyoto)');
  const [dates, setDates] = useState('2027-04-02 to 2027-04-10');
  const [flightRef, setFlightRef] = useState('Outbound: NH212 | Return: NH211');
  const [hotelInfo, setHotelInfo] = useState('Hotel Gracery Shinjuku (Apr 2–6), Kyoto Century Hotel (Apr 6–10)');
  const [planNotes, setPlanNotes] = useState('Day 1-4: Tokyo cultural sights & transit\nDay 5-8: Kyoto historic temples & Nara day trip\nDay 9: Return departure');

  const formatted = [
    '========================================',
    'TRAVEL ITINERARY SUMMARY',
    '========================================',
    `Traveller: ${traveller}`,
    `Destination: ${destination}`,
    `Travel Dates: ${dates}`,
    `Flight Details: ${flightRef}`,
    `Accommodation: ${hotelInfo}`,
    '',
    'DAY-BY-DAY PLAN:',
    planNotes,
    '',
    'Generated via RajTravelBox (https://rajtravelbox.online)',
  ].join('\n');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><FieldLabel>Traveller Name(s)</FieldLabel><input type="text" value={traveller} onChange={(e) => setTraveller(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Destination(s)</FieldLabel><input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Travel Dates</FieldLabel><input type="text" value={dates} onChange={(e) => setDates(e.target.value)} className={INPUT_CLASS} /></div>
        <div><FieldLabel>Flight Numbers / Reference</FieldLabel><input type="text" value={flightRef} onChange={(e) => setFlightRef(e.target.value)} className={INPUT_CLASS} /></div>
        <div className="sm:col-span-2"><FieldLabel>Accommodation Details</FieldLabel><input type="text" value={hotelInfo} onChange={(e) => setHotelInfo(e.target.value)} className={INPUT_CLASS} /></div>
        <div className="sm:col-span-2"><FieldLabel>Day-by-Day Outline</FieldLabel><textarea rows={4} value={planNotes} onChange={(e) => setPlanNotes(e.target.value)} className={INPUT_CLASS} /></div>
      </div>

      <pre className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-4 text-xs font-mono text-[#172C3A] dark:text-[#DCE8F0] whitespace-pre-wrap overflow-x-auto">
        {formatted}
      </pre>

      <ToolActionBar copyText={formatted} downloadFilename="travel-itinerary-summary.txt" downloadContent={formatted} />
    </div>
  );
}
