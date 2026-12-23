import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_TOOLS } from '../data/toolsRegistry';
import {
  DISPLAY_CATEGORIES,
  FEATURED_COUNTRIES,
  getToolType,
} from '../data/displayCategories';
import { TOOL_CATEGORIES } from '../data/categories';
import { CircularToolCard } from '../components/CircularCards';
import { useSeo } from '../hooks/useSeo';

type SortOption = 'relevant' | 'recent' | 'alpha';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialQ = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCat);
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedPurpose, setSelectedPurpose] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('relevant');
  const [filtersOpen, setFiltersOpen] = useState(false);

  useSeo({
    title: `All ${ALL_TOOLS.length} Travel Tools – RajTravelBox Directory`,
    description: `Browse, filter, and search all ${ALL_TOOLS.length} international travel calculators, currency converters, flight utilities, packing planners, and weather tools on RajTravelBox.`,
    canonicalPath: '/all-tools',
  });

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setQuery('');
    handleCategoryChange('all');
    setSelectedCountry('all');
    setSelectedType('all');
    setSelectedPurpose('all');
    setSortBy('relevant');
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const displayCat = DISPLAY_CATEGORIES.find((c) => c.slug === selectedCategory);
    const legacyCat = TOOL_CATEGORIES.find((c) => c.id === selectedCategory);
    const purposeSlugs =
      selectedPurpose !== 'all'
        ? new Set(DISPLAY_CATEGORIES.filter((c) => c.purpose === selectedPurpose).flatMap((c) => c.toolSlugs))
        : null;
    const countryConfig = FEATURED_COUNTRIES.find((c) => c.slug === selectedCountry);

    const list = ALL_TOOLS.filter((tool) => {
      if (selectedCategory !== 'all') {
        if (displayCat && !displayCat.toolSlugs.includes(tool.slug)) return false;
        if (!displayCat && legacyCat && tool.category !== legacyCat.id) return false;
      }
      if (purposeSlugs && !purposeSlugs.has(tool.slug)) return false;
      if (selectedType !== 'all' && getToolType(tool) !== selectedType) return false;
      if (countryConfig && !countryConfig.recommendedSlugs.includes(tool.slug)) return false;

      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDesc.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });

    if (sortBy === 'alpha') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'recent') return [...list].sort((a, b) => b.id - a.id);
    return list;
  }, [query, selectedCategory, selectedCountry, selectedType, selectedPurpose, sortBy]);

  const hasFilters =
    query.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedCountry !== 'all' ||
    selectedType !== 'all' ||
    selectedPurpose !== 'all';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <header className="space-y-2 max-w-3xl">
        <p className="text-xs font-extrabold text-[#0284C7] dark:text-[#67E8F9]">
          Complete Directory · {ALL_TOOLS.length} Real Working Tools
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          All International Travel Tools
        </h1>
        <p className="text-sm sm:text-base text-[#486581] dark:text-[#9FC5E0] leading-relaxed">
          Search, filter, and sort every travel utility. Tap any circular icon card to open its dedicated tool page, or tap the heart to save it for later.
        </p>
      </header>

      {/* Search + Multi-Filter Toolbar */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#0284C7] dark:text-[#67E8F9] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search all ${ALL_TOOLS.length} travel tools by name or keyword...`}
              className="w-full h-12 rounded-full border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] pl-12 pr-10 text-sm text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#486581] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="btn-lime-3d h-12 px-4 sm:px-5 rounded-full flex items-center gap-2 text-xs sm:text-sm font-extrabold cursor-pointer shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
        </div>

        {filtersOpen && (
          <div className="rounded-3xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              aria-label="Filter by country"
              className="h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
            >
              <option value="all">Country: All</option>
              {FEATURED_COUNTRIES.map((c) => <option key={c.slug} value={c.slug}>{c.label}</option>)}
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              aria-label="Filter by tool type"
              className="h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
            >
              <option value="all">Tool Type: All</option>
              <option value="Calculator">Calculator</option>
              <option value="Planner & Checklist">Planner &amp; Checklist</option>
              <option value="Converter">Converter</option>
              <option value="Lookup & Explorer">Lookup &amp; Explorer</option>
            </select>
            <select
              value={selectedPurpose}
              onChange={(e) => setSelectedPurpose(e.target.value)}
              aria-label="Filter by travel purpose"
              className="h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
            >
              <option value="all">Purpose: All</option>
              {['Budgeting', 'Flight', 'Accommodation', 'Planning', 'Logistics', 'Transport', 'International'].map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort tools"
              className="h-10 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] px-3 text-xs font-semibold text-[#102A43] dark:text-white"
            >
              <option value="relevant">Sort: Most Relevant</option>
              <option value="recent">Sort: Recently Added</option>
              <option value="alpha">Sort: Alphabetical</option>
            </select>
          </div>
        )}

        {/* Horizontally Scrollable Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#9FC5E0] border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7]'
            }`}
          >
            All ({ALL_TOOLS.length})
          </button>
          {DISPLAY_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-[#A3E635] text-[#102A43] border-[#84CC16]'
                  : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#9FC5E0] border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7]'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#486581] dark:text-[#9FC5E0]">
        <span>
          Showing <span className="font-num text-[#0284C7] dark:text-[#67E8F9]">{results.length}</span> of {ALL_TOOLS.length} travel tools
        </span>
        {hasFilters && (
          <button type="button" onClick={clearAll} className="text-[#0284C7] dark:text-[#A3E635] hover:underline cursor-pointer">
            Clear All Filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="rounded-3xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-12 text-center space-y-3">
          <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">No tools matched your search</h2>
          <p className="text-sm text-[#486581] dark:text-[#9FC5E0]">Try clearing filters or searching for budget, currency, flight, visa, packing, or weather.</p>
          <button type="button" onClick={clearAll} className="btn-lime-3d px-5 py-2.5 rounded-full text-sm font-extrabold cursor-pointer">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 sm:gap-x-6 justify-items-center pt-2">
          {results.map((tool) => (
            <CircularToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
