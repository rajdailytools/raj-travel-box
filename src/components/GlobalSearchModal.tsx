import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, MapPin, Search, X } from 'lucide-react';
import { searchTools } from '../data/toolsRegistry';
import { COUNTRIES_DATA } from '../data/countriesData';
import { AIRPORTS_AND_CITIES } from '../data/airportsAndCities';
import { getCategoryById } from '../data/categories';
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1924]/60 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E3EDF1] dark:border-[#1E3E50]">
          <Search className="w-5 h-5 text-[#0B7285] dark:text-[#29C2C6] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 100 travel tools, currencies, airports, countries, or cities..."
            className="w-full bg-transparent text-sm sm:text-base text-[#172C3A] dark:text-white placeholder:text-[#72828E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#72828E] hover:text-[#172C3A] dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          <div>
            <div className="text-xs font-semibold text-[#72828E] mb-2">
              {query.trim() ? `Matching Travel Tools (${toolMatches.length})` : 'Suggested Popular Tools'}
            </div>
            {toolMatches.length === 0 ? (
              <p className="text-sm text-[#72828E] py-4">No travel tools matched “{query}”. Try keywords like budget, currency, flight, visa, packing, or weather.</p>
            ) : (
              <div className="space-y-1">
                {toolMatches.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/tools/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5FAFC] dark:hover:bg-[#0B1924] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-[#0B7285]/10 dark:bg-[#14A3A8]/15 text-[#0B7285] dark:text-[#5EEAD4] flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.icon} className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#172C3A] dark:text-white truncate">{tool.name}</div>
                        <div className="text-xs text-[#72828E] truncate">{getCategoryById(tool.category).name} · {tool.shortDesc}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#72828E] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {countryMatches.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-[#72828E] mb-2">Countries</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {countryMatches.map((c) => (
                  <Link
                    key={c.code}
                    to="/countries"
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8] text-sm"
                  >
                    <Globe className="w-4 h-4 text-[#14A3A8] shrink-0" />
                    <span className="font-medium text-[#172C3A] dark:text-white">{c.flag} {c.name}</span>
                    <span className="text-xs text-[#72828E] ml-auto font-num">{c.currencyCode}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {cityMatches.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-[#72828E] mb-2">Destinations & Airports</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {cityMatches.map((a) => (
                  <Link
                    key={a.iata}
                    to="/destinations"
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] hover:border-[#14A3A8] text-sm"
                  >
                    <MapPin className="w-4 h-4 text-[#F28C45] shrink-0" />
                    <span className="font-medium text-[#172C3A] dark:text-white">{a.city}, {a.country}</span>
                    <span className="text-xs text-[#72828E] ml-auto font-num">{a.iata}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F5FAFC] dark:bg-[#0B1924] border-t border-[#E3EDF1] dark:border-[#1E3E50] flex items-center justify-between text-xs text-[#72828E]">
          <span>Browse all 100 working tools</span>
          <Link to={`/all-tools${query ? `?q=${encodeURIComponent(query)}` : ''}`} onClick={onClose} className="font-semibold text-[#0B7285] dark:text-[#5EEAD4] hover:underline">
            View Full Directory →
          </Link>
        </div>
      </div>
    </div>
  );
}
