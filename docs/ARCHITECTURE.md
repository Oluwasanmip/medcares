# Architecture

## Stack (verified compatible at scaffold time)
Next.js 16.5.3 (Turbopack, App Router) - React 19.3.1 - TypeScript 5.9 - Tailwind CSS 4.3.5 (+ `@tailwindcss/postcss`) -
Lucide React. Dev: Vitest, jsdom, Playwright. React Three Fiber 9.8.2 declares `react >=19 <19.4`, so it is compatible
with React 19.3.1; it is **not installed yet** (needed from the hero milestone).
TypeScript is pinned to 5.x: `latest` on npm is 7.x, which was not adopted without evidence Next 16 supports it.

## Layout
```
src/app/            layout.tsx (theme style+script in <head>), page.tsx (placeholder), design-system/page.tsx
src/components/     Emblem, SiteHeader, WhatsAppButton, ui/ (Button, Card, Field), theme/ (selector, toggle, menu)
src/lib/theme/      tokens.ts (SOURCE OF TRUTH), contrast.ts, no-flash-script.ts, store.ts
src/lib/whatsapp/   env-driven click-to-chat helper
src/lib/fonts.ts    self-hosted fonts via next/font/local
tests/              Vitest (contrast, whatsapp, theme runtime)    e2e/  Playwright (not yet run)
docs/               the seven project documents
```

## Theme pipeline (single source of truth)
`tokens.ts` -> `buildThemeCss()` -> `<style>` in `<head>` (12 `[data-mood][data-appearance]` blocks of CSS variables) ->
Tailwind `@theme inline` maps utilities (`bg-surface`, `text-fg`, `bg-accent`...) to those variables.
Components never contain colour values. The same module generates the no-flash script and the selector previews, and is
what the contrast tests read, so they cannot drift.

Runtime: `store.ts` is a small external store consumed with `useSyncExternalStore` (server snapshot = defaults, so
hydration is stable). It persists to `localStorage` (try/catch), listens to OS changes only while preference is
"system", and syncs tabs via the `storage` event. Preference model: mood (6) x appearance preference (light | dark |
system); "system" removes the stored override.

## Decisions
1. **CSS-variable theming, rendered server-side**, not a generated file or JS-in-CSS: zero extra build step, one source.
2. **Native radios** for the mood and appearance selectors: free arrow-key behaviour and screen-reader semantics.
3. **Sun/moon icon driven by `data-appearance` CSS**, so the icon is correct before React hydrates.
4. **No animation library yet.** The ring and colour crossfade are CSS; Motion is deferred until a component needs it.
5. **Self-hosted fonts** (Latin subset copied from Fontsource into `src/fonts/`, loaded with `next/font/local`). Chosen
   because `next/font/google` fetches at build time, which is a needless external dependency.
6. **No ESLint** this milestone (Next 16 dropped `next lint`; `tsc --noEmit` + tests cover correctness). Revisit later.
7. **WhatsApp number only from `NEXT_PUBLIC_WHATSAPP_NUMBER`.** Note: `NEXT_PUBLIC_*` is inlined in the client bundle - inherent
   to click-to-chat; the number is public to anyone who uses the button.
8. `robots: noindex` on the demo site.

## Known limitations
Latin-subset fonts only (fine for English; add `latin-ext` if needed). `/design-system` HTML is ~270 KB because the contrast
table is server-rendered; it is an internal page. Mood previews in the selector are static miniatures, not live pages.


## Milestone 2+ additions
```
src/data/         services, doctors, articles, faqs, site (all fictional/illustrative, typed)
src/lib/          search.ts (token-scored index), analytics.ts (allow-listed, PII-safe), storage.ts (localStorage list stores),
                  appointment.ts (validation + WhatsApp message builder)
src/components/   shell/ (Header, MobileDrawer, CommandPalette, Footer, Loader, FloatingCta), home/ (14 sections),
                  forms/ (AppointmentFlow, EnquiryForm), pages/ (directories, FAQ, portal, tracking), three/ (HeroVisual, HeroScene),
                  ui/ (Reveal, Accordion, Toast, ModalDialog, Breadcrumbs, Skeleton, DemoBadge), Art.tsx (SVG illustration)
src/app/          template.tsx (page entrance), 14 page types + legal, not-found
```
Decisions: (9) `.scope-dark` re-applies the mood's dark palette inside immersive sections (hero, innovation, experiences,
final CTA, footer) even in light mode, so those sections remain themeable. (10) Native `<dialog>` for drawer, palette and
lightbox (focus trap and Esc free). (11) Page transition is CSS-only via `template.tsx`; Motion was not installed.
(12) 3D is a dynamic import behind a static SVG poster; it is skipped on reduced motion, save-data, <=2 GB/<=2 cores or no WebGL,
paused off-screen, uses procedural Lightformer lighting (no HDR download), 70 particles on small screens and 220 otherwise.
(13) Loader: inline script decides once per session; hard cap 2.6 s; never waits on 3D or images; indeterminate ring only.
(14) Analytics is a typed no-op dispatcher with an allow-list of property keys (slug/step/context/location/service).
(15) Appointment/enquiry forms never transmit data; the WhatsApp message excludes contact details and notes.
(16) Service slug `women-s-health` is a known cosmetic wart of the slug generator.
