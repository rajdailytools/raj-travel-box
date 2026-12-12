import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Compass,
  Globe,
  MapPin,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { TOOL_CATEGORIES } from '../data/categories';
import { ALL_TOOLS, getPopularTools, getToolBySlug, searchTools } from '../data/toolsRegistry';
import { FEATURED_DESTINATIONS, HERO_IMAGES, TRAVEL_GUIDES } from '../data/destinationsAndGuides';
import { COUNTRIES_DATA } from '../data/countriesData';
import { fetchLatestExchangeRates, LiveRatesResponse } from '../services/travelApis';
import { formatMoney, formatTimeInZone } from '../utils/travelMath';
import { ResilientImage, ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSidebar160x600,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';
import { useRecentTools } from '../hooks/useRecentTools';

const HOME_FAQS = [
  {
    q: 'Are all 100 travel tools on RajTravelBox free to use?',
    a: 'Yes. Every calculator, currency converter, weather checker, packing planner, and document utility on RajTravelBox is free to use directly in your browser without registration.',
  },
  {
    q: 'Where do live currency rates and weather forecasts come from?',
    a: 'Live exchange rates are sourced from the Frankfurter API (European Central Bank daily reference rates), live destination weather and solar data come from Open-Meteo, and country facts combine REST Countries with verified official government portals.',
  },
  {
    q: 'Does RajTravelBox give official visa approval or legal immigration advice?',
    a: 'No. For visas, passports, and border entry rules, RajTravelBox provides calculation utilities (such as validity and 90/180 stay math) and links directly to official government ministries and immigration portals so you always verify rules at the source.',
  },
  {
    q: 'Is my personal trip itinerary or budget data uploaded to a server?',
    a: 'No. Your budgets, packing lists, travel notes, and document expiry reminders are processed locally in your browser (and optionally saved in your browser localStorage).',
  },
  {
    q: 'Who founded RajTravelBox?',
    a: 'RajTravelBox is founded by Raj Singh Sengar as part of the RajToolBox Network, built with a scalable architecture designed to expand systematically over time.',
  },
];

export function HomePage() {
  useSeo({
    title: 'RajTravelBox – Explore More. Travel Smarter.',
    description:
      'Discover destinations, plan smarter trips, calculate travel costs, check live currency & weather, and use 100 international travel tools on RajTravelBox.',
    canonicalPath: '/',
  });

  const { recentSlugs } = useRecentTools();
  const recentTools = useMemo(
    () => recentSlugs.map((s) => getToolBySlug(s)).filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  // Section 3: Global Travel Tools Search
  const [searchQuery, setSearchQuery] = useState('');
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchTools(searchQuery).slice(0, 6);
  }, [searchQuery]);

  // Section 4: Popular Tools
  const popularTools = useMemo(() => getPopularTools(), []);

  // Section 6: Quick Interactive Travel Calculator Widget
  const [quickDays, setQuickDays] = useState(7);
  const [quickTravellers, setQuickTravellers] = useState(2);
  const [quickDaily, setQuickDaily] = useState(145);
  const [quickFlights, setQuickFlights] = useState(950);
  const quickTotal = quickFlights + quickDays * quickTravellers * quickDaily;

  // Section 9: Live Currency & World Clock Preview
  const [fxAmount, setFxAmount] = useState(500);
  const [fxFrom, setFxFrom] = useState('USD');
  const [fxTo, setFxTo] = useState('EUR');
  const [fxData, setFxData] = useState<LiveRatesResponse | null>(null);
  const [clockNow, setClockNow] = useState(() => new Date());

  useEffect(() => {
    let active = true;
    fetchLatestExchangeRates(fxFrom).then((res) => {
      if (active) setFxData(res);
    });
    return () => { active = false; };
  }, [fxFrom]);

  useEffect(() => {
    const id = setInterval(() => setClockNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fxRate = fxData?.rates[fxTo] ?? (fxFrom === fxTo ? 1 : 0);

  // Section 14: FAQ Accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-20 sm:space-y-24 pb-8">
      {/* SECTION 2: HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E3EDF1] dark:border-[#1E3E50] bg-gradient-to-b from-white via-[#F5FAFC] to-[#F5FAFC] dark:from-[#0B1924] dark:via-[#0D202E] dark:to-[#0B1924]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] tracking-wide">
                RajTravelBox · Explore More. Travel Smarter.
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#172C3A] dark:text-white leading-[1.08]">
                Your Journey Begins Here.
              </h1>

              <p className="text-base sm:text-lg text-[#72828E] dark:text-[#A5BBC8] leading-relaxed max-w-xl">
                Discover destinations, plan smarter trips, calculate travel costs and explore powerful travel tools — all in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0B7285] to-[#14A3A8] hover:from-[#085A69] hover:to-[#0B7285] text-white text-sm font-semibold shadow-sm transition-all whitespace-nowrap"
                >
                  Explore All Travel Tools
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/tools/travel-budget-calculator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] hover:border-[#14A3A8] text-[#172C3A] dark:text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Start Planning Your Trip
                </Link>
              </div>

              <div className="pt-4 border-t border-[#E3EDF1] dark:border-[#1E3E50] grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-num text-2xl font-bold text-[#0B7285] dark:text-[#5EEAD4]">100</div>
                  <div className="text-xs text-[#72828E] dark:text-[#8EA5B4] mt-0.5">Working Travel Tools</div>
                </div>
                <div>
                  <div className="font-num text-2xl font-bold text-[#172C3A] dark:text-white">10</div>
                  <div className="text-xs text-[#72828E] dark:text-[#8EA5B4] mt-0.5">Core Categories</div>
                </div>
                <div>
                  <div className="font-num text-2xl font-bold text-[#F28C45]">Live</div>
                  <div className="text-xs text-[#72828E] dark:text-[#8EA5B4] mt-0.5">ECB FX &amp; Weather APIs</div>
                </div>
              </div>
            </div>

            {/* Right 3-Photo Editorial Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                {/* Visual 1: Tropical Coastline (Primary Wide Visual) */}
                <div className="sm:col-span-12 relative rounded-2xl overflow-hidden border border-[#E3EDF1] dark:border-[#1E3E50] shadow-md aspect-[16/9]">
                  <ResilientImage
                    src={HERO_IMAGES.coastline.src}
                    alt={HERO_IMAGES.coastline.alt}
                    fallbackTitle={HERO_IMAGES.coastline.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1924]/75 via-[#0B1924]/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-[#F5C96A]">{HERO_IMAGES.coastline.label}</div>
                      <div className="text-sm sm:text-base font-bold text-white">{HERO_IMAGES.coastline.caption}</div>
                    </div>
                    <div className="hidden sm:block rounded-xl bg-white/92 dark:bg-[#0B1924]/90 backdrop-blur px-3 py-2 text-right">
                      <div className="text-[10px] font-semibold text-[#72828E] dark:text-[#9AB0BE]">Live ECB Reference</div>
                      <div className="font-num text-xs font-bold text-[#0B7285] dark:text-[#5EEAD4]">
                        1 USD = {fxRate > 0 ? fxRate.toFixed(3) : '—'} EUR
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual 2: European City Skyline */}
                <div className="sm:col-span-6 relative rounded-2xl overflow-hidden border border-[#E3EDF1] dark:border-[#1E3E50] shadow-sm aspect-[4/3]">
                  <ResilientImage
                    src={HERO_IMAGES.europeanCity.src}
                    alt={HERO_IMAGES.europeanCity.alt}
                    fallbackTitle={HERO_IMAGES.europeanCity.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1924]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="text-[11px] font-medium text-[#5EEAD4]">{HERO_IMAGES.europeanCity.label}</div>
                    <div className="text-xs sm:text-sm font-bold text-white">{HERO_IMAGES.europeanCity.caption}</div>
                  </div>
                </div>

                {/* Visual 3: Travel Planning Workspace */}
                <div className="sm:col-span-6 relative rounded-2xl overflow-hidden border border-[#E3EDF1] dark:border-[#1E3E50] shadow-sm aspect-[4/3]">
                  <ResilientImage
                    src={HERO_IMAGES.planningWorkspace.src}
                    alt={HERO_IMAGES.planningWorkspace.alt}
                    fallbackTitle={HERO_IMAGES.planningWorkspace.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1924]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <div className="text-[11px] font-medium text-[#F5C96A]">{HERO_IMAGES.planningWorkspace.label}</div>
                    <div className="text-xs sm:text-sm font-bold text-white">{HERO_IMAGES.planningWorkspace.caption}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE 320x50 & CONTENT 300x250 ADSTERRA PLACEMENT BELOW INTRODUCTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <AdsterraMobileBanner320x50 />
        <AdsterraBanner300x250 />
      </div>

      {/* SECTION 3: GLOBAL TRAVEL TOOLS SEARCH */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
              Search 100 Travel Tools Instantly
            </h2>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-2">
              Type a destination need — budget, currency, flight duration, Schengen 90/180, luggage size, jet lag, or weather.
            </p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <Search className="w-5 h-5 text-[#0B7285] dark:text-[#29C2C6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools (e.g., Travel Budget, Currency Converter, Packing List, Passport Expiry)..."
              aria-label="Global travel tools search"
              className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] pl-12 pr-4 py-3.5 text-sm sm:text-base text-[#172C3A] dark:text-white placeholder:text-[#72828E] focus:outline-none focus:ring-2 focus:ring-[#14A3A8]/40 focus:border-[#14A3A8]"
            />
          </div>

          {searchQuery.trim() && (
            <div className="mt-4 max-w-2xl mx-auto rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] divide-y divide-[#E3EDF1] dark:divide-[#1E3E50] overflow-hidden bg-[#F5FAFC] dark:bg-[#0B1924]">
              {searchResults.length === 0 ? (
                <div className="p-4 text-sm text-[#72828E] text-center">
                  No direct match for “{searchQuery}”.{' '}
                  <Link to="/all-tools" className="text-[#0B7285] dark:text-[#5EEAD4] font-semibold hover:underline">
                    Browse all 100 tools
                  </Link>
                </div>
              ) : (
                searchResults.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white dark:hover:bg-[#132B39] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ToolIcon name={tool.icon} className="w-4 h-4 text-[#0B7285] dark:text-[#5EEAD4] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#172C3A] dark:text-white truncate">{tool.name}</div>
                        <div className="text-xs text-[#72828E] truncate">{tool.shortDesc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#72828E] shrink-0" />
                  </Link>
                ))
              )}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#72828E]">
            <span>Popular searches:</span>
            {['budget', 'currency', 'flight', 'packing', 'passport', 'weather'].map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(term)}
                className="font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline cursor-pointer capitalize"
              >
                {term}
              </button>
            ))}
          </div>

          {recentTools.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[#E3EDF1] dark:border-[#1E3E50]">
              <div className="text-xs font-semibold text-[#72828E] mb-2.5">Recently Used on This Device</div>
              <div className="flex flex-wrap gap-2">
                {recentTools.slice(0, 5).map((t) => (
                  <Link
                    key={t.slug}
                    to={`/tools/${t.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] hover:border-[#14A3A8] text-xs font-medium text-[#172C3A] dark:text-[#DCE8F0]"
                  >
                    <ToolIcon name={t.icon} className="w-3.5 h-3.5 text-[#0B7285] dark:text-[#5EEAD4]" />
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTIONS 4 & 5 WITH DESKTOP-ONLY 160x600 ADSTERRA SIDEBAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:flex xl:items-start xl:gap-8">
        <div className="flex-1 min-w-0 space-y-20 sm:space-y-24">
          {/* SECTION 4: POPULAR TRAVEL TOOLS */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
                  Popular Travel Tools
                </h2>
                <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
                  Most-used international calculators, live currency tools, and itinerary planners.
                </p>
              </div>
              <Link to="/all-tools" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline whitespace-nowrap">
                Explore all {ALL_TOOLS.length} tools <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {popularTools.slice(0, 8).map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </section>

          {/* SECTION 5: EXPLORE TOOLS BY CATEGORY */}
          <section id="categories">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
                Explore Tools by Category
              </h2>
              <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
                10 structured travel utility domains built to scale systematically from 100 initial tools to future expansions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {TOOL_CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/all-tools?category=${cat.id}`}
                  className="group rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-4 sm:p-5 hover:border-[#14A3A8] dark:hover:border-[#29C2C6] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#0B7285]/10 dark:bg-[#14A3A8]/15 text-[#0B7285] dark:text-[#5EEAD4] flex items-center justify-center group-hover:bg-[#0B7285] group-hover:text-white transition-colors">
                        <ToolIcon name={cat.icon} className="w-5 h-5" />
                      </div>
                      <span className="font-num text-xs font-semibold text-[#72828E]">{cat.toolCount} tools</span>
                    </div>
                    <h3 className="mt-4 text-sm font-bold text-[#172C3A] dark:text-white group-hover:text-[#0B7285] dark:group-hover:text-[#5EEAD4]">
                      {cat.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="mt-4 text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6] inline-flex items-center gap-1">
                    Browse Category {cat.code} <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Desktop-Only 160x600 Sidebar Banner */}
        <AdsterraSidebar160x600 className="sticky top-24" />
      </div>

      {/* SECTION 6: TRAVEL CALCULATOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Interactive Trip Cost Estimator</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
                Calculate Your Next Trip in Seconds
              </h2>
              <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
                Adjust trip duration, travellers, daily spend, and airfare below for an instant baseline, or open our full 15-tool Travel Calculator suite for hotel taxes, fuel economy, PTO leave days, and group bill splits.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/tools/travel-budget-calculator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold transition-colors"
                >
                  Open Full Budget Calculator <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/tools/group-travel-cost-splitter"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] text-sm font-medium text-[#172C3A] dark:text-white hover:border-[#14A3A8]"
                >
                  Group Cost Splitter
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#72828E] mb-1">Trip Days</label>
                  <input type="number" min={1} max={90} value={quickDays} onChange={(e) => setQuickDays(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm font-num text-[#172C3A] dark:text-white" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#72828E] mb-1">Travellers</label>
                  <input type="number" min={1} max={20} value={quickTravellers} onChange={(e) => setQuickTravellers(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm font-num text-[#172C3A] dark:text-white" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#72828E] mb-1">Daily Spend / Person ($)</label>
                  <input type="number" min={10} value={quickDaily} onChange={(e) => setQuickDaily(Math.max(0, Number(e.target.value)))} className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm font-num text-[#172C3A] dark:text-white" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#72828E] mb-1">Total Flights / Rail ($)</label>
                  <input type="number" min={0} value={quickFlights} onChange={(e) => setQuickFlights(Math.max(0, Number(e.target.value)))} className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-3.5 py-2.5 text-sm font-num text-[#172C3A] dark:text-white" />
                </div>
              </div>

              <div className="pt-4 border-t border-[#E3EDF1] dark:border-[#1E3E50] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-[#72828E]">Estimated Trip Total</div>
                  <div className="font-num text-2xl font-extrabold text-[#0B7285] dark:text-[#5EEAD4]">{formatMoney(quickTotal)}</div>
                </div>
                <div>
                  <div className="text-xs text-[#72828E]">Per Traveller</div>
                  <div className="font-num text-xl font-bold text-[#172C3A] dark:text-white">{formatMoney(quickTotal / Math.max(1, quickTravellers))}</div>
                </div>
                <div>
                  <div className="text-xs text-[#72828E]">With 10% Safety Buffer</div>
                  <div className="font-num text-xl font-bold text-[#F28C45]">{formatMoney(quickTotal * 1.1)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: DESTINATION DISCOVERY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
              Destination Discovery
            </h2>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
              Compare international cities by ideal travel seasons, currencies, languages, time zones, and live weather.
            </p>
          </div>
          <Link to="/destinations" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline whitespace-nowrap">
            Explore all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_DESTINATIONS.slice(0, 3).map((dest) => (
            <div key={dest.id} className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] overflow-hidden flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  fallbackTitle={`${dest.city}, ${dest.country}`}
                  fallbackGradient={dest.accentGradient}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1924]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="text-xs opacity-90">{dest.continent} · {dest.iata}</div>
                  <h3 className="text-lg font-bold">{dest.city}, {dest.country}</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{dest.summary}</p>
                  <div className="text-xs text-[#72828E] space-y-1 pt-1">
                    <div><strong className="text-[#172C3A] dark:text-[#DCE8F0]">Best Season:</strong> {dest.bestSeason}</div>
                    <div><strong className="text-[#172C3A] dark:text-[#DCE8F0]">Currency &amp; Time:</strong> <span className="font-num">{dest.currency}</span> · {dest.timezone}</div>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#E3EDF1] dark:border-[#1E3E50] flex items-center justify-between text-xs font-semibold">
                  <Link to="/tools/destination-weather" className="text-[#0B7285] dark:text-[#5EEAD4] hover:underline">Live Weather</Link>
                  <Link to="/tools/destination-comparison" className="text-[#72828E] hover:text-[#172C3A] dark:hover:text-white">Compare City →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 8: COUNTRY INFORMATION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
              Country Information Directory
            </h2>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
              Verified country capitals, dialing codes, currencies, electrical plugs, and links to official government visa portals.
            </p>
          </div>
          <Link to="/countries" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline whitespace-nowrap">
            Open Country Explorer <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COUNTRIES_DATA.slice(0, 8).map((c) => (
            <Link
              key={c.code}
              to="/tools/country-information"
              className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-4 hover:border-[#14A3A8] transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-[#172C3A] dark:text-white">{c.flag} {c.name}</span>
                <span className="font-num text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{c.currencyCode}</span>
              </div>
              <div className="text-xs text-[#72828E] space-y-0.5">
                <div>Capital: {c.capital} · {c.continent}</div>
                <div className="font-num">Dial: {c.callingCode} · Plugs: {c.plugTypes}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 9: CURRENCY AND TIME ZONE TOOLS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Live Currency Card */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#172C3A] dark:text-white">Live Currency Converter</h2>
                <p className="text-xs text-[#72828E] mt-0.5">
                  Powered by Frankfurter API (European Central Bank) · {fxData?.date ?? 'Loading...'}
                </p>
              </div>
              <Link to="/tools/currency-converter" className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline whitespace-nowrap">
                Full Converter →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="number"
                min={0}
                value={fxAmount}
                onChange={(e) => setFxAmount(Math.max(0, Number(e.target.value)))}
                aria-label="Currency amount"
                className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] px-3.5 py-2.5 text-sm font-num text-[#172C3A] dark:text-white"
              />
              <select value={fxFrom} onChange={(e) => setFxFrom(e.target.value)} aria-label="From currency" className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] px-3.5 py-2.5 text-sm text-[#172C3A] dark:text-white">
                {['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD', 'CHF'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={fxTo} onChange={(e) => setFxTo(e.target.value)} aria-label="To currency" className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] px-3.5 py-2.5 text-sm text-[#172C3A] dark:text-white">
                {['EUR', 'USD', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD', 'CHF'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="rounded-xl bg-[#F5FAFC] dark:bg-[#0B1924] border border-[#E3EDF1] dark:border-[#1E3E50] p-4 flex flex-wrap items-center justify-between gap-2">
              <div className="font-num text-2xl font-extrabold text-[#0B7285] dark:text-[#5EEAD4]">
                {fxRate > 0 ? formatMoney(fxAmount * fxRate, fxTo) : 'Loading...'}
              </div>
              <div className="font-num text-xs text-[#72828E]">
                1 {fxFrom} = {fxRate > 0 ? fxRate.toFixed(4) : '—'} {fxTo}
              </div>
            </div>
          </div>

          {/* Live World Clocks Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#172C3A] dark:text-white">Global Travel Clocks</h2>
                <p className="text-xs text-[#72828E] mt-0.5">Live IANA DST-aware local time</p>
              </div>
              <Link to="/tools/world-clock" className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline whitespace-nowrap">
                All Zones →
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { city: 'New Delhi', tz: 'Asia/Kolkata' },
                { city: 'London', tz: 'Europe/London' },
                { city: 'New York', tz: 'America/New_York' },
                { city: 'Tokyo', tz: 'Asia/Tokyo' },
              ].map((hub) => (
                <div key={hub.city} className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-3">
                  <div className="text-xs font-semibold text-[#72828E]">{hub.city}</div>
                  <div className="font-num text-sm font-bold text-[#172C3A] dark:text-white mt-1">{formatTimeInZone(hub.tz, clockNow)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: TRAVEL PLANNING SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
            End-to-End Travel Planning Suite
          </h2>
          <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
            Coordinate itineraries, check passport validity, balance cabin luggage, and track your departure countdown.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { slug: 'itinerary-planner', title: 'Trip Itinerary Planner', desc: 'Build day-by-day schedules with times, costs, and downloadable trip sheets.', icon: 'Map' },
            { slug: 'packing-list-generator', title: 'Smart Packing Generator', desc: 'Tailored checkable luggage lists scaled by nights, climate, and family size.', icon: 'Luggage' },
            { slug: 'passport-expiry-checker', title: 'Passport Expiry Checker', desc: 'Verify 3-month and 6-month rules with direct links to official portals.', icon: 'BookMarked' },
            { slug: 'trip-countdown-calculator', title: 'Trip Countdown Timer', desc: 'Live second-by-second countdown clock to your international departure.', icon: 'Hourglass' },
          ].map((item) => (
            <Link
              key={item.slug}
              to={`/tools/${item.slug}`}
              className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-5 hover:border-[#F28C45] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F28C45]/12 text-[#F28C45] flex items-center justify-center">
                  <ToolIcon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#172C3A] dark:text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm text-[#72828E] dark:text-[#9AB0BE]">{item.desc}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4]">Launch planner →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 11: WHY CHOOSE RAJTRAVELBOX? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white mb-6">
            Why Choose RajTravelBox?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Compass, title: '100 Genuine Utilities', desc: 'Every calculator, converter, and planner executes real travel math with instant copy and text exports.' },
              { icon: Globe, title: 'Transparent Open Data', desc: 'Live Frankfurter ECB rates, Open-Meteo forecasts, and official government visa links with clear source attribution.' },
              { icon: ShieldCheck, title: 'Browser-First Privacy', desc: 'Personal trip budgets, packing lists, and expiry reminders stay locally in your browser without forced signups.' },
              { icon: Sliders, title: 'Built to Scale Cleanly', desc: 'Designed under the RajToolBox Network architecture to grow systematically while staying fast on mobile and desktop.' },
            ].map((item) => (
              <div key={item.title} className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B7285]/10 dark:bg-[#14A3A8]/15 text-[#0B7285] dark:text-[#5EEAD4] flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#172C3A] dark:text-white">{item.title}</h3>
                <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
            How It Works
          </h2>
          <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
            Plan faster in three straightforward steps — zero account walls.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { num: '01', title: 'Choose Your Travel Tool', body: 'Search across 100 specialized calculators, live currency & weather utilities, or browse by category.' },
            { num: '02', title: 'Customize Real Trip Inputs', body: 'Select currencies, metric or imperial units, airports, dates, and travel styles with instant validation.' },
            { num: '03', title: 'Copy, Export & Go', body: 'Copy formatted summaries to share with companions or download checklists and itineraries directly.' },
          ].map((step) => (
            <div key={step.num} className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-3">
              <div className="font-num text-sm font-bold text-[#0B7285] dark:text-[#5EEAD4]">{step.num}.</div>
              <h3 className="text-lg font-bold text-[#172C3A] dark:text-white">{step.title}</h3>
              <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 13: LATEST TRAVEL GUIDES AND ARTICLES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
              Latest Travel Guides &amp; Articles
            </h2>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
              Practical field guides on budgeting, passport rules, jet lag, and international luggage standards.
            </p>
          </div>
          <Link to="/travel-guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#29C2C6] hover:underline whitespace-nowrap">
            Read all guides <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAVEL_GUIDES.map((g) => (
            <Link
              key={g.slug}
              to={`/travel-guides#${g.slug}`}
              className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-5 hover:border-[#14A3A8] transition-colors flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="text-xs text-[#72828E] flex items-center gap-2">
                  <span className="font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{g.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{g.readMinutes} min read</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold text-[#172C3A] dark:text-white leading-snug">{g.title}</h3>
                <p className="mt-2 text-xs text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{g.excerpt}</p>
              </div>
              <span className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Read guide →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ADSTERRA NATIVE BANNER & OPTIONAL SMARTLINK BETWEEN TRAVEL GUIDES AND FAQ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <AdsterraNativeBanner />
        <AdsterraSmartlink />
      </div>

      {/* SECTION 14: FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172C3A] dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] mt-1.5">
            Clear answers about RajTravelBox data sources, accuracy, and privacy.
          </p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#172C3A] dark:text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#72828E] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed border-t border-[#E3EDF1]/70 dark:border-[#1E3E50] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
