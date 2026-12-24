import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Bookmark, BookOpen, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { to: '/all-tools', label: 'Tools', icon: Wrench, match: (p: string) => p.startsWith('/all-tools') || p.startsWith('/tools/') },
  { to: '/categories', label: 'Categories', icon: LayoutGrid, match: (p: string) => p.startsWith('/categories') },
  { to: '/guides/', label: 'Guides', icon: BookOpen, match: (p: string) => p.startsWith('/guides') || p.startsWith('/travel-guides') },
  { to: '/saved', label: 'Saved', icon: Bookmark, match: (p: string) => p.startsWith('/saved') },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const { savedCount } = useSavedTools();

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 px-2.5 pb-safe pointer-events-none">
      <nav
        aria-label="Bottom Mobile Navigation"
        className="pointer-events-auto max-w-lg mx-auto rounded-full bg-gradient-to-b from-[#0284C7] via-[#0369A1] to-[#0C4A6E] border-2 border-[#67E8F9]/75 shadow-[0_14px_30px_-8px_rgba(3,105,161,0.72)] p-1.5 flex items-center justify-between gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`relative flex-1 min-w-0 h-[50px] rounded-full flex flex-col items-center justify-center gap-0.5 transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-b from-[#BEF264] via-[#A3E635] to-[#84CC16] text-[#102A43] shadow-[0_4px_14px_-2px_rgba(163,230,53,0.75)] scale-[1.03]'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className={`text-[10px] leading-none truncate max-w-full px-1 ${active ? 'font-extrabold' : 'font-semibold'}`}>
                {item.label}
              </span>
              {item.to === '/saved' && savedCount > 0 && !active && (
                <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#A3E635] border border-[#0369A1]" aria-hidden="true" />
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
