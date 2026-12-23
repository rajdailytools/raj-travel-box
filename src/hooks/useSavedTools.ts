import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'rtb-saved-tools';
const EVENT_NAME = 'rtb-saved-tools-changed';

function readSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useSavedTools() {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => readSaved());

  useEffect(() => {
    const sync = () => setSavedSlugs(readSaved());
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const persist = useCallback((next: string[]) => {
    setSavedSlugs(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const toggleSaved = useCallback(
    (slug: string) => {
      const current = readSaved();
      const exists = current.includes(slug);
      const next = exists ? current.filter((s) => s !== slug) : [slug, ...current];
      persist(next);
    },
    [persist]
  );

  const removeSaved = useCallback(
    (slug: string) => {
      const current = readSaved();
      persist(current.filter((s) => s !== slug));
    },
    [persist]
  );

  const clearAllSaved = useCallback(() => {
    persist([]);
  }, [persist]);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  return {
    savedSlugs,
    savedCount: savedSlugs.length,
    isSaved,
    toggleSaved,
    removeSaved,
    clearAllSaved,
  };
}
