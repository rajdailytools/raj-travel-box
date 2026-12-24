import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Headphones,
  Luggage,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { ALL_TOOLS, getPopularTools } from '../data/toolsRegistry';
import {
  DISPLAY_CATEGORIES,
  FEATURED_COUNTRIES,
  getToolType,
  QUICK_CATEGORY_PILLS,
} from '../data/displayCategories';
import { EDUCATIONAL_GUIDES } from '../data/guidesData';
import { HeroScene } from '../components/HeroScene';
import { CircularCategoryCarousel } from '../components/CircularCategoryCarousel';
import { CircularToolCard } from '../components/CircularCards';
import { NetworkSection } from '../components/NetworkSection';
import { ToolIcon } from '../components/ToolIcon';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';

const HOME_FAQS = [
  {
    q: 'Are all travel tools on RajTravelBox free to use?',
    a: `Yes. All ${ALL_TOOLS.length} calculators, converters, checklists, and planning utilities run directly in your browser for free without registration.`,
  },
  {
    q: 'Are exchange rates and weather forecasts live?',
    a: 'Yes where supported: live exchange rates come from the Frankfurter API (European Central Bank daily reference rates), and live weather/solar data come from Open-Meteo. All budget, fuel, hotel, and date calculators compute instantly from your own inputs with zero invented prices.',
  },
  {
    q: 'How does Saved Tools work?',
    a: 'Saving a tool stores your pinned list strictly in your browser localStorage so you can jump back to your favorite calculators and planners anytime without creating an account.',
  },
  {
    q: 'Does RajTravelBox provide official visa approvals or live booking availability?',
    a: 'No. We provide travel math utilities (such as passport validity dates and 90/180 stay calculations) and direct links to official government visa portals so you always verify rules at the source.',
  },
  {
    q: 'Who operates RajTravelBox?',
    a: 'RajTravelBox (https://www.rajtravelbox.online/) is founded by Raj Singh Sengar (B.Sc. Physics) as part of the RajToolBox Network (https://www.rajtoolbox.com/).',
  },
];

type SortOption = 'relevant' | 'recent' | 'alpha';

export function HomePage() {
  useSeo({
    title: 'RajTravelBox – Plan Better. Travel Smarter.',
    description:
      'Plan better and travel smarter with 105 useful travel tools, calculators, live currency & weather utilities, and 20 travel guides on RajTravelBox.',
    canonicalPath: '/',
  });

  // Search & Advanced Multi-Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPurpose, setSelectedPurpose] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevant');

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCountry !== 'all' ||
    selectedType !== 'all' ||
    selectedPurpose !== 'all';

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCountry('all');
    setSelectedType('all');
    setSelectedPurpose('all');
    setSortBy('relevant');
  };

  const searchResults = useMemo(() => {
    if (!hasActiveFilters && sortBy === 'relevant') return [];
    const q = searchQuery.trim().toLowerCase();

    const activeDisplayCat =
      selectedCategory !== 'all'
        ? DISPLAY_CATEGORIES.find((c) => c.slug === selectedCategory)
        : undefined;
    const purposeSlugs =
      selectedPurpose !== 'all'
        ? new Set(
            DISPLAY_CATEGORIES.filter((c) => c.purpose === selectedPurpose).flatMap(
              (c) => c.toolSlugs
            )
          )
        : null;
    const countryConfig =
      selectedCountry !== 'all'
        ? FEATURED_COUNTRIES.find((c) => c.slug === selectedCountry)
        : undefined;

    const list = ALL_TOOLS.filter((tool) => {
      if (activeDisplayCat && !activeDisplayCat.toolSlugs.includes(tool.slug)) return false;
      if (purposeSlugs && !purposeSlugs.has(tool.slug)) return false;
      if (selectedType !== 'all' && getToolType(tool) !== selectedType) return false;
      if (countryConfig && !countryConfig.recommendedSlugs.includes(tool.slug)) return false;

      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDesc.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (countryConfig && countryConfig.label.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'recent') {
      return [...list].sort((a, b) => b.id - a.id);
    }
    return list;
  }, [hasActiveFilters, searchQuery, selectedCategory, selectedCountry, selectedType, selectedPurpose, sortBy]);

  const featuredTools = useMemo(() => {
    const popular = getPopularTools();
    return popular.slice(0, 10);
  }, []);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-8 sm:space-y-10 pb-8">
      {/* 1. PREMIUM 3D ANIMATED HERO SECTION */}
      <HeroScene />

      {/* 2. QUICK CATEGORY BUTTONS (horizontally scrollable) */}
      <section aria-label="Quick Travel Categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 sm:-mt-3">
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
          {QUICK_CATEGORY_PILLS.map((pill) => (
            <Link
              key={pill.label}
              to={pill.to}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] dark:hover:border-[#67E8F9] text-[#102A43] dark:text-white text-xs sm:text-sm font-bold shadow-[0_6px_16px_-8px_rgba(2,132,199,0.4)] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
            >
              <ToolIcon name={pill.icon} className={`w-4 h-4 ${pill.color} dark:text-[#67E8F9] shrink-0`} />
              <span>{pill.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. GLOBAL SEARCH & ADVANCED FILTER BAR */}
      <section aria-label="Search travel tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-5 h-5 text-[#102A43] dark:text-[#67E8F9] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search travel tools, calculators or categories..."
              aria-label="Search travel tools, calculators or categories"
              className="w-full h-12 rounded-full border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] pl-12 pr-10 text-sm sm:text-base font-medium text-[#102A43] dark:text-white placeholder:text-[#64748B] shadow-[0_6px_18px_-8px_rgba(2,132,199,0.3)] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/45 focus:border-[#0284C7]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-label="Toggle search filters"
            className="btn-lime-3d h-12 px-4 sm:px-5 rounded-full flex items-center gap-2 text-xs sm:text-sm font-extrabold cursor-pointer shrink-0 transition-all"
          >
            <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>

        {/* Responsive Advanced Filter Panel */}
        {filtersOpen && (
          <div className="rounded-3xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-4 sm:p-5 shadow-lg space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#486581] dark:text-[#9FC5E0] mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
                >
                  <option value="all">All 15 Categories</option>
                  {DISPLAY_CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#486581] dark:text-[#9FC5E0] mb-1">Country</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
                >
                  <option value="all">Any Country</option>
                  {FEATURED_COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#486581] dark:text-[#9FC5E0] mb-1">Tool Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
                >
                  <option value="all">All Types</option>
                  <option value="Calculator">Calculator</option>
                  <option value="Planner & Checklist">Planner &amp; Checklist</option>
                  <option value="Converter">Converter</option>
                  <option value="Lookup & Explorer">Lookup &amp; Explorer</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#486581] dark:text-[#9FC5E0] mb-1">Travel Purpose</label>
                <select
                  value={selectedPurpose}
                  onChange={(e) => setSelectedPurpose(e.target.value)}
                  className="w-full h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
                >
                  <option value="all">All Purposes</option>
                  {['Budgeting', 'Flight', 'Accommodation', 'Planning', 'Logistics', 'Transport', 'International'].map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#486581] dark:text-[#9FC5E0] mb-1">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
                >
                  <option value="relevant">Most Relevant</option>
                  <option value="recent">Recently Added</option>
                  <option value="alpha">Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E0F2FE] dark:border-[#1B4263]">
                {selectedCategory !== 'all' && (
                  <button type="button" onClick={() => setSelectedCategory('all')} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-bold cursor-pointer">
                    {DISPLAY_CATEGORIES.find((c) => c.slug === selectedCategory)?.shortName} <X className="w-3 h-3" />
                  </button>
                )}
                {selectedCountry !== 'all' && (
                  <button type="button" onClick={() => setSelectedCountry('all')} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-bold cursor-pointer">
                    {FEATURED_COUNTRIES.find((c) => c.slug === selectedCountry)?.label} <X className="w-3 h-3" />
                  </button>
                )}
                {selectedType !== 'all' && (
                  <button type="button" onClick={() => setSelectedType('all')} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-bold cursor-pointer">
                    {selectedType} <X className="w-3 h-3" />
                  </button>
                )}
                {selectedPurpose !== 'all' && (
                  <button type="button" onClick={() => setSelectedPurpose('all')} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-bold cursor-pointer">
                    {selectedPurpose} <X className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="ml-auto text-xs font-extrabold text-[#0284C7] dark:text-[#A3E635] hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>
        )}

        {/* Live Filtered Search Results Panel (using circular tool cards!) */}
        {(hasActiveFilters || sortBy !== 'relevant') && (
          <div className="rounded-3xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-5 sm:p-6 shadow-md space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-bold text-[#102A43] dark:text-white">
                Showing <span className="font-num text-[#0284C7] dark:text-[#67E8F9]">{searchResults.length}</span> real matching tool(s)
              </div>
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-extrabold text-[#0369A1] dark:text-[#A3E635] hover:underline cursor-pointer"
              >
                Clear Search &amp; Filters
              </button>
            </div>

            {searchResults.length === 0 ? (
              <div className="py-8 text-center space-y-2">
                <p className="text-base font-bold text-[#102A43] dark:text-white">No travel tools matched your criteria</p>
                <p className="text-xs text-[#486581] dark:text-[#9FC5E0]">Try searching for budget, currency, flight, hotel, luggage, passport, or weather.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {searchResults.slice(0, 15).map((tool) => (
                  <CircularToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. POPULAR TRAVEL TOOL CATEGORIES (Directly after search — Circular 3D Carousel!) */}
      <CircularCategoryCarousel />

      {/* Mobile 320x50 Banner (strictly mobile only, no overflow) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraMobileBanner320x50 />
      </div>

      {/* 5. EDUCATIONAL TRAVEL GUIDES PREVIEW (Replaces standalone Country browsing section) */}
      <section aria-label="Travel Planning Guides" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#102A43] dark:text-white truncate">
              Travel Planning Guides
            </h2>
            <p className="text-xs sm:text-sm text-[#486581] dark:text-[#9FC5E0] mt-0.5">
              Practical articles paired directly with RajTravelBox calculators and checklists.
            </p>
          </div>

          <Link
            to="/guides/"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#EA580C] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold shadow-sm transition-colors whitespace-nowrap shrink-0"
          >
            All 20 Guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EDUCATIONAL_GUIDES.slice(0, 4).map((guide) => (
            <Link
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              className="group flex flex-col rounded-2xl bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#EA580C] p-5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <div className="text-xs text-[#64748B] dark:text-[#9FC5E0]">
                <span className="font-semibold text-[#EA580C] dark:text-[#FDBA74]">{guide.group}</span>
                <span aria-hidden="true"> · </span>
                <span>{guide.readMinutes} min</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#102A43] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9] mt-2 leading-snug">
                {guide.title}
              </h3>
              <p className="text-xs text-[#486581] dark:text-[#B8D8EE] leading-relaxed mt-2 line-clamp-2 flex-1">
                {guide.excerpt}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] dark:text-[#67E8F9] mt-3">
                Read guide <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. DUAL PROMO BANNERS (Matching Reference Image: Sky Blue Left + Lime Green Right) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Banner A: Plan Your Next Trip */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0284C7] via-[#06B6D4] to-[#0284C7] border-2 border-white dark:border-[#67E8F9]/50 shadow-[0_14px_30px_-12px_rgba(2,132,199,0.55)] p-6 sm:p-7 flex items-center justify-between gap-4 text-white">
          {/* Decorative Suitcase Illustration */}
          <div className="hidden sm:flex w-28 h-28 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/30 items-center justify-center shrink-0 animate-float-slow">
            <Luggage className="w-16 h-16 text-[#FEF08A] drop-shadow-md" />
          </div>
          <div className="space-y-2.5 flex-1">
            <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-tight">
              Plan Your Next Trip
            </h2>
            <p className="text-sm text-[#E0F2FE] leading-snug max-w-xs">
              Use smart travel tools, cost calculators and trip planners.
            </p>
            <div className="pt-1">
              <Link
                to="/tools/itinerary-planner"
                className="btn-lime-3d inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-extrabold transition-all whitespace-nowrap"
              >
                Start Planning <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Banner B: Travel Calculators & Utility Tools */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#A3E635] via-[#84CC16] to-[#65A30D] border-2 border-white dark:border-[#BEF264]/60 shadow-[0_14px_30px_-12px_rgba(101,163,13,0.48)] p-6 sm:p-7 flex items-center justify-between gap-4 text-[#102A43]">
          {/* Decorative Map + Pin Illustration */}
          <div className="hidden sm:flex w-28 h-28 rounded-2xl bg-white/40 backdrop-blur-xs border border-white/60 items-center justify-center shrink-0 animate-float-reverse">
            <MapPin className="w-16 h-16 text-[#DC2626] fill-[#EF4444]/25 drop-shadow-md" />
          </div>
          <div className="space-y-2.5 flex-1">
            <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight leading-tight text-[#102A43]">
              Travel Calculators &amp; Utility Tools
            </h2>
            <p className="text-sm text-[#1A2E05] font-medium leading-snug max-w-xs">
              Distance, fuel cost, currency, booking and more travel tools.
            </p>
            <div className="pt-1">
              <Link
                to="/all-tools"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F0FAFF] text-[#102A43] text-sm font-extrabold shadow-md transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                Use Travel Tools <ArrowRight className="w-4 h-4 text-[#65A30D]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE RAJTRAVELBOX? TRUST STRIP */}
      <section aria-label="Why Choose RajTravelBox" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] shadow-[0_10px_24px_-12px_rgba(2,132,199,0.28)] px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 lg:divide-x divide-[#BAE6FD]/80 dark:divide-[#1B4263]">
            {[
              { icon: Luggage, title: `${ALL_TOOLS.length}+`, subtitle: 'Travel Tools', color: 'text-[#0284C7]' },
              { icon: ShieldCheck, title: 'Easy to', subtitle: 'Use & Accurate', color: 'text-[#0369A1]' },
              { icon: Users, title: 'For Solo &', subtitle: 'Group Travelers', color: 'text-[#0284C7]' },
              { icon: Globe, title: 'Global', subtitle: 'Access', color: 'text-[#06B6D4]' },
              { icon: Headphones, title: 'Helpful', subtitle: 'Travel Planning', color: 'text-[#0369A1]' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.subtitle} className="flex items-center justify-center gap-3 pt-3 sm:pt-0 lg:px-3">
                  <div className={`w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#071929] ${item.color} dark:text-[#67E8F9] flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-xs sm:text-sm font-extrabold text-[#102A43] dark:text-white">{item.title}</div>
                    <div className="text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">{item.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content 300x250 Adsterra Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdsterraBanner300x250 />
      </div>

      {/* 8. FEATURED TRAVEL TOOLS (Circular 3D Icon Cards!) */}
      <section aria-label="Featured Travel Tools" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
              Featured Travel Tools
            </h2>
            <p className="text-xs sm:text-sm text-[#486581] dark:text-[#9FC5E0] mt-0.5">
              Tap the heart icon on any circular tool card to save it for quick access.
            </p>
          </div>
          <Link
            to="/all-tools"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold shadow-sm whitespace-nowrap shrink-0"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-7">
          {featuredTools.map((tool) => (
            <CircularToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Adsterra Native Banner & Optional Smartlink */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <AdsterraNativeBanner />
        <AdsterraSmartlink />
      </div>

      {/* 8b. EXPLORE THE RAJTOOLBOX NETWORK (All 26 Websites) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <NetworkSection compact />
      </div>

      {/* 9. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section aria-label="Frequently Asked Questions" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[#486581] dark:text-[#9FC5E0] mt-1">
            Clear answers about RajTravelBox tools, live APIs, and local privacy.
          </p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#102A43] dark:text-white">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0284C7] dark:text-[#67E8F9] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-2 text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed border-t border-[#E0F2FE] dark:border-[#1B4263]">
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
