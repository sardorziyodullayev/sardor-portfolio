import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [query]);

  return matches;
}

// Convenience breakpoints — matches Tailwind/standard scale
export const breakpoints = {
  sm:  '(max-width: 639px)',
  md:  '(max-width: 767px)',
  lg:  '(max-width: 1023px)',
  xl:  '(max-width: 1279px)',
} as const;
