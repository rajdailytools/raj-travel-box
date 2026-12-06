import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Search } from 'lucide-react';
import { COUNTRIES_DATA } from '../data/countriesData';
import { useSeo } from '../hooks/useSeo';

export function CountriesPage() {
  const [query, setQuery] = useState('');
  const [continent, setContinent] = useState('All');

  useSeo({
    title: 'Countries Travel Information – Capitals, Currencies & Official Visas',
    description:
      'Explore travel profiles for countries across every continent including capitals, currencies, dialing codes, plugs, time zones, and official government visa portals.',
    canonicalPath: '/countries',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COUNTRIES_DATA.filter((c) => {
      if (continent !== 'All' && c.continent !== continent) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.currencyCode.toLowerCase().includes(q) ||
        c.callingCode.includes(q) ||
        c.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [query, continent]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Global Country Directory · Verified Official Links</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          World Countries Travel Reference
        </h1>
        <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
          Essential logistics for international travellers — capitals, ISO currency codes, dialing prefixes, power plugs, driving side, and direct links to official national visa portals.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#72828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by country, capital, currency, calling code, or language..."
            className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] pl-10 pr-4 py-3 text-sm text-[#172C3A] dark:text-white"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map((cont) => (
            <button
              key={cont}
              type="button"
              onClick={() => setContinent(cont)}
              className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                continent === cont
                  ? 'bg-[#0B7285] text-white'
                  : 'bg-white dark:bg-[#132B39] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8]'
              }`}
            >
              {cont}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => (
          <article key={c.code} className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-[#172C3A] dark:text-white">{c.flag} {c.name}</h2>
                  <p className="text-xs text-[#72828E]">{c.capital} · {c.subregion}</p>
                </div>
                <span className="font-num text-xs font-bold text-[#0B7285] dark:text-[#5EEAD4]">{c.code}</span>
              </div>

              <dl className="grid grid-cols-2 gap-2.5 text-xs pt-2 border-t border-[#E3EDF1] dark:border-[#1E3E50]">
                <div><dt className="text-[#72828E]">Currency</dt><dd className="font-num font-semibold text-[#172C3A] dark:text-white">{c.currencyCode} ({c.currencySymbol})</dd></div>
                <div><dt className="text-[#72828E]">Dialing Code</dt><dd className="font-num font-semibold text-[#172C3A] dark:text-white">{c.callingCode}</dd></div>
                <div><dt className="text-[#72828E]">Languages</dt><dd className="font-medium text-[#172C3A] dark:text-white truncate">{c.languages.join(', ')}</dd></div>
                <div><dt className="text-[#72828E]">Power Plugs</dt><dd className="font-num text-[#172C3A] dark:text-white">{c.plugTypes}</dd></div>
              </dl>

              <p className="text-xs text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{c.stayRuleSummary}</p>
            </div>

            <div className="pt-3 border-t border-[#E3EDF1] dark:border-[#1E3E50] flex items-center justify-between text-xs font-semibold">
              <a
                href={c.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0B7285] dark:text-[#5EEAD4] hover:underline"
              >
                Official Visa Portal <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link to="/tools/country-comparison" className="text-[#72828E] hover:text-[#172C3A] dark:hover:text-white">
                Compare →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
