import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MapPin, Search, X } from 'lucide-react';
import { ALL_TOOLS, searchTools } from '../data/toolsRegistry';
import { COUNTRIES_DATA } from '../data/countriesData';
import { AIRPORTS_AND_CITIES } from '../data/airportsAndCities';
import { getCategoryById } from '../data/categories';
import { EDUCATIONAL_GUIDES } from '../data/guidesData';
import { ToolIcon } from './ToolIcon';

export function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const toolMatches = useMemo(() => searchTools(query).slice(0, 7), [query]);
  const guideMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return EDUCATIONAL_GUIDES.filter(
      (g) => g.title.toLowerCase().includes(q) || g.excerpt.toLowerCase().includes(q) || g.group.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [query]);
  const countryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES_DATA.filter(
      (c) => c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q) || c.currencyCode.toLowerCase() === q
    ).slice(0, 4);
  }, [query]);
  const cityMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return AIRPORTS_AND_CITIES.filter(
      (c) => c.city.toLowerCase().includes(q) || c.iata.toLowerCase() === q || c.country.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#071929]/60 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#BAE6FD] dark:border-[#1E4A6B] bg-white dark:bg-[#0D263B] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E0F2FE] dark:border-[#1B4260]">
          <Search className="w-5 h-5 text-[#0284C7] dark:text-[#67E8F9] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${ALL_TOOLS.length} travel tools, guides, currencies, or airports...`}
            className="w-full bg-transparent text-sm sm:text-base text-[#102A43] dark:text-white placeholder:text-[#627D98] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full text-[#627D98] hover:bg-[#E0F2FE] dark:hover:bg-[#123A58] hover:text-[#0369A1] dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <div className="text-xs font-bold text-[#627D98] dark:text-[#9FC6E0] mb-2">
              {query.trim() ? `Matching Travel Tools (${toolMatches.length})` : 'Suggested Popular Tools'}
            </div>
            {toolMatches.length === 0 ? (
              <p className="text-sm text-[#627D98] dark:text-[#9FC6E0] py-4">
                No travel tools matched “{query}”. Try keywords like budget, currency, flight, visa, packing, or weather.
              </p>
            ) : (
              <div className="space-y-1">
                {toolMatches.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F0FAFF] dark:hover:bg-[#071929] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#0284C7] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <ToolIcon name={tool.icon} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#102A43] dark:text-white truncate">{tool.name}</div>
                        <div className="text-xs text-[#627D98] dark:text-[#9FC6E0] truncate">
                          {getCategoryById(tool.category).name} · {tool.shortDesc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {guideMatches.length > 0 && (
            <div>
              <div className="text-xs font-bold text-[#627D98] dark:text-[#9FC6E0] mb-2">Travel Guides</div>
              <div className="space-y-1">
                {guideMatches.map((g) => (
                  <Link
                    key={g.slug}
                    to={`/guides/${g.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border border-[#BAE6FD] dark:border-[#1E4A6B] hover:border-[#F28C45] text-sm transition-colors"
                  >
                    <span className="font-semibold text-[#102A43] dark:text-white truncate">{g.title}</span>
                    <span className="text-xs text-[#F28C45] font-semibold shrink-0">{g.readMinutes} min</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {countryMatches.length > 0 && (
            <div>
              <div className="text-xs font-bold text-[#627D98] dark:text-[#9FC6E0] mb-2">Country Tool Lookup</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {countryMatches.map((c) => (
                  <Link
                    key={c.code}
                    to="/tools/country-information"
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1E4A6B] hover:border-[#0284C7] dark:hover:border-[#67E8F9] text-sm transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9] shrink-0" />
                    <span className="font-semibold text-[#102A43] dark:text-white">
                      {c.flag} {c.name}
                    </span>
                    <span className="text-xs text-[#627D98] dark:text-[#9FC6E0] ml-auto font-num">{c.currencyCode}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {cityMatches.length > 0 && (
            <div>
              <div className="text-xs font-bold text-[#627D98] dark:text-[#9FC6E0] mb-2">Destinations & Airports</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {cityMatches.map((a) => (
                  <Link
                    key={a.iata}
                    to="/destinations"
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1E4A6B] hover:border-[#0284C7] dark:hover:border-[#67E8F9] text-sm transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#84CC16] shrink-0" />
                    <span className="font-semibold text-[#102A43] dark:text-white">
                      {a.city}, {a.country}
                    </span>
                    <span className="text-xs text-[#627D98] dark:text-[#9FC6E0] ml-auto font-num">{a.iata}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F0FAFF] dark:bg-[#071929] border-t border-[#BAE6FD] dark:border-[#1B4260] flex items-center justify-between text-xs text-[#486581] dark:text-[#9FC6E0]">
          <span>Browse all {ALL_TOOLS.length} working tools</span>
          <Link
            to={`/all-tools${query ? `?q=${encodeURIComponent(query)}` : ''}`}
            onClick={onClose}
            className="font-bold text-[#0284C7] dark:text-[#67E8F9] hover:underline"
          >
            View Full Directory →
          </Link>
        </div>
      </div>
    </div>
  );
}
