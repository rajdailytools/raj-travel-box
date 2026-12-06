import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TOOL_CATEGORIES } from '../data/categories';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#08131C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed max-w-sm">
              Explore More. Travel Smarter. An international travel technology platform offering 100 reliable trip calculators, live currency &amp; weather tools, flight utilities, and destination explorers.
            </p>
            <div className="space-y-1 text-xs text-[#72828E] dark:text-[#8EA5B4] pt-1">
              <p className="font-semibold text-[#172C3A] dark:text-[#DCE8F0]">Founder: Raj Singh Sengar</p>
              <p>Part of RajToolBox Network.</p>
              <p>Domain: https://rajtravelbox.online</p>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#172C3A] dark:text-white mb-4">Tool Categories</h3>
            <ul className="space-y-2 text-sm text-[#72828E] dark:text-[#9AB0BE]">
              {TOOL_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/all-tools?category=${cat.id}`} className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#172C3A] dark:text-white mb-4">Explore Platform</h3>
            <ul className="space-y-2 text-sm text-[#72828E] dark:text-[#9AB0BE]">
              <li><Link to="/all-tools" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">All 100 Travel Tools</Link></li>
              <li><Link to="/destinations" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Destination Discovery</Link></li>
              <li><Link to="/countries" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">World Country Directory</Link></li>
              <li><Link to="/travel-guides" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Travel Guides &amp; Articles</Link></li>
              <li><Link to="/tools/currency-converter" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Live Currency Converter</Link></li>
              <li><Link to="/tools/destination-weather" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Live Destination Weather</Link></li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#172C3A] dark:text-white mb-4">Information</h3>
            <ul className="space-y-2 text-sm text-[#72828E] dark:text-[#9AB0BE]">
              <li><Link to="/about" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">About RajTravelBox</Link></li>
              <li><Link to="/contact" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#0B7285] dark:hover:text-[#5EEAD4]">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E3EDF1] dark:border-[#1E3E50] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#72828E] dark:text-[#8EA5B4]">
          <p>© RajTravelBox. All Rights Reserved. Part of RajToolBox Network.</p>
          <p className="font-medium text-[#172C3A] dark:text-[#DCE8F0]">Made with ❤️ in India by Raj Singh Sengar.</p>
        </div>
      </div>
    </footer>
  );
}
