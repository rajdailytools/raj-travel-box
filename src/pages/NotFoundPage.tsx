import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, Wrench } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

export function NotFoundPage() {
  const location = useLocation();

  useSeo({
    title: '404 – Page Not Found | RajTravelBox',
    description: 'The requested page could not be found on RajTravelBox. Return home or browse all 100 travel tools.',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-[#0B7285]/10 dark:bg-[#14A3A8]/15 text-[#0B7285] dark:text-[#5EEAD4] flex items-center justify-center mx-auto">
        <Compass className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <p className="font-num text-sm font-bold text-[#F28C45]">Error 404 · Route Not Found</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          Looks Like This Route Is Off the Map
        </h1>
        <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
          We could not find a page at <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#E3EDF1]/60 dark:bg-[#1E3E50] text-[#172C3A] dark:text-white">{location.pathname}</code>. Check the URL or navigate back to our main directory.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold transition-colors"
        >
          <Home className="w-4 h-4" /> Back to Home
        </Link>
        <Link
          to="/all-tools"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] hover:border-[#14A3A8] text-sm font-semibold text-[#172C3A] dark:text-white transition-colors"
        >
          <Wrench className="w-4 h-4" /> Explore All 100 Tools
        </Link>
      </div>
    </div>
  );
}
