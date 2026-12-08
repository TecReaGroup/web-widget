import type { ReactNode } from 'react';
import { Brand } from '../../shared/ui/brand';
import { Icon } from '../../shared/ui/icon';
import { NavList, type NavListEntry } from '../../shared/ui/nav-list';
import { useScrollbar } from '../../shared/ui/use-scrollbar';

const TAB_ITEM_CLASS = 'group flex min-h-12 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-control px-2 py-1 text-fg-muted transition-colors select-none active:bg-hover aria-[current=page]:text-accent';

interface BrowseLayoutProps<Value extends string> {
  productName: string;
  navLabel: string;
  navEntries: readonly NavListEntry<Value>[];
  currentNav: Value;
  onNavigate: (value: Value) => void;
  /** Centered in the top bar; hidden when the container is phone-narrow. */
  search: ReactNode;
  /** App-level controls at the top bar end. */
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Browse shell: full-width top bar, then a sidebar rail beside the scrolling content.
 * Breakpoints are container queries, so the shell adapts to the box it is placed in, not only the window;
 * below `@3xl` the sidebar becomes a bottom tab bar.
 */
export function BrowseLayout<Value extends string>({ productName, navLabel, navEntries, currentNav, onNavigate, search, actions, children }: BrowseLayoutProps<Value>) {
  const scrollbar = useScrollbar();
  return (
    <div className="@container flex h-full flex-col overflow-hidden bg-canvas text-fg">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4">
        <Brand productName={productName} className="shrink-0 @3xl:w-48" />
        <div className="hidden min-w-0 flex-1 justify-center @2xl:flex">
          <div className="w-full max-w-md">{search}</div>
        </div>
        <div className="ml-auto flex shrink-0 items-center justify-end gap-1 @3xl:w-48">{actions}</div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-52 shrink-0 px-3 py-6 @3xl:block">
          <NavList label={navLabel} entries={navEntries} currentValue={currentNav} onSelect={onNavigate} />
        </aside>
        <main {...scrollbar} className="scrollbar-subtle min-h-0 min-w-0 flex-1 animate-fade-in overflow-y-auto px-4 pb-10 @3xl:pr-8">
          {children}
        </main>
      </div>

      <nav aria-label={navLabel} className="flex shrink-0 items-center gap-1 border-t border-line bg-canvas px-3 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] @3xl:hidden">
        {navEntries.map(entry => (
          <button
            key={entry.value}
            type="button"
            aria-current={entry.value === currentNav ? 'page' : undefined}
            onClick={() => onNavigate(entry.value)}
            className={TAB_ITEM_CLASS}
          >
            <span className="flex h-7 w-12 items-center justify-center rounded-full transition-colors group-aria-[current=page]:bg-accent-soft">
              <Icon name={entry.icon} className="size-5" />
            </span>
            <span className="text-caption leading-none font-medium">{entry.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
