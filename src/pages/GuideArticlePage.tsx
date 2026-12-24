import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckSquare, ChevronRight, Info } from 'lucide-react';
import { getGuideBySlug, getRelatedGuides } from '../data/guidesData';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { ToolIcon } from '../components/ToolIcon';
import {
  AdsterraBanner300x250,
  AdsterraMobileBanner320x50,
  AdsterraSidebar160x600,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function GuideArticlePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const guide = getGuideBySlug(slug);

  const relatedTools = useMemo(() => {
    if (!guide) return [];
    const bySlug = new Map(ALL_TOOLS.map((t) => [t.slug, t]));
    return guide.relatedToolSlugs
      .map((s) => bySlug.get(s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [guide]);

  const relatedGuides = useMemo(() => (guide ? getRelatedGuides(guide, 3) : []), [guide]);

  const structuredData = useMemo(() => {
    if (!guide) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: guide.title,
        description: guide.excerpt,
        author: {
          '@type': 'Person',
          name: 'Raj Singh Sengar',
          url: 'https://www.rajtravelbox.online/about-founder/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajTravelBox',
          url: 'https://www.rajtravelbox.online/',
        },
        mainEntityOfPage: `https://www.rajtravelbox.online/guides/${guide.slug}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.rajtravelbox.online/guides/' },
          { '@type': 'ListItem', position: 3, name: guide.title, item: `https://www.rajtravelbox.online/guides/${guide.slug}` },
        ],
      },
    ];
  }, [guide]);

  useSeo({
    title: guide ? `${guide.title} – RajTravelBox Guide` : 'Guide Not Found',
    description: guide ? guide.excerpt : 'The requested travel guide was not found on RajTravelBox.',
    canonicalPath: guide ? `/guides/${guide.slug}` : undefined,
    ogType: 'article',
    structuredData,
  });

  if (!guide) {
    return <NotFoundPage />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="xl:flex xl:items-start xl:gap-8">
        <article className="flex-1 min-w-0 max-w-4xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
              <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/guides/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Guides</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#102A43] dark:text-white truncate max-w-[220px] sm:max-w-none">{guide.title}</span>
            </nav>

            <Link
              to="/guides/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] text-xs font-semibold text-[#0369A1] dark:text-[#67E8F9] hover:border-[#0284C7]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All Guides
            </Link>
          </div>

          <header className="space-y-3 border-b border-[#BAE6FD] dark:border-[#1B4263] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#9FC5E0]">
              <span className="font-semibold text-[#EA580C] dark:text-[#FDBA74]">{guide.group}</span>
              <span aria-hidden="true">·</span>
              <span>Guide {String(guide.number).padStart(2, '0')} of 20</span>
              <span aria-hidden="true">·</span>
              <span>{guide.readMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>Updated {guide.updatedDate}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white leading-tight">
              {guide.title}
            </h1>
            <p className="text-base sm:text-lg text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
              {guide.excerpt}
            </p>
          </header>

          <AdsterraMobileBanner320x50 />

          <div className="space-y-8">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight text-[#102A43] dark:text-white">
                  {section.heading}
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-[#334E68] dark:text-[#CBDCEB] leading-relaxed max-w-[72ch]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {section.table && (
                  <div className="overflow-x-auto rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940]">
                    <table className="w-full text-left text-sm">
                      <caption className="px-4 py-3 text-left text-xs font-semibold text-[#486581] dark:text-[#9FC5E0] border-b border-[#E0F2FE] dark:border-[#1B4263]">
                        {section.table.caption}
                      </caption>
                      <thead className="bg-[#F0FAFF] dark:bg-[#071929] text-xs font-bold text-[#102A43] dark:text-white">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E0F2FE] dark:divide-[#1B4263] text-[#334E68] dark:text-[#CBDCEB]">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top ${cIdx === 0 ? 'font-semibold text-[#102A43] dark:text-white whitespace-nowrap' : ''}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.checklist && (
                  <ul className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-5 space-y-2.5 text-sm text-[#334E68] dark:text-[#CBDCEB]">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckSquare className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="rounded-2xl border border-[#FDBA74]/60 bg-[#FFF7ED] dark:bg-[#231910] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#7C2D12] dark:text-[#FED7AA]">
            <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
            <p>{guide.note}</p>
          </div>

          <AdsterraBanner300x250 />

          {/* Related Interactive Tools */}
          {relatedTools.length > 0 && (
            <section className="space-y-4 pt-2">
              <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">
                Use Related RajTravelBox Tools
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    className="group flex items-start gap-3 rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-4 hover:border-[#0284C7] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9] flex items-center justify-center shrink-0">
                      <ToolIcon name={tool.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[#102A43] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9]">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-[#486581] dark:text-[#9FC5E0] mt-0.5 line-clamp-2">
                        {tool.shortDesc}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] shrink-0 mt-1" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Related Guides */}
          <section className="space-y-4 pt-6 border-t border-[#BAE6FD] dark:border-[#1B4263]">
            <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">Related Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedGuides.map((rg) => (
                <Link
                  key={rg.slug}
                  to={`/guides/${rg.slug}`}
                  className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-4 hover:border-[#EA580C] transition-colors space-y-1.5"
                >
                  <p className="text-xs text-[#EA580C] dark:text-[#FDBA74] font-semibold">{rg.group}</p>
                  <h3 className="text-sm font-bold text-[#102A43] dark:text-white leading-snug">{rg.title}</h3>
                  <p className="text-xs text-[#64748B] dark:text-[#9FC5E0]">{rg.readMinutes} min read</p>
                </Link>
              ))}
            </div>
          </section>
        </article>

        <AdsterraSidebar160x600 className="sticky top-32" />
      </div>
    </div>
  );
}
