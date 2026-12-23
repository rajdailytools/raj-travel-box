import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'rtb-preferred-country';
const EVENT_NAME = 'rtb-country-changed';

export function usePreferredCountry() {
  const [preferredCountrySlug, setPreferredCountrySlug] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const sync = () => {
      try {
        setPreferredCountrySlug(localStorage.getItem(STORAGE_KEY));
      } catch {
        // Ignore storage error
      }
    };
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const rememberCountry = useCallback((slug: string | null) => {
    setPreferredCountrySlug(slug);
    try {
      if (slug) {
        localStorage.setItem(STORAGE_KEY, slug);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore storage error
    }
  }, []);

  return { preferredCountrySlug, rememberCountry };
}
