import { NAV_ITEM_CLASS } from '../../shared/ui/control-class';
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

/** Showcase index grouped by category. */
export function GallerySidebar({ currentSlug, onNavigate }: GallerySidebarProps) {
  const scrollbar = useScrollbar();

  return (
    <div className="flex h-full flex-col py-5">
      <nav {...scrollbar} aria-label="Gallery index" className="scrollbar-subtle min-h-0 flex-1 space-y-4 overflow-y-auto px-3">
        {SHOWCASE_CATEGORY_ORDER.map(category => {
          const entries = SHOWCASES.filter(showcase => showcase.category === category);
          if (entries.length === 0) return null;
          return (
            <section key={category} className="space-y-0.5 border-t border-line pt-4 first:border-t-0 first:pt-0">
              {/* Sticky within its own section, so the next section's heading pushes it out. */}
              <h2 className={`sticky top-0 z-10 flex h-7 items-center bg-canvas justify-between px-3 ${TEXT_ROLE.navGroupTitle}`}>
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
      </nav>
    </div>
  );
}
