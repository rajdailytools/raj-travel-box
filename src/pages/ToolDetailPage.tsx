import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart } from 'lucide-react';
import { getCategoryById } from '../data/categories';
import { getRelatedTools, getToolBySlug } from '../data/toolsRegistry';
import { getToolTone } from '../data/displayCategories';
import { getGuidesForTool } from '../data/guidesData';
import { ToolIcon } from '../components/ToolIcon';
import { CircularToolCard } from '../components/CircularCards';
import { ToolWorkspaceRouter } from '../tools/ToolWorkspaceRouter';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraSidebar160x600,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';
import { useRecentTools } from '../hooks/useRecentTools';
import { useSavedTools } from '../hooks/useSavedTools';
import { NotFoundPage } from './NotFoundPage';

export function ToolDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const tool = getToolBySlug(slug);
  const { recordToolVisit } = useRecentTools();
  const { isSaved, toggleSaved } = useSavedTools();

  useEffect(() => {
    if (tool) {
      recordToolVisit(tool.slug);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [tool, recordToolVisit]);

  const category = tool ? getCategoryById(tool.category) : null;
  const related = useMemo(() => (tool ? getRelatedTools(tool, 5) : []), [tool]);
  const relatedGuides = useMemo(() => (tool ? getGuidesForTool(tool.slug, 3) : []), [tool]);
  const saved = tool ? isSaved(tool.slug) : false;
  const tone = tool ? getToolTone(tool) : 'blue';

  const structuredData = useMemo(() => {
    if (!tool || !category) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        applicationCategory: 'TravelApplication',
        operatingSystem: 'Web',
        description: tool.intro,
        url: `https://www.rajtravelbox.online/tools/${tool.slug}`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'All Tools', item: 'https://www.rajtravelbox.online/all-tools' },
          { '@type': 'ListItem', position: 3, name: category.name, item: `https://www.rajtravelbox.online/all-tools?category=${category.id}` },
          { '@type': 'ListItem', position: 4, name: tool.name, item: `https://www.rajtravelbox.online/tools/${tool.slug}` },
        ],
      },
    ];
  }, [tool, category]);

  useSeo({
    title: tool ? `${tool.name} – Free Travel Tool` : 'Tool Not Found',
    description: tool ? tool.intro : 'The requested travel tool could not be found on RajTravelBox.',
    canonicalPath: tool ? `/tools/${tool.slug}` : undefined,
    structuredData,
  });

  if (!tool || !category) {
    return <NotFoundPage />;
  }

  const circleCls =
    tone === 'lime' ? 'circle-3d-lime' : tone === 'cyan' ? 'circle-3d-cyan' : 'circle-3d-blue';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="xl:flex xl:items-start xl:gap-8">
        <div className="flex-1 min-w-0 max-w-5xl mx-auto xl:mx-0 space-y-8 sm:space-y-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
            <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/categories" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Categories</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/all-tools?category=${category.id}`} className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#102A43] dark:text-white">{tool.name}</span>
          </nav>

          {/* Tool Header with Circular 3D Icon & Save Button */}
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${circleCls} text-white flex items-center justify-center shrink-0`}>
                <ToolIcon name={tool.icon} className="w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-sm" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#0284C7] dark:text-[#67E8F9]">
                  {category.name} · Tool #{String(tool.id).padStart(2, '0')}
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
                  {tool.name}
                </h1>
                <p className="text-sm sm:text-base text-[#486581] dark:text-[#9FC5E0] leading-relaxed max-w-3xl">
                  {tool.intro}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved(tool.slug)}
              aria-label={saved ? 'Remove from saved tools' : 'Save tool to favourites'}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer shrink-0 ${
                saved
                  ? 'btn-lime-3d'
                  : 'bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-[#102A43]' : ''}`} />
              {saved ? 'Saved' : 'Save Tool'}
            </button>
          </header>

          {/* Mobile-Only 320x50 Banner below Tool Introduction */}
          <AdsterraMobileBanner320x50 />

          {/* Interactive Tool Workspace */}
          <section className="rounded-3xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-5 sm:p-8 shadow-[0_12px_28px_-14px_rgba(2,132,199,0.3)]">
            <ToolWorkspaceRouter tool={tool} />
          </section>

          {/* Formula & Example Section */}
          {(tool.formula || tool.example) && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tool.formula && (
                <div className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-2">
                  <h2 className="text-base font-extrabold text-[#102A43] dark:text-white">Formula &amp; Methodology</h2>
                  <p className="font-mono text-xs sm:text-sm text-[#0369A1] dark:text-[#67E8F9] bg-[#F0FAFF] dark:bg-[#071929] rounded-xl p-3.5 border border-[#BAE6FD] dark:border-[#1B4263]">
                    {tool.formula}
                  </p>
                </div>
              )}
              {tool.example && (
                <div className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-2">
                  <h2 className="text-base font-extrabold text-[#102A43] dark:text-white">Example Calculation</h2>
                  <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed">{tool.example}</p>
                </div>
              )}
            </section>
          )}

          {/* How to Use & How It Works */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-3">
              <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">How to Use</h2>
              <ol className="space-y-2.5 text-sm text-[#486581] dark:text-[#9FC5E0]">
                {tool.howToUse.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-num text-xs font-extrabold text-[#0284C7] dark:text-[#67E8F9] mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-3">
              <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">How It Works</h2>
              <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed">{tool.howItWorks}</p>
              {tool.dataSource && (
                <p className="text-xs text-[#486581] dark:text-[#8FB4CF] pt-2 border-t border-[#E0F2FE] dark:border-[#1B4263]">
                  <strong className="text-[#102A43] dark:text-[#ECF7FF]">Attribution:</strong> {tool.dataSource}
                </p>
              )}
            </div>
          </section>

          {/* 300x250 Content Banner between Guide and FAQs */}
          <AdsterraBanner300x250 />

          {/* FAQs */}
          <section className="rounded-2xl border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#102A43] dark:text-white">Frequently Asked Questions</h2>
            <div className="divide-y divide-[#E0F2FE] dark:divide-[#1B4263]">
              {tool.faqs.map((faq) => (
                <div key={faq.q} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <h3 className="text-sm font-bold text-[#102A43] dark:text-white">{faq.q}</h3>
                  <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Tools (Circular 3D Icon Cards!) */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">Related {category.name}</h2>
              <Link to={`/all-tools?category=${category.id}`} className="text-xs font-extrabold text-[#0284C7] dark:text-[#67E8F9] hover:underline">
                View all in category →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
              {related.map((rt) => (
                <CircularToolCard key={rt.slug} tool={rt} />
              ))}
            </div>
          </section>

          {/* Related Educational Guides */}
          {relatedGuides.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">Related Travel Guides</h2>
                <Link to="/guides/" className="text-xs font-extrabold text-[#EA580C] dark:text-[#FDBA74] hover:underline">
                  All 20 Guides →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedGuides.map((rg) => (
                  <Link
                    key={rg.slug}
                    to={`/guides/${rg.slug}`}
                    className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-4 hover:border-[#EA580C] transition-colors space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">{rg.group}</p>
                    <h3 className="text-sm font-bold text-[#102A43] dark:text-white leading-snug">{rg.title}</h3>
                    <p className="text-xs text-[#64748B] dark:text-[#9FC5E0]">{rg.readMinutes} min read</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Optional Labeled Sponsored Partner Link */}
          <AdsterraSmartlink />
        </div>

        {/* Desktop-Only 160x600 Sidebar Banner */}
        <AdsterraSidebar160x600 className="sticky top-32" />
      </div>
    </div>
  );
}
