import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, BookmarkCheck, ChevronRight, ExternalLink } from 'lucide-react';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { FEATURED_COUNTRIES, getFeaturedCountryBySlug } from '../data/displayCategories';
import { COUNTRIES_DATA } from '../data/countriesData';
import { CircularToolCard } from '../components/CircularCards';
import { usePreferredCountry } from '../hooks/usePreferredCountry';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CountryDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const data = getFeaturedCountryBySlug(slug);
  const { preferredCountrySlug, rememberCountry } = usePreferredCountry();

  const isRemembered = data ? preferredCountrySlug === data.config.slug : false;

  const recommendedTools = useMemo(() => {
    if (!data) return [];
    const map = new Map(ALL_TOOLS.map((t) => [t.slug, t]));
    return data.config.recommendedSlugs
      .map((s) => map.get(s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [data]);

  useSeo({
    title: data ? `${data.profile.name} Travel Tools & Reference – RajTravelBox` : 'Country Not Found',
    description: data
      ? `Travel tools, currency (${data.profile.currencyCode}), date format (${data.config.dateFormat}), units, dialing code, power plugs, and official visa portal for ${data.profile.name}.`
      : 'Country page not found on RajTravelBox.',
    canonicalPath: data ? `/country/${data.config.slug}/` : undefined,
  });

  if (!data) {
    return <NotFoundPage />;
  }

  const { config, profile } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb + Back */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
          <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/countries" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Countries</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#102A43] dark:text-white">{profile.name}</span>
        </nav>

        <Link
          to="/countries"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All Countries
        </Link>
      </div>

      {/* Country Hero Banner */}
      <header className="rounded-3xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#06B6D4] text-white p-6 sm:p-8 border-2 border-white/60 dark:border-[#67E8F9]/30 shadow-[0_14px_30px_-14px_rgba(2,132,199,0.5)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center text-5xl shrink-0">
              <span role="img" aria-label={`${profile.name} flag`}>{profile.flag}</span>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#BEF264]">
                {profile.continent} · {profile.subregion} · ISO {profile.code}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {profile.name} Travel Tools
              </h1>
              <p className="text-sm text-[#E0F2FE]">
                Capital: {profile.capital} · Currency: <span className="font-num font-bold">{profile.currencyCode} ({profile.currencySymbol})</span> · Dial: <span className="font-num">{profile.callingCode}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => rememberCountry(isRemembered ? null : config.slug)}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer shrink-0 ${
              isRemembered
                ? 'btn-lime-3d'
                : 'bg-white/20 hover:bg-white/30 border border-white/55 text-white'
            }`}
          >
            {isRemembered ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isRemembered ? 'Country Remembered' : 'Remember Country'}
          </button>
        </div>
      </header>

      {/* Essential Country Settings & Facts (no invented regulations!) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Official Currency', value: `${profile.currencyName} (${profile.currencyCode})`, sub: `Symbol: ${profile.currencySymbol}` },
          { label: 'Date Format & Units', value: config.dateFormat, sub: config.unitSystem },
          { label: 'Power Plugs & Driving', value: profile.plugTypes, sub: `Drives on the ${profile.drivingSide}` },
          { label: 'Time Zone & Languages', value: profile.timezone, sub: profile.languages.join(', ') },
        ].map((card) => (
          <div key={card.label} className="rounded-2xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-4 space-y-1">
            <div className="text-xs font-bold text-[#486581] dark:text-[#9FC5E0]">{card.label}</div>
            <div className="text-base font-extrabold text-[#102A43] dark:text-white font-num">{card.value}</div>
            <div className="text-xs text-[#486581] dark:text-[#8FB4CF]">{card.sub}</div>
          </div>
        ))}
      </section>

      {/* Tipping Etiquette + Official Government Portal */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-5 space-y-2">
          <h2 className="text-base font-extrabold text-[#102A43] dark:text-white">Typical Tipping Convention</h2>
          <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed">{config.tipCustom}</p>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-5 space-y-2">
          <h2 className="text-base font-extrabold text-[#102A43] dark:text-white">Official Government Visa &amp; Entry Portal</h2>
          <p className="text-xs text-[#486581] dark:text-[#9FC5E0] leading-relaxed">
            Always verify entry rules, e-visas, and passport requirements directly on the official portal — RajTravelBox does not issue visa approvals.
          </p>
          <a
            href={profile.officialPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0284C7] dark:text-[#67E8F9] hover:underline pt-1"
          >
            {profile.officialPortalName} <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Recommended Travel Tools (Circular 3D Cards!) */}
      <section className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#102A43] dark:text-white">
            Recommended Tools for {profile.name}
          </h2>
          <Link to="/all-tools" className="text-xs font-extrabold text-[#0284C7] dark:text-[#67E8F9] hover:underline">
            All 105 Tools →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-8 gap-x-5 justify-items-center">
          {recommendedTools.map((tool) => (
            <CircularToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Quick Switcher to All 10 Featured Countries */}
      <section className="pt-6 border-t border-[#BAE6FD] dark:border-[#1B4263] space-y-4">
        <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">Explore Other Country Pages</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
          {FEATURED_COUNTRIES.map((fc) => {
            const p = COUNTRIES_DATA.find((c) => c.code === fc.iso2);
            const active = fc.slug === config.slug;
            return (
              <Link
                key={fc.slug}
                to={`/country/${fc.slug}/`}
                className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 text-center transition-all ${
                  active
                    ? 'bg-[#A3E635] border-white text-[#102A43] shadow-sm'
                    : 'bg-white dark:bg-[#0F2940] border-[#BAE6FD] dark:border-[#1B4263] text-[#102A43] dark:text-white hover:border-[#0284C7]'
                }`}
              >
                <span className="text-2xl leading-none">{p?.flag ?? '🌐'}</span>
                <span className="text-xs font-extrabold truncate max-w-full">{fc.label}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
