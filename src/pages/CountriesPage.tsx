import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Globe2, Search } from 'lucide-react';
import { COUNTRIES_DATA } from '../data/countriesData';
import { FEATURED_COUNTRIES, getCountrySlugByIso2 } from '../data/displayCategories';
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <header className="space-y-3 max-w-3xl">
        <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#67E8F9]">
          <Globe2 className="w-3.5 h-3.5" /> Global Country Directory · Verified Official Links
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          Explore Travel Tools by Country
        </h1>
        <p className="text-sm sm:text-base text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
          Essential logistics for international travellers — capitals, ISO currency codes, dialing prefixes, power plugs, time zones, and direct links to official national visa portals.
        </p>
      </header>

      {/* Featured 10 Countries quick flag cards */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold text-[#102A43] dark:text-white">
          Dedicated Country Travel Tool Pages
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
          {FEATURED_COUNTRIES.map((fc) => {
            const profile = COUNTRIES_DATA.find((c) => c.code === fc.iso2);
            return (
              <Link
                key={fc.slug}
                to={`/country/${fc.slug}/`}
                className="group flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#BAE6FD] dark:border-[#1E4A6B] bg-white dark:bg-[#0D263B] px-2 py-3 shadow-sm hover:-translate-y-0.5 hover:border-[#0284C7] dark:hover:border-[#67E8F9] hover:shadow-md transition-all"
              >
                <span className="text-2xl leading-none select-none" aria-hidden="true">
                  {profile?.flag ?? '🌐'}
                </span>
                <span className="text-[11px] font-extrabold text-[#102A43] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9] truncate max-w-full">
                  {fc.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by country, capital, currency, calling code, or language..."
            className="w-full rounded-full border border-[#BAE6FD] dark:border-[#1E4A6B] bg-white dark:bg-[#0D263B] pl-10 pr-4 py-3 text-sm text-[#102A43] dark:text-white placeholder:text-[#627D98] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', 'Asia', 'Europe', 'North America', 'South America', 'Africa', 'Oceania'].map((cont) => (
            <button
              key={cont}
              type="button"
              onClick={() => setContinent(cont)}
              className={`px-3.5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                continent === cont
                  ? 'bg-gradient-to-b from-[#0284C7] to-[#0369A1] text-white shadow-sm'
                  : 'bg-white dark:bg-[#0D263B] text-[#334E68] dark:text-[#CBE7FA] border border-[#BAE6FD] dark:border-[#1E4A6B] hover:border-[#0284C7]'
              }`}
            >
              {cont}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((c) => {
          const countrySlug = getCountrySlugByIso2(c.code);
          return (
            <article
              key={c.code}
              className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E4A6B] bg-white dark:bg-[#0D263B] p-5 flex flex-col justify-between space-y-4 shadow-sm hover:border-[#0284C7] dark:hover:border-[#67E8F9] hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">
                      {countrySlug ? (
                        <Link
                          to={`/country/${countrySlug}/`}
                          className="hover:text-[#0284C7] dark:hover:text-[#67E8F9] transition-colors"
                        >
                          {c.flag} {c.name}
                        </Link>
                      ) : (
                        <>
                          {c.flag} {c.name}
                        </>
                      )}
                    </h2>
                    <p className="text-xs text-[#627D98] dark:text-[#9FC6E0]">
                      {c.capital} · {c.subregion}
                    </p>
                  </div>
                  <span className="font-num text-xs font-extrabold px-2 py-0.5 rounded-full bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9]">
                    {c.code}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-2.5 text-xs pt-2 border-t border-[#E0F2FE] dark:border-[#1B4260]">
                  <div>
                    <dt className="text-[#627D98] dark:text-[#9FC6E0]">Currency</dt>
                    <dd className="font-num font-bold text-[#102A43] dark:text-white">
                      {c.currencyCode} ({c.currencySymbol})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#627D98] dark:text-[#9FC6E0]">Dialing Code</dt>
                    <dd className="font-num font-bold text-[#102A43] dark:text-white">{c.callingCode}</dd>
                  </div>
                  <div>
                    <dt className="text-[#627D98] dark:text-[#9FC6E0]">Languages</dt>
                    <dd className="font-semibold text-[#102A43] dark:text-white truncate">{c.languages.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-[#627D98] dark:text-[#9FC6E0]">Power Plugs</dt>
                    <dd className="font-num font-semibold text-[#102A43] dark:text-white">{c.plugTypes}</dd>
                  </div>
                </dl>

                <p className="text-xs text-[#486581] dark:text-[#B8D8EE] leading-relaxed">{c.stayRuleSummary}</p>
              </div>

              <div className="pt-3 border-t border-[#E0F2FE] dark:border-[#1B4260] flex items-center justify-between text-xs font-bold gap-2">
                <a
                  href={c.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0284C7] dark:text-[#67E8F9] hover:underline"
                >
                  Official Visa Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {countrySlug ? (
                  <Link
                    to={`/country/${countrySlug}/`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFCCB] dark:bg-[#1E3B16] text-[#3F6212] dark:text-[#A3E635] hover:bg-[#D9F99D] transition-colors"
                  >
                    Country Tools <ArrowRight className="w-3 h-3" />
                  </Link>
                ) : (
                  <Link
                    to="/tools/country-comparison"
                    className="text-[#486581] dark:text-[#B8D8EE] hover:text-[#0284C7] dark:hover:text-[#67E8F9]"
                  >
                    Compare →
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
