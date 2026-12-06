import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/all-tools', label: 'All Tools' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/countries', label: 'Countries' },
  { to: '/travel-guides', label: 'Travel Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#E3EDF1] dark:border-[#1E3E50] bg-white/90 dark:bg-[#0B1924]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14A3A8] rounded-xl">
          <BrandLogo variant="full" className="hidden sm:inline-flex" />
          <span className="inline-flex sm:hidden items-center gap-2">
            <BrandLogo variant="compact" />
            <span className="text-base font-extrabold tracking-tight text-[#172C3A] dark:text-white">
              Raj<span className="text-[#0B7285] dark:text-[#29C2C6]">Travel</span>Box
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#0B7285] dark:text-[#5EEAD4] border-[#0B7285] dark:border-[#5EEAD4]'
                    : 'text-[#72828E] dark:text-[#9AB0BE] border-transparent hover:text-[#172C3A] dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search travel tools"
            className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#132B39] text-[#72828E] hover:text-[#172C3A] dark:hover:text-white hover:border-[#14A3A8] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Search className="w-4 h-4 text-[#0B7285] dark:text-[#29C2C6]" />
            <span className="hidden sm:inline">Search tools...</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-10 w-10 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#132B39] hover:border-[#14A3A8] flex items-center justify-center text-[#172C3A] dark:text-[#F5C96A] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#0B7285]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden h-10 w-10 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#132B39] flex items-center justify-center text-[#172C3A] dark:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#0B1924] px-4 py-4 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#0B7285]/10 text-[#0B7285] dark:bg-[#14A3A8]/20 dark:text-[#5EEAD4]'
                      : 'text-[#172C3A] dark:text-[#DCE8F0] hover:bg-[#F5FAFC] dark:hover:bg-[#132B39]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/all-tools#categories"
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-3 rounded-xl text-sm font-semibold text-[#172C3A] dark:text-[#DCE8F0] hover:bg-[#F5FAFC] dark:hover:bg-[#132B39]"
            >
              Categories (10)
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
