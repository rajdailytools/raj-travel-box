import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Search, X } from 'lucide-react';
import { DISPLAY_CATEGORIES, getToolsForDisplayCategory } from '../data/displayCategories';
import { CircularCategoryCard } from '../components/CircularCards';
import { useSeo } from '../hooks/useSeo';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  useSeo({
    title: 'All 15 Travel Tool Categories – RajTravelBox',
    description:
      'Explore all 15 travel tool categories on RajTravelBox — flights, hotels, trip planning, budgets, currency, distance, fuel, packing, visas, road trips, and time zones.',
    canonicalPath: '/categories',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DISPLAY_CATEGORIES;
    return DISPLAY_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.purpose.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <header className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold shadow-xs">
          <Layers className="w-4 h-4 text-[#84CC16]" />
          <span>15 Travel Utility Categories</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          Browse Travel Tool Categories
        </h1>
        <p className="text-sm sm:text-base text-[#486581] dark:text-[#9FC5E0] leading-relaxed">
          Tap any circular category below to explore its dedicated tools — every tool inside is organized in matching circular 3D icon cards.
        </p>

        <div className="relative max-w-lg mx-auto pt-2">
          <Search className="w-5 h-5 text-[#0284C7] dark:text-[#67E8F9] absolute left-4 top-[calc(50%+4px)] -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories (e.g., Flight, Hotel, Currency, Packing)..."
            aria-label="Filter categories"
            className="w-full h-12 rounded-full border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] pl-12 pr-10 text-sm font-medium text-[#102A43] dark:text-white placeholder:text-[#64748B] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40 focus:border-[#0284C7]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category search"
              className="absolute right-3.5 top-[calc(50%+4px)] -translate-y-1/2 w-6 h-6 rounded-full bg-[#E0F2FE] dark:bg-[#1B4263] text-[#0369A1] dark:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-10 text-center space-y-3">
          <h2 className="text-lg font-bold text-[#102A43] dark:text-white">No categories matched “{query}”</h2>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="btn-lime-3d px-5 py-2.5 rounded-full text-sm font-extrabold cursor-pointer"
          >
            Show All 15 Categories
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 sm:gap-x-6 justify-items-center">
          {filtered.map((cat) => (
            <CircularCategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsForDisplayCategory(cat).length}
            />
          ))}
        </div>
      )}

      <div className="pt-4 text-center">
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9] text-sm font-extrabold shadow-sm transition-colors"
        >
          View Complete 105-Tool Directory <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
