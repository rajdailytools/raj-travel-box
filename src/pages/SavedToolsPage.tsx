import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Trash2 } from 'lucide-react';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { CircularToolCard } from '../components/CircularCards';
import { useSavedTools } from '../hooks/useSavedTools';
import { useSeo } from '../hooks/useSeo';

export function SavedToolsPage() {
  const { savedSlugs, clearAllSaved } = useSavedTools();

  useSeo({
    title: 'Saved Travel Tools – RajTravelBox',
    description:
      'Access your saved favourite travel calculators, currency converters, flight utilities, and trip planners stored locally on your device.',
    canonicalPath: '/saved',
  });

  const savedTools = useMemo(() => {
    const map = new Map(ALL_TOOLS.map((t) => [t.slug, t]));
    return savedSlugs
      .map((s) => map.get(s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [savedSlugs]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white dark:bg-[#0F2940] border border-[#BAE6FD] dark:border-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-xs font-extrabold">
            <Heart className="w-3.5 h-3.5 fill-[#84CC16] text-[#84CC16]" />
            <span>Saved Locally on Your Device</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            Saved Favourite Tools
          </h1>
          <p className="text-sm sm:text-base text-[#486581] dark:text-[#9FC5E0]">
            Pin your go-to calculators and planners by tapping the heart icon on any circular tool card or tool page.
          </p>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearAllSaved}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] hover:border-red-400 text-xs font-extrabold text-[#486581] hover:text-red-600 dark:text-[#9FC5E0] cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear All ({savedTools.length})
          </button>
        )}
      </header>

      {savedTools.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#0F2940] border-2 border-[#BAE6FD] dark:border-[#1B4263] p-12 text-center space-y-4">
          <div className="w-20 h-20 rounded-full circle-3d-blue text-white mx-auto flex items-center justify-center">
            <Heart className="w-9 h-9" />
          </div>
          <h2 className="text-xl font-extrabold text-[#102A43] dark:text-white">No saved travel tools yet</h2>
          <p className="text-sm text-[#486581] dark:text-[#9FC5E0] max-w-md mx-auto">
            Browse our 15 circular categories or all 105 tools, and tap the heart icon on any tool to save it here for instant offline-ready lookup.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/categories" className="btn-lime-3d inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold">
              Explore Categories <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/all-tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#071929] border-2 border-[#BAE6FD] dark:border-[#1B4263] text-[#0369A1] dark:text-[#67E8F9] text-sm font-extrabold"
            >
              Browse All Tools
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 sm:gap-x-6 justify-items-center">
          {savedTools.map((tool) => (
            <CircularToolCard key={tool.slug} tool={tool} showRemoveButton />
          ))}
        </div>
      )}
    </div>
  );
}
