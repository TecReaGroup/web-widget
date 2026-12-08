import type { ReactNode } from 'react';

export type TagTone = 'neutral' | 'accent' | 'success' | 'danger';

const TAG_TONE_CLASS: Record<TagTone, string> = {
  neutral: 'bg-surface-sunken text-fg-muted',
  accent: 'bg-accent text-on-accent',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
};

/** Short category or status label. */
export function Tag({ tone = 'neutral', children }: { tone?: TagTone; children: ReactNode }) {
  return (
    <span className={`inline-flex max-w-full items-center gap-1 truncate rounded-tight px-2 py-0.5 text-caption font-medium [&_svg]:size-3 ${TAG_TONE_CLASS[tone]}`}>
      {children}
    </span>
  );
}
