import { useEffect, useRef } from 'react';
import { SEARCH_FIELD_CLASS } from './control-class';
import { Icon } from './icon';
import { Kbd } from './kbd';

const FOCUS_SHORTCUT_KEY = '/';

// The shortcut must not fire while typing or while a dialog owns the keyboard.
function isShortcutBlocked(target: EventTarget | null): boolean {
  return target instanceof HTMLElement
    && target.closest('input, textarea, select, [contenteditable="true"], dialog') !== null;
}

interface SearchFieldProps {
  query: string;
  onQueryChange: (query: string) => void;
  placeholder: string;
  /** Called on Enter; an Enter that only confirms an IME candidate is ignored. */
  onSubmit?: () => void;
}

/** Pill search box focused by the `/` shortcut; Escape clears and leaves it. */
export function SearchField({ query, onQueryChange, placeholder, onSubmit }: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focusOnShortcut(event: KeyboardEvent) {
      if (event.key !== FOCUS_SHORTCUT_KEY || isShortcutBlocked(event.target)) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', focusOnShortcut);
    return () => window.removeEventListener('keydown', focusOnShortcut);
  }, []);

  return (
    <div className="relative min-w-0">
      <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-subtle" />
      <input
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        value={query}
        aria-label={placeholder}
        placeholder={placeholder}
        onChange={event => onQueryChange(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSubmit?.();
          if (event.key === 'Escape') {
            onQueryChange('');
            event.currentTarget.blur();
          }
        }}
        className={`${SEARCH_FIELD_CLASS} pr-10 pl-11`}
      />
      {!query && (
        <Kbd className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 pointer-coarse:hidden">{FOCUS_SHORTCUT_KEY}</Kbd>
      )}
    </div>
  );
}
