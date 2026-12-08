import { useEffect, useRef, type ReactNode } from 'react';
import { MENU_ITEM_CLASS, MENU_SURFACE_CLASS, textControlClass } from './control-class';
import { Icon } from './icon';

export interface SelectMenuOption<Value extends string> {
  value: Value;
  label: string;
}

interface SelectMenuProps<Value extends string> {
  label: string;
  options: readonly SelectMenuOption<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
  /** Shown before the current option's label in the trigger. */
  leadingIcon?: ReactNode;
}

/** Dropdown single choice built on <details>, so open/close and keyboard toggling come from the platform. */
export function SelectMenu<Value extends string>({ label, options, value, onValueChange, leadingIcon }: SelectMenuProps<Value>) {
  const dropdownRef = useRef<HTMLDetailsElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const currentLabel = options.find(option => option.value === value)?.label;

  function closeAndRefocus() {
    dropdownRef.current!.open = false;
    triggerRef.current?.focus();
  }

  useEffect(() => {
    const dropdown = dropdownRef.current!;
    const dismissOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !dropdown.contains(event.target)) dropdown.open = false;
    };
    document.addEventListener('pointerdown', dismissOnOutsidePress);
    return () => document.removeEventListener('pointerdown', dismissOnOutsidePress);
  }, []);

  return (
    <details
      ref={dropdownRef}
      className="group relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && event.currentTarget.open) {
          event.preventDefault();
          closeAndRefocus();
        }
      }}
    >
      <summary
        ref={triggerRef}
        aria-label={label}
        className={`${textControlClass('secondary', 'lg')} list-none [&::-webkit-details-marker]:hidden`}
      >
        {leadingIcon}
        <span className="min-w-12 text-left">{currentLabel}</span>
        <Icon name="chevronDown" className="text-fg-muted transition-transform duration-medium group-open:rotate-180" />
      </summary>
      <div
        role="group"
        aria-label={label}
        className={`${MENU_SURFACE_CLASS} absolute top-full left-0 z-40 mt-2 w-max min-w-full origin-top-left animate-fade-in p-1.5`}
      >
        {options.map(option => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            className={MENU_ITEM_CLASS}
            onClick={() => {
              onValueChange(option.value);
              closeAndRefocus();
            }}
          >
            <span>{option.label}</span>
            <Icon name="check" className={`size-4 text-accent ${value === option.value ? '' : 'invisible'}`} />
          </button>
        ))}
      </div>
    </details>
  );
}
