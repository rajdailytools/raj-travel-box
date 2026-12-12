import React, { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { getCategoryById } from '../data/categories';
import { getRelatedTools, getToolBySlug } from '../data/toolsRegistry';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { ToolWorkspaceRouter } from '../tools/ToolWorkspaceRouter';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraSidebar160x600,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';
import { useRecentTools } from '../hooks/useRecentTools';
import { NotFoundPage } from './NotFoundPage';

export function ToolDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const tool = getToolBySlug(slug);
  const { recordToolVisit } = useRecentTools();

  useEffect(() => {
    if (tool) {
      recordToolVisit(tool.slug);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [tool, recordToolVisit]);

  const category = tool ? getCategoryById(tool.category) : null;
  const related = useMemo(() => (tool ? getRelatedTools(tool, 4) : []), [tool]);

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
        url: `https://rajtravelbox.online/tools/${tool.slug}`,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'All Tools', item: 'https://rajtravelbox.online/all-tools' },
          { '@type': 'ListItem', position: 3, name: category.name, item: `https://rajtravelbox.online/all-tools?category=${category.id}` },
          { '@type': 'ListItem', position: 4, name: tool.name, item: `https://rajtravelbox.online/tools/${tool.slug}` },
        ],
      },
    ];
  }, [tool, category]);

  useSeo({
    title: tool ? `${tool.name} – Free International Travel Tool` : 'Tool Not Found',
    description: tool ? tool.intro : 'The requested travel tool could not be found on RajTravelBox.',
    canonicalPath: tool ? `/tools/${tool.slug}` : undefined,
    structuredData,
  });

  if (!tool || !category) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="xl:flex xl:items-start xl:gap-8">
        <div className="flex-1 min-w-0 max-w-5xl mx-auto xl:mx-0 space-y-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#72828E] dark:text-[#9AB0BE]">
            <Link to="/" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/all-tools" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">All Tools</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/all-tools?category=${category.id}`} className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">
              {category.name}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#172C3A] dark:text-white font-medium">{tool.name}</span>
          </nav>

          {/* Tool Header */}
          <header className="flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#0B7285] to-[#14A3A8] text-white flex items-center justify-center shrink-0 shadow-sm">
              <ToolIcon name={tool.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#72828E] dark:text-[#8EA5B4]">
                Category {category.code} · {category.name} · Tool #{String(tool.id).padStart(2, '0')}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
                {tool.name}
              </h1>
              <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed max-w-3xl">
                {tool.intro}
              </p>
            </div>
          </header>

          {/* Mobile-Only 320x50 Banner below Tool Introduction */}
          <AdsterraMobileBanner320x50 />

          {/* Interactive Tool Workspace */}
          <section className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-5 sm:p-8 shadow-sm">
            <ToolWorkspaceRouter tool={tool} />
          </section>

      {/* Formula & Example Section */}
      {(tool.formula || tool.example) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tool.formula && (
            <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-2">
              <h2 className="text-base font-bold text-[#172C3A] dark:text-white">Formula &amp; Methodology</h2>
              <p className="font-mono text-xs sm:text-sm text-[#0B7285] dark:text-[#5EEAD4] bg-[#F5FAFC] dark:bg-[#0B1924] rounded-xl p-3.5 border border-[#E3EDF1] dark:border-[#1E3E50]">
                {tool.formula}
              </p>
            </div>
          )}
          {tool.example && (
            <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-2">
              <h2 className="text-base font-bold text-[#172C3A] dark:text-white">Example Calculation</h2>
              <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{tool.example}</p>
            </div>
          )}
        </section>
      )}

      {/* How to Use & How It Works */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#172C3A] dark:text-white">How to Use</h2>
          <ol className="space-y-2.5 text-sm text-[#72828E] dark:text-[#9AB0BE]">
            {tool.howToUse.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-num text-xs font-bold text-[#0B7285] dark:text-[#5EEAD4] mt-0.5">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#172C3A] dark:text-white">How It Works</h2>
          <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{tool.howItWorks}</p>
          {tool.dataSource && (
            <p className="text-xs text-[#72828E] dark:text-[#8EA5B4] pt-2 border-t border-[#E3EDF1] dark:border-[#1E3E50]">
              <strong className="text-[#172C3A] dark:text-[#DCE8F0]">Attribution:</strong> {tool.dataSource}
            </p>
          )}
        </div>
      </section>

      {/* 300x250 Content Banner between Guide and FAQs */}
      <AdsterraBanner300x250 />

      {/* FAQs */}
      <section className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#172C3A] dark:text-white">Frequently Asked Questions</h2>
        <div className="divide-y divide-[#E3EDF1] dark:divide-[#1E3E50]">
          {tool.faqs.map((faq) => (
            <div key={faq.q} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
              <h3 className="text-sm font-semibold text-[#172C3A] dark:text-white">{faq.q}</h3>
              <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Tools */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#172C3A] dark:text-white">Related {category.name}</h2>
          <Link to={`/all-tools?category=${category.id}`} className="text-xs font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline">
            View all in category →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((rt) => (
            <ToolCard key={rt.slug} tool={rt} />
          ))}
        </div>
      </section>

      {/* Optional Labeled Sponsored Partner Link */}
      <AdsterraSmartlink />
        </div>

        {/* Desktop-Only 160x600 Sidebar Banner */}
        <AdsterraSidebar160x600 className="sticky top-24" />
      </div>
    </div>
  );
}
