/** Placeholder MedCares emblem (SVG). The final animated Living Emblem is built in a later milestone. */
export function Emblem({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <circle cx="16" cy="16" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 10.5v11M10.5 16h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
