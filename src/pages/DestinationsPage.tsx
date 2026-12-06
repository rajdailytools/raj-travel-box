import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CloudSun, Compass, Search } from 'lucide-react';
import { AIRPORTS_AND_CITIES } from '../data/airportsAndCities';
import { FEATURED_DESTINATIONS } from '../data/destinationsAndGuides';
import { ResilientImage } from '../components/ToolCard';
import { useSeo } from '../hooks/useSeo';

export function DestinationsPage() {
  const [continent, setContinent] = useState('All');
  const [style, setStyle] = useState('All');
  const [query, setQuery] = useState('');

  useSeo({
    title: 'Destination Discovery – Explore International Cities',
    description:
      'Discover international travel destinations by continent, best travel season, climate, currency, language, and daily planning budget estimates on RajTravelBox.',
    canonicalPath: '/destinations',
  });

  const filteredCities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AIRPORTS_AND_CITIES.filter((c) => {
      if (continent !== 'All' && c.continent !== continent) return false;
      if (style !== 'All' && !c.popularStyles.includes(style as 'Beach' | 'Culture' | 'Nature' | 'City' | 'Food' | 'Adventure')) return false;
      if (!q) return true;
      return c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) || c.iata.toLowerCase().includes(q);
    });
  }, [continent, style, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Destination Discovery · International Hub Guide</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          Explore Global Travel Destinations
        </h1>
        <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
          Compare seasonal weather patterns, local currencies, time zones, and estimated daily travel budgets across global cities. Planning budgets are educational estimates — RajTravelBox does not show fabricated hotel or flight availability.
        </p>
      </header>

      {/* Featured Photography Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-[#172C3A] dark:text-white">Featured International Destinations</h2>
          <Link to="/tools/destination-comparison" className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline">
            Compare Any Two Cities →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_DESTINATIONS.map((dest) => (
            <article key={dest.id} className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  fallbackTitle={`${dest.city}, ${dest.country}`}
                  fallbackGradient={dest.accentGradient}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1924]/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="text-xs opacity-90">{dest.continent} · Airport {dest.iata}</div>
                  <h3 className="text-lg font-bold">{dest.city}, {dest.country}</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{dest.summary}</p>
                  <div className="text-xs text-[#72828E] space-y-1">
                    <div><strong className="text-[#172C3A] dark:text-[#DCE8F0]">Best Season:</strong> {dest.bestSeason}</div>
                    <div><strong className="text-[#172C3A] dark:text-[#DCE8F0]">Currency:</strong> <span className="font-num">{dest.currency}</span> · <strong className="text-[#172C3A] dark:text-[#DCE8F0]">Language:</strong> {dest.language}</div>
                    <div><strong className="text-[#172C3A] dark:text-[#DCE8F0]">Time Zone:</strong> <span className="font-num">{dest.timezone}</span></div>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#E3EDF1] dark:border-[#1E3E50] flex items-center justify-between text-xs font-semibold">
                  <Link to="/tools/destination-weather" className="inline-flex items-center gap-1 text-[#0B7285] dark:text-[#5EEAD4] hover:underline">
                    <CloudSun className="w-3.5 h-3.5" /> Live Weather
                  </Link>
                  <Link to="/tools/best-travel-season" className="text-[#72828E] hover:text-[#172C3A] dark:hover:text-white inline-flex items-center gap-1">
                    Climate Chart <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive City Explorer */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172C3A] dark:text-white">World City Planning Matrix</h2>
            <p className="text-sm text-[#72828E] mt-1">Filter 36 global gateway cities by continent, travel style, and search query.</p>
          </div>
          <Link to="/tools/destination-finder" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline">
            <Compass className="w-4 h-4" /> Open Month &amp; Budget Finder →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-[#72828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, country, or IATA code..."
              className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] pl-10 pr-4 py-2.5 text-sm text-[#172C3A] dark:text-white"
            />
          </div>
          <select value={continent} onChange={(e) => setContinent(e.target.value)} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm text-[#172C3A] dark:text-white">
            {['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map((c) => <option key={c} value={c}>{c === 'All' ? 'All Continents' : c}</option>)}
          </select>
          <select value={style} onChange={(e) => setStyle(e.target.value)} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm text-[#172C3A] dark:text-white">
            {['All', 'Beach', 'Culture', 'Nature', 'City', 'Food', 'Adventure'].map((s) => <option key={s} value={s}>{s === 'All' ? 'All Travel Styles' : s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39]">
          <table className="w-full text-sm">
            <thead className="bg-[#F5FAFC] dark:bg-[#0B1924] text-xs text-[#72828E]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Destination</th>
                <th className="text-left px-4 py-3 font-semibold">Airport</th>
                <th className="text-left px-4 py-3 font-semibold">Best Months</th>
                <th className="text-left px-4 py-3 font-semibold">Climate</th>
                <th className="text-right px-4 py-3 font-semibold">Est. Daily Mid (USD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
              {filteredCities.map((c) => (
                <tr key={c.iata} className="hover:bg-[#F5FAFC]/60 dark:hover:bg-[#0B1924]/40">
                  <td className="px-4 py-3 font-semibold text-[#172C3A] dark:text-white">
                    {c.city}, <span className="font-normal text-[#72828E]">{c.country}</span>
                  </td>
                  <td className="px-4 py-3 font-num text-xs text-[#0B7285] dark:text-[#5EEAD4]">{c.iata}</td>
                  <td className="px-4 py-3 text-xs text-[#72828E]">{c.bestMonths.join(', ')}</td>
                  <td className="px-4 py-3 text-xs text-[#72828E]">{c.climateType}</td>
                  <td className="px-4 py-3 text-right font-num font-semibold text-[#172C3A] dark:text-white">~${c.dailyBudgetUsd.mid}/day</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
