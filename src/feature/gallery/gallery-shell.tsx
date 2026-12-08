import { useState } from 'react';
import { ThemeSwitch } from '../theme/theme-switch';
import { Brand } from '../../shared/ui/brand';
import { IconButton } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icon';
import { TEXT_ROLE } from '../../shared/ui/text-class';
import { useScrollbar } from '../../shared/ui/use-scrollbar';
import { GallerySidebar } from './gallery-sidebar';
import { SHOWCASES } from './showcase-registry';
import { ShowcaseView } from './showcase-view';
import { showcaseHref, useShowcaseRoute } from './use-showcase-route';

/**
 * Gallery layout: index on the left, the selected showcase on the right.
 * Below `md` the index becomes a drawer opened from the top bar.
 */
export function GalleryShell() {
  const showcase = useShowcaseRoute();
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const scrollbar = useScrollbar();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-canvas text-fg">
      <header className="relative z-40 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-canvas px-4">
        <IconButton label="Index" size="lg" aria-expanded={isIndexOpen} onClick={() => setIsIndexOpen(!isIndexOpen)} className="-ml-2 md:hidden">
          <Icon name={isIndexOpen ? 'close' : 'menu'} />
        </IconButton>
        <a href={showcaseHref(SHOWCASES[0].slug)} className="rounded-control">
          <Brand productName=" UI" />
        </a>
        <span className={`hidden sm:inline ${TEXT_ROLE.meta}`}>{SHOWCASES.length} entries</span>
        <div className="ml-auto">
          <ThemeSwitch />
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        {isIndexOpen && (
          <div aria-hidden className="absolute inset-0 z-20 animate-fade-in bg-overlay md:hidden" onClick={() => setIsIndexOpen(false)} />
        )}
        <aside
          className={`absolute inset-y-0 left-0 z-30 w-64 shrink-0 border-r border-line bg-canvas transition-[translate] duration-medium md:static md:translate-x-0 ${isIndexOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <GallerySidebar currentSlug={showcase.slug} onNavigate={() => setIsIndexOpen(false)} />
        </aside>
        <main {...scrollbar} className="scrollbar-subtle min-w-0 flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-5xl">
            <ShowcaseView key={showcase.slug} showcase={showcase} />
          </div>
        </main>
      </div>
    </div>
  );
}
