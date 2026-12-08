import type { ReactNode } from 'react';
import { TEXT_ROLE } from './text-class';

interface SettingRowProps {
  title: string;
  description?: string;
  /** The control that changes this setting, aligned to the row end. */
  control: ReactNode;
}

/** One preference: label and hint on the left, its control on the right; rows divide themselves. */
export function SettingRow({ title, description, control }: SettingRowProps) {
  return (
    <div className="flex items-center justify-between gap-6 py-4 not-last:border-b not-last:border-line">
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm font-medium text-fg">{title}</p>
        {description && <p className={TEXT_ROLE.meta}>{description}</p>}
      </div>
      <div className="shrink-0">{control}</div>
    </div>
  );
}

/** Titled card grouping related setting rows. */
export function SettingSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className={`px-1 ${TEXT_ROLE.panelTitle}`}>{title}</h2>
      <div className="rounded-card border border-line bg-surface px-5 shadow-rest">{children}</div>
    </section>
  );
}
