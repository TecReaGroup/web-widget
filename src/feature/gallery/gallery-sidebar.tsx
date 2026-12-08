import { useState } from 'react';
import { NAV_ITEM_CLASS, SEARCH_FIELD_CLASS } from '../../shared/ui/control-class';
import { Icon } from '../../shared/ui/icon';
import { TEXT_ROLE } from '../../shared/ui/text-class';
import { useScrollbar } from '../../shared/ui/use-scrollbar';
import { SHOWCASE_CATEGORY_LABEL, SHOWCASE_CATEGORY_ORDER } from './showcase';
import { SHOWCASES } from './showcase-registry';
import { showcaseHref } from './use-showcase-route';

interface GallerySidebarProps {
  currentSlug: string;
  /** Called after a link is followed, e.g. to close the mobile drawer. */
  onNavigate: () => void;
}

/** Showcase index grouped by category, with a name filter on top. */
export function GallerySidebar({ currentSlug, onNavigate }: GallerySidebarProps) {
  const [filter, setFilter] = useState('');
  const scrollbar = useScrollbar();
  const normalizedFilter = filter.trim().toLowerCase();
  const matchingShowcases = SHOWCASES.filter(showcase => showcase.name.toLowerCase().includes(normalizedFilter));

  return (
    <div className="flex h-full flex-col gap-4 py-5">
      <div className="relative px-3">
        <Icon name="search" className="pointer-events-none absolute top-1/2 left-6 size-3.5 -translate-y-1/2 text-fg-subtle" />
        <input
          type="search"
          value={filter}
          aria-label="Filter"
          placeholder="Filter"
          onChange={event => setFilter(event.target.value)}
          className={`${SEARCH_FIELD_CLASS} h-9 pl-9 text-xs`}
        />
      </div>
      <nav {...scrollbar} aria-label="Gallery index" className="scrollbar-subtle min-h-0 flex-1 space-y-4 overflow-y-auto px-3">
        {SHOWCASE_CATEGORY_ORDER.map(category => {
          const entries = matchingShowcases.filter(showcase => showcase.category === category);
          if (entries.length === 0) return null;
          return (
            <section key={category} className="space-y-0.5 border-t border-line pt-4 first:border-t-0 first:pt-0">
              <h2 className={`flex h-7 items-center justify-between px-3 ${TEXT_ROLE.navGroupTitle}`}>
                {SHOWCASE_CATEGORY_LABEL[category]}
                <span className="rounded-full bg-hover px-1.5 text-caption tracking-normal text-fg-subtle tabular-nums">{entries.length}</span>
              </h2>
              {entries.map(showcase => (
                <a
                  key={showcase.slug}
                  href={showcaseHref(showcase.slug)}
                  aria-current={showcase.slug === currentSlug ? 'page' : undefined}
                  onClick={onNavigate}
                  className={NAV_ITEM_CLASS}
                >
                  {showcase.name}
                </a>
              ))}
            </section>
          );
        })}
        {matchingShowcases.length === 0 && <p className={`px-3 ${TEXT_ROLE.meta}`}>No matching entries</p>}
      </nav>
    </div>
  );
}
