import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TRAVEL_GUIDES } from '../data/destinationsAndGuides';
import {
  AdsterraMobileBanner320x50,
  AdsterraNativeBanner,
  AdsterraSidebar160x600,
  AdsterraSmartlink,
} from '../components/AdsterraAds';
import { useSeo } from '../hooks/useSeo';

export function TravelGuidesPage() {
  useSeo({
    title: 'Travel Guides & Planning Articles – RajTravelBox',
    description:
      'Original international travel planning guides covering realistic trip budgets, passport 6-month rules, jet lag strategies, and carry-on dimensions.',
    canonicalPath: '/travel-guides',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="xl:flex xl:items-start xl:gap-8">
        <div className="flex-1 min-w-0 max-w-5xl mx-auto xl:mx-0 space-y-10">
          <header className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Editorial Guides · Practical Travel Reference</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
              Travel Guides &amp; Field Articles
            </h1>
            <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
              Clear, actionable guides written for global travellers, students, families, and remote planners — paired directly with interactive RajTravelBox tools.
            </p>
          </header>

          {/* Mobile-Only 320x50 Banner */}
          <AdsterraMobileBanner320x50 />

          <div className="space-y-8">
            {TRAVEL_GUIDES.map((guide, index) => (
              <React.Fragment key={guide.slug}>
                <article
                  id={guide.slug}
                  className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-8 space-y-5"
                >
                  <div className="text-xs text-[#72828E] flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#0B7285] dark:text-[#5EEAD4]">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readMinutes} min read</span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-[#172C3A] dark:text-white">{guide.title}</h2>
                  <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{guide.excerpt}</p>

                  <div className="space-y-4 pt-2 border-t border-[#E3EDF1] dark:border-[#1E3E50]">
                    {guide.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-1.5">
                        <h3 className="text-base font-bold text-[#172C3A] dark:text-white">{sec.heading}</h3>
                        <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">{sec.body}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#E3EDF1] dark:border-[#1E3E50] flex items-center justify-between">
                    <span className="text-xs text-[#72828E]">Related Interactive Tool</span>
                    <Link
                      to={`/tools/${guide.relatedToolSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline"
                    >
                      Open {guide.relatedToolName} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>

                {/* Native Banner placed cleanly between travel articles */}
                {index === 1 && <AdsterraNativeBanner />}
              </React.Fragment>
            ))}
          </div>

          {/* Optional Labeled Sponsored Partner Link */}
          <AdsterraSmartlink />
        </div>

        {/* Desktop-Only 160x600 Sidebar Banner */}
        <AdsterraSidebar160x600 className="sticky top-24" />
      </div>
    </div>
  );
}
