"use client";
import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingCta } from "./FloatingCta";
import { CommandPalette } from "./CommandPalette";
export function SiteShell({children}:{children:React.ReactNode}){
 const path=usePathname();
 const portal=path==="/portal"||path.startsWith("/portal/");
 return <>
  {!portal&&<Header/>}
  <main id="main" className={portal?"":"pt-[4.5rem]"}>{children}</main>
  {!portal&&<><Footer/><FloatingCta/><CommandPalette/></>}
 </>;
}

