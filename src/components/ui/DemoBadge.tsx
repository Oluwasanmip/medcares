export function DemoBadge({ children = "Demo", className = "" }: { children?: string; className?: string }) {
  return (
    <span className={`t-caption inline-flex items-center rounded-full border border-line-strong bg-accent-soft px-2.5 py-0.5 font-semibold text-accent-text ${className}`}>
      {children}
    </span>
  );
}
