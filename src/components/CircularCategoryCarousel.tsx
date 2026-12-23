import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { DISPLAY_CATEGORIES, getToolsForDisplayCategory } from '../data/displayCategories';
import { CircularCategoryCard } from './CircularCards';

export function CircularCategoryCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const pageCount = 4;

  // Gentle slow auto-scroll that respects prefers-reduced-motion and pauses on hover/touch
  useEffect(() => {
    const el = trackRef.current;
    if (!el || paused) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      if (!trackRef.current) return;
      const node = trackRef.current;
      const maxScroll = node.scrollWidth - node.clientWidth;
      if (maxScroll <= 0) return;

      if (node.scrollLeft >= maxScroll - 4) {
        node.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        node.scrollLeft += 1;
      }
    }, 32);

    return () => window.clearInterval(interval);
  }, [paused]);

  const handleScrollUpdate = () => {
    const node = trackRef.current;
    if (!node) return;
    const maxScroll = Math.max(1, node.scrollWidth - node.clientWidth);
    const ratio = node.scrollLeft / maxScroll;
    const page = Math.min(pageCount - 1, Math.round(ratio * (pageCount - 1)));
    setActivePage(page);
  };

  const scrollStep = (dir: -1 | 1) => {
    const node = trackRef.current;
    if (!node) return;
    setPaused(true);
    const amount = Math.max(260, node.clientWidth * 0.72);
    node.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  const jumpToPage = (pageIdx: number) => {
    const node = trackRef.current;
    if (!node) return;
    setPaused(true);
    const maxScroll = Math.max(0, node.scrollWidth - node.clientWidth);
    const target = (maxScroll * pageIdx) / (pageCount - 1);
    node.scrollTo({ left: target, behavior: 'smooth' });
    setActivePage(pageIdx);
  };

  return (
    <section
      aria-label="Popular Travel Tool Categories"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* Section Heading Row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A3E635] to-[#65A30D] text-white flex items-center justify-center shadow-sm shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#102A43] dark:text-white truncate">
            Popular Travel Tool Categories
          </h2>
        </div>

        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#0284C7] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold shadow-sm transition-colors whitespace-nowrap shrink-0"
        >
          View All <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Carousel Track with Prev/Next Controls */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollStep(-1)}
          aria-label="Previous categories"
          className="hidden sm:flex absolute left-0 top-[68px] -translate-y-1/2 -translate-x-2 z-10 w-10 h-10 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] text-[#102A43] dark:text-white hover:border-[#0284C7] hover:text-[#0284C7] items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScrollUpdate}
          className="flex items-start gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-3 px-2 sm:px-8 snap-x snap-mandatory scroll-smooth"
        >
          {DISPLAY_CATEGORIES.map((cat) => (
            <div key={cat.slug} className="snap-start shrink-0">
              <CircularCategoryCard
                category={cat}
                toolCount={getToolsForDisplayCategory(cat).length}
                compact
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollStep(1)}
          aria-label="Next categories"
          className="hidden sm:flex absolute right-0 top-[68px] -translate-y-1/2 translate-x-2 z-10 w-10 h-10 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] text-[#102A43] dark:text-white hover:border-[#0284C7] hover:text-[#0284C7] items-center justify-center shadow-md transition-transform active:scale-95 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Category carousel pages">
        {Array.from({ length: pageCount }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={activePage === idx}
            aria-label={`Go to category slide ${idx + 1}`}
            onClick={() => jumpToPage(idx)}
            className={`h-2.5 rounded-full transition-all cursor-pointer ${
              activePage === idx
                ? 'w-7 bg-[#84CC16] shadow-xs'
                : 'w-2.5 bg-[#7DD3FC] dark:bg-[#1B4263] hover:bg-[#0284C7]'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
