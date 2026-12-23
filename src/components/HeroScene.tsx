import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGES } from '../data/destinationsAndGuides';

const PLANNER_LINKS = [
  { label: 'Trip Cost Calculator', to: '/tools/trip-cost-calculator' },
  { label: 'Distance Calculator', to: '/tools/distance-between-cities' },
  { label: 'Currency Converter', to: '/tools/currency-converter' },
  { label: 'Itinerary Planner', to: '/tools/itinerary-planner' },
  { label: 'Packing Checklist', to: '/tools/packing-list-generator' },
];

export function HeroScene() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#06B6D4] text-white border-b-4 border-[#67E8F9]/60">
      {/* Soft tropical backdrop photograph blended under sky-blue gradient */}
      <img
        src={HERO_IMAGES.coastline.src}
        alt="Tropical coastal travel destination under bright sky"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-28 mix-blend-luminosity pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0369A1]/92 via-[#0284C7]/78 to-[#06B6D4]/70"
      />
      {/* Subtle sun glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#67E8F9]/30 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 z-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#A3E635] text-[#102A43] text-[11px] font-extrabold tracking-wide shadow-sm">
              ALL-IN-ONE
            </span>

            <h1 className="text-[34px] sm:text-[44px] lg:text-[50px] font-extrabold tracking-tight leading-[1.05] drop-shadow-sm">
              <span className="text-white block">Smart Travel</span>
              <span className="text-[#BEF264] block">Tools Platform</span>
            </h1>

            <p className="text-sm sm:text-base text-[#E0F2FE] leading-relaxed max-w-md font-medium">
              Plan, calculate and manage your travel with useful travel tools, calculators, planners and more – all in one place.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/all-tools"
                className="btn-lime-3d inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold transition-all whitespace-nowrap"
              >
                Explore Travel Tools
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/18 hover:bg-white/28 border border-white/55 text-white text-sm font-bold backdrop-blur-xs transition-all whitespace-nowrap"
              >
                Browse All Categories
              </Link>
            </div>
          </div>

          {/* Right 3D Animated Travel Scene + Pinned Travel Planner Notepad */}
          <div className="lg:col-span-7 relative min-h-[250px] sm:min-h-[300px] lg:min-h-[320px] flex items-center justify-between gap-4">
            {/* Layered 3D SVG Travel Illustration */}
            <div className="relative flex-1 h-[240px] sm:h-[290px] lg:h-[310px] select-none">
              <svg
                viewBox="0 0 540 330"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="3D travel illustrations featuring an airplane, blue suitcase, sunhat, passport, camera, boarding pass, globe and world landmarks"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <linearGradient id="suit-grad" x1="170" y1="90" x2="295" y2="280" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#67E8F9" />
                    <stop offset="48%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#0369A1" />
                  </linearGradient>
                  <linearGradient id="hat-grad" x1="230" y1="75" x2="340" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                  <linearGradient id="pass-grad" x1="270" y1="160" x2="345" y2="285" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#166534" />
                    <stop offset="100%" stopColor="#052E16" />
                  </linearGradient>
                  <linearGradient id="plane-grad" x1="60" y1="40" x2="210" y2="110" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#BAE6FD" />
                  </linearGradient>
                  <linearGradient id="ticket-grad" x1="305" y1="220" x2="430" y2="285" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E0F2FE" />
                  </linearGradient>
                </defs>

                {/* Landmark silhouettes softly in background */}
                <g opacity="0.32" fill="#E0F2FE">
                  {/* Eiffel Tower */}
                  <path d="M98 242L108 170L111 118H115L118 170L128 242H118L113 205L108 242H98Z" />
                  <rect x="103" y="182" width="20" height="4" rx="1" />
                  <rect x="107" y="150" width="12" height="3" rx="1" />
                  {/* Colosseum */}
                  <path d="M135 242V198C135 194 140 192 146 192H186C191 192 195 196 195 202V242H135Z" />
                  <rect x="142" y="202" width="6" height="10" rx="3" fill="#0284C7" />
                  <rect x="153" y="202" width="6" height="10" rx="3" fill="#0284C7" />
                  <rect x="164" y="202" width="6" height="10" rx="3" fill="#0284C7" />
                  <rect x="175" y="202" width="6" height="10" rx="3" fill="#0284C7" />
                  {/* Big Ben */}
                  <rect x="378" y="112" width="32" height="130" rx="2" />
                  <polygon points="394,76 378,112 410,112" />
                  <circle cx="394" cy="136" r="10" fill="#0284C7" />
                </g>

                {/* Dotted Flight Arc */}
                <path
                  d="M25 135C85 95 145 78 215 62"
                  stroke="#D9F99D"
                  strokeWidth="3"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  opacity="0.85"
                />

                {/* Flying 3D Airplane */}
                <g className="animate-plane-drift">
                  <ellipse cx="145" cy="96" rx="52" ry="6" fill="rgba(3,69,121,0.18)" />
                  <path d="M90 88L206 38C214 34 221 41 215 48L108 100C96 105 84 95 90 88Z" fill="url(#plane-grad)" />
                  <path d="M135 71L102 45L114 40L156 62L135 71Z" fill="#0284C7" />
                  <path d="M148 80L190 95L176 102L130 89L148 80Z" fill="#38BDF8" />
                  <path d="M96 86L80 65L90 61L112 80L96 86Z" fill="#A3E635" />
                  <circle cx="152" cy="70" r="2.2" fill="#0369A1" />
                  <circle cx="163" cy="65" r="2.2" fill="#0369A1" />
                  <circle cx="174" cy="60" r="2.2" fill="#0369A1" />
                  <circle cx="185" cy="55" r="2.2" fill="#0369A1" />
                </g>

                {/* Globe resting subtly behind suitcase */}
                <g transform="translate(310, 128)" className="animate-float-reverse">
                  <circle cx="0" cy="0" r="34" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" />
                  <path d="M-18 -14C-8 -18 4 -12 8 -2C12 8 24 6 28 -4" stroke="#A3E635" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
                  <ellipse cx="0" cy="0" rx="14" ry="33" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                  <line x1="-33" y1="0" x2="33" y2="0" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                </g>

                {/* Ground Shadow */}
                <ellipse cx="262" cy="288" rx="165" ry="20" fill="rgba(7,25,41,0.28)" />

                {/* 3D Blue Hard-Shell Suitcase */}
                <g className="animate-float-slow">
                  {/* Telescopic handle */}
                  <rect x="218" y="64" width="8" height="48" rx="4" fill="#0F172A" />
                  <rect x="264" y="64" width="8" height="48" rx="4" fill="#0F172A" />
                  <rect x="212" y="56" width="66" height="14" rx="7" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
                  {/* Wheels */}
                  <circle cx="195" cy="280" r="10" fill="#0F172A" />
                  <circle cx="290" cy="280" r="10" fill="#0F172A" />
                  {/* Suitcase body */}
                  <rect x="172" y="102" width="142" height="176" rx="24" fill="url(#suit-grad)" stroke="#E0F2FE" strokeWidth="3" />
                  {/* Gloss ribs */}
                  <rect x="195" y="122" width="12" height="136" rx="6" fill="rgba(255,255,255,0.34)" />
                  <rect x="223" y="122" width="12" height="136" rx="6" fill="rgba(255,255,255,0.24)" />
                  <rect x="251" y="122" width="12" height="136" rx="6" fill="rgba(255,255,255,0.18)" />
                  <rect x="279" y="122" width="12" height="136" rx="6" fill="rgba(3,69,121,0.18)" />
                  {/* Lime Travel Sticker */}
                  <circle cx="218" cy="166" r="15" fill="#A3E635" stroke="#FFFFFF" strokeWidth="2" />
                  <path d="M212 166L217 171L225 161" stroke="#102A43" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Straw Sun Hat tilted on suitcase corner */}
                  <g transform="translate(292, 118) rotate(14)">
                    <ellipse cx="0" cy="12" rx="62" ry="18" fill="url(#hat-grad)" stroke="#FEF3C7" strokeWidth="2" />
                    <path d="M-36 10C-36 -26 36 -26 36 10Z" fill="url(#hat-grad)" />
                    <rect x="-36" y="0" width="72" height="9" rx="4" fill="#0369A1" />
                  </g>
                </g>

                {/* Passport Booklet */}
                <g transform="translate(262, 168) rotate(-4)" className="animate-float-reverse">
                  <rect x="0" y="0" width="76" height="106" rx="9" fill="url(#pass-grad)" stroke="#A3E635" strokeWidth="2.5" />
                  <text x="38" y="25" textAnchor="middle" fill="#BEF264" fontSize="9.5" fontWeight="800" letterSpacing="1">
                    PASSPORT
                  </text>
                  <circle cx="38" cy="57" r="18" stroke="#BEF264" strokeWidth="2" fill="none" />
                  <ellipse cx="38" cy="57" rx="8" ry="18" stroke="#BEF264" strokeWidth="1.5" fill="none" />
                  <line x1="20" y1="57" x2="56" y2="57" stroke="#BEF264" strokeWidth="1.5" />
                  <rect x="26" y="84" width="24" height="5" rx="2.5" fill="#BEF264" />
                </g>

                {/* Classic Travel Camera */}
                <g transform="translate(118, 206)" className="animate-float-reverse">
                  <rect x="0" y="14" width="110" height="72" rx="14" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2.5" />
                  <rect x="34" y="4" width="38" height="14" rx="5" fill="#334155" />
                  <rect x="14" y="8" width="14" height="7" rx="3" fill="#A3E635" />
                  <circle cx="58" cy="50" r="28" fill="#0F172A" stroke="#94A3B8" strokeWidth="4" />
                  <circle cx="58" cy="50" r="19" fill="#0369A1" stroke="#67E8F9" strokeWidth="2.5" />
                  <circle cx="58" cy="50" r="10" fill="#071929" />
                  <circle cx="52" cy="44" r="4" fill="rgba(255,255,255,0.6)" />
                </g>

                {/* Boarding Pass Ticket */}
                <g transform="translate(316, 224) rotate(-8)" className="animate-float-slow">
                  <rect x="0" y="0" width="136" height="62" rx="10" fill="url(#ticket-grad)" stroke="#0284C7" strokeWidth="2.5" />
                  <rect x="0" y="0" width="136" height="16" rx="8" fill="#0284C7" />
                  <rect x="12" y="26" width="52" height="5" rx="2.5" fill="#94A3B8" />
                  <rect x="12" y="37" width="38" height="5" rx="2.5" fill="#CBD5E1" />
                  <rect x="12" y="48" width="44" height="4" rx="2" fill="#06B6D4" />
                  <line x1="82" y1="20" x2="82" y2="56" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.5" />
                  <path d="M98 44L118 32L122 34L109 47L112 52L108 53L103 48L98 51L96 49L100 45L98 44Z" fill="#0284C7" />
                </g>
              </svg>
            </div>

            {/* Pinned Travel Planner Card (Clickable real links!) */}
            <div className="hidden sm:block w-[212px] xl:w-[228px] shrink-0 rotate-[2deg] hover:rotate-0 transition-transform duration-300 z-10">
              <div className="relative rounded-2xl bg-white text-[#102A43] border-2 border-[#BAE6FD] shadow-[0_18px_36px_-10px_rgba(3,69,121,0.48)] p-4">
                {/* Green Pushpin */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-[#BEF264] to-[#65A30D] border-2 border-white shadow-md"
                />
                <div className="text-center font-extrabold text-sm text-[#0369A1] border-b border-[#BAE6FD] pb-2 mb-2.5 pt-1">
                  Travel Planner
                </div>
                <ul className="space-y-1.5">
                  {PLANNER_LINKS.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="flex items-center gap-2 text-xs font-bold text-[#102A43] hover:text-[#0284C7] transition-colors py-0.5"
                      >
                        <span className="w-4 h-4 rounded-md bg-[#84CC16] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span className="truncate">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/all-tools"
                  className="mt-2.5 pt-2 border-t border-[#E0F2FE] flex items-center justify-center gap-1 text-[11px] font-extrabold text-[#0284C7] hover:underline"
                >
                  And 100+ More Tools →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
