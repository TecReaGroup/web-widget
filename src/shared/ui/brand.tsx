interface BrandProps {
  /** The part after the shared "Mu" prefix, e.g. "Hub" renders as MuHub. */
  productName: string;
  className?: string;
}

/** Mu-family wordmark: a rounded ink mark, then "Mu" in full weight and the product name muted. */
export function Brand({ productName, className = '' }: BrandProps) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent text-sm font-semibold text-on-accent">
        M
      </span>
      <span className="text-lg font-semibold tracking-tight">
        <span className="text-fg">Mu</span>
        <span className="font-normal text-fg-muted">{productName}</span>
      </span>
    </span>
  );
}
