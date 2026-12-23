import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { DISPLAY_CATEGORIES } from '../data/displayCategories';
import { ALL_TOOLS } from '../data/toolsRegistry';

export function Footer() {
  return (
    <footer className="mt-14 pb-24 lg:pb-0 border-t-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#04111D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajTravelBox Home">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed max-w-sm">
              Explore More. Travel Smarter. An international travel technology platform offering {ALL_TOOLS.length} practical trip calculators, live currency &amp; weather utilities, flight tools, and country guides.
            </p>
            <div className="space-y-1 text-xs text-[#486581] dark:text-[#8FB4CF] pt-1">
              <p className="font-bold text-[#102A43] dark:text-[#ECF7FF]">Owner / Founder: Raj Singh Sengar</p>
              <p>Part of RajToolBox Network.</p>
              <p>Domain: https://rajtravelbox.online</p>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-4">Top Categories</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              {DISPLAY_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/categories/${cat.slug}`} className="hover:text-[#0284C7] dark:hover:text-[#67E8F9] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-4">Explore Platform</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              <li><Link to="/all-tools" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">All {ALL_TOOLS.length} Travel Tools</Link></li>
              <li><Link to="/categories" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">All 15 Categories</Link></li>
              <li><Link to="/countries" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Explore by Country</Link></li>
              <li><Link to="/saved" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Saved Tools</Link></li>
              <li><Link to="/destinations" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Destinations</Link></li>
              <li><Link to="/travel-guides" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Travel Guides</Link></li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-4">Information</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              <li><Link to="/about" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#BAE6FD]/80 dark:border-[#1B4263] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#486581] dark:text-[#8FB4CF]">
          <p>© RajTravelBox. All Rights Reserved. Part of RajToolBox Network.</p>
          <p className="font-semibold text-[#102A43] dark:text-[#ECF7FF]">Made with ❤️ in India by Raj Singh Sengar.</p>
        </div>
      </div>
    </footer>
  );
}
