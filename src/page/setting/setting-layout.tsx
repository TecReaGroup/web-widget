import type { ReactNode } from 'react';
import { NavList, type NavListEntry } from '../../shared/ui/nav-list';
import { SegmentedControl } from '../../shared/ui/segmented-control';
import { TEXT_ROLE } from '../../shared/ui/text-class';
import { useScrollbar } from '../../shared/ui/use-scrollbar';

interface SettingLayoutProps<Value extends string> {
  title: string;
  navLabel: string;
  sections: readonly NavListEntry<Value>[];
  currentSection: Value;
  onSelectSection: (value: Value) => void;
  /** `SettingSection` groups for the current section. */
  children: ReactNode;
}

/** Section rail beside a readable-width column of setting groups; narrow containers swap the rail for a segmented switch. */
export function SettingLayout<Value extends string>({ title, navLabel, sections, currentSection, onSelectSection, children }: SettingLayoutProps<Value>) {
  const scrollbar = useScrollbar();
  const sectionOptions = sections.map(section => ({ value: section.value, label: section.label }));
  return (
    <div className="@container flex h-full overflow-hidden bg-canvas text-fg">
      <aside className="hidden w-56 shrink-0 flex-col gap-6 border-r border-line px-3 py-6 @2xl:flex">
        <h1 className={`px-3 ${TEXT_ROLE.sectionTitle}`}>{title}</h1>
        <NavList label={navLabel} entries={sections} currentValue={currentSection} onSelect={onSelectSection} />
      </aside>
      <main {...scrollbar} className="scrollbar-subtle min-w-0 flex-1 overflow-y-auto px-4 py-6 @2xl:px-10 @2xl:py-10">
        <div className="mx-auto flex max-w-2xl flex-col gap-8">
          <div className="flex flex-col gap-4 @2xl:hidden">
            <h1 className={TEXT_ROLE.pageTitle}>{title}</h1>
            <SegmentedControl label={navLabel} options={sectionOptions} value={currentSection} onValueChange={onSelectSection} />
          </div>
          {/* Keyed so switching sections replays the entrance instead of swapping content in place. */}
          <div key={currentSection} className="flex animate-fade-in flex-col gap-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
