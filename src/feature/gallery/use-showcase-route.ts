import { useEffect, useSyncExternalStore } from 'react';
import { log } from '../../shared/lib/logger';
import type { Showcase } from './showcase';
import { findShowcase, SHOWCASES } from './showcase-registry';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function readHashSlug(): string {
  return decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
}

export function showcaseHref(slug: string): string {
  return `#/${slug}`;
}

/** The showcase named by the URL hash (`#/button`); an empty or unknown hash falls back to the first entry. */
export function useShowcaseRoute(): Showcase {
  const slug = useSyncExternalStore(subscribeToHash, readHashSlug);
  const showcase = findShowcase(slug);

  useEffect(() => {
    if (slug && !showcase) log('warn', 'Gallery', 'Unknown showcase, showing the first one', { slug });
  }, [slug, showcase]);

  return showcase ?? SHOWCASES[0];
}
