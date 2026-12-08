import { useRef, type PointerEvent, type ReactNode } from 'react';

// Fraction of the pointer's distance from center that the content follows.
const MAGNETIC_STRENGTH = 0.3;

/** Wrapper whose content leans toward the pointer and springs back on leave. */
export function Magnetic({ children }: { children: ReactNode }) {
  const contentRef = useRef<HTMLSpanElement>(null);

  function lean(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * MAGNETIC_STRENGTH;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * MAGNETIC_STRENGTH;
    contentRef.current!.style.translate = `${offsetX}px ${offsetY}px`;
  }

  function release() {
    contentRef.current!.style.translate = '0 0';
  }

  return (
    // The padded outer span widens the pull field beyond the content's own edges.
    <span onPointerMove={lean} onPointerLeave={release} className="-m-6 inline-flex p-6">
      <span ref={contentRef} className="inline-flex transition-[translate] duration-long ease-out-expo">
        {children}
      </span>
    </span>
  );
}
