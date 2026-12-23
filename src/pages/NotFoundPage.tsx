import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, Wrench } from 'lucide-react';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { useSeo } from '../hooks/useSeo';

export function NotFoundPage() {
  const location = useLocation();

  useSeo({
    title: '404 – Page Not Found | RajTravelBox',
    description: `The requested page could not be found on RajTravelBox. Return home or browse all ${ALL_TOOLS.length} travel tools.`,
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
      <div className="w-20 h-20 rounded-full circle-3d-blue text-white flex items-center justify-center mx-auto">
        <Compass className="w-9 h-9" />
      </div>

      <div className="space-y-2">
        <p className="font-num text-sm font-extrabold text-[#0284C7] dark:text-[#67E8F9]">Error 404 · Route Not Found</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          Looks Like This Route Is Off the Map
        </h1>
        <p className="text-sm sm:text-base text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
          We could not find a page at{' '}
          <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9]">
            {location.pathname}
          </code>
          . Check the URL or navigate back to our main directory.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-lime-3d text-sm font-extrabold"
        >
          <Home className="w-4 h-4" /> Back to Home
        </Link>
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#BAE6FD] dark:border-[#1E4A6B] bg-white dark:bg-[#0D263B] hover:border-[#0284C7] text-sm font-bold text-[#102A43] dark:text-white transition-colors"
        >
          <Wrench className="w-4 h-4 text-[#0284C7] dark:text-[#67E8F9]" /> Explore All {ALL_TOOLS.length} Tools
        </Link>
      </div>
    </div>
  );
}
