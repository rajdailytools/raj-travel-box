import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { FieldLabel, INPUT_CLASS } from '../tools/ToolUiPrimitives';

export function AboutPage() {
  useSeo({
    title: 'About RajTravelBox – Mission & Founder Raj Singh Sengar',
    description:
      'Learn about RajTravelBox, an international travel tools platform founded by Raj Singh Sengar as part of the RajToolBox Network.',
    canonicalPath: '/about',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Part of RajToolBox Network</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          About RajTravelBox
        </h1>
        <p className="text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
          Explore More. Travel Smarter. RajTravelBox is an international travel technology platform built to simplify trip budgeting, currency conversions, flight math, packing preparation, weather checks, and country research in one fast workspace.
        </p>
      </header>

      <section className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-8 space-y-5 text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed">
        <h2 className="text-xl font-bold text-[#172C3A] dark:text-white">Our Mission</h2>
        <p>
          Planning an international or domestic trip often requires jumping across dozens of cluttered websites for exchange rates, luggage weight rules, time zone offsets, passport validity math, and destination forecasts. RajTravelBox brings 100 focused, genuinely functional travel utilities together under a clean, distraction-free interface.
        </p>
        <p>
          Our platform is engineered with a scalable modular architecture designed to expand systematically over time while keeping every individual utility fast, accessible on mobile, and transparent about its calculations and open data sources.
        </p>

        <h2 className="text-xl font-bold text-[#172C3A] dark:text-white pt-3">Founder &amp; Parent Network</h2>
        <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-5 space-y-2 text-sm">
          <p><strong className="text-[#172C3A] dark:text-white">Founder:</strong> Raj Singh Sengar</p>
          <p><strong className="text-[#172C3A] dark:text-white">Parent Brand:</strong> RajToolBox Network</p>
          <p><strong className="text-[#172C3A] dark:text-white">Domain:</strong> https://rajtravelbox.online</p>
          <p className="text-xs pt-1">Made with ❤️ in India by Raj Singh Sengar.</p>
        </div>

        <h2 className="text-xl font-bold text-[#172C3A] dark:text-white pt-3">Data Integrity Commitment</h2>
        <p>
          RajTravelBox never fabricates live hotel prices, flight availability, or unofficial visa rulings. Live currency figures are retrieved from the Frankfurter API (European Central Bank reference rates), destination weather and solar data are sourced from Open-Meteo, and visa utilities link directly to official government immigration authorities.
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/all-tools" className="px-5 py-3 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold">
          Explore All 100 Travel Tools
        </Link>
        <Link to="/contact" className="px-5 py-3 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] text-sm font-semibold text-[#172C3A] dark:text-white hover:border-[#14A3A8]">
          Contact RajTravelBox
        </Link>
      </div>
    </div>
  );
}

export function ContactPage() {
  useSeo({
    title: 'Contact RajTravelBox – Feedback & Tool Suggestions',
    description: 'Get in touch with RajTravelBox to report an issue, suggest a new travel tool, or share feedback.',
    canonicalPath: '/contact',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Suggest a New Travel Tool');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write at least 10 characters so we can understand your request.');
      return;
    }
    setError('');
    setSubmittedDemo(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">Contact &amp; Tool Requests</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">
          Contact RajTravelBox
        </h1>
        <p className="text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE]">
          Have a suggestion for our upcoming travel tools roadmap or spotted a calculation improvement? Use the validated form below.
        </p>
      </header>

      <div className="rounded-xl border border-[#F28C45]/40 bg-[#F28C45]/10 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#172C3A] dark:text-[#F5C96A]">
        <Info className="w-4 h-4 text-[#F28C45] shrink-0 mt-0.5" />
        <p>
          <strong>Demo Form Notice:</strong> No live email backend is currently attached to this static frontend preview. Submitting validates your fields locally in the browser and does not transmit your message over the internet.
        </p>
      </div>

      <section className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-8">
        {submittedDemo ? (
          <div className="space-y-4 text-center py-6">
            <CheckCircle2 className="w-10 h-10 text-[#14A3A8] mx-auto" />
            <h2 className="text-xl font-bold text-[#172C3A] dark:text-white">Form Validation Passed (Demo Mode)</h2>
            <p className="text-sm text-[#72828E] dark:text-[#9AB0BE] max-w-md mx-auto">
              Thank you, <strong>{name}</strong>. Your inquiry under <em>{topic}</em> passed all client-side validation checks. Because no server mail endpoint is connected in this preview, no email was transmitted.
            </p>
            <button
              type="button"
              onClick={() => { setSubmittedDemo(false); setName(''); setEmail(''); setMessage(''); }}
              className="px-5 py-2.5 rounded-xl bg-[#0B7285] text-white text-sm font-semibold cursor-pointer"
            >
              Reset Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <FieldLabel htmlFor="contact-name">Your Name</FieldLabel>
                <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={INPUT_CLASS} required />
              </div>
              <div>
                <FieldLabel htmlFor="contact-email">Email Address</FieldLabel>
                <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={INPUT_CLASS} required />
              </div>
            </div>
            <div>
              <FieldLabel htmlFor="contact-topic">Topic</FieldLabel>
              <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={INPUT_CLASS}>
                <option>Suggest a New Travel Tool</option>
                <option>Report a Calculation or Data Issue</option>
                <option>Partnership / RajToolBox Network Inquiry</option>
                <option>General Feedback</option>
              </select>
            </div>
            <div>
              <FieldLabel htmlFor="contact-msg">Message</FieldLabel>
              <textarea id="contact-msg" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share details about your feedback or requested utility..." className={INPUT_CLASS} required />
            </div>
            {error && <p className="text-sm text-[#DC742D] font-medium">{error}</p>}
            <button type="submit" className="px-6 py-3 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold transition-colors cursor-pointer">
              Validate Message (Demo)
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy – RajTravelBox',
    description: 'Honest explanation of how RajTravelBox handles browser-based processing, localStorage preferences, and third-party open APIs.',
    canonicalPath: '/privacy-policy',
  });

  return (
    <LegalWrapper title="Privacy Policy" updated="November 2026">
      <h2>1. Browser-Based Processing</h2>
      <p>
        RajTravelBox is designed so that travel calculators, packing lists, itineraries, travel notes, and document expiry reminders execute directly inside your web browser. We do not collect, sell, or upload your personal trip budgets or notes to a central server.
      </p>
      <h2>2. Local Browser Storage</h2>
      <p>
        Certain convenience features — including your Light/Dark theme preference, recently visited tools, saved itinerary items, travel notes, and document reminders — use your browser’s <code>localStorage</code>. You can clear this data at any time through your browser settings.
      </p>
      <h2>3. Third-Party Open APIs</h2>
      <p>
        Tools that provide live reference data make direct client-side requests to public open services: Frankfurter API (European Central Bank currency rates), Open-Meteo (city geocoding, weather, UV, and sunrise/sunset forecasts), and REST Countries (public country directory data). Only the currency code or destination search term required to answer your query is transmitted to those providers, subject to their respective privacy policies.
      </p>
      <h2>4. Cookies &amp; Analytics</h2>
      <p>
        RajTravelBox does not require login cookies to use any of its 100 tools. If optional privacy-respecting analytics are enabled on production deployments, they are strictly used to understand aggregate tool popularity and improve platform performance.
      </p>
      <h2>5. Contact</h2>
      <p>
        RajTravelBox is operated under the RajToolBox Network, founded by Raj Singh Sengar. Questions regarding privacy can be directed via our Contact page.
      </p>
    </LegalWrapper>
  );
}

export function TermsPage() {
  useSeo({
    title: 'Terms and Conditions – RajTravelBox',
    description: 'Terms governing the use of RajTravelBox travel calculators, live API utilities, and informational travel guides.',
    canonicalPath: '/terms-and-conditions',
  });

  return (
    <LegalWrapper title="Terms and Conditions" updated="November 2026">
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing RajTravelBox (https://rajtravelbox.online), part of the RajToolBox Network, you agree to use its travel calculators, utilities, and reference guides strictly for lawful personal and trip-planning purposes.
      </p>
      <h2>2. Informational Nature of Utilities</h2>
      <p>
        All outputs — including budget totals, fuel consumption, aviation carbon footprints, currency conversions, weather forecasts, and passport validity checks — are provided on an “as-is” informational basis without warranty of absolute accuracy.
      </p>
      <h2>3. External Official Links</h2>
      <p>
        RajTravelBox links to external official government immigration portals and open-data services for convenience. We are not responsible for the availability or content of external websites.
      </p>
      <h2>4. Intellectual Property</h2>
      <p>
        All original brand design, SVG logos, interface code, and written guides on RajTravelBox belong to RajTravelBox and founder Raj Singh Sengar unless attributed to open-source or public datasets.
      </p>
    </LegalWrapper>
  );
}

export function DisclaimerPage() {
  useSeo({
    title: 'Travel & Data Disclaimer – RajTravelBox',
    description: 'Important disclaimer regarding travel cost estimates, live currency spreads, weather forecasts, and official visa/entry rules.',
    canonicalPath: '/disclaimer',
  });

  return (
    <LegalWrapper title="Disclaimer" updated="November 2026">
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

function LegalWrapper({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold text-[#0B7285] dark:text-[#29C2C6]">RajTravelBox · Last Updated {updated}</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172C3A] dark:text-white">{title}</h1>
      </header>
      <article className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-6 sm:p-10 space-y-4 text-sm sm:text-base text-[#72828E] dark:text-[#9AB0BE] leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#172C3A] dark:[&_h2]:text-white [&_h2]:pt-3">
        {children}
      </article>
    </div>
  );
}
