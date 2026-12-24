import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronRight, Search, X } from 'lucide-react';
import { EDUCATIONAL_GUIDES, GUIDE_GROUPS, GuideGroup } from '../data/guidesData';
import {
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSidebar160x600,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';

export function GuidesPage() {
  const [selectedGroup, setSelectedGroup] = useState<'All' | GuideGroup>('All');
  const [query, setQuery] = useState('');

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'International Travel Planning Guides – RajTravelBox',
        description:
          '20 practical international travel planning guides covering budgets, itineraries, currency rates, travel insurance, packing, baggage rules, and group travel.',
        url: 'https://www.rajtravelbox.online/guides/',
        publisher: {
          '@type': 'Organization',
          name: 'RajTravelBox',
          url: 'https://www.rajtravelbox.online/',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.rajtravelbox.online/guides/' },
        ],
      },
    ],
    [],
  );

  useSeo({
    title: 'Travel Planning Guides – Budgets, Itineraries & Packing',
    description:
      'Read 20 practical international travel guides covering trip budgets, itineraries, exchange rates, insurance, packing, carry-on baggage, and group trips.',
    canonicalPath: '/guides/',
    structuredData,
  });

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EDUCATIONAL_GUIDES.filter((g) => {
      if (selectedGroup !== 'All' && g.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.excerpt.toLowerCase().includes(q) ||
        g.group.toLowerCase().includes(q)
      );
    });
  }, [selectedGroup, query]);

  const groupedDisplay = useMemo(() => {
    const map = new Map<GuideGroup, typeof filteredGuides>();
    for (const grp of GUIDE_GROUPS) {
      const items = filteredGuides.filter((g) => g.group === grp);
      if (items.length > 0) map.set(grp, items);
    }
    return Array.from(map.entries());
  }, [filteredGuides]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="xl:flex xl:items-start xl:gap-8">
        <div className="flex-1 min-w-0 space-y-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
            <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#102A43] dark:text-white">Guides</span>
          </nav>

          <header className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
              Educational Library · {EDUCATIONAL_GUIDES.length} Travel Planning Guides
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
              International Travel Planning Guides
            </h1>
            <p className="text-sm sm:text-base text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
              Practical, structured reference guides covering budgeting, road-trip fuel math, exchange rates, travel insurance, document checklists, baggage limits, and multi-city itineraries — linked directly to working RajTravelBox calculators.
            </p>
          </header>

          {/* Search & Topic Filter Controls */}
          <div className="space-y-4">
            <div className="relative max-w-xl">
              <Search className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search travel guides by topic, e.g. budget, baggage, insurance..."
                aria-label="Search travel guides"
                className="w-full h-11 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] pl-11 pr-9 text-sm text-[#102A43] dark:text-white placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/35"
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

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="group" aria-label="Filter guides by topic">
              <button
                type="button"
                onClick={() => setSelectedGroup('All')}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedGroup === 'All'
                    ? 'bg-[#0369A1] text-white'
                    : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#B8D8EE] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7]'
                }`}
              >
                All Guides ({EDUCATIONAL_GUIDES.length})
              </button>
              {GUIDE_GROUPS.map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedGroup(grp)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    selectedGroup === grp
                      ? 'bg-[#EA580C] text-white'
                      : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#B8D8EE] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#EA580C]'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>
          </div>

          <AdsterraMobileBanner320x50 />

          {groupedDisplay.length === 0 ? (
            <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-10 text-center space-y-3">
              <p className="text-base font-bold text-[#102A43] dark:text-white">No guides matched “{query}”</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedGroup('All');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0369A1] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Guide Filters
              </button>
            </div>
          ) : (
            <div className="space-y-10">
              {groupedDisplay.map(([group, guides], idx) => (
                <React.Fragment key={group}>
                  <section className="space-y-4">
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#BAE6FD] dark:border-[#1B4263] pb-2">
                      <h2 className="text-xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
                        {group}
                      </h2>
                      <span className="text-xs font-medium text-[#64748B] dark:text-[#9FC5E0] font-num">
                        {guides.length} {guides.length === 1 ? 'guide' : 'guides'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {guides.map((guide) => (
                        <Link
                          key={guide.slug}
                          to={`/guides/${guide.slug}`}
                          className="group flex flex-col rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-5 hover:border-[#0284C7] dark:hover:border-[#67E8F9] hover:-translate-y-0.5 hover:shadow-md transition-all"
                        >
                          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#9FC5E0]">
                            <span className="font-num font-semibold text-[#EA580C] dark:text-[#FDBA74]">
                              Guide {String(guide.number).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{guide.readMinutes} min read</span>
                            <span aria-hidden="true">·</span>
                            <span>{guide.updatedDate}</span>
                          </div>

                          <h3 className="text-lg font-bold text-[#102A43] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9] transition-colors mt-2 leading-snug">
                            {guide.title}
                          </h3>

                          <p className="text-sm text-[#486581] dark:text-[#B8D8EE] leading-relaxed mt-2 flex-1">
                            {guide.excerpt}
                          </p>

                          <div className="pt-3 mt-4 border-t border-[#E0F2FE] dark:border-[#1B4263] flex items-center justify-between text-xs font-semibold text-[#0284C7] dark:text-[#67E8F9]">
                            <span className="inline-flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5" /> Read Full Guide
                            </span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>

                  {idx === 1 && <AdsterraNativeBanner />}
                </React.Fragment>
              ))}
            </div>
          )}

          <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 text-xs text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
            <strong className="text-[#102A43] dark:text-white">Editorial Transparency Note:</strong> All guides explain planning frameworks, formulas, and general international travel considerations. Prices, exchange rates, taxes, baggage fees, and official entry rules vary by provider and date — always verify final figures directly with airlines, hotels, banks, or official government portals.
          </div>

          <AdsterraSmartlink />
        </div>

        <AdsterraSidebar160x600 className="sticky top-32" />
      </div>
    </div>
  );
}
