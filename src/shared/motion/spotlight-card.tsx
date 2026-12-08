import { useRef, type PointerEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  /** Layout only (padding, flex). */
  className?: string;
  children: ReactNode;
}

/** Card whose surface glows softly under the pointer. */
export function SpotlightCard({ className = '', children }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Written straight to CSS variables: a re-render per pointer move would be wasted work.
  function followPointer(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current!;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  }

  return (
    <div
      ref={cardRef}
      onPointerMove={followPointer}
      className={`spotlight-surface relative overflow-hidden rounded-card border border-line bg-surface shadow-rest transition-[border-color] duration-medium hover:border-line-strong ${className}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
