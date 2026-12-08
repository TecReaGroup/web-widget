interface BrandProps {
  /** The part after the shared "Mu" prefix, e.g. "Hub" renders as MuHub. */
  productName: string;
  className?: string;
}

/** Mu-family wordmark: a μ glyph on an ink tile, then "Mu" in full weight and the product name muted. */
export function Brand({ productName, className = '' }: BrandProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <BrandMark />
      <span className="text-[1.0625rem] leading-none font-semibold tracking-[-0.02em]">
        <span className="text-fg">Mu</span>
        <span className="font-medium text-fg-muted">{productName}</span>
      </span>
    </span>
  );
}

/** μ drawn as strokes rather than a font glyph, so the mark looks identical whatever font loads. */
function BrandMark() {
  return (
    <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent text-on-accent shadow-rest">
      <svg viewBox="0 0 32 32" className="size-8" fill="none" stroke="currentColor" strokeWidth={2.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 8.5v15.5M11 14a5 5 0 0 0 10 0M21 8.5v10.5" />
      </svg>
    </span>
  );
}
