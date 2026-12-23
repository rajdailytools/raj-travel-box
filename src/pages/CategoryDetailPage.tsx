import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  DISPLAY_CATEGORIES,
  getDisplayCategoryBySlug,
  getToolsForDisplayCategory,
} from '../data/displayCategories';
import { CircularCategoryCard, CircularToolCard } from '../components/CircularCards';
import { ToolIcon } from '../components/ToolIcon';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function CategoryDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const category = getDisplayCategoryBySlug(slug);
  const [query, setQuery] = useState('');

  const tools = useMemo(
    () => (category ? getToolsForDisplayCategory(category) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools;
    return tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [tools, query]);

  const otherCategories = useMemo(
    () => DISPLAY_CATEGORIES.filter((c) => c.slug !== slug).slice(0, 5),
    [slug]
  );

  useSeo({
    title: category ? `${category.name} – RajTravelBox` : 'Category Not Found',
    description: category
      ? `${category.description} Explore ${tools.length} free interactive tools on RajTravelBox.`
      : 'Requested travel tool category was not found.',
    canonicalPath: category ? `/categories/${category.slug}` : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Breadcrumb + Back to Categories */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
          <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/categories" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Categories</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#102A43] dark:text-white">{category.name}</span>
        </nav>

        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Categories
        </Link>
      </div>

      {/* Category Hero Header */}
      <header className="rounded-3xl bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#06B6D4] text-white p-6 sm:p-8 shadow-[0_14px_30px_-14px_rgba(2,132,199,0.5)] border-2 border-white/60 dark:border-[#67E8F9]/30">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="w-20 h-20 rounded-full circle-3d-lime text-white flex items-center justify-center shrink-0">
            <ToolIcon name={category.icon} className="w-9 h-9 text-white drop-shadow-sm" />
          </div>
          <div className="space-y-1.5 flex-1">
            <div className="text-xs font-bold text-[#BEF264]">
              Category · {tools.length} Working Tools · {category.purpose}
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{category.name}</h1>
            <p className="text-sm sm:text-base text-[#E0F2FE] max-w-2xl leading-relaxed">{category.description}</p>
          </div>
        </div>
      </header>

      {/* Search Within Category */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search inside ${category.shortName}...`}
            aria-label={`Search inside ${category.name}`}
            className="w-full h-11 rounded-full border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] pl-11 pr-9 text-sm text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]/40"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#486581] hover:text-[#102A43] dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="text-xs font-bold text-[#486581] dark:text-[#9FC5E0]">
          Showing <span className="font-num text-[#0284C7] dark:text-[#67E8F9]">{filteredTools.length}</span> of {tools.length} tools
        </div>
      </div>

      {/* Individual Tools inside Category — ALL displayed as Circular 3D Icon Cards */}
      {filteredTools.length === 0 ? (
        <div className="rounded-3xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#102A43] dark:text-white">No tools matched “{query}” in this category</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="btn-lime-3d px-5 py-2.5 rounded-full text-sm font-extrabold cursor-pointer"
          >
            Show All {tools.length} Tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 sm:gap-x-6 justify-items-center pt-2">
          {filteredTools.map((tool) => (
            <CircularToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}

      {/* Explore More Circular Categories */}
      <section className="pt-8 border-t border-[#BAE6FD] dark:border-[#1B4263] space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">Explore Other Categories</h2>
          <Link to="/categories" className="text-xs font-extrabold text-[#0284C7] dark:text-[#67E8F9] hover:underline">
            All 15 Categories →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 justify-items-center">
          {otherCategories.map((cat) => (
            <CircularCategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsForDisplayCategory(cat).length}
              compact
            />
          ))}
        </div>
      </section>
    </div>
  );
}
