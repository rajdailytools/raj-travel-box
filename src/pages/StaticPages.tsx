import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Info,
  Mail,
  User,
} from 'lucide-react';
import { NetworkSection } from '../components/NetworkSection';
import { PARENT_NETWORK } from '../data/networkSites';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { EDUCATIONAL_GUIDES } from '../data/guidesData';
import { useSeo } from '../hooks/useSeo';
import { FieldLabel, INPUT_CLASS } from '../tools/ToolUiPrimitives';

export function AboutPage() {
  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About RajTravelBox',
        url: 'https://www.rajtravelbox.online/about/',
        description:
          'RajTravelBox is an international travel planning and digital tools platform designed to make travel preparation simpler, more organized and more informed.',
        mainEntity: {
          '@type': 'Organization',
          name: 'RajTravelBox',
          url: 'https://www.rajtravelbox.online/',
          parentOrganization: {
            '@type': 'Organization',
            name: 'RajToolBox Network',
            url: 'https://www.rajtoolbox.com/',
          },
          founder: {
            '@type': 'Person',
            name: 'Raj Singh Sengar',
            url: 'https://www.rajtravelbox.online/about-founder/',
          },
          email: 'rajdailytools@gmail.com',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.rajtravelbox.online/about/' },
        ],
      },
    ],
    [],
  );

  useSeo({
    title: 'About RajTravelBox – International Travel Planning Platform',
    description:
      'Learn about RajTravelBox, our mission, 105+ travel tools, itinerary planners, educational guides, and our role in the RajToolBox Network founded by Raj Singh Sengar.',
    canonicalPath: '/about/',
    structuredData,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
        <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#102A43] dark:text-white">About</span>
      </nav>

      <header className="space-y-4 max-w-3xl">
        <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
          Part of RajToolBox Network · Plan Better. Travel Smarter.
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          About RajTravelBox
        </h1>
        <p className="text-base sm:text-lg text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
          RajTravelBox is an international travel planning and digital tools platform designed to make travel preparation simpler, more organized and more informed.
        </p>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 rounded-3xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 sm:p-8 space-y-6 text-sm sm:text-base text-[#334E68] dark:text-[#CBDCEB] leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#102A43] dark:text-white">Our Mission &amp; Travel Planning Purpose</h2>
            <p>
              Preparing an international or domestic journey often requires jumping between separate websites for currency conversions, luggage weight limits, road-trip fuel math, time-zone shifts, passport validity checks, and itinerary notes. RajTravelBox brings {ALL_TOOLS.length} practical travel tools across 15 structured categories into one responsive, fast, browser-based workspace.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#102A43] dark:text-white">What You Can Do Here</h2>
            <ul className="space-y-2 text-sm sm:text-base list-disc pl-5">
              <li>Estimate trip budgets, daily expenses, hotel checkout totals, room-sharing splits, and group costs.</li>
              <li>Convert currencies using daily European Central Bank reference rates via the Frankfurter API with clear timestamps.</li>
              <li>Plan flight durations, layovers, baggage dimensions, road-trip fuel consumption, and EV charging stops.</li>
              <li>Build day-by-day itineraries, packing checklists, trip countdowns, and persistent browser-saved notes.</li>
              <li>Check live city weather and daylight hours via Open-Meteo and access direct links to official visa portals.</li>
              <li>Learn fundamentals through {EDUCATIONAL_GUIDES.length} structured educational travel planning guides.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[#102A43] dark:text-white">Transparency &amp; Accuracy Commitment</h2>
            <p>
              Travel costs, airline baggage policies, exchange rates, transport times, taxes, and government entry requirements change frequently. RajTravelBox clearly distinguishes user-estimated budgets from live reference feeds, avoids guaranteed-price claims, and holds no official government affiliation. Always confirm final bookings, fares, and entry requirements directly with the relevant provider or official authority.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-4 rounded-3xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF7ED] dark:bg-[#231910] text-[#EA580C] flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#102A43] dark:text-white">Founder &amp; Parent Network</h2>
              <p className="text-sm text-[#486581] dark:text-[#B8D8EE]">
                Founded by <strong className="text-[#102A43] dark:text-white">{PARENT_NETWORK.founder}</strong> ({PARENT_NETWORK.qualification})
              </p>
            </div>
            <dl className="space-y-2.5 text-sm border-t border-[#E0F2FE] dark:border-[#1B4263] pt-4">
              <div>
                <dt className="text-xs text-[#64748B] dark:text-[#9FC5E0]">Parent Network</dt>
                <dd>
                  <a
                    href={PARENT_NETWORK.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline"
                  >
                    {PARENT_NETWORK.name} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B] dark:text-[#9FC5E0]">Official Domain</dt>
                <dd className="font-medium text-[#102A43] dark:text-white">https://www.rajtravelbox.online/</dd>
              </div>
              <div>
                <dt className="text-xs text-[#64748B] dark:text-[#9FC5E0]">Contact Email</dt>
                <dd>
                  <a href={`mailto:${PARENT_NETWORK.email}`} className="font-semibold text-[#EA580C] dark:text-[#FDBA74] hover:underline">
                    {PARENT_NETWORK.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-2.5">
            <Link
              to="/about-founder/"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors"
            >
              Meet the Founder <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/guides/"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] hover:border-[#EA580C] text-[#102A43] dark:text-white text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#EA580C]" /> Read 20 Travel Guides
            </Link>
          </div>
        </aside>
      </section>

      <NetworkSection compact />
    </div>
  );
}

export function ContactPage() {
  useSeo({
    title: 'Contact RajTravelBox – Support, Feedback & Tool Requests',
    description:
      'Contact RajTravelBox (rajdailytools@gmail.com) for feedback, calculation improvements, bug reports, or new travel tool suggestions.',
    canonicalPath: '/contact/',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact RajTravelBox',
        url: 'https://www.rajtravelbox.online/contact/',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.rajtravelbox.online/contact/' },
        ],
      },
    ],
  });

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Suggest a New Travel Tool');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete your full name, email address, subject, and message.');
      setValidated(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setValidated(false);
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter at least 10 characters describing your inquiry.');
      setValidated(false);
      return;
    }
    setError('');
    setValidated(true);
  };

  const mailtoHref = `mailto:${PARENT_NETWORK.email}?subject=${encodeURIComponent(
    `[RajTravelBox] ${subject}`,
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\n\n${message}`,
  )}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
        <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#102A43] dark:text-white">Contact</span>
      </nav>

      <header className="space-y-3">
        <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
          Contact &amp; Tool Requests
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          Contact RajTravelBox
        </h1>
        <p className="text-sm sm:text-base text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
          Have feedback, spotted a calculation issue, or want to suggest a new travel tool? Reach us directly by email or validate your message draft below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] dark:bg-[#231910] text-[#EA580C] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-[#102A43] dark:text-white">Direct Email</h2>
            <p className="text-sm text-[#486581] dark:text-[#B8D8EE]">
              Email RajTravelBox directly for tool inquiries, corrections, or network questions:
            </p>
            <a
              href={`mailto:${PARENT_NETWORK.email}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#0284C7] dark:text-[#67E8F9] hover:underline break-all"
            >
              {PARENT_NETWORK.email}
            </a>
          </div>

          <div className="rounded-2xl border border-[#FDBA74]/60 bg-[#FFF7ED] dark:bg-[#231910] p-4 flex items-start gap-3 text-xs text-[#7C2D12] dark:text-[#FED7AA] leading-relaxed">
            <Info className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
            <p>
              <strong>Form Backend Notice:</strong> No live server-side email service is currently configured on this static deployment. Submitting validates your details locally and provides a ready-to-send email link instead of pretending the message was sent.
            </p>
          </div>
        </div>

        <section className="md:col-span-7 rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 sm:p-8">
          {validated ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="w-10 h-10 text-[#0284C7] dark:text-[#67E8F9] mx-auto" />
              <h2 className="text-xl font-bold text-[#102A43] dark:text-white">Message Draft Ready</h2>
              <p className="text-sm text-[#486581] dark:text-[#B8D8EE] max-w-md mx-auto">
                Your fields passed validation, <strong>{fullName}</strong>. Because no email backend is connected yet, click below to open your email app addressed to <strong>{PARENT_NETWORK.email}</strong>.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" /> Send via Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setValidated(false);
                    setFullName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] text-sm font-semibold text-[#102A43] dark:text-white cursor-pointer"
                >
                  Edit / Reset Form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel htmlFor="contact-name">Full Name</FieldLabel>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className={INPUT_CLASS}
                    required
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="contact-email">Email Address</FieldLabel>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                    required
                  />
                </div>
              </div>
              <div>
                <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="How can we help?"
                  className={INPUT_CLASS}
                  required
                />
              </div>
              <div>
                <FieldLabel htmlFor="contact-msg">Message</FieldLabel>
                <textarea
                  id="contact-msg"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your feedback or requested travel utility..."
                  className={INPUT_CLASS}
                  required
                />
              </div>
              {error && (
                <p role="alert" className="text-sm font-medium text-[#C2410C] dark:text-[#FDBA74]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Prepare Email Draft
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy – RajTravelBox',
    description:
      'Honest explanation of how RajTravelBox handles browser-based processing, localStorage preferences, third-party open APIs, and advertising scripts.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <LegalWrapper title="Privacy Policy" updated="December 2026">
      <h2>1. Browser-Based Processing</h2>
      <p>
        RajTravelBox is designed so that travel calculators, packing lists, itineraries, travel notes, and expense trackers execute directly inside your web browser. We do not collect, sell, or upload your personal trip budgets or notes to a central server.
      </p>
      <h2>2. Local Browser Storage</h2>
      <p>
        Convenience features — including your Light/Dark theme preference, saved tools, recently visited tools, itinerary items, travel notes, and expense logs — use your browser’s <code>localStorage</code>. You can clear this data at any time through your browser settings.
      </p>
      <h2>3. Third-Party Open APIs</h2>
      <p>
        Tools providing live reference data make direct client-side requests to public services: Frankfurter API (European Central Bank daily currency reference rates), Open-Meteo (geocoding, weather, UV, and solar forecasts), and REST Countries (public reference metadata used inside relevant country tools).
      </p>
      <h2>4. Advertising &amp; Cookies</h2>
      <p>
        RajTravelBox displays third-party advertising networks to support free access to all {ALL_TOOLS.length} tools and guides. Those providers may use cookies or standard web technologies subject to their own privacy policies.
      </p>
      <h2>5. Contact</h2>
      <p>
        RajTravelBox is part of the RajToolBox Network, founded by Raj Singh Sengar. Privacy questions may be sent to{' '}
        <a href={`mailto:${PARENT_NETWORK.email}`} className="font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline">
          {PARENT_NETWORK.email}
        </a>
        .
      </p>
    </LegalWrapper>
  );
}

export function TermsPage() {
  useSeo({
    title: 'Terms and Conditions – RajTravelBox',
    description:
      'Terms governing the use of RajTravelBox travel calculators, live API utilities, and informational travel guides.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <LegalWrapper title="Terms and Conditions" updated="December 2026">
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing RajTravelBox (https://www.rajtravelbox.online/), part of the RajToolBox Network, you agree to use its travel calculators, utilities, and educational guides for lawful personal and trip-planning purposes.
      </p>
      <h2>2. Informational Nature of Utilities</h2>
      <p>
        All outputs — including budget totals, fuel consumption, aviation carbon footprints, currency conversions, weather forecasts, and passport validity checks — are provided on an informational basis without warranty of absolute accuracy or guaranteed prices.
      </p>
      <h2>3. External Official Links</h2>
      <p>
        RajTravelBox links to external official government immigration portals, open-data services, and sister platforms within the RajToolBox Network. We are not responsible for the availability or content of external websites.
      </p>
      <h2>4. Intellectual Property</h2>
      <p>
        Original branding, interface code, and written guides on RajTravelBox belong to RajTravelBox and founder Raj Singh Sengar unless attributed to open-source or public datasets.
      </p>
    </LegalWrapper>
  );
}

export function DisclaimerPage() {
  useSeo({
    title: 'Travel & Data Disclaimer – RajTravelBox',
    description:
      'Important disclaimer regarding travel cost estimates, live currency spreads, weather forecasts, and official visa/entry rules.',
    canonicalPath: '/disclaimer',
  });

  return (
    <LegalWrapper title="Disclaimer" updated="December 2026">
      <h2>1. Travel Cost &amp; Calculation Estimates</h2>
      <p>
        Trip budgets, hotel tax totals, fuel costs, travel insurance benchmarks, and environmental footprints are mathematical estimates derived from user inputs and published standard methodologies. Actual vendor charges may differ.
      </p>
      <h2>2. Currency Exchange Rates</h2>
      <p>
        Live rates shown via the Frankfurter API represent European Central Bank daily reference rates (mid-market). Banks, card networks, and airport exchange kiosks apply their own spreads and fees.
      </p>
      <h2>3. Weather &amp; Climate Information</h2>
      <p>
        Live weather forecasts from Open-Meteo and monthly seasonal climate norms can change rapidly. Always monitor official national meteorological warnings before hiking, flying, or coastal travel.
      </p>
      <h2>4. Visa, Passport &amp; Immigration Rules</h2>
      <p>
        RajTravelBox does not provide legal or immigration advice. Entry requirements, electronic travel authorizations (eTA, ESTA, ETA, ETIAS), and passport validity rules change without notice. Always confirm final requirements directly on the destination government’s official immigration website and with your airline prior to departure.
      </p>
    </LegalWrapper>
  );
}

function LegalWrapper({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
          RajTravelBox · Last Updated {updated}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
          {title}
        </h1>
      </header>
      <article className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 sm:p-10 space-y-4 text-sm sm:text-base text-[#334E68] dark:text-[#CBDCEB] leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#102A43] dark:[&_h2]:text-white [&_h2]:pt-3">
        {children}
      </article>
    </div>
  );
}
