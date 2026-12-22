"use client";

import { ChevronDown, Search, PanelsTopLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Emblem } from "@/components/Emblem";
import { ServiceIcon } from "@/components/ServiceIcon";
import { AppearanceToggle } from "@/components/theme/AppearanceToggle";

import { Button } from "@/components/ui/Button";
import { NAV_PRIMARY, RESOURCES } from "@/data/site";
import { SERVICES } from "@/data/services";
import { track } from "@/lib/analytics";
import { MobileDrawer } from "./MobileDrawer";
import { OPEN_SEARCH_EVENT } from "./CommandPalette";

type Mega = "services" | "resources" | null;

/**
 * Premium navigation. Over the homepage hero it is transparent and uses the immersive dark scope;
 * after scrolling (and on every other page) it becomes a solid surface.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<Mega>(null);
  const wrap = useRef<HTMLElement>(null);
  const overHero = pathname === "/" && !scrolled && !mega;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMega(null); }, [pathname]);
  useEffect(() => {
    if (!mega) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMega(null); };
    const ptr = (e: PointerEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setMega(null); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", ptr);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", ptr); };
  }, [mega]);

  const item = "t-nav link-underline relative inline-flex min-h-11 items-center gap-1 px-3 text-fg transition-colors hover:text-accent-text";
  const active = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <header
      ref={wrap}
      className={`site-header fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${overHero ? "hero-header border-b border-line" : "border-b border-line bg-bg/90 backdrop-blur-md"}`}
      onMouseLeave={() => setMega(null)}
    >
      {overHero && <div className="hospital-utility"><span><span className="utility-dot"/> Meridian Campus · Westbridge, London</span><div><Link href="/locations">Campus hours &amp; directions</Link><Link href="/contact">Patient enquiries</Link></div></div>}
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-fg no-underline" aria-label="MedCares home">
          <Emblem size={30} />
          <span className="font-display text-2xl tracking-tight">MedCares</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center xl:flex">
          <div>
            <button type="button" aria-expanded={mega === "services"} aria-controls="mega-services" aria-current={active("/services")}
              onClick={() => setMega(mega === "services" ? null : "services")} onFocus={() => undefined} className={item}>
              Services <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${mega === "services" ? "rotate-180" : ""}`} />
            </button>
          </div>
          <Link href="/doctors" aria-current={active("/doctors")} className={item} onMouseEnter={() => setMega(null)}>Care Team</Link>
          <div>
            <button type="button" aria-expanded={mega === "resources"} aria-controls="mega-resources"
              onClick={() => setMega(mega === "resources" ? null : "resources")} className={item}>
              Patient Resources <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${mega === "resources" ? "rotate-180" : ""}`} />
            </button>
          </div>
          {NAV_PRIMARY.filter((n) => n.href !== "/doctors").map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href)} className={item} onMouseEnter={() => setMega(null)}>{n.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button type="button" aria-label="Search (Ctrl or Command + K)" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
            className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line-strong text-fg transition-colors hover:bg-accent-soft"><Search size={18} aria-hidden="true" /></button>
          <div className="hidden items-center xl:flex"><AppearanceToggle /></div>
          <Link href="/portal" className="portal-entry" aria-label="Patient portal"><PanelsTopLeft size={18}/><span>Patient portal</span></Link>
          <Button href="/appointment" className="hidden sm:inline-flex" onClick={() => track("hero_cta_click", { location: "header" })}>Book a visit</Button>
          <MobileDrawer />
        </div>
      </div>

      {mega === "services" && (
        <div id="mega-services" className="mega absolute inset-x-0 top-full hidden border-b border-line bg-bg shadow-lift lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-[1.6fr_1fr] gap-8 px-6 py-8">
            <ul className="grid grid-cols-2 gap-1">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="flex gap-3 rounded-2xl p-3 no-underline transition-colors hover:bg-accent-soft">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text"><ServiceIcon name={s.icon} /></span>
                    <span><span className="block font-semibold text-fg">{s.name}</span><span className="t-caption block text-muted">{s.tagline}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="atmosphere flex flex-col justify-between rounded-3xl border border-line p-6">
              <div>
                <p className="t-eyebrow text-accent-text">Not sure where to start?</p>
                <p className="t-h3 mt-2 text-fg">Begin with General Medicine, or browse every service.</p>
                <p className="t-caption mt-2 text-muted">Compare care specialties and prepare for your consultation.</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2"><Button href="/services" variant="secondary">All services</Button><Button href="/appointment">Request appointment</Button></div>
            </div>
          </div>
        </div>
      )}
      {mega === "resources" && (
        <div id="mega-resources" className="mega absolute inset-x-0 top-full hidden border-b border-line bg-bg shadow-lift lg:block">
          <ul className="mx-auto grid max-w-7xl grid-cols-4 gap-3 px-6 py-8">
            {RESOURCES.map((r) => (
              <li key={r.href}><Link href={r.href} className="block rounded-2xl border border-line bg-surface p-4 no-underline transition-colors hover:bg-accent-soft"><span className="block font-semibold text-fg">{r.label}</span><span className="t-caption mt-1 block text-muted">{r.desc}</span></Link></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}





