import type { ReactNode } from 'react';
import { Brand } from '../../shared/ui/brand';
import { TEXT_ROLE } from '../../shared/ui/text-class';

interface LoginLayoutProps {
  productName: string;
  title: string;
  subtitle: string;
  /** App-level controls at the header end, e.g. a language switch. */
  actions?: ReactNode;
  /** The form inside the card. */
  children: ReactNode;
}

/** Brand header over a single centered card; the card becomes edge-to-edge when the container is phone-narrow. */
export function LoginLayout({ productName, title, subtitle, actions, children }: LoginLayoutProps) {
  return (
    <div className="@container flex h-full min-h-0 flex-col overflow-y-auto bg-canvas text-fg">
      <header className="relative z-30 flex h-14 shrink-0 items-center justify-between px-4">
        <Brand productName={productName} />
        {actions}
      </header>
      {/* Bottom padding mirrors the header so the card sits at the true center. */}
      <main className="flex flex-1 items-center justify-center px-4 pb-14">
        <section className="w-full max-w-sm animate-rise-in rounded-dialog border border-line bg-surface p-6 shadow-hover @md:p-8">
          <header className="mb-6 space-y-1.5">
            <h1 className={TEXT_ROLE.pageTitle}>{title}</h1>
            <p className={TEXT_ROLE.body}>{subtitle}</p>
          </header>
          {children}
        </section>
      </main>
    </div>
  );
}
