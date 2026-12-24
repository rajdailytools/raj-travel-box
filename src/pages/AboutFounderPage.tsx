import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  Code2,
  ExternalLink,
  GraduationCap,
  Layers,
  Mail,
  User,
} from 'lucide-react';
import { NetworkSection } from '../components/NetworkSection';
import { PARENT_NETWORK } from '../data/networkSites';
import { ALL_TOOLS } from '../data/toolsRegistry';
import { useSeo } from '../hooks/useSeo';

const FOUNDER_PHOTO_SRC = '/assets/aistudio/1798105788942_f4e31304.jpg';

export function AboutFounderPage() {
  const [imgError, setImgError] = useState(false);

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://www.rajtoolbox.com/#organization',
          name: 'RajToolBox Network',
          url: 'https://www.rajtoolbox.com/',
          founder: { '@id': 'https://www.rajtravelbox.online/about-founder/#person' },
          email: 'rajdailytools@gmail.com',
        },
        {
          '@type': 'WebSite',
          '@id': 'https://www.rajtravelbox.online/#website',
          name: 'RajTravelBox',
          url: 'https://www.rajtravelbox.online/',
          publisher: { '@id': 'https://www.rajtoolbox.com/#organization' },
        },
        {
          '@type': 'Person',
          '@id': 'https://www.rajtravelbox.online/about-founder/#person',
          name: 'Raj Singh Sengar',
          jobTitle: 'Founder of RajToolBox Network',
          description:
            'Raj Singh Sengar (B.Sc. Physics) is the founder of RajToolBox Network, a digital platform network focused on useful online tools, web technologies, and technology innovation.',
          email: 'mailto:rajdailytools@gmail.com',
          worksFor: { '@id': 'https://www.rajtoolbox.com/#organization' },
          knowsAbout: [
            'Website Development',
            'Web Technologies',
            'Digital Platform Development',
            'Technology Innovation',
          ],
          sameAs: [
            'https://www.rajtoolbox.com/',
            'https://www.rajtravelbox.online/',
          ],
        },
        {
          '@type': 'ProfilePage',
          '@id': 'https://www.rajtravelbox.online/about-founder/#profilepage',
          url: 'https://www.rajtravelbox.online/about-founder/',
          name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
          mainEntity: { '@id': 'https://www.rajtravelbox.online/about-founder/#person' },
          isPartOf: { '@id': 'https://www.rajtravelbox.online/#website' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.rajtravelbox.online/' },
            { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.rajtravelbox.online/about/' },
            { '@type': 'ListItem', position: 3, name: 'About Founder', item: 'https://www.rajtravelbox.online/about-founder/' },
          ],
        },
      ],
    }),
    [],
  );

  useSeo({
    title: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
    description:
      'Meet Raj Singh Sengar, founder of RajToolBox Network, a digital platform network focused on useful online tools, technology and innovation.',
    canonicalPath: '/about-founder/',
    ogType: 'profile',
    ogImage: `https://www.rajtravelbox.online${FOUNDER_PHOTO_SRC}`,
    structuredData,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#486581] dark:text-[#9FC5E0]">
        <Link to="/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/about/" className="hover:text-[#0284C7] dark:hover:text-[#67E8F9]">About</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#102A43] dark:text-white">About Founder</span>
      </nav>

      {/* Hero Founder Profile Card */}
      <section className="rounded-3xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Exact Uploaded Real Photograph Frame */}
          <div className="md:col-span-4 lg:col-span-4 bg-gradient-to-b from-[#0369A1] via-[#0284C7] to-[#0C4A6E] p-6 sm:p-8 flex items-center justify-center">
            <div className="w-full max-w-[260px] aspect-[3/4] rounded-2xl overflow-hidden border-4 border-white/90 shadow-xl bg-[#0F2940]">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-white/90 p-4 text-center gap-2">
                  <User className="w-12 h-12" />
                  <span className="text-sm font-bold">Raj Singh Sengar</span>
                  <span className="text-xs text-[#BAE6FD]">Founder of RajToolBox Network</span>
                </div>
              ) : (
                <img
                  src={FOUNDER_PHOTO_SRC}
                  alt="Raj Singh Sengar – Founder of RajToolBox Network"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              )}
            </div>
          </div>

          {/* Truthful Founder Biography */}
          <div className="md:col-span-8 lg:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#EA580C] dark:text-[#FDBA74]">
                Founder Profile · RajToolBox Network
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
                Raj Singh Sengar
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#0284C7] dark:text-[#67E8F9]">
                Founder of RajToolBox Network · B.Sc. Physics
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#334E68] dark:text-[#CBDCEB] leading-relaxed max-w-[68ch]">
              <p>
                Raj Singh Sengar is the founder of{' '}
                <a
                  href={PARENT_NETWORK.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0284C7] dark:text-[#67E8F9] hover:underline"
                >
                  RajToolBox Network
                </a>
                . He holds a B.Sc. Physics qualification and focuses on website development, web technologies, digital platform development, and technology innovation.
              </p>
              <p>
                Through RajToolBox Network, he is building a connected ecosystem of 26 specialized online tool platforms designed to help users solve practical everyday problems cleanly and reliably. RajTravelBox is the travel-planning platform within this broader network — built to make trip budgeting, travel calculations, itinerary planning, and educational travel research easier to use in one place.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={PARENT_NETWORK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors"
              >
                Visit RajToolBox Network <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PARENT_NETWORK.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-[#F0FAFF] dark:bg-[#071929] hover:border-[#EA580C] text-[#102A43] dark:text-white text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 text-[#EA580C]" /> {PARENT_NETWORK.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Profile Facts */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9] flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#102A43] dark:text-white">Academic Qualification</h2>
          <p className="text-sm text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
            B.Sc. Physics — building analytical, structured calculation utilities grounded in clear formulas and practical usability.
          </p>
        </div>

        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] dark:bg-[#231910] text-[#EA580C] dark:text-[#FDBA74] flex items-center justify-center">
            <Code2 className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#102A43] dark:text-white">Core Focus Areas</h2>
          <p className="text-sm text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
            Website development, modern web technologies, digital platform development, and technology innovation.
          </p>
        </div>

        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] p-6 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] dark:bg-[#123A58] text-[#0369A1] dark:text-[#67E8F9] flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <h2 className="text-base font-bold text-[#102A43] dark:text-white">Vision for RajTravelBox</h2>
          <p className="text-sm text-[#486581] dark:text-[#B8D8EE] leading-relaxed">
            Offering {ALL_TOOLS.length} accessible travel tools, transparent calculators, and 20 educational guides to help travelers plan better and travel smarter.
          </p>
        </div>
      </section>

      {/* Explore All 26 Network Websites */}
      <NetworkSection compact />

      <div className="flex flex-wrap gap-3">
        <Link
          to="/about/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors"
        >
          About RajTravelBox <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/contact/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#BAE6FD] dark:border-[#1B4263] bg-white dark:bg-[#0F2940] hover:border-[#EA580C] text-[#102A43] dark:text-white text-sm font-semibold transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
