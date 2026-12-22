"use client";

import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Mobile-only sticky appointment access; appears after some scrolling and not on the appointment page. */
export function FloatingCta() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (pathname === "/appointment" || !show) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-30 lg:hidden">
      <Link href="/appointment" className="t-button flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-on-accent shadow-lift no-underline">
        <CalendarCheck size={18} aria-hidden="true" /> Plan a visit
      </Link>
    </div>
  );
}

