import React, { useMemo, useState } from 'react';
import { ExternalLink, Globe2 } from 'lucide-react';
import {
  NETWORK_CATEGORIES,
  NETWORK_WEBSITES,
  NetworkCategory,
  PARENT_NETWORK,
} from '../data/networkSites';
import { ToolIcon } from './ToolIcon';

export function NetworkSection({ compact = false }: { compact?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NetworkCategory>('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return NETWORK_WEBSITES;
    return NETWORK_WEBSITES.filter((site) => site.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="rajtoolbox-network"
      aria-labelledby="network-heading"
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
            Parent Hub · {PARENT_NETWORK.name}
          </p>
          <h2
            id="network-heading"
            className={`${compact ? 'text-2xl sm:text-3xl' : 'text-2xl sm:text-4xl'} font-extrabold tracking-tight text-[#102A43] dark:text-white`}
          >
            Explore the RajToolBox Network
          </h2>
          <p className="text-sm sm:text-base text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
            RajTravelBox is one of 26 specialized digital tool platforms inside the{' '}
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline"
            >
              RajToolBox Network
            </a>
            , founded by {PARENT_NETWORK.founder}.
          </p>
        </div>

        <a
          href={PARENT_NETWORK.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
        >
          <Globe2 className="w-4 h-4" />
          Visit RajToolBox.com
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="group"
        aria-label="Filter network websites by category"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
      >
        {NETWORK_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0369A1] text-white dark:bg-[#0284C7]'
                : 'bg-white dark:bg-[#0F2940] text-[#486581] dark:text-[#B8D8EE] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] hover:text-[#102A43] dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Responsive 26-Website Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((site) => {
          const cardContent = (
            <>
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                    site.isCurrent
                      ? 'bg-[#F28C45] text-white'
                      : 'bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9]'
                  }`}
                >
                  <ToolIcon name={site.icon} className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#102A43] dark:text-white truncate">
                      {site.name}
                    </h3>
                    {site.url && (
                      <ExternalLink className="w-3.5 h-3.5 text-[#64748B] dark:text-[#8FB4CF] group-hover:text-[#0284C7] dark:group-hover:text-[#67E8F9] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#9FC5E0] mt-0.5">
                    {site.category}
                    {site.isCurrent ? ' · Current Platform' : ''}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#486581] dark:text-[#B8D8EE] leading-relaxed mt-3 flex-1">
                {site.description}
              </p>

              <div className="pt-3 mt-3 border-t border-[#E0F2FE] dark:border-[#1B4263] flex items-center justify-between gap-2 text-xs">
                {site.url ? (
                  <span className="font-medium text-[#0284C7] dark:text-[#67E8F9] truncate">
                    {site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                ) : (
                  <span className="font-medium text-[#EA580C] dark:text-[#FDBA74]">
                    {site.note ?? 'Official URL pending'}
                  </span>
                )}
                <span className="font-num text-[11px] text-[#64748B] dark:text-[#8FB4CF] shrink-0">
                  #{String(site.id).padStart(2, '0')}
                </span>
              </div>
            </>
          );

          if (!site.url) {
            return (
              <div
                key={site.name}
                className="group flex flex-col rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white/80 dark:bg-[#0F2940]/80 p-4 transition-colors"
              >
                {cardContent}
              </div>
            );
          }

          return (
            <a
              key={site.name}
              href={site.url}
              target={site.isCurrent ? undefined : '_blank'}
              rel={site.isCurrent ? undefined : 'noopener noreferrer'}
              className={`group flex flex-col rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                site.isCurrent
                  ? 'border-[#F28C45] bg-[#FFF7ED]/70 dark:bg-[#192836]'
                  : 'border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] hover:border-[#0284C7] dark:hover:border-[#67E8F9]'
              }`}
            >
              {cardContent}
            </a>
          );
        })}
      </div>
    </section>
  );
}
