import { NAV_ITEM_CLASS } from './control-class';
import { Icon, type IconName } from './icon';

export interface NavListEntry<Value extends string> {
  value: Value;
  icon: IconName;
  label: string;
}

interface NavListProps<Value extends string> {
  label: string;
  entries: readonly NavListEntry<Value>[];
  currentValue: Value;
  onSelect: (value: Value) => void;
}

/** In-app destinations for a sidebar; the current one is marked with `aria-current="page"`. */
export function NavList<Value extends string>({ label, entries, currentValue, onSelect }: NavListProps<Value>) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-col gap-0.5">
        {entries.map(entry => (
          <li key={entry.value}>
            <button
              type="button"
              aria-current={entry.value === currentValue ? 'page' : undefined}
              onClick={() => onSelect(entry.value)}
              className={NAV_ITEM_CLASS}
            >
              <Icon name={entry.icon} className="size-[1.125rem] shrink-0" />
              <span className="min-w-0 flex-1 truncate text-left">{entry.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
