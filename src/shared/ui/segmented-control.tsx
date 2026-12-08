import { useRef, type KeyboardEvent, type ReactNode } from 'react';

const ARROW_STEP: Record<string, number> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

export interface SegmentedOption<Value extends string> {
  value: Value;
  label: ReactNode;
}

interface SegmentedControlProps<Value extends string> {
  label: string;
  options: readonly SegmentedOption<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
}

/** Radio group with roving focus: Tab enters on the checked option, arrows move and select. */
export function SegmentedControl<Value extends string>({ label, options, value, onValueChange }: SegmentedControlProps<Value>) {
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function moveSelection(event: KeyboardEvent) {
    const step = ARROW_STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const currentIndex = options.findIndex(option => option.value === value);
    const nextIndex = (currentIndex + step + options.length) % options.length;
    onValueChange(options[nextIndex].value);
    optionRefs.current[nextIndex]?.focus();
  }

  return (
    <div role="radiogroup" aria-label={label} onKeyDown={moveSelection} className="inline-flex shrink-0 gap-0.5 rounded-control bg-surface-sunken p-0.5">
      {options.map((option, index) => (
        <button
          key={option.value}
          ref={element => { optionRefs.current[index] = element; }}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          tabIndex={option.value === value ? 0 : -1}
          onClick={() => onValueChange(option.value)}
          className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-tight px-3 text-xs font-medium whitespace-nowrap text-fg-muted transition-[color,background-color,box-shadow] hover:text-fg aria-checked:bg-surface aria-checked:text-fg aria-checked:shadow-rest pointer-coarse:min-h-10 [&_svg]:size-3.5"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
