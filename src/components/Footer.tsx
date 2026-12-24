import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { NETWORK_WEBSITES, PARENT_NETWORK } from '../data/networkSites';

export function Footer() {
  return (
    <footer className="mt-14 pb-24 lg:pb-0 border-t-2 border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#04111D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajTravelBox Home">
              <BrandLogo variant="full" />
            </Link>
            <p className="text-sm text-[#486581] dark:text-[#9FC5E0] leading-relaxed max-w-sm">
              Plan Better. Travel Smarter. An international travel planning platform offering {ALL_TOOLS.length} practical calculators, live currency &amp; weather utilities, and 20 educational travel guides.
            </p>
            <div className="space-y-1.5 text-xs text-[#486581] dark:text-[#8FB4CF]">
              <p className="font-bold text-[#102A43] dark:text-[#ECF7FF]">
                Founder: {PARENT_NETWORK.founder} ({PARENT_NETWORK.qualification})
              </p>
              <p>
                Parent Network:{' '}
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline"
                >
                  {PARENT_NETWORK.url}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </p>
            </div>
          </div>

          {/* Platform Column (no standalone Countries link) */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-3.5">Platform</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              <li><Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link></li>
              <li><Link to="/all-tools" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Tools</Link></li>
              <li><Link to="/categories" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Categories</Link></li>
              <li><Link to="/guides/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Guides</Link></li>
              <li><Link to="/about/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">About</Link></li>
              <li><Link to="/saved" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Saved Tools</Link></li>
            </ul>
          </div>

          {/* Founder Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-3.5">Founder</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              <li><Link to="/about-founder/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">About Founder</Link></li>
              <li><Link to="/about-founder/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Founder Profile</Link></li>
              <li>
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]"
                >
                  RajToolBox Network
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-3.5">Legal</h3>
            <ul className="space-y-2 text-sm text-[#486581] dark:text-[#9FC5E0]">
              <li><Link to="/privacy-policy" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Terms and Conditions</Link></li>
              <li><Link to="/disclaimer" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Disclaimer</Link></li>
              <li><Link to="/contact/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white mb-3.5">Contact</h3>
            <a
              href={`mailto:${PARENT_NETWORK.email}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] dark:text-[#FDBA74] hover:underline break-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>{PARENT_NETWORK.email}</span>
            </a>
          </div>
        </div>

        {/* Our Network — All 26 Official Websites */}
        <div className="pt-8 border-t border-[#BAE6FD]/80 dark:border-[#1B4263] space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-extrabold text-[#102A43] dark:text-white">
              Our Network ({NETWORK_WEBSITES.length} Websites)
            </h3>
            <a
              href={PARENT_NETWORK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline inline-flex items-center gap-1"
            >
              RajToolBox Network Hub <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2 text-xs">
            {NETWORK_WEBSITES.map((site) => (
              <li key={site.name} className="truncate">
                {site.url ? (
                  <a
                    href={site.url}
                    target={site.isCurrent ? undefined : '_blank'}
                    rel={site.isCurrent ? undefined : 'noopener noreferrer'}
                    className={`transition-colors ${
                      site.isCurrent
                        ? 'font-bold text-[#EA580C] dark:text-[#FDBA74]'
                        : 'text-[#486581] dark:text-[#9FC5E0] hover:text-[#0284C7] dark:hover:text-[#67E8F9]'
                    }`}
                  >
                    {site.name}
                  </a>
                ) : (
                  <span
                    className="text-[#64748B] dark:text-[#789AB5]"
                    title={site.note ?? 'Verified URL pending'}
                  >
                    {site.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6 border-t border-[#BAE6FD]/80 dark:border-[#1B4263] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#486581] dark:text-[#8FB4CF]">
          <p>© 2026 RajTravelBox. Part of RajToolBox Network. All Rights Reserved.</p>
          <a
            href={PARENT_NETWORK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#102A43] dark:text-[#ECF7FF] hover:text-[#0284C7] dark:hover:text-[#67E8F9]"
          >
            {PARENT_NETWORK.name}
          </a>
        </div>
      </div>
    </footer>
  );
}
