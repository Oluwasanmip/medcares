import { SiteShell } from "@/components/shell/SiteShell";
import { NavigationTransition } from "@/components/shell/NavigationTransition";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { dmSerif, manrope } from "@/lib/fonts";
import { noFlashScript } from "@/lib/theme/no-flash-script";
import { DEFAULT_APPEARANCE, DEFAULT_MOOD, buildThemeCss, getPalette } from "@/lib/theme/tokens";

import { ToastProvider } from "@/components/ui/Toast";
import { allowIndexing, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: "MedCares | Patient information and care navigation", template: "%s | MedCares" },
  description:
    "Explore healthcare specialties, prepare for consultations and find patient information with MedCares.",
  metadataBase: new URL(siteUrl()),
  openGraph: { type: "website", siteName: "MedCares", title: "MedCares - Healthcare, Elevated", description: "Healthcare specialty guides and patient information." },
  robots: allowIndexing() ? { index: true, follow: true } : { index: false, follow: false }, // demo: hidden from search unless opted in
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: getPalette(DEFAULT_MOOD, DEFAULT_APPEARANCE).bg,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-mood={DEFAULT_MOOD}
      data-appearance={DEFAULT_APPEARANCE}
      suppressHydrationWarning
      className={`${manrope.variable} ${dmSerif.variable}`}
    >
      <head>
        {/* Theme CSS is generated from the token module; the script sets attributes before first paint. */}
        <style id="medcares-theme" dangerouslySetInnerHTML={{ __html: buildThemeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: noFlashScript() }} />

        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="t-button sr-only z-50 rounded-full bg-accent px-5 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Skip to content
        </a>

        <ToastProvider>
          <NavigationTransition />

          <SiteShell>{children}</SiteShell>



        </ToastProvider>
      </body>
    </html>
  );
}





