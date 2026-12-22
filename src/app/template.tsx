/** Re-mounts on every navigation, giving a short, CSS-only page entrance (disabled under reduced motion). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
