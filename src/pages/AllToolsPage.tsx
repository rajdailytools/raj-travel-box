import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { CategoryId, TOOL_CATEGORIES } from '../data/categories';
import { ALL_TOOLS, searchTools } from '../data/toolsRegistry';
import { ToolCard } from '../components/ToolCard';
import { useSeo } from '../hooks/useSeo';

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as CategoryId | 'all') || 'all';
  const initialQ = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCat);
  const [query, setQuery] = useState(initialQ);

  useSeo({
    title: 'All 100 Travel Tools – RajTravelBox Directory',
    description:
      'Browse and search all 100 international travel calculators, live currency tools, flight utilities, packing planners, and weather tools on RajTravelBox.',
    canonicalPath: '/all-tools',
  });

  const handleCategoryChange = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const results = useMemo(() => searchTools(query, selectedCategory), [query, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <header className="space-y-3 max-w-3xl">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">
          Scalable Tool Directory · {ALL_TOOLS.length} Live Tools Ready
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          All International Travel Tools
        </h1>
        <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
          Filter across 10 core travel categories or search by keyword. Every tool opens its own dedicated page with validated formulas, exports, and live data where applicable.
        </p>
      </header>

      {/* Search & Category Filter Controls */}
      <div id="categories" className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-5 h-5 text-[#0B7285] dark:text-[#29C2C6] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 100 tools by name or keyword..."
            className="w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] pl-12 pr-10 py-3 text-sm text-[#172C3A] dark:text-white placeholder:text-[#72828E] focus:outline-none focus:ring-2 focus:ring-[#14A3A8]/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#72828E] hover:text-[#172C3A] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#0B7285] text-white'
                : 'bg-white dark:bg-[#132B39] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8]'
            }`}
          >
            All Categories ({ALL_TOOLS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#0B7285] text-white'
                  : 'bg-white dark:bg-[#132B39] text-[#72828E] border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8]'
              }`}
            >
              {cat.shortName} ({cat.toolCount})
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-xs font-medium text-[#72828E]">
        Showing <span className="font-num font-bold text-[#172C3A] dark:text-white">{results.length}</span> of {ALL_TOOLS.length} travel tools
      </div>

      {results.length === 0 ? (
        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-12 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#172C3A] dark:text-white">No tools matched your search</h2>
          <p className="text-sm text-[#72828E]">Try clearing filters or searching for budget, currency, flight, visa, packing, or weather.</p>
          <button
            type="button"
            onClick={() => { setQuery(''); handleCategoryChange('all'); }}
            className="px-4 py-2 rounded-xl bg-[#0B7285] text-white text-sm font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {results.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
