import { ChevronRight } from "lucide-react";
import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="t-caption">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted">
        <li><Link href="/" className="hover:text-fg">Home</Link></li>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            <ChevronRight size={14} aria-hidden="true" />
            {it.href && i < items.length - 1 ? <Link href={it.href} className="hover:text-fg">{it.label}</Link> : <span aria-current="page" className="font-semibold text-fg">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
