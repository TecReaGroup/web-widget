import type { CSSProperties } from 'react';

interface RangeSliderProps {
  value: number;
  min?: number;
  max: number;
  step?: number;
  label: string;
  onValueChange: (value: number) => void;
  /** Layout and color only; the track and thumb follow `currentColor`. */
  className?: string;
}

export function RangeSlider({ value, min = 0, max, step = 1, label, onValueChange, className = 'text-accent' }: RangeSliderProps) {
  const fillPercent = max > min ? Math.min(100, ((value - min) / (max - min)) * 100) : 0;
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={label}
      onChange={event => onValueChange(Number(event.target.value))}
      className={`range-slider ${className}`}
      style={{ '--slider-fill': `${fillPercent}%` } as CSSProperties}
    />
  );
}
