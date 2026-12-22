"use client";

import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { ServiceIcon } from "@/components/ServiceIcon";
import { AppearanceSegmented } from "@/components/theme/AppearanceSegmented";
import { CompactMoodSelector } from "@/components/theme/CompactMoodSelector";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { NAV_PRIMARY, RESOURCES } from "@/data/site";
import { SERVICES } from "@/data/services";
import { Emblem } from "@/components/Emblem";

/** Touch-first navigation drawer (native <dialog>: focus trap + Esc). Closes on navigation. */
export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const [svc, setSvc] = useState(false);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); }, [pathname]);
  const link = "flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold text-fg hover:bg-accent-soft";
  return (
    <>
      <button type="button" aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}
        className="mobile-menu-trigger inline-flex size-11 items-center justify-center rounded-full border-2 border-line-strong text-fg xl:hidden"><span className="menu-glyph" aria-hidden="true"><i/><i/><i/></span></button>
      <ModalDialog open={open} onClose={() => setOpen(false)} label="Site menu" variant="drawer">
        <div className="flex h-full flex-col overflow-y-auto bg-bg p-4 text-fg">
          <div className="flex items-center justify-between pb-3">
            <span className="inline-flex items-center gap-2 font-display text-xl"><Emblem /> MedCares</span>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="inline-flex size-11 items-center justify-center rounded-full border-2 border-line-strong"><X size={20} /></button>
          </div>
          <nav aria-label="Mobile" className="drawer-navigation flex flex-col gap-1">
            <Link href="/" className={link}>Home</Link>
            <button type="button" aria-expanded={svc} onClick={() => setSvc((v) => !v)} className={`${link} justify-between`}>
              Services <ChevronDown size={20} aria-hidden="true" className={`transition-transform ${svc ? "rotate-180" : ""}`} />
            </button>
            {svc && (
              <div className="ml-2 flex flex-col gap-0.5 border-l-2 border-line pl-3">
                <Link href="/services" className="flex min-h-11 items-center px-2 font-semibold text-accent-text">All services</Link>
                {SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="flex min-h-11 items-center gap-3 px-2 text-fg"><ServiceIcon name={s.icon} size={18} className="text-accent-text" />{s.name}</Link>)}
              </div>
            )}
            {NAV_PRIMARY.map((n) => <Link key={n.href} href={n.href} className={link}>{n.label}</Link>)}
            <p className="t-eyebrow px-3 pb-1 pt-4 text-muted">Patient resources</p>
            {RESOURCES.filter((r) => r.href !== "/insights").map((r) => <Link key={r.href} href={r.href} className="flex min-h-11 items-center rounded-xl px-3 text-fg hover:bg-accent-soft">{r.label}</Link>)}
          </nav>
          <div className="mt-5 flex flex-col gap-3">
            <Button href="/appointment" size="lg">Plan a Visit</Button>
            <WhatsAppButton context="general" />
          </div>
          <div className="mt-6 flex flex-col gap-5 border-t border-line pt-5">
            <CompactMoodSelector />
            <AppearanceSegmented />
          </div>
        </div>
      </ModalDialog>
    </>
  );
}


