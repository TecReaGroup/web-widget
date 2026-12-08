import type { ReactNode } from 'react';
import { TEXT_ROLE } from './text-class';

interface PageHeaderProps {
  title: string;
  /** Short context shown inline after the title, e.g. the item count. */
  subtitle: ReactNode;
  /** Controls pinned with the title, e.g. filters. */
  toolbar?: ReactNode;
}

/** Title with inline meta, pinned to the top of the scrolling page. */
export function PageHeader({ title, subtitle, toolbar }: PageHeaderProps) {
  return (
    // The background fades out over the bottom padding, so content dissolves under the header instead of being cut.
    <div className="sticky top-0 z-30 bg-[linear-gradient(to_bottom,var(--canvas)_calc(100%-1rem),transparent)]">
      <header className="flex min-w-0 items-baseline gap-3 pt-6 pb-4 sm:gap-5">
        <h1 className={`shrink-0 ${TEXT_ROLE.pageTitle}`}>{title}</h1>
        <p className={`min-w-0 truncate ${TEXT_ROLE.pageSubtitle}`}>{subtitle}</p>
      </header>
      {toolbar && <div className="flex flex-wrap items-center gap-3 pb-5">{toolbar}</div>}
    </div>
  );
}
