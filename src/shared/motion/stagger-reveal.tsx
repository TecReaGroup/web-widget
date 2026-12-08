import { Children, type ReactNode } from 'react';

const STAGGER_STEP_MS = 70;

/**
 * Each child rises in after the previous one. Every child gets its own wrapper,
 * so a grid or flex parent lays out the wrappers exactly as it would the children.
 */
export function StaggerReveal({ children }: { children: ReactNode }) {
  return Children.toArray(children).map((child, index) => (
    <div key={index} className="animate-rise-in" style={{ animationDelay: `${index * STAGGER_STEP_MS}ms` }}>
      {child}
    </div>
  ));
}
