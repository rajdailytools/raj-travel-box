import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TOP_NAV_PILLS } from '../data/displayCategories';
import { ToolIcon } from './ToolIcon';
import { ThemeMode } from '../hooks/useTheme';
import { useSavedTools } from '../hooks/useSavedTools';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const DRAWER_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/all-tools', label: 'All 105+ Travel Tools' },
  { to: '/categories', label: 'All 15 Categories' },
  { to: '/countries', label: 'Explore Countries' },
  { to: '/saved', label: 'Saved Tools' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/travel-guides', label: 'Travel Guides' },
  { to: '/about', label: 'About RajTravelBox' },
  { to: '/contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { savedCount } = useSavedTools();

  return (
    <div className="sticky top-0 z-40">
      {/* Primary Deep Sky/Ocean Blue Header — strictly single logo + brand name, zero overlap */}
      <header className="h-[62px] bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#0369A1] border-b border-white/20 shadow-[0_6px_22px_-8px_rgba(3,105,161,0.55)]">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-5 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Circular Hamburger Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              className="w-10 h-10 rounded-full bg-[#075985]/80 hover:bg-[#0C4A6E] border border-[#67E8F9]/60 text-white flex items-center justify-center shadow-inner transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Center: Single Brand Logo & Name (never duplicated, never overlapped) */}
          <Link
            to="/"
            aria-label="RajTravelBox Home"
            className="inline-flex items-center justify-center min-w-0 max-w-full rounded-xl px-1.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <BrandLogo variant="full" onDark />
          </Link>

          {/* Right: Search, Favourite, Light/Dark Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search travel tools"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#075985]/80 hover:bg-[#0C4A6E] border border-[#67E8F9]/60 text-white flex items-center justify-center shadow-inner transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved favourite tools (${savedCount})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#075985]/80 hover:bg-[#0C4A6E] border border-[#67E8F9]/60 text-white flex items-center justify-center shadow-inner transition-transform active:scale-95 shrink-0"
            >
              <Heart className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${savedCount > 0 ? 'fill-[#A3E635] text-[#A3E635]' : ''}`} />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A3E635] text-[#102A43] text-[10px] font-extrabold font-num flex items-center justify-center border border-white">
                  {savedCount > 99 ? '99+' : savedCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0 border ${
                theme === 'light'
                  ? 'bg-white text-[#65A30D] border-[#A3E635] shadow-md'
                  : 'bg-[#075985] text-[#BEF264] border-[#67E8F9]/60 shadow-inner'
              }`}
            >
              {theme === 'dark' ? <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" /> : <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Immediately below Header: Horizontally scrollable pill category navigation */}
      <nav
        aria-label="Category Quick Navigation"
        className="bg-gradient-to-b from-[#0284C7] to-[#38BDF8]/95 dark:from-[#0A2540] dark:to-[#071929] border-b border-[#BAE6FD]/60 dark:border-[#1B4263] py-2"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {TOP_NAV_PILLS.map((pill) => (
              <NavLink
                key={pill.label}
                to={pill.to}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0 border transition-all duration-200 shadow-sm ${
                    isActive
                      ? 'bg-[#A3E635] text-[#102A43] border-white shadow-md'
                      : 'bg-white text-[#102A43] border-[#BAE6FD] hover:border-[#A3E635] hover:bg-[#F0FAFF] dark:bg-[#0F2940] dark:text-[#ECF7FF] dark:border-[#1B4263] dark:hover:border-[#67E8F9]'
                  }`
                }
              >
                <ToolIcon name={pill.icon} className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#67E8F9] shrink-0" />
                <span>{pill.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Slide-down Drawer Menu */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#071929]/55 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-full max-w-xs h-full bg-white dark:bg-[#0F2940] border-r border-[#BAE6FD] dark:border-[#1B4263] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[62px] px-4 flex items-center justify-between bg-gradient-to-r from-[#0369A1] to-[#0284C7] text-white">
              <span className="text-sm font-bold tracking-tight">Menu</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Main Drawer Navigation">
              {DRAWER_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#0284C7]/12 text-[#0284C7] dark:bg-[#67E8F9]/15 dark:text-[#67E8F9]'
                        : 'text-[#102A43] dark:text-[#ECF7FF] hover:bg-[#F0FAFF] dark:hover:bg-[#071929]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="p-4 border-t border-[#BAE6FD] dark:border-[#1B4263] text-xs text-[#486581] dark:text-[#9FC5E0] space-y-1">
              <p className="font-bold text-[#102A43] dark:text-white">RajTravelBox</p>
              <p>Founder: Raj Singh Sengar</p>
              <p>Part of RajToolBox Network</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
