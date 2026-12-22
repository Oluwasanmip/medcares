"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Emblem } from "@/components/Emblem";

export function NavigationTransition() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "enter" | "exit">("idle");
  const started = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || !["http:", "https:"].includes(url.protocol)) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      clear(); started.current = Date.now(); setPhase("enter");
      timers.current.push(setTimeout(() => setPhase("exit"), 4000));
      timers.current.push(setTimeout(() => setPhase("idle"), 4600));
    };
    document.addEventListener("click", click, true);
    return () => { document.removeEventListener("click", click, true); clear(); };
  }, []);
  useEffect(() => {
    if (!started.current) return;
    const delay = Math.max(0, 420 - (Date.now() - started.current));
    clear();
    timers.current.push(setTimeout(() => setPhase("exit"), delay));
    timers.current.push(setTimeout(() => { setPhase("idle"); started.current = 0; }, delay + 500));
  }, [pathname]);
  if (phase === "idle") return null;
  return <div className={`navigation-curtain ${phase}`} aria-hidden="true">
    <div className="navigation-mark"><Emblem size={42}/><span>MedCares</span></div>
    <div className="navigation-line"/>
  </div>;
}
