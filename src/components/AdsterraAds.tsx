import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(query);
    const handleChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => mql.removeEventListener('change', handleChange);
    }
    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, [query]);

  return matches;
}

const BANNER_160X600_SRCDOC = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>html,body{margin:0;padding:0;width:160px;height:600px;overflow:hidden;background:transparent;}</style>
</head>
<body>
<script>
  atOptions = {
    'key' : '1d2a4988d4dee45621babdc702bf91ec',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script><script data-cfasync="false" src="https://bicea.org/22/1d2a4988d4dee45621babdc702bf91ec"></script>
</body>
</html>`;

const BANNER_300X250_SRCDOC = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>html,body{margin:0;padding:0;width:300px;height:250px;overflow:hidden;background:transparent;}</style>
</head>
<body>
<script>
  atOptions = {
    'key' : 'fd900b1f634d6eea8f9fffb92f99b586',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script><script data-cfasync="false" src="https://bicea.org/22/fd900b1f634d6eea8f9fffb92f99b586"></script>
</body>
</html>`;

const BANNER_320X50_SRCDOC = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>html,body{margin:0;padding:0;width:320px;height:50px;overflow:hidden;background:transparent;}</style>
</head>
<body>
<script>
  atOptions = {
    'key' : 'b23ac58b9a89a13d56a492f8706752aa',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script><script data-cfasync="false" src="https://bicea.org/22/b23ac58b9a89a13d56a492f8706752aa"></script>
</body>
</html>`;

const NATIVE_BANNER_SCRIPT_SRC = 'https://bicea.org/21/ce6fd962758e300233cab4eafe6b2469';
const NATIVE_BANNER_CONTAINER_ID = 'container-ce6fd962758e300233cab4eafe6b2469';
export const ADSTERRA_SMARTLINK_URL = 'https://arwf.org/4/2af64d63434fce0313d4260b91a125a1';

/**
 * 1. Adsterra 160x600 Desktop Sidebar Banner
 * Mounted strictly on desktop viewports (>= 1280px) inside an isolated iframe
 * so atOptions never collides with other banner units on the same page.
 */
export function AdsterraSidebar160x600({ className = '' }: { className?: string }) {
  const isDesktop = useMediaQuery('(min-width: 1280px)');

  if (!isDesktop) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`hidden xl:flex flex-col items-center shrink-0 w-[160px] ${className}`}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-[#72828E] dark:text-[#8EA5B4] mb-1.5">
        Advertisement
      </span>
      <div className="w-[160px] h-[600px] overflow-hidden rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white/60 dark:bg-[#132B39]/60">
        <iframe
          title="Adsterra 160x600 Sidebar Advertisement"
          width={160}
          height={600}
          srcDoc={BANNER_160X600_SRCDOC}
          scrolling="no"
          frameBorder={0}
          className="block w-[160px] h-[600px] border-0 overflow-hidden"
        />
      </div>
    </aside>
  );
}

/**
 * 2. Adsterra 300x250 Content Banner
 * Preserves exact 300x250 dimensions in an isolated iframe with clean vertical spacing.
 */
export function AdsterraBanner300x250({ className = '' }: { className?: string }) {
  return (
    <div
      aria-label="Advertisement"
      className={`w-full max-w-full overflow-x-hidden flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-[#72828E] dark:text-[#8EA5B4] mb-1.5">
        Advertisement
      </span>
      <div className="w-[300px] h-[250px] max-w-full overflow-hidden rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white/60 dark:bg-[#132B39]/60">
        <iframe
          title="Adsterra 300x250 Advertisement"
          width={300}
          height={250}
          srcDoc={BANNER_300X250_SRCDOC}
          scrolling="no"
          frameBorder={0}
          className="block w-[300px] h-[250px] border-0 overflow-hidden"
        />
      </div>
    </div>
  );
}

/**
 * 3. Adsterra 320x50 Mobile Banner
 * Mounted strictly on mobile viewports (< 768px), preserving exact 320x50 dimensions
 * while preventing horizontal page overflow.
 */
export function AdsterraMobileBanner320x50({ className = '' }: { className?: string }) {
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (!isMobile) {
    return null;
  }

  return (
    <div
      aria-label="Mobile Advertisement"
      className={`md:hidden w-full max-w-full overflow-x-hidden flex flex-col items-center justify-center px-2 ${className}`}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-[#72828E] dark:text-[#8EA5B4] mb-1">
        Advertisement
      </span>
      <div className="w-[320px] max-w-full h-[50px] overflow-hidden rounded-lg border border-[#E3EDF1] dark:border-[#1E3E50] bg-white/60 dark:bg-[#132B39]/60 flex items-center justify-center">
        <iframe
          title="Adsterra 320x50 Mobile Advertisement"
          width={320}
          height={50}
          srcDoc={BANNER_320X50_SRCDOC}
          scrolling="no"
          frameBorder={0}
          className="block w-[320px] h-[50px] border-0 overflow-hidden shrink-0"
        />
      </div>
    </div>
  );
}

/**
 * 4. Adsterra Native Banner
 * Preserves the exact container ID (container-ce6fd962758e300233cab4eafe6b2469)
 * and loads the exact async high-priority script once for the mounted container.
 */
export function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Remove any stale duplicate script instance from previous SPA routes before appending cleanly
    const existing = document.querySelectorAll(`script[src="${NATIVE_BANNER_SCRIPT_SRC}"]`);
    existing.forEach((node) => node.parentNode?.removeChild(node));

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_BANNER_SCRIPT_SRC;
    host.insertBefore(script, host.firstChild);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <section
      aria-label="Sponsored Travel Content"
      className={`w-full max-w-full overflow-x-hidden ${className}`}
    >
      <div className="rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white/70 dark:bg-[#132B39]/70 p-4 sm:p-6">
        <div className="text-[10px] font-medium uppercase tracking-wider text-[#72828E] dark:text-[#8EA5B4] mb-3">
          Sponsored Recommendations
        </div>
        <div ref={hostRef} className="w-full min-h-[100px]">
          <div id={NATIVE_BANNER_CONTAINER_ID} />
        </div>
      </div>
    </section>
  );
}

/**
 * 6. Adsterra Smartlink
 * Clearly labeled, optional sponsored partner link. Never triggers automatic redirects.
 */
export function AdsterraSmartlink({ className = '' }: { className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      <div className="space-y-0.5 min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F28C45]">
          Sponsored Partner Link · Optional
        </div>
        <p className="text-sm text-[#172C3A] dark:text-[#DCE8F0]">
          Explore curated partner travel deals and seasonal offers via our external sponsor link.
        </p>
      </div>
      <a
        href={ADSTERRA_SMARTLINK_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#0B7285]/30 dark:border-[#29C2C6]/35 bg-[#0B7285]/8 dark:bg-[#14A3A8]/15 hover:bg-[#0B7285] hover:text-white text-[#0B7285] dark:text-[#5EEAD4] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
      >
        Visit Sponsored Offer
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
